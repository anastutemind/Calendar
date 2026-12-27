(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))u(h);new MutationObserver(h=>{for(const d of h)if(d.type==="childList")for(const m of d.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&u(m)}).observe(document,{childList:!0,subtree:!0});function l(h){const d={};return h.integrity&&(d.integrity=h.integrity),h.referrerPolicy&&(d.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?d.credentials="include":h.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function u(h){if(h.ep)return;h.ep=!0;const d=l(h);fetch(h.href,d)}})();var j6=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Y0(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var ec={exports:{}},Ui={};var V2;function J0(){if(V2)return Ui;V2=1;var r=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function l(u,h,d){var m=null;if(d!==void 0&&(m=""+d),h.key!==void 0&&(m=""+h.key),"key"in h){d={};for(var g in h)g!=="key"&&(d[g]=h[g])}else d=h;return h=d.ref,{$$typeof:r,type:u,key:m,ref:h!==void 0?h:null,props:d}}return Ui.Fragment=o,Ui.jsx=l,Ui.jsxs=l,Ui}var Z2;function q0(){return Z2||(Z2=1,ec.exports=J0()),ec.exports}var c=q0(),tc={exports:{}},ca={};var X2;function V0(){if(X2)return ca;X2=1;var r=Symbol.for("react.transitional.element"),o=Symbol.for("react.portal"),l=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),d=Symbol.for("react.consumer"),m=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),y=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),j=Symbol.for("react.activity"),M=Symbol.iterator;function T(A){return A===null||typeof A!="object"?null:(A=M&&A[M]||A["@@iterator"],typeof A=="function"?A:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},H=Object.assign,P={};function N(A,O,X){this.props=A,this.context=O,this.refs=P,this.updater=X||C}N.prototype.isReactComponent={},N.prototype.setState=function(A,O){if(typeof A!="object"&&typeof A!="function"&&A!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,A,O,"setState")},N.prototype.forceUpdate=function(A){this.updater.enqueueForceUpdate(this,A,"forceUpdate")};function V(){}V.prototype=N.prototype;function U(A,O,X){this.props=A,this.context=O,this.refs=P,this.updater=X||C}var F=U.prototype=new V;F.constructor=U,H(F,N.prototype),F.isPureReactComponent=!0;var z=Array.isArray;function D(){}var W={H:null,A:null,T:null,S:null},I=Object.prototype.hasOwnProperty;function ya(A,O,X){var R=X.ref;return{$$typeof:r,type:A,key:O,ref:R!==void 0?R:null,props:X}}function pa(A,O){return ya(A.type,O,A.props)}function J(A){return typeof A=="object"&&A!==null&&A.$$typeof===r}function ea(A){var O={"=":"=0",":":"=2"};return"$"+A.replace(/[=:]/g,function(X){return O[X]})}var Ca=/\/+/g;function xa(A,O){return typeof A=="object"&&A!==null&&A.key!=null?ea(""+A.key):O.toString(36)}function ra(A){switch(A.status){case"fulfilled":return A.value;case"rejected":throw A.reason;default:switch(typeof A.status=="string"?A.then(D,D):(A.status="pending",A.then(function(O){A.status==="pending"&&(A.status="fulfilled",A.value=O)},function(O){A.status==="pending"&&(A.status="rejected",A.reason=O)})),A.status){case"fulfilled":return A.value;case"rejected":throw A.reason}}throw A}function L(A,O,X,R,$){var sa=typeof A;(sa==="undefined"||sa==="boolean")&&(A=null);var fa=!1;if(A===null)fa=!0;else switch(sa){case"bigint":case"string":case"number":fa=!0;break;case"object":switch(A.$$typeof){case r:case o:fa=!0;break;case b:return fa=A._init,L(fa(A._payload),O,X,R,$)}}if(fa)return $=$(A),fa=R===""?"."+xa(A,0):R,z($)?(X="",fa!=null&&(X=fa.replace(Ca,"$&/")+"/"),L($,O,X,"",function(be){return be})):$!=null&&(J($)&&($=pa($,X+($.key==null||A&&A.key===$.key?"":(""+$.key).replace(Ca,"$&/")+"/")+fa)),O.push($)),1;fa=0;var Ja=R===""?".":R+":";if(z(A))for(var Da=0;Da<A.length;Da++)R=A[Da],sa=Ja+xa(R,Da),fa+=L(R,O,X,sa,$);else if(Da=T(A),typeof Da=="function")for(A=Da.call(A),Da=0;!(R=A.next()).done;)R=R.value,sa=Ja+xa(R,Da++),fa+=L(R,O,X,sa,$);else if(sa==="object"){if(typeof A.then=="function")return L(ra(A),O,X,R,$);throw O=String(A),Error("Objects are not valid as a React child (found: "+(O==="[object Object]"?"object with keys {"+Object.keys(A).join(", ")+"}":O)+"). If you meant to render a collection of children, use an array instead.")}return fa}function Q(A,O,X){if(A==null)return A;var R=[],$=0;return L(A,R,"","",function(sa){return O.call(X,sa,$++)}),R}function na(A){if(A._status===-1){var O=A._result;O=O(),O.then(function(X){(A._status===0||A._status===-1)&&(A._status=1,A._result=X)},function(X){(A._status===0||A._status===-1)&&(A._status=2,A._result=X)}),A._status===-1&&(A._status=0,A._result=O)}if(A._status===1)return A._result.default;throw A._result}var oa=typeof reportError=="function"?reportError:function(A){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var O=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof A=="object"&&A!==null&&typeof A.message=="string"?String(A.message):String(A),error:A});if(!window.dispatchEvent(O))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",A);return}console.error(A)},da={map:Q,forEach:function(A,O,X){Q(A,function(){O.apply(this,arguments)},X)},count:function(A){var O=0;return Q(A,function(){O++}),O},toArray:function(A){return Q(A,function(O){return O})||[]},only:function(A){if(!J(A))throw Error("React.Children.only expected to receive a single React element child.");return A}};return ca.Activity=j,ca.Children=da,ca.Component=N,ca.Fragment=l,ca.Profiler=h,ca.PureComponent=U,ca.StrictMode=u,ca.Suspense=p,ca.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=W,ca.__COMPILER_RUNTIME={__proto__:null,c:function(A){return W.H.useMemoCache(A)}},ca.cache=function(A){return function(){return A.apply(null,arguments)}},ca.cacheSignal=function(){return null},ca.cloneElement=function(A,O,X){if(A==null)throw Error("The argument must be a React element, but you passed "+A+".");var R=H({},A.props),$=A.key;if(O!=null)for(sa in O.key!==void 0&&($=""+O.key),O)!I.call(O,sa)||sa==="key"||sa==="__self"||sa==="__source"||sa==="ref"&&O.ref===void 0||(R[sa]=O[sa]);var sa=arguments.length-2;if(sa===1)R.children=X;else if(1<sa){for(var fa=Array(sa),Ja=0;Ja<sa;Ja++)fa[Ja]=arguments[Ja+2];R.children=fa}return ya(A.type,$,R)},ca.createContext=function(A){return A={$$typeof:m,_currentValue:A,_currentValue2:A,_threadCount:0,Provider:null,Consumer:null},A.Provider=A,A.Consumer={$$typeof:d,_context:A},A},ca.createElement=function(A,O,X){var R,$={},sa=null;if(O!=null)for(R in O.key!==void 0&&(sa=""+O.key),O)I.call(O,R)&&R!=="key"&&R!=="__self"&&R!=="__source"&&($[R]=O[R]);var fa=arguments.length-2;if(fa===1)$.children=X;else if(1<fa){for(var Ja=Array(fa),Da=0;Da<fa;Da++)Ja[Da]=arguments[Da+2];$.children=Ja}if(A&&A.defaultProps)for(R in fa=A.defaultProps,fa)$[R]===void 0&&($[R]=fa[R]);return ya(A,sa,$)},ca.createRef=function(){return{current:null}},ca.forwardRef=function(A){return{$$typeof:g,render:A}},ca.isValidElement=J,ca.lazy=function(A){return{$$typeof:b,_payload:{_status:-1,_result:A},_init:na}},ca.memo=function(A,O){return{$$typeof:y,type:A,compare:O===void 0?null:O}},ca.startTransition=function(A){var O=W.T,X={};W.T=X;try{var R=A(),$=W.S;$!==null&&$(X,R),typeof R=="object"&&R!==null&&typeof R.then=="function"&&R.then(D,oa)}catch(sa){oa(sa)}finally{O!==null&&X.types!==null&&(O.types=X.types),W.T=O}},ca.unstable_useCacheRefresh=function(){return W.H.useCacheRefresh()},ca.use=function(A){return W.H.use(A)},ca.useActionState=function(A,O,X){return W.H.useActionState(A,O,X)},ca.useCallback=function(A,O){return W.H.useCallback(A,O)},ca.useContext=function(A){return W.H.useContext(A)},ca.useDebugValue=function(){},ca.useDeferredValue=function(A,O){return W.H.useDeferredValue(A,O)},ca.useEffect=function(A,O){return W.H.useEffect(A,O)},ca.useEffectEvent=function(A){return W.H.useEffectEvent(A)},ca.useId=function(){return W.H.useId()},ca.useImperativeHandle=function(A,O,X){return W.H.useImperativeHandle(A,O,X)},ca.useInsertionEffect=function(A,O){return W.H.useInsertionEffect(A,O)},ca.useLayoutEffect=function(A,O){return W.H.useLayoutEffect(A,O)},ca.useMemo=function(A,O){return W.H.useMemo(A,O)},ca.useOptimistic=function(A,O){return W.H.useOptimistic(A,O)},ca.useReducer=function(A,O,X){return W.H.useReducer(A,O,X)},ca.useRef=function(A){return W.H.useRef(A)},ca.useState=function(A){return W.H.useState(A)},ca.useSyncExternalStore=function(A,O,X){return W.H.useSyncExternalStore(A,O,X)},ca.useTransition=function(){return W.H.useTransition()},ca.version="19.2.3",ca}var Q2;function Oc(){return Q2||(Q2=1,tc.exports=V0()),tc.exports}var w=Oc(),nc={exports:{}},Pi={},lc={exports:{}},ic={};var W2;function Z0(){return W2||(W2=1,(function(r){function o(L,Q){var na=L.length;L.push(Q);a:for(;0<na;){var oa=na-1>>>1,da=L[oa];if(0<h(da,Q))L[oa]=Q,L[na]=da,na=oa;else break a}}function l(L){return L.length===0?null:L[0]}function u(L){if(L.length===0)return null;var Q=L[0],na=L.pop();if(na!==Q){L[0]=na;a:for(var oa=0,da=L.length,A=da>>>1;oa<A;){var O=2*(oa+1)-1,X=L[O],R=O+1,$=L[R];if(0>h(X,na))R<da&&0>h($,X)?(L[oa]=$,L[R]=na,oa=R):(L[oa]=X,L[O]=na,oa=O);else if(R<da&&0>h($,na))L[oa]=$,L[R]=na,oa=R;else break a}}return Q}function h(L,Q){var na=L.sortIndex-Q.sortIndex;return na!==0?na:L.id-Q.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var d=performance;r.unstable_now=function(){return d.now()}}else{var m=Date,g=m.now();r.unstable_now=function(){return m.now()-g}}var p=[],y=[],b=1,j=null,M=3,T=!1,C=!1,H=!1,P=!1,N=typeof setTimeout=="function"?setTimeout:null,V=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function F(L){for(var Q=l(y);Q!==null;){if(Q.callback===null)u(y);else if(Q.startTime<=L)u(y),Q.sortIndex=Q.expirationTime,o(p,Q);else break;Q=l(y)}}function z(L){if(H=!1,F(L),!C)if(l(p)!==null)C=!0,D||(D=!0,ea());else{var Q=l(y);Q!==null&&ra(z,Q.startTime-L)}}var D=!1,W=-1,I=5,ya=-1;function pa(){return P?!0:!(r.unstable_now()-ya<I)}function J(){if(P=!1,D){var L=r.unstable_now();ya=L;var Q=!0;try{a:{C=!1,H&&(H=!1,V(W),W=-1),T=!0;var na=M;try{e:{for(F(L),j=l(p);j!==null&&!(j.expirationTime>L&&pa());){var oa=j.callback;if(typeof oa=="function"){j.callback=null,M=j.priorityLevel;var da=oa(j.expirationTime<=L);if(L=r.unstable_now(),typeof da=="function"){j.callback=da,F(L),Q=!0;break e}j===l(p)&&u(p),F(L)}else u(p);j=l(p)}if(j!==null)Q=!0;else{var A=l(y);A!==null&&ra(z,A.startTime-L),Q=!1}}break a}finally{j=null,M=na,T=!1}Q=void 0}}finally{Q?ea():D=!1}}}var ea;if(typeof U=="function")ea=function(){U(J)};else if(typeof MessageChannel<"u"){var Ca=new MessageChannel,xa=Ca.port2;Ca.port1.onmessage=J,ea=function(){xa.postMessage(null)}}else ea=function(){N(J,0)};function ra(L,Q){W=N(function(){L(r.unstable_now())},Q)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(L){L.callback=null},r.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<L?Math.floor(1e3/L):5},r.unstable_getCurrentPriorityLevel=function(){return M},r.unstable_next=function(L){switch(M){case 1:case 2:case 3:var Q=3;break;default:Q=M}var na=M;M=Q;try{return L()}finally{M=na}},r.unstable_requestPaint=function(){P=!0},r.unstable_runWithPriority=function(L,Q){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var na=M;M=L;try{return Q()}finally{M=na}},r.unstable_scheduleCallback=function(L,Q,na){var oa=r.unstable_now();switch(typeof na=="object"&&na!==null?(na=na.delay,na=typeof na=="number"&&0<na?oa+na:oa):na=oa,L){case 1:var da=-1;break;case 2:da=250;break;case 5:da=1073741823;break;case 4:da=1e4;break;default:da=5e3}return da=na+da,L={id:b++,callback:Q,priorityLevel:L,startTime:na,expirationTime:da,sortIndex:-1},na>oa?(L.sortIndex=na,o(y,L),l(p)===null&&L===l(y)&&(H?(V(W),W=-1):H=!0,ra(z,na-oa))):(L.sortIndex=da,o(p,L),C||T||(C=!0,D||(D=!0,ea()))),L},r.unstable_shouldYield=pa,r.unstable_wrapCallback=function(L){var Q=M;return function(){var na=M;M=Q;try{return L.apply(this,arguments)}finally{M=na}}}})(ic)),ic}var $2;function X0(){return $2||($2=1,lc.exports=Z0()),lc.exports}var rc={exports:{}},me={};var F2;function Q0(){if(F2)return me;F2=1;var r=Oc();function o(p){var y="https://react.dev/errors/"+p;if(1<arguments.length){y+="?args[]="+encodeURIComponent(arguments[1]);for(var b=2;b<arguments.length;b++)y+="&args[]="+encodeURIComponent(arguments[b])}return"Minified React error #"+p+"; visit "+y+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(){}var u={d:{f:l,r:function(){throw Error(o(522))},D:l,C:l,L:l,m:l,X:l,S:l,M:l},p:0,findDOMNode:null},h=Symbol.for("react.portal");function d(p,y,b){var j=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:h,key:j==null?null:""+j,children:p,containerInfo:y,implementation:b}}var m=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(p,y){if(p==="font")return"";if(typeof y=="string")return y==="use-credentials"?y:""}return me.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,me.createPortal=function(p,y){var b=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!y||y.nodeType!==1&&y.nodeType!==9&&y.nodeType!==11)throw Error(o(299));return d(p,y,null,b)},me.flushSync=function(p){var y=m.T,b=u.p;try{if(m.T=null,u.p=2,p)return p()}finally{m.T=y,u.p=b,u.d.f()}},me.preconnect=function(p,y){typeof p=="string"&&(y?(y=y.crossOrigin,y=typeof y=="string"?y==="use-credentials"?y:"":void 0):y=null,u.d.C(p,y))},me.prefetchDNS=function(p){typeof p=="string"&&u.d.D(p)},me.preinit=function(p,y){if(typeof p=="string"&&y&&typeof y.as=="string"){var b=y.as,j=g(b,y.crossOrigin),M=typeof y.integrity=="string"?y.integrity:void 0,T=typeof y.fetchPriority=="string"?y.fetchPriority:void 0;b==="style"?u.d.S(p,typeof y.precedence=="string"?y.precedence:void 0,{crossOrigin:j,integrity:M,fetchPriority:T}):b==="script"&&u.d.X(p,{crossOrigin:j,integrity:M,fetchPriority:T,nonce:typeof y.nonce=="string"?y.nonce:void 0})}},me.preinitModule=function(p,y){if(typeof p=="string")if(typeof y=="object"&&y!==null){if(y.as==null||y.as==="script"){var b=g(y.as,y.crossOrigin);u.d.M(p,{crossOrigin:b,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0})}}else y==null&&u.d.M(p)},me.preload=function(p,y){if(typeof p=="string"&&typeof y=="object"&&y!==null&&typeof y.as=="string"){var b=y.as,j=g(b,y.crossOrigin);u.d.L(p,b,{crossOrigin:j,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,type:typeof y.type=="string"?y.type:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0,referrerPolicy:typeof y.referrerPolicy=="string"?y.referrerPolicy:void 0,imageSrcSet:typeof y.imageSrcSet=="string"?y.imageSrcSet:void 0,imageSizes:typeof y.imageSizes=="string"?y.imageSizes:void 0,media:typeof y.media=="string"?y.media:void 0})}},me.preloadModule=function(p,y){if(typeof p=="string")if(y){var b=g(y.as,y.crossOrigin);u.d.m(p,{as:typeof y.as=="string"&&y.as!=="script"?y.as:void 0,crossOrigin:b,integrity:typeof y.integrity=="string"?y.integrity:void 0})}else u.d.m(p)},me.requestFormReset=function(p){u.d.r(p)},me.unstable_batchedUpdates=function(p,y){return p(y)},me.useFormState=function(p,y,b){return m.H.useFormState(p,y,b)},me.useFormStatus=function(){return m.H.useHostTransitionStatus()},me.version="19.2.3",me}var I2;function W0(){if(I2)return rc.exports;I2=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(o){console.error(o)}}return r(),rc.exports=Q0(),rc.exports}var a7;function $0(){if(a7)return Pi;a7=1;var r=X0(),o=Oc(),l=W0();function u(a){var e="https://react.dev/errors/"+a;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+a+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(a){return!(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)}function d(a){var e=a,t=a;if(a.alternate)for(;e.return;)e=e.return;else{a=e;do e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;while(a)}return e.tag===3?t:null}function m(a){if(a.tag===13){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function g(a){if(a.tag===31){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function p(a){if(d(a)!==a)throw Error(u(188))}function y(a){var e=a.alternate;if(!e){if(e=d(a),e===null)throw Error(u(188));return e!==a?null:a}for(var t=a,n=e;;){var i=t.return;if(i===null)break;var s=i.alternate;if(s===null){if(n=i.return,n!==null){t=n;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===t)return p(i),a;if(s===n)return p(i),e;s=s.sibling}throw Error(u(188))}if(t.return!==n.return)t=i,n=s;else{for(var f=!1,v=i.child;v;){if(v===t){f=!0,t=i,n=s;break}if(v===n){f=!0,n=i,t=s;break}v=v.sibling}if(!f){for(v=s.child;v;){if(v===t){f=!0,t=s,n=i;break}if(v===n){f=!0,n=s,t=i;break}v=v.sibling}if(!f)throw Error(u(189))}}if(t.alternate!==n)throw Error(u(190))}if(t.tag!==3)throw Error(u(188));return t.stateNode.current===t?a:e}function b(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a;for(a=a.child;a!==null;){if(e=b(a),e!==null)return e;a=a.sibling}return null}var j=Object.assign,M=Symbol.for("react.element"),T=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),P=Symbol.for("react.strict_mode"),N=Symbol.for("react.profiler"),V=Symbol.for("react.consumer"),U=Symbol.for("react.context"),F=Symbol.for("react.forward_ref"),z=Symbol.for("react.suspense"),D=Symbol.for("react.suspense_list"),W=Symbol.for("react.memo"),I=Symbol.for("react.lazy"),ya=Symbol.for("react.activity"),pa=Symbol.for("react.memo_cache_sentinel"),J=Symbol.iterator;function ea(a){return a===null||typeof a!="object"?null:(a=J&&a[J]||a["@@iterator"],typeof a=="function"?a:null)}var Ca=Symbol.for("react.client.reference");function xa(a){if(a==null)return null;if(typeof a=="function")return a.$$typeof===Ca?null:a.displayName||a.name||null;if(typeof a=="string")return a;switch(a){case H:return"Fragment";case N:return"Profiler";case P:return"StrictMode";case z:return"Suspense";case D:return"SuspenseList";case ya:return"Activity"}if(typeof a=="object")switch(a.$$typeof){case C:return"Portal";case U:return a.displayName||"Context";case V:return(a._context.displayName||"Context")+".Consumer";case F:var e=a.render;return a=a.displayName,a||(a=e.displayName||e.name||"",a=a!==""?"ForwardRef("+a+")":"ForwardRef"),a;case W:return e=a.displayName||null,e!==null?e:xa(a.type)||"Memo";case I:e=a._payload,a=a._init;try{return xa(a(e))}catch{}}return null}var ra=Array.isArray,L=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,na={pending:!1,data:null,method:null,action:null},oa=[],da=-1;function A(a){return{current:a}}function O(a){0>da||(a.current=oa[da],oa[da]=null,da--)}function X(a,e){da++,oa[da]=a.current,a.current=e}var R=A(null),$=A(null),sa=A(null),fa=A(null);function Ja(a,e){switch(X(sa,e),X($,a),X(R,null),e.nodeType){case 9:case 11:a=(a=e.documentElement)&&(a=a.namespaceURI)?g2(a):0;break;default:if(a=e.tagName,e=e.namespaceURI)e=g2(e),a=p2(e,a);else switch(a){case"svg":a=1;break;case"math":a=2;break;default:a=0}}O(R),X(R,a)}function Da(){O(R),O($),O(sa)}function be(a){a.memoizedState!==null&&X(fa,a);var e=R.current,t=p2(e,a.type);e!==t&&(X($,a),X(R,t))}function ee(a){$.current===a&&(O(R),O($)),fa.current===a&&(O(fa),zi._currentValue=na)}var We,Hl;function $e(a){if(We===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);We=e&&e[1]||"",Hl=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+We+a+Hl}var Yn=!1;function Ll(a,e){if(!a||Yn)return"";Yn=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var q=function(){throw Error()};if(Object.defineProperty(q.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(q,[])}catch(G){var E=G}Reflect.construct(a,[],q)}else{try{q.call()}catch(G){E=G}a.call(q.prototype)}}else{try{throw Error()}catch(G){E=G}(q=a())&&typeof q.catch=="function"&&q.catch(function(){})}}catch(G){if(G&&E&&typeof G.stack=="string")return[G.stack,E.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=n.DetermineComponentFrameRoot(),f=s[0],v=s[1];if(f&&v){var S=f.split(`
`),K=v.split(`
`);for(i=n=0;n<S.length&&!S[n].includes("DetermineComponentFrameRoot");)n++;for(;i<K.length&&!K[i].includes("DetermineComponentFrameRoot");)i++;if(n===S.length||i===K.length)for(n=S.length-1,i=K.length-1;1<=n&&0<=i&&S[n]!==K[i];)i--;for(;1<=n&&0<=i;n--,i--)if(S[n]!==K[i]){if(n!==1||i!==1)do if(n--,i--,0>i||S[n]!==K[i]){var _=`
`+S[n].replace(" at new "," at ");return a.displayName&&_.includes("<anonymous>")&&(_=_.replace("<anonymous>",a.displayName)),_}while(1<=n&&0<=i);break}}}finally{Yn=!1,Error.prepareStackTrace=t}return(t=a?a.displayName||a.name:"")?$e(t):""}function Gu(a,e){switch(a.tag){case 26:case 27:case 5:return $e(a.type);case 16:return $e("Lazy");case 13:return a.child!==e&&e!==null?$e("Suspense Fallback"):$e("Suspense");case 19:return $e("SuspenseList");case 0:case 15:return Ll(a.type,!1);case 11:return Ll(a.type.render,!1);case 1:return Ll(a.type,!0);case 31:return $e("Activity");default:return""}}function Fi(a){try{var e="",t=null;do e+=Gu(a,t),t=a,a=a.return;while(a);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var ht=Object.prototype.hasOwnProperty,dt=r.unstable_scheduleCallback,Jn=r.unstable_cancelCallback,_l=r.unstable_shouldYield,Hu=r.unstable_requestPaint,fe=r.unstable_now,Yl=r.unstable_getCurrentPriorityLevel,Ii=r.unstable_ImmediatePriority,Z=r.unstable_UserBlockingPriority,ha=r.unstable_NormalPriority,Ba=r.unstable_LowPriority,ye=r.unstable_IdlePriority,Lu=r.log,Jl=r.unstable_setDisableYieldValue,Fe=null,ke=null;function Pt(a){if(typeof Lu=="function"&&Jl(a),ke&&typeof ke.setStrictMode=="function")try{ke.setStrictMode(Fe,a)}catch{}}var Ce=Math.clz32?Math.clz32:Df,kf=Math.log,Cf=Math.LN2;function Df(a){return a>>>=0,a===0?32:31-(kf(a)/Cf|0)|0}var ar=256,er=262144,tr=4194304;function gn(a){var e=a&42;if(e!==0)return e;switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return a&261888;case 262144:case 524288:case 1048576:case 2097152:return a&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return a&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return a}}function nr(a,e,t){var n=a.pendingLanes;if(n===0)return 0;var i=0,s=a.suspendedLanes,f=a.pingedLanes;a=a.warmLanes;var v=n&134217727;return v!==0?(n=v&~s,n!==0?i=gn(n):(f&=v,f!==0?i=gn(f):t||(t=v&~a,t!==0&&(i=gn(t))))):(v=n&~s,v!==0?i=gn(v):f!==0?i=gn(f):t||(t=n&~a,t!==0&&(i=gn(t)))),i===0?0:e!==0&&e!==i&&(e&s)===0&&(s=i&-i,t=e&-e,s>=t||s===32&&(t&4194048)!==0)?e:i}function ql(a,e){return(a.pendingLanes&~(a.suspendedLanes&~a.pingedLanes)&e)===0}function Bf(a,e){switch(a){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wc(){var a=tr;return tr<<=1,(tr&62914560)===0&&(tr=4194304),a}function _u(a){for(var e=[],t=0;31>t;t++)e.push(a);return e}function Vl(a,e){a.pendingLanes|=e,e!==268435456&&(a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0)}function Kf(a,e,t,n,i,s){var f=a.pendingLanes;a.pendingLanes=t,a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0,a.expiredLanes&=t,a.entangledLanes&=t,a.errorRecoveryDisabledLanes&=t,a.shellSuspendCounter=0;var v=a.entanglements,S=a.expirationTimes,K=a.hiddenUpdates;for(t=f&~t;0<t;){var _=31-Ce(t),q=1<<_;v[_]=0,S[_]=-1;var E=K[_];if(E!==null)for(K[_]=null,_=0;_<E.length;_++){var G=E[_];G!==null&&(G.lane&=-536870913)}t&=~q}n!==0&&$c(a,n,0),s!==0&&i===0&&a.tag!==0&&(a.suspendedLanes|=s&~(f&~e))}function $c(a,e,t){a.pendingLanes|=e,a.suspendedLanes&=~e;var n=31-Ce(e);a.entangledLanes|=e,a.entanglements[n]=a.entanglements[n]|1073741824|t&261930}function Fc(a,e){var t=a.entangledLanes|=e;for(a=a.entanglements;t;){var n=31-Ce(t),i=1<<n;i&e|a[n]&e&&(a[n]|=e),t&=~i}}function Ic(a,e){var t=e&-e;return t=(t&42)!==0?1:Yu(t),(t&(a.suspendedLanes|e))!==0?0:t}function Yu(a){switch(a){case 2:a=1;break;case 8:a=4;break;case 32:a=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:a=128;break;case 268435456:a=134217728;break;default:a=0}return a}function Ju(a){return a&=-a,2<a?8<a?(a&134217727)!==0?32:268435456:8:2}function ah(){var a=Q.p;return a!==0?a:(a=window.event,a===void 0?32:G2(a.type))}function eh(a,e){var t=Q.p;try{return Q.p=a,e()}finally{Q.p=t}}var Ot=Math.random().toString(36).slice(2),ue="__reactFiber$"+Ot,je="__reactProps$"+Ot,qn="__reactContainer$"+Ot,qu="__reactEvents$"+Ot,zf="__reactListeners$"+Ot,wf="__reactHandles$"+Ot,th="__reactResources$"+Ot,Zl="__reactMarker$"+Ot;function Vu(a){delete a[ue],delete a[je],delete a[qu],delete a[zf],delete a[wf]}function Vn(a){var e=a[ue];if(e)return e;for(var t=a.parentNode;t;){if(e=t[qn]||t[ue]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(a=A2(a);a!==null;){if(t=a[ue])return t;a=A2(a)}return e}a=t,t=a.parentNode}return null}function Zn(a){if(a=a[ue]||a[qn]){var e=a.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return a}return null}function Xl(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a.stateNode;throw Error(u(33))}function Xn(a){var e=a[th];return e||(e=a[th]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function le(a){a[Zl]=!0}var nh=new Set,lh={};function pn(a,e){Qn(a,e),Qn(a+"Capture",e)}function Qn(a,e){for(lh[a]=e,a=0;a<e.length;a++)nh.add(e[a])}var Ef=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ih={},rh={};function Rf(a){return ht.call(rh,a)?!0:ht.call(ih,a)?!1:Ef.test(a)?rh[a]=!0:(ih[a]=!0,!1)}function lr(a,e,t){if(Rf(e))if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":a.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){a.removeAttribute(e);return}}a.setAttribute(e,""+t)}}function ir(a,e,t){if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(e);return}a.setAttribute(e,""+t)}}function ft(a,e,t,n){if(n===null)a.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(t);return}a.setAttributeNS(e,t,""+n)}}function Pe(a){switch(typeof a){case"bigint":case"boolean":case"number":case"string":case"undefined":return a;case"object":return a;default:return""}}function uh(a){var e=a.type;return(a=a.nodeName)&&a.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Uf(a,e,t){var n=Object.getOwnPropertyDescriptor(a.constructor.prototype,e);if(!a.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(a,e,{configurable:!0,get:function(){return i.call(this)},set:function(f){t=""+f,s.call(this,f)}}),Object.defineProperty(a,e,{enumerable:n.enumerable}),{getValue:function(){return t},setValue:function(f){t=""+f},stopTracking:function(){a._valueTracker=null,delete a[e]}}}}function Zu(a){if(!a._valueTracker){var e=uh(a)?"checked":"value";a._valueTracker=Uf(a,e,""+a[e])}}function sh(a){if(!a)return!1;var e=a._valueTracker;if(!e)return!0;var t=e.getValue(),n="";return a&&(n=uh(a)?a.checked?"true":"false":a.value),a=n,a!==t?(e.setValue(a),!0):!1}function rr(a){if(a=a||(typeof document<"u"?document:void 0),typeof a>"u")return null;try{return a.activeElement||a.body}catch{return a.body}}var Pf=/[\n"\\]/g;function Oe(a){return a.replace(Pf,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Xu(a,e,t,n,i,s,f,v){a.name="",f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?a.type=f:a.removeAttribute("type"),e!=null?f==="number"?(e===0&&a.value===""||a.value!=e)&&(a.value=""+Pe(e)):a.value!==""+Pe(e)&&(a.value=""+Pe(e)):f!=="submit"&&f!=="reset"||a.removeAttribute("value"),e!=null?Qu(a,f,Pe(e)):t!=null?Qu(a,f,Pe(t)):n!=null&&a.removeAttribute("value"),i==null&&s!=null&&(a.defaultChecked=!!s),i!=null&&(a.checked=i&&typeof i!="function"&&typeof i!="symbol"),v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?a.name=""+Pe(v):a.removeAttribute("name")}function oh(a,e,t,n,i,s,f,v){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(a.type=s),e!=null||t!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){Zu(a);return}t=t!=null?""+Pe(t):"",e=e!=null?""+Pe(e):t,v||e===a.value||(a.value=e),a.defaultValue=e}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,a.checked=v?a.checked:!!n,a.defaultChecked=!!n,f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(a.name=f),Zu(a)}function Qu(a,e,t){e==="number"&&rr(a.ownerDocument)===a||a.defaultValue===""+t||(a.defaultValue=""+t)}function Wn(a,e,t,n){if(a=a.options,e){e={};for(var i=0;i<t.length;i++)e["$"+t[i]]=!0;for(t=0;t<a.length;t++)i=e.hasOwnProperty("$"+a[t].value),a[t].selected!==i&&(a[t].selected=i),i&&n&&(a[t].defaultSelected=!0)}else{for(t=""+Pe(t),e=null,i=0;i<a.length;i++){if(a[i].value===t){a[i].selected=!0,n&&(a[i].defaultSelected=!0);return}e!==null||a[i].disabled||(e=a[i])}e!==null&&(e.selected=!0)}}function ch(a,e,t){if(e!=null&&(e=""+Pe(e),e!==a.value&&(a.value=e),t==null)){a.defaultValue!==e&&(a.defaultValue=e);return}a.defaultValue=t!=null?""+Pe(t):""}function hh(a,e,t,n){if(e==null){if(n!=null){if(t!=null)throw Error(u(92));if(ra(n)){if(1<n.length)throw Error(u(93));n=n[0]}t=n}t==null&&(t=""),e=t}t=Pe(e),a.defaultValue=t,n=a.textContent,n===t&&n!==""&&n!==null&&(a.value=n),Zu(a)}function $n(a,e){if(e){var t=a.firstChild;if(t&&t===a.lastChild&&t.nodeType===3){t.nodeValue=e;return}}a.textContent=e}var Of=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function dh(a,e,t){var n=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?n?a.setProperty(e,""):e==="float"?a.cssFloat="":a[e]="":n?a.setProperty(e,t):typeof t!="number"||t===0||Of.has(e)?e==="float"?a.cssFloat=t:a[e]=(""+t).trim():a[e]=t+"px"}function fh(a,e,t){if(e!=null&&typeof e!="object")throw Error(u(62));if(a=a.style,t!=null){for(var n in t)!t.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?a.setProperty(n,""):n==="float"?a.cssFloat="":a[n]="");for(var i in e)n=e[i],e.hasOwnProperty(i)&&t[i]!==n&&dh(a,i,n)}else for(var s in e)e.hasOwnProperty(s)&&dh(a,s,e[s])}function Wu(a){if(a.indexOf("-")===-1)return!1;switch(a){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gf=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Hf=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ur(a){return Hf.test(""+a)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":a}function mt(){}var $u=null;function Fu(a){return a=a.target||a.srcElement||window,a.correspondingUseElement&&(a=a.correspondingUseElement),a.nodeType===3?a.parentNode:a}var Fn=null,In=null;function mh(a){var e=Zn(a);if(e&&(a=e.stateNode)){var t=a[je]||null;a:switch(a=e.stateNode,e.type){case"input":if(Xu(a,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=a;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Oe(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var n=t[e];if(n!==a&&n.form===a.form){var i=n[je]||null;if(!i)throw Error(u(90));Xu(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<t.length;e++)n=t[e],n.form===a.form&&sh(n)}break a;case"textarea":ch(a,t.value,t.defaultValue);break a;case"select":e=t.value,e!=null&&Wn(a,!!t.multiple,e,!1)}}}var Iu=!1;function gh(a,e,t){if(Iu)return a(e,t);Iu=!0;try{var n=a(e);return n}finally{if(Iu=!1,(Fn!==null||In!==null)&&(Xr(),Fn&&(e=Fn,a=In,In=Fn=null,mh(e),a)))for(e=0;e<a.length;e++)mh(a[e])}}function Ql(a,e){var t=a.stateNode;if(t===null)return null;var n=t[je]||null;if(n===null)return null;t=n[e];a:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(a=a.type,n=!(a==="button"||a==="input"||a==="select"||a==="textarea")),a=!n;break a;default:a=!1}if(a)return null;if(t&&typeof t!="function")throw Error(u(231,e,typeof t));return t}var gt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),as=!1;if(gt)try{var Wl={};Object.defineProperty(Wl,"passive",{get:function(){as=!0}}),window.addEventListener("test",Wl,Wl),window.removeEventListener("test",Wl,Wl)}catch{as=!1}var Gt=null,es=null,sr=null;function ph(){if(sr)return sr;var a,e=es,t=e.length,n,i="value"in Gt?Gt.value:Gt.textContent,s=i.length;for(a=0;a<t&&e[a]===i[a];a++);var f=t-a;for(n=1;n<=f&&e[t-n]===i[s-n];n++);return sr=i.slice(a,1<n?1-n:void 0)}function or(a){var e=a.keyCode;return"charCode"in a?(a=a.charCode,a===0&&e===13&&(a=13)):a=e,a===10&&(a=13),32<=a||a===13?a:0}function cr(){return!0}function yh(){return!1}function Me(a){function e(t,n,i,s,f){this._reactName=t,this._targetInst=i,this.type=n,this.nativeEvent=s,this.target=f,this.currentTarget=null;for(var v in a)a.hasOwnProperty(v)&&(t=a[v],this[v]=t?t(s):s[v]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?cr:yh,this.isPropagationStopped=yh,this}return j(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=cr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=cr)},persist:function(){},isPersistent:cr}),e}var yn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hr=Me(yn),$l=j({},yn,{view:0,detail:0}),Lf=Me($l),ts,ns,Fl,dr=j({},$l,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:is,button:0,buttons:0,relatedTarget:function(a){return a.relatedTarget===void 0?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){return"movementX"in a?a.movementX:(a!==Fl&&(Fl&&a.type==="mousemove"?(ts=a.screenX-Fl.screenX,ns=a.screenY-Fl.screenY):ns=ts=0,Fl=a),ts)},movementY:function(a){return"movementY"in a?a.movementY:ns}}),vh=Me(dr),_f=j({},dr,{dataTransfer:0}),Yf=Me(_f),Jf=j({},$l,{relatedTarget:0}),ls=Me(Jf),qf=j({},yn,{animationName:0,elapsedTime:0,pseudoElement:0}),Vf=Me(qf),Zf=j({},yn,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),Xf=Me(Zf),Qf=j({},yn,{data:0}),bh=Me(Qf),Wf={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$f={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ff={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function If(a){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(a):(a=Ff[a])?!!e[a]:!1}function is(){return If}var am=j({},$l,{key:function(a){if(a.key){var e=Wf[a.key]||a.key;if(e!=="Unidentified")return e}return a.type==="keypress"?(a=or(a),a===13?"Enter":String.fromCharCode(a)):a.type==="keydown"||a.type==="keyup"?$f[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:is,charCode:function(a){return a.type==="keypress"?or(a):0},keyCode:function(a){return a.type==="keydown"||a.type==="keyup"?a.keyCode:0},which:function(a){return a.type==="keypress"?or(a):a.type==="keydown"||a.type==="keyup"?a.keyCode:0}}),em=Me(am),tm=j({},dr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),jh=Me(tm),nm=j({},$l,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:is}),lm=Me(nm),im=j({},yn,{propertyName:0,elapsedTime:0,pseudoElement:0}),rm=Me(im),um=j({},dr,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),sm=Me(um),om=j({},yn,{newState:0,oldState:0}),cm=Me(om),hm=[9,13,27,32],rs=gt&&"CompositionEvent"in window,Il=null;gt&&"documentMode"in document&&(Il=document.documentMode);var dm=gt&&"TextEvent"in window&&!Il,Mh=gt&&(!rs||Il&&8<Il&&11>=Il),Sh=" ",Ah=!1;function xh(a,e){switch(a){case"keyup":return hm.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nh(a){return a=a.detail,typeof a=="object"&&"data"in a?a.data:null}var al=!1;function fm(a,e){switch(a){case"compositionend":return Nh(e);case"keypress":return e.which!==32?null:(Ah=!0,Sh);case"textInput":return a=e.data,a===Sh&&Ah?null:a;default:return null}}function mm(a,e){if(al)return a==="compositionend"||!rs&&xh(a,e)?(a=ph(),sr=es=Gt=null,al=!1,a):null;switch(a){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Mh&&e.locale!=="ko"?null:e.data;default:return null}}var gm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Th(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e==="input"?!!gm[a.type]:e==="textarea"}function kh(a,e,t,n){Fn?In?In.push(n):In=[n]:Fn=n,e=eu(e,"onChange"),0<e.length&&(t=new hr("onChange","change",null,t,n),a.push({event:t,listeners:e}))}var ai=null,ei=null;function pm(a){o2(a,0)}function fr(a){var e=Xl(a);if(sh(e))return a}function Ch(a,e){if(a==="change")return e}var Dh=!1;if(gt){var us;if(gt){var ss="oninput"in document;if(!ss){var Bh=document.createElement("div");Bh.setAttribute("oninput","return;"),ss=typeof Bh.oninput=="function"}us=ss}else us=!1;Dh=us&&(!document.documentMode||9<document.documentMode)}function Kh(){ai&&(ai.detachEvent("onpropertychange",zh),ei=ai=null)}function zh(a){if(a.propertyName==="value"&&fr(ei)){var e=[];kh(e,ei,a,Fu(a)),gh(pm,e)}}function ym(a,e,t){a==="focusin"?(Kh(),ai=e,ei=t,ai.attachEvent("onpropertychange",zh)):a==="focusout"&&Kh()}function vm(a){if(a==="selectionchange"||a==="keyup"||a==="keydown")return fr(ei)}function bm(a,e){if(a==="click")return fr(e)}function jm(a,e){if(a==="input"||a==="change")return fr(e)}function Mm(a,e){return a===e&&(a!==0||1/a===1/e)||a!==a&&e!==e}var De=typeof Object.is=="function"?Object.is:Mm;function ti(a,e){if(De(a,e))return!0;if(typeof a!="object"||a===null||typeof e!="object"||e===null)return!1;var t=Object.keys(a),n=Object.keys(e);if(t.length!==n.length)return!1;for(n=0;n<t.length;n++){var i=t[n];if(!ht.call(e,i)||!De(a[i],e[i]))return!1}return!0}function wh(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function Eh(a,e){var t=wh(a);a=0;for(var n;t;){if(t.nodeType===3){if(n=a+t.textContent.length,a<=e&&n>=e)return{node:t,offset:e-a};a=n}a:{for(;t;){if(t.nextSibling){t=t.nextSibling;break a}t=t.parentNode}t=void 0}t=wh(t)}}function Rh(a,e){return a&&e?a===e?!0:a&&a.nodeType===3?!1:e&&e.nodeType===3?Rh(a,e.parentNode):"contains"in a?a.contains(e):a.compareDocumentPosition?!!(a.compareDocumentPosition(e)&16):!1:!1}function Uh(a){a=a!=null&&a.ownerDocument!=null&&a.ownerDocument.defaultView!=null?a.ownerDocument.defaultView:window;for(var e=rr(a.document);e instanceof a.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)a=e.contentWindow;else break;e=rr(a.document)}return e}function os(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e&&(e==="input"&&(a.type==="text"||a.type==="search"||a.type==="tel"||a.type==="url"||a.type==="password")||e==="textarea"||a.contentEditable==="true")}var Sm=gt&&"documentMode"in document&&11>=document.documentMode,el=null,cs=null,ni=null,hs=!1;function Ph(a,e,t){var n=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;hs||el==null||el!==rr(n)||(n=el,"selectionStart"in n&&os(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),ni&&ti(ni,n)||(ni=n,n=eu(cs,"onSelect"),0<n.length&&(e=new hr("onSelect","select",null,e,t),a.push({event:e,listeners:n}),e.target=el)))}function vn(a,e){var t={};return t[a.toLowerCase()]=e.toLowerCase(),t["Webkit"+a]="webkit"+e,t["Moz"+a]="moz"+e,t}var tl={animationend:vn("Animation","AnimationEnd"),animationiteration:vn("Animation","AnimationIteration"),animationstart:vn("Animation","AnimationStart"),transitionrun:vn("Transition","TransitionRun"),transitionstart:vn("Transition","TransitionStart"),transitioncancel:vn("Transition","TransitionCancel"),transitionend:vn("Transition","TransitionEnd")},ds={},Oh={};gt&&(Oh=document.createElement("div").style,"AnimationEvent"in window||(delete tl.animationend.animation,delete tl.animationiteration.animation,delete tl.animationstart.animation),"TransitionEvent"in window||delete tl.transitionend.transition);function bn(a){if(ds[a])return ds[a];if(!tl[a])return a;var e=tl[a],t;for(t in e)if(e.hasOwnProperty(t)&&t in Oh)return ds[a]=e[t];return a}var Gh=bn("animationend"),Hh=bn("animationiteration"),Lh=bn("animationstart"),Am=bn("transitionrun"),xm=bn("transitionstart"),Nm=bn("transitioncancel"),_h=bn("transitionend"),Yh=new Map,fs="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");fs.push("scrollEnd");function Ie(a,e){Yh.set(a,e),pn(e,[a])}var mr=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)},Ge=[],nl=0,ms=0;function gr(){for(var a=nl,e=ms=nl=0;e<a;){var t=Ge[e];Ge[e++]=null;var n=Ge[e];Ge[e++]=null;var i=Ge[e];Ge[e++]=null;var s=Ge[e];if(Ge[e++]=null,n!==null&&i!==null){var f=n.pending;f===null?i.next=i:(i.next=f.next,f.next=i),n.pending=i}s!==0&&Jh(t,i,s)}}function pr(a,e,t,n){Ge[nl++]=a,Ge[nl++]=e,Ge[nl++]=t,Ge[nl++]=n,ms|=n,a.lanes|=n,a=a.alternate,a!==null&&(a.lanes|=n)}function gs(a,e,t,n){return pr(a,e,t,n),yr(a)}function jn(a,e){return pr(a,null,null,e),yr(a)}function Jh(a,e,t){a.lanes|=t;var n=a.alternate;n!==null&&(n.lanes|=t);for(var i=!1,s=a.return;s!==null;)s.childLanes|=t,n=s.alternate,n!==null&&(n.childLanes|=t),s.tag===22&&(a=s.stateNode,a===null||a._visibility&1||(i=!0)),a=s,s=s.return;return a.tag===3?(s=a.stateNode,i&&e!==null&&(i=31-Ce(t),a=s.hiddenUpdates,n=a[i],n===null?a[i]=[e]:n.push(e),e.lane=t|536870912),s):null}function yr(a){if(50<Ni)throw Ni=0,No=null,Error(u(185));for(var e=a.return;e!==null;)a=e,e=a.return;return a.tag===3?a.stateNode:null}var ll={};function Tm(a,e,t,n){this.tag=a,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Be(a,e,t,n){return new Tm(a,e,t,n)}function ps(a){return a=a.prototype,!(!a||!a.isReactComponent)}function pt(a,e){var t=a.alternate;return t===null?(t=Be(a.tag,e,a.key,a.mode),t.elementType=a.elementType,t.type=a.type,t.stateNode=a.stateNode,t.alternate=a,a.alternate=t):(t.pendingProps=e,t.type=a.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=a.flags&65011712,t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=a.sibling,t.index=a.index,t.ref=a.ref,t.refCleanup=a.refCleanup,t}function qh(a,e){a.flags&=65011714;var t=a.alternate;return t===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,a.type=t.type,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a}function vr(a,e,t,n,i,s){var f=0;if(n=a,typeof a=="function")ps(a)&&(f=1);else if(typeof a=="string")f=K0(a,t,R.current)?26:a==="html"||a==="head"||a==="body"?27:5;else a:switch(a){case ya:return a=Be(31,t,e,i),a.elementType=ya,a.lanes=s,a;case H:return Mn(t.children,i,s,e);case P:f=8,i|=24;break;case N:return a=Be(12,t,e,i|2),a.elementType=N,a.lanes=s,a;case z:return a=Be(13,t,e,i),a.elementType=z,a.lanes=s,a;case D:return a=Be(19,t,e,i),a.elementType=D,a.lanes=s,a;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case U:f=10;break a;case V:f=9;break a;case F:f=11;break a;case W:f=14;break a;case I:f=16,n=null;break a}f=29,t=Error(u(130,a===null?"null":typeof a,"")),n=null}return e=Be(f,t,e,i),e.elementType=a,e.type=n,e.lanes=s,e}function Mn(a,e,t,n){return a=Be(7,a,n,e),a.lanes=t,a}function ys(a,e,t){return a=Be(6,a,null,e),a.lanes=t,a}function Vh(a){var e=Be(18,null,null,0);return e.stateNode=a,e}function vs(a,e,t){return e=Be(4,a.children!==null?a.children:[],a.key,e),e.lanes=t,e.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation},e}var Zh=new WeakMap;function He(a,e){if(typeof a=="object"&&a!==null){var t=Zh.get(a);return t!==void 0?t:(e={value:a,source:e,stack:Fi(e)},Zh.set(a,e),e)}return{value:a,source:e,stack:Fi(e)}}var il=[],rl=0,br=null,li=0,Le=[],_e=0,Ht=null,lt=1,it="";function yt(a,e){il[rl++]=li,il[rl++]=br,br=a,li=e}function Xh(a,e,t){Le[_e++]=lt,Le[_e++]=it,Le[_e++]=Ht,Ht=a;var n=lt;a=it;var i=32-Ce(n)-1;n&=~(1<<i),t+=1;var s=32-Ce(e)+i;if(30<s){var f=i-i%5;s=(n&(1<<f)-1).toString(32),n>>=f,i-=f,lt=1<<32-Ce(e)+i|t<<i|n,it=s+a}else lt=1<<s|t<<i|n,it=a}function bs(a){a.return!==null&&(yt(a,1),Xh(a,1,0))}function js(a){for(;a===br;)br=il[--rl],il[rl]=null,li=il[--rl],il[rl]=null;for(;a===Ht;)Ht=Le[--_e],Le[_e]=null,it=Le[--_e],Le[_e]=null,lt=Le[--_e],Le[_e]=null}function Qh(a,e){Le[_e++]=lt,Le[_e++]=it,Le[_e++]=Ht,lt=e.id,it=e.overflow,Ht=a}var se=null,Ga=null,Aa=!1,Lt=null,Ye=!1,Ms=Error(u(519));function _t(a){var e=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ii(He(e,a)),Ms}function Wh(a){var e=a.stateNode,t=a.type,n=a.memoizedProps;switch(e[ue]=a,e[je]=n,t){case"dialog":ja("cancel",e),ja("close",e);break;case"iframe":case"object":case"embed":ja("load",e);break;case"video":case"audio":for(t=0;t<ki.length;t++)ja(ki[t],e);break;case"source":ja("error",e);break;case"img":case"image":case"link":ja("error",e),ja("load",e);break;case"details":ja("toggle",e);break;case"input":ja("invalid",e),oh(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":ja("invalid",e);break;case"textarea":ja("invalid",e),hh(e,n.value,n.defaultValue,n.children)}t=n.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||n.suppressHydrationWarning===!0||f2(e.textContent,t)?(n.popover!=null&&(ja("beforetoggle",e),ja("toggle",e)),n.onScroll!=null&&ja("scroll",e),n.onScrollEnd!=null&&ja("scrollend",e),n.onClick!=null&&(e.onclick=mt),e=!0):e=!1,e||_t(a,!0)}function $h(a){for(se=a.return;se;)switch(se.tag){case 5:case 31:case 13:Ye=!1;return;case 27:case 3:Ye=!0;return;default:se=se.return}}function ul(a){if(a!==se)return!1;if(!Aa)return $h(a),Aa=!0,!1;var e=a.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=a.type,t=!(t!=="form"&&t!=="button")||Ho(a.type,a.memoizedProps)),t=!t),t&&Ga&&_t(a),$h(a),e===13){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(u(317));Ga=S2(a)}else if(e===31){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(u(317));Ga=S2(a)}else e===27?(e=Ga,tn(a.type)?(a=qo,qo=null,Ga=a):Ga=e):Ga=se?qe(a.stateNode.nextSibling):null;return!0}function Sn(){Ga=se=null,Aa=!1}function Ss(){var a=Lt;return a!==null&&(Ne===null?Ne=a:Ne.push.apply(Ne,a),Lt=null),a}function ii(a){Lt===null?Lt=[a]:Lt.push(a)}var As=A(null),An=null,vt=null;function Yt(a,e,t){X(As,e._currentValue),e._currentValue=t}function bt(a){a._currentValue=As.current,O(As)}function xs(a,e,t){for(;a!==null;){var n=a.alternate;if((a.childLanes&e)!==e?(a.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),a===t)break;a=a.return}}function Ns(a,e,t,n){var i=a.child;for(i!==null&&(i.return=a);i!==null;){var s=i.dependencies;if(s!==null){var f=i.child;s=s.firstContext;a:for(;s!==null;){var v=s;s=i;for(var S=0;S<e.length;S++)if(v.context===e[S]){s.lanes|=t,v=s.alternate,v!==null&&(v.lanes|=t),xs(s.return,t,a),n||(f=null);break a}s=v.next}}else if(i.tag===18){if(f=i.return,f===null)throw Error(u(341));f.lanes|=t,s=f.alternate,s!==null&&(s.lanes|=t),xs(f,t,a),f=null}else f=i.child;if(f!==null)f.return=i;else for(f=i;f!==null;){if(f===a){f=null;break}if(i=f.sibling,i!==null){i.return=f.return,f=i;break}f=f.return}i=f}}function sl(a,e,t,n){a=null;for(var i=e,s=!1;i!==null;){if(!s){if((i.flags&524288)!==0)s=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var f=i.alternate;if(f===null)throw Error(u(387));if(f=f.memoizedProps,f!==null){var v=i.type;De(i.pendingProps.value,f.value)||(a!==null?a.push(v):a=[v])}}else if(i===fa.current){if(f=i.alternate,f===null)throw Error(u(387));f.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(a!==null?a.push(zi):a=[zi])}i=i.return}a!==null&&Ns(e,a,t,n),e.flags|=262144}function jr(a){for(a=a.firstContext;a!==null;){if(!De(a.context._currentValue,a.memoizedValue))return!0;a=a.next}return!1}function xn(a){An=a,vt=null,a=a.dependencies,a!==null&&(a.firstContext=null)}function oe(a){return Fh(An,a)}function Mr(a,e){return An===null&&xn(a),Fh(a,e)}function Fh(a,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},vt===null){if(a===null)throw Error(u(308));vt=e,a.dependencies={lanes:0,firstContext:e},a.flags|=524288}else vt=vt.next=e;return t}var km=typeof AbortController<"u"?AbortController:function(){var a=[],e=this.signal={aborted:!1,addEventListener:function(t,n){a.push(n)}};this.abort=function(){e.aborted=!0,a.forEach(function(t){return t()})}},Cm=r.unstable_scheduleCallback,Dm=r.unstable_NormalPriority,$a={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ts(){return{controller:new km,data:new Map,refCount:0}}function ri(a){a.refCount--,a.refCount===0&&Cm(Dm,function(){a.controller.abort()})}var ui=null,ks=0,ol=0,cl=null;function Bm(a,e){if(ui===null){var t=ui=[];ks=0,ol=Ko(),cl={status:"pending",value:void 0,then:function(n){t.push(n)}}}return ks++,e.then(Ih,Ih),e}function Ih(){if(--ks===0&&ui!==null){cl!==null&&(cl.status="fulfilled");var a=ui;ui=null,ol=0,cl=null;for(var e=0;e<a.length;e++)(0,a[e])()}}function Km(a,e){var t=[],n={status:"pending",value:null,reason:null,then:function(i){t.push(i)}};return a.then(function(){n.status="fulfilled",n.value=e;for(var i=0;i<t.length;i++)(0,t[i])(e)},function(i){for(n.status="rejected",n.reason=i,i=0;i<t.length;i++)(0,t[i])(void 0)}),n}var ad=L.S;L.S=function(a,e){P1=fe(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Bm(a,e),ad!==null&&ad(a,e)};var Nn=A(null);function Cs(){var a=Nn.current;return a!==null?a:Ua.pooledCache}function Sr(a,e){e===null?X(Nn,Nn.current):X(Nn,e.pool)}function ed(){var a=Cs();return a===null?null:{parent:$a._currentValue,pool:a}}var hl=Error(u(460)),Ds=Error(u(474)),Ar=Error(u(542)),xr={then:function(){}};function td(a){return a=a.status,a==="fulfilled"||a==="rejected"}function nd(a,e,t){switch(t=a[t],t===void 0?a.push(e):t!==e&&(e.then(mt,mt),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,id(a),a;default:if(typeof e.status=="string")e.then(mt,mt);else{if(a=Ua,a!==null&&100<a.shellSuspendCounter)throw Error(u(482));a=e,a.status="pending",a.then(function(n){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=n}},function(n){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,id(a),a}throw kn=e,hl}}function Tn(a){try{var e=a._init;return e(a._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(kn=t,hl):t}}var kn=null;function ld(){if(kn===null)throw Error(u(459));var a=kn;return kn=null,a}function id(a){if(a===hl||a===Ar)throw Error(u(483))}var dl=null,si=0;function Nr(a){var e=si;return si+=1,dl===null&&(dl=[]),nd(dl,a,e)}function oi(a,e){e=e.props.ref,a.ref=e!==void 0?e:null}function Tr(a,e){throw e.$$typeof===M?Error(u(525)):(a=Object.prototype.toString.call(e),Error(u(31,a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)))}function rd(a){function e(k,x){if(a){var B=k.deletions;B===null?(k.deletions=[x],k.flags|=16):B.push(x)}}function t(k,x){if(!a)return null;for(;x!==null;)e(k,x),x=x.sibling;return null}function n(k){for(var x=new Map;k!==null;)k.key!==null?x.set(k.key,k):x.set(k.index,k),k=k.sibling;return x}function i(k,x){return k=pt(k,x),k.index=0,k.sibling=null,k}function s(k,x,B){return k.index=B,a?(B=k.alternate,B!==null?(B=B.index,B<x?(k.flags|=67108866,x):B):(k.flags|=67108866,x)):(k.flags|=1048576,x)}function f(k){return a&&k.alternate===null&&(k.flags|=67108866),k}function v(k,x,B,Y){return x===null||x.tag!==6?(x=ys(B,k.mode,Y),x.return=k,x):(x=i(x,B),x.return=k,x)}function S(k,x,B,Y){var ia=B.type;return ia===H?_(k,x,B.props.children,Y,B.key):x!==null&&(x.elementType===ia||typeof ia=="object"&&ia!==null&&ia.$$typeof===I&&Tn(ia)===x.type)?(x=i(x,B.props),oi(x,B),x.return=k,x):(x=vr(B.type,B.key,B.props,null,k.mode,Y),oi(x,B),x.return=k,x)}function K(k,x,B,Y){return x===null||x.tag!==4||x.stateNode.containerInfo!==B.containerInfo||x.stateNode.implementation!==B.implementation?(x=vs(B,k.mode,Y),x.return=k,x):(x=i(x,B.children||[]),x.return=k,x)}function _(k,x,B,Y,ia){return x===null||x.tag!==7?(x=Mn(B,k.mode,Y,ia),x.return=k,x):(x=i(x,B),x.return=k,x)}function q(k,x,B){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return x=ys(""+x,k.mode,B),x.return=k,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case T:return B=vr(x.type,x.key,x.props,null,k.mode,B),oi(B,x),B.return=k,B;case C:return x=vs(x,k.mode,B),x.return=k,x;case I:return x=Tn(x),q(k,x,B)}if(ra(x)||ea(x))return x=Mn(x,k.mode,B,null),x.return=k,x;if(typeof x.then=="function")return q(k,Nr(x),B);if(x.$$typeof===U)return q(k,Mr(k,x),B);Tr(k,x)}return null}function E(k,x,B,Y){var ia=x!==null?x.key:null;if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return ia!==null?null:v(k,x,""+B,Y);if(typeof B=="object"&&B!==null){switch(B.$$typeof){case T:return B.key===ia?S(k,x,B,Y):null;case C:return B.key===ia?K(k,x,B,Y):null;case I:return B=Tn(B),E(k,x,B,Y)}if(ra(B)||ea(B))return ia!==null?null:_(k,x,B,Y,null);if(typeof B.then=="function")return E(k,x,Nr(B),Y);if(B.$$typeof===U)return E(k,x,Mr(k,B),Y);Tr(k,B)}return null}function G(k,x,B,Y,ia){if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return k=k.get(B)||null,v(x,k,""+Y,ia);if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case T:return k=k.get(Y.key===null?B:Y.key)||null,S(x,k,Y,ia);case C:return k=k.get(Y.key===null?B:Y.key)||null,K(x,k,Y,ia);case I:return Y=Tn(Y),G(k,x,B,Y,ia)}if(ra(Y)||ea(Y))return k=k.get(B)||null,_(x,k,Y,ia,null);if(typeof Y.then=="function")return G(k,x,B,Nr(Y),ia);if(Y.$$typeof===U)return G(k,x,B,Mr(x,Y),ia);Tr(x,Y)}return null}function aa(k,x,B,Y){for(var ia=null,Na=null,ta=x,ga=x=0,Sa=null;ta!==null&&ga<B.length;ga++){ta.index>ga?(Sa=ta,ta=null):Sa=ta.sibling;var Ta=E(k,ta,B[ga],Y);if(Ta===null){ta===null&&(ta=Sa);break}a&&ta&&Ta.alternate===null&&e(k,ta),x=s(Ta,x,ga),Na===null?ia=Ta:Na.sibling=Ta,Na=Ta,ta=Sa}if(ga===B.length)return t(k,ta),Aa&&yt(k,ga),ia;if(ta===null){for(;ga<B.length;ga++)ta=q(k,B[ga],Y),ta!==null&&(x=s(ta,x,ga),Na===null?ia=ta:Na.sibling=ta,Na=ta);return Aa&&yt(k,ga),ia}for(ta=n(ta);ga<B.length;ga++)Sa=G(ta,k,ga,B[ga],Y),Sa!==null&&(a&&Sa.alternate!==null&&ta.delete(Sa.key===null?ga:Sa.key),x=s(Sa,x,ga),Na===null?ia=Sa:Na.sibling=Sa,Na=Sa);return a&&ta.forEach(function(sn){return e(k,sn)}),Aa&&yt(k,ga),ia}function ua(k,x,B,Y){if(B==null)throw Error(u(151));for(var ia=null,Na=null,ta=x,ga=x=0,Sa=null,Ta=B.next();ta!==null&&!Ta.done;ga++,Ta=B.next()){ta.index>ga?(Sa=ta,ta=null):Sa=ta.sibling;var sn=E(k,ta,Ta.value,Y);if(sn===null){ta===null&&(ta=Sa);break}a&&ta&&sn.alternate===null&&e(k,ta),x=s(sn,x,ga),Na===null?ia=sn:Na.sibling=sn,Na=sn,ta=Sa}if(Ta.done)return t(k,ta),Aa&&yt(k,ga),ia;if(ta===null){for(;!Ta.done;ga++,Ta=B.next())Ta=q(k,Ta.value,Y),Ta!==null&&(x=s(Ta,x,ga),Na===null?ia=Ta:Na.sibling=Ta,Na=Ta);return Aa&&yt(k,ga),ia}for(ta=n(ta);!Ta.done;ga++,Ta=B.next())Ta=G(ta,k,ga,Ta.value,Y),Ta!==null&&(a&&Ta.alternate!==null&&ta.delete(Ta.key===null?ga:Ta.key),x=s(Ta,x,ga),Na===null?ia=Ta:Na.sibling=Ta,Na=Ta);return a&&ta.forEach(function(_0){return e(k,_0)}),Aa&&yt(k,ga),ia}function Ra(k,x,B,Y){if(typeof B=="object"&&B!==null&&B.type===H&&B.key===null&&(B=B.props.children),typeof B=="object"&&B!==null){switch(B.$$typeof){case T:a:{for(var ia=B.key;x!==null;){if(x.key===ia){if(ia=B.type,ia===H){if(x.tag===7){t(k,x.sibling),Y=i(x,B.props.children),Y.return=k,k=Y;break a}}else if(x.elementType===ia||typeof ia=="object"&&ia!==null&&ia.$$typeof===I&&Tn(ia)===x.type){t(k,x.sibling),Y=i(x,B.props),oi(Y,B),Y.return=k,k=Y;break a}t(k,x);break}else e(k,x);x=x.sibling}B.type===H?(Y=Mn(B.props.children,k.mode,Y,B.key),Y.return=k,k=Y):(Y=vr(B.type,B.key,B.props,null,k.mode,Y),oi(Y,B),Y.return=k,k=Y)}return f(k);case C:a:{for(ia=B.key;x!==null;){if(x.key===ia)if(x.tag===4&&x.stateNode.containerInfo===B.containerInfo&&x.stateNode.implementation===B.implementation){t(k,x.sibling),Y=i(x,B.children||[]),Y.return=k,k=Y;break a}else{t(k,x);break}else e(k,x);x=x.sibling}Y=vs(B,k.mode,Y),Y.return=k,k=Y}return f(k);case I:return B=Tn(B),Ra(k,x,B,Y)}if(ra(B))return aa(k,x,B,Y);if(ea(B)){if(ia=ea(B),typeof ia!="function")throw Error(u(150));return B=ia.call(B),ua(k,x,B,Y)}if(typeof B.then=="function")return Ra(k,x,Nr(B),Y);if(B.$$typeof===U)return Ra(k,x,Mr(k,B),Y);Tr(k,B)}return typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint"?(B=""+B,x!==null&&x.tag===6?(t(k,x.sibling),Y=i(x,B),Y.return=k,k=Y):(t(k,x),Y=ys(B,k.mode,Y),Y.return=k,k=Y),f(k)):t(k,x)}return function(k,x,B,Y){try{si=0;var ia=Ra(k,x,B,Y);return dl=null,ia}catch(ta){if(ta===hl||ta===Ar)throw ta;var Na=Be(29,ta,null,k.mode);return Na.lanes=Y,Na.return=k,Na}}}var Cn=rd(!0),ud=rd(!1),Jt=!1;function Bs(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ks(a,e){a=a.updateQueue,e.updateQueue===a&&(e.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,callbacks:null})}function qt(a){return{lane:a,tag:0,payload:null,callback:null,next:null}}function Vt(a,e,t){var n=a.updateQueue;if(n===null)return null;if(n=n.shared,(ka&2)!==0){var i=n.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),n.pending=e,e=yr(a),Jh(a,null,t),e}return pr(a,n,e,t),yr(a)}function ci(a,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var n=e.lanes;n&=a.pendingLanes,t|=n,e.lanes=t,Fc(a,t)}}function zs(a,e){var t=a.updateQueue,n=a.alternate;if(n!==null&&(n=n.updateQueue,t===n)){var i=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var f={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};s===null?i=s=f:s=s.next=f,t=t.next}while(t!==null);s===null?i=s=e:s=s.next=e}else i=s=e;t={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:n.shared,callbacks:n.callbacks},a.updateQueue=t;return}a=t.lastBaseUpdate,a===null?t.firstBaseUpdate=e:a.next=e,t.lastBaseUpdate=e}var ws=!1;function hi(){if(ws){var a=cl;if(a!==null)throw a}}function di(a,e,t,n){ws=!1;var i=a.updateQueue;Jt=!1;var s=i.firstBaseUpdate,f=i.lastBaseUpdate,v=i.shared.pending;if(v!==null){i.shared.pending=null;var S=v,K=S.next;S.next=null,f===null?s=K:f.next=K,f=S;var _=a.alternate;_!==null&&(_=_.updateQueue,v=_.lastBaseUpdate,v!==f&&(v===null?_.firstBaseUpdate=K:v.next=K,_.lastBaseUpdate=S))}if(s!==null){var q=i.baseState;f=0,_=K=S=null,v=s;do{var E=v.lane&-536870913,G=E!==v.lane;if(G?(Ma&E)===E:(n&E)===E){E!==0&&E===ol&&(ws=!0),_!==null&&(_=_.next={lane:0,tag:v.tag,payload:v.payload,callback:null,next:null});a:{var aa=a,ua=v;E=e;var Ra=t;switch(ua.tag){case 1:if(aa=ua.payload,typeof aa=="function"){q=aa.call(Ra,q,E);break a}q=aa;break a;case 3:aa.flags=aa.flags&-65537|128;case 0:if(aa=ua.payload,E=typeof aa=="function"?aa.call(Ra,q,E):aa,E==null)break a;q=j({},q,E);break a;case 2:Jt=!0}}E=v.callback,E!==null&&(a.flags|=64,G&&(a.flags|=8192),G=i.callbacks,G===null?i.callbacks=[E]:G.push(E))}else G={lane:E,tag:v.tag,payload:v.payload,callback:v.callback,next:null},_===null?(K=_=G,S=q):_=_.next=G,f|=E;if(v=v.next,v===null){if(v=i.shared.pending,v===null)break;G=v,v=G.next,G.next=null,i.lastBaseUpdate=G,i.shared.pending=null}}while(!0);_===null&&(S=q),i.baseState=S,i.firstBaseUpdate=K,i.lastBaseUpdate=_,s===null&&(i.shared.lanes=0),$t|=f,a.lanes=f,a.memoizedState=q}}function sd(a,e){if(typeof a!="function")throw Error(u(191,a));a.call(e)}function od(a,e){var t=a.callbacks;if(t!==null)for(a.callbacks=null,a=0;a<t.length;a++)sd(t[a],e)}var fl=A(null),kr=A(0);function cd(a,e){a=Ct,X(kr,a),X(fl,e),Ct=a|e.baseLanes}function Es(){X(kr,Ct),X(fl,fl.current)}function Rs(){Ct=kr.current,O(fl),O(kr)}var Ke=A(null),Je=null;function Zt(a){var e=a.alternate;X(Za,Za.current&1),X(Ke,a),Je===null&&(e===null||fl.current!==null||e.memoizedState!==null)&&(Je=a)}function Us(a){X(Za,Za.current),X(Ke,a),Je===null&&(Je=a)}function hd(a){a.tag===22?(X(Za,Za.current),X(Ke,a),Je===null&&(Je=a)):Xt()}function Xt(){X(Za,Za.current),X(Ke,Ke.current)}function ze(a){O(Ke),Je===a&&(Je=null),O(Za)}var Za=A(0);function Cr(a){for(var e=a;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Yo(t)||Jo(t)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var jt=0,ma=null,wa=null,Fa=null,Dr=!1,ml=!1,Dn=!1,Br=0,fi=0,gl=null,zm=0;function qa(){throw Error(u(321))}function Ps(a,e){if(e===null)return!1;for(var t=0;t<e.length&&t<a.length;t++)if(!De(a[t],e[t]))return!1;return!0}function Os(a,e,t,n,i,s){return jt=s,ma=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,L.H=a===null||a.memoizedState===null?Xd:Is,Dn=!1,s=t(n,i),Dn=!1,ml&&(s=fd(e,t,n,i)),dd(a),s}function dd(a){L.H=pi;var e=wa!==null&&wa.next!==null;if(jt=0,Fa=wa=ma=null,Dr=!1,fi=0,gl=null,e)throw Error(u(300));a===null||Ia||(a=a.dependencies,a!==null&&jr(a)&&(Ia=!0))}function fd(a,e,t,n){ma=a;var i=0;do{if(ml&&(gl=null),fi=0,ml=!1,25<=i)throw Error(u(301));if(i+=1,Fa=wa=null,a.updateQueue!=null){var s=a.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}L.H=Qd,s=e(t,n)}while(ml);return s}function wm(){var a=L.H,e=a.useState()[0];return e=typeof e.then=="function"?mi(e):e,a=a.useState()[0],(wa!==null?wa.memoizedState:null)!==a&&(ma.flags|=1024),e}function Gs(){var a=Br!==0;return Br=0,a}function Hs(a,e,t){e.updateQueue=a.updateQueue,e.flags&=-2053,a.lanes&=~t}function Ls(a){if(Dr){for(a=a.memoizedState;a!==null;){var e=a.queue;e!==null&&(e.pending=null),a=a.next}Dr=!1}jt=0,Fa=wa=ma=null,ml=!1,fi=Br=0,gl=null}function ve(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Fa===null?ma.memoizedState=Fa=a:Fa=Fa.next=a,Fa}function Xa(){if(wa===null){var a=ma.alternate;a=a!==null?a.memoizedState:null}else a=wa.next;var e=Fa===null?ma.memoizedState:Fa.next;if(e!==null)Fa=e,wa=a;else{if(a===null)throw ma.alternate===null?Error(u(467)):Error(u(310));wa=a,a={memoizedState:wa.memoizedState,baseState:wa.baseState,baseQueue:wa.baseQueue,queue:wa.queue,next:null},Fa===null?ma.memoizedState=Fa=a:Fa=Fa.next=a}return Fa}function Kr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function mi(a){var e=fi;return fi+=1,gl===null&&(gl=[]),a=nd(gl,a,e),e=ma,(Fa===null?e.memoizedState:Fa.next)===null&&(e=e.alternate,L.H=e===null||e.memoizedState===null?Xd:Is),a}function zr(a){if(a!==null&&typeof a=="object"){if(typeof a.then=="function")return mi(a);if(a.$$typeof===U)return oe(a)}throw Error(u(438,String(a)))}function _s(a){var e=null,t=ma.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var n=ma.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=Kr(),ma.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(a),n=0;n<a;n++)t[n]=pa;return e.index++,t}function Mt(a,e){return typeof e=="function"?e(a):e}function wr(a){var e=Xa();return Ys(e,wa,a)}function Ys(a,e,t){var n=a.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=t;var i=a.baseQueue,s=n.pending;if(s!==null){if(i!==null){var f=i.next;i.next=s.next,s.next=f}e.baseQueue=i=s,n.pending=null}if(s=a.baseState,i===null)a.memoizedState=s;else{e=i.next;var v=f=null,S=null,K=e,_=!1;do{var q=K.lane&-536870913;if(q!==K.lane?(Ma&q)===q:(jt&q)===q){var E=K.revertLane;if(E===0)S!==null&&(S=S.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),q===ol&&(_=!0);else if((jt&E)===E){K=K.next,E===ol&&(_=!0);continue}else q={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},S===null?(v=S=q,f=s):S=S.next=q,ma.lanes|=E,$t|=E;q=K.action,Dn&&t(s,q),s=K.hasEagerState?K.eagerState:t(s,q)}else E={lane:q,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},S===null?(v=S=E,f=s):S=S.next=E,ma.lanes|=q,$t|=q;K=K.next}while(K!==null&&K!==e);if(S===null?f=s:S.next=v,!De(s,a.memoizedState)&&(Ia=!0,_&&(t=cl,t!==null)))throw t;a.memoizedState=s,a.baseState=f,a.baseQueue=S,n.lastRenderedState=s}return i===null&&(n.lanes=0),[a.memoizedState,n.dispatch]}function Js(a){var e=Xa(),t=e.queue;if(t===null)throw Error(u(311));t.lastRenderedReducer=a;var n=t.dispatch,i=t.pending,s=e.memoizedState;if(i!==null){t.pending=null;var f=i=i.next;do s=a(s,f.action),f=f.next;while(f!==i);De(s,e.memoizedState)||(Ia=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,n]}function md(a,e,t){var n=ma,i=Xa(),s=Aa;if(s){if(t===void 0)throw Error(u(407));t=t()}else t=e();var f=!De((wa||i).memoizedState,t);if(f&&(i.memoizedState=t,Ia=!0),i=i.queue,Zs(yd.bind(null,n,i,a),[a]),i.getSnapshot!==e||f||Fa!==null&&Fa.memoizedState.tag&1){if(n.flags|=2048,pl(9,{destroy:void 0},pd.bind(null,n,i,t,e),null),Ua===null)throw Error(u(349));s||(jt&127)!==0||gd(n,e,t)}return t}function gd(a,e,t){a.flags|=16384,a={getSnapshot:e,value:t},e=ma.updateQueue,e===null?(e=Kr(),ma.updateQueue=e,e.stores=[a]):(t=e.stores,t===null?e.stores=[a]:t.push(a))}function pd(a,e,t,n){e.value=t,e.getSnapshot=n,vd(e)&&bd(a)}function yd(a,e,t){return t(function(){vd(e)&&bd(a)})}function vd(a){var e=a.getSnapshot;a=a.value;try{var t=e();return!De(a,t)}catch{return!0}}function bd(a){var e=jn(a,2);e!==null&&Te(e,a,2)}function qs(a){var e=ve();if(typeof a=="function"){var t=a;if(a=t(),Dn){Pt(!0);try{t()}finally{Pt(!1)}}}return e.memoizedState=e.baseState=a,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mt,lastRenderedState:a},e}function jd(a,e,t,n){return a.baseState=t,Ys(a,wa,typeof n=="function"?n:Mt)}function Em(a,e,t,n,i){if(Ur(a))throw Error(u(485));if(a=e.action,a!==null){var s={payload:i,action:a,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(f){s.listeners.push(f)}};L.T!==null?t(!0):s.isTransition=!1,n(s),t=e.pending,t===null?(s.next=e.pending=s,Md(e,s)):(s.next=t.next,e.pending=t.next=s)}}function Md(a,e){var t=e.action,n=e.payload,i=a.state;if(e.isTransition){var s=L.T,f={};L.T=f;try{var v=t(i,n),S=L.S;S!==null&&S(f,v),Sd(a,e,v)}catch(K){Vs(a,e,K)}finally{s!==null&&f.types!==null&&(s.types=f.types),L.T=s}}else try{s=t(i,n),Sd(a,e,s)}catch(K){Vs(a,e,K)}}function Sd(a,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(n){Ad(a,e,n)},function(n){return Vs(a,e,n)}):Ad(a,e,t)}function Ad(a,e,t){e.status="fulfilled",e.value=t,xd(e),a.state=t,e=a.pending,e!==null&&(t=e.next,t===e?a.pending=null:(t=t.next,e.next=t,Md(a,t)))}function Vs(a,e,t){var n=a.pending;if(a.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=t,xd(e),e=e.next;while(e!==n)}a.action=null}function xd(a){a=a.listeners;for(var e=0;e<a.length;e++)(0,a[e])()}function Nd(a,e){return e}function Td(a,e){if(Aa){var t=Ua.formState;if(t!==null){a:{var n=ma;if(Aa){if(Ga){e:{for(var i=Ga,s=Ye;i.nodeType!==8;){if(!s){i=null;break e}if(i=qe(i.nextSibling),i===null){i=null;break e}}s=i.data,i=s==="F!"||s==="F"?i:null}if(i){Ga=qe(i.nextSibling),n=i.data==="F!";break a}}_t(n)}n=!1}n&&(e=t[0])}}return t=ve(),t.memoizedState=t.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Nd,lastRenderedState:e},t.queue=n,t=qd.bind(null,ma,n),n.dispatch=t,n=qs(!1),s=Fs.bind(null,ma,!1,n.queue),n=ve(),i={state:e,dispatch:null,action:a,pending:null},n.queue=i,t=Em.bind(null,ma,i,s,t),i.dispatch=t,n.memoizedState=a,[e,t,!1]}function kd(a){var e=Xa();return Cd(e,wa,a)}function Cd(a,e,t){if(e=Ys(a,e,Nd)[0],a=wr(Mt)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=mi(e)}catch(f){throw f===hl?Ar:f}else n=e;e=Xa();var i=e.queue,s=i.dispatch;return t!==e.memoizedState&&(ma.flags|=2048,pl(9,{destroy:void 0},Rm.bind(null,i,t),null)),[n,s,a]}function Rm(a,e){a.action=e}function Dd(a){var e=Xa(),t=wa;if(t!==null)return Cd(e,t,a);Xa(),e=e.memoizedState,t=Xa();var n=t.queue.dispatch;return t.memoizedState=a,[e,n,!1]}function pl(a,e,t,n){return a={tag:a,create:t,deps:n,inst:e,next:null},e=ma.updateQueue,e===null&&(e=Kr(),ma.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=a.next=a:(n=t.next,t.next=a,a.next=n,e.lastEffect=a),a}function Bd(){return Xa().memoizedState}function Er(a,e,t,n){var i=ve();ma.flags|=a,i.memoizedState=pl(1|e,{destroy:void 0},t,n===void 0?null:n)}function Rr(a,e,t,n){var i=Xa();n=n===void 0?null:n;var s=i.memoizedState.inst;wa!==null&&n!==null&&Ps(n,wa.memoizedState.deps)?i.memoizedState=pl(e,s,t,n):(ma.flags|=a,i.memoizedState=pl(1|e,s,t,n))}function Kd(a,e){Er(8390656,8,a,e)}function Zs(a,e){Rr(2048,8,a,e)}function Um(a){ma.flags|=4;var e=ma.updateQueue;if(e===null)e=Kr(),ma.updateQueue=e,e.events=[a];else{var t=e.events;t===null?e.events=[a]:t.push(a)}}function zd(a){var e=Xa().memoizedState;return Um({ref:e,nextImpl:a}),function(){if((ka&2)!==0)throw Error(u(440));return e.impl.apply(void 0,arguments)}}function wd(a,e){return Rr(4,2,a,e)}function Ed(a,e){return Rr(4,4,a,e)}function Rd(a,e){if(typeof e=="function"){a=a();var t=e(a);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return a=a(),e.current=a,function(){e.current=null}}function Ud(a,e,t){t=t!=null?t.concat([a]):null,Rr(4,4,Rd.bind(null,e,a),t)}function Xs(){}function Pd(a,e){var t=Xa();e=e===void 0?null:e;var n=t.memoizedState;return e!==null&&Ps(e,n[1])?n[0]:(t.memoizedState=[a,e],a)}function Od(a,e){var t=Xa();e=e===void 0?null:e;var n=t.memoizedState;if(e!==null&&Ps(e,n[1]))return n[0];if(n=a(),Dn){Pt(!0);try{a()}finally{Pt(!1)}}return t.memoizedState=[n,e],n}function Qs(a,e,t){return t===void 0||(jt&1073741824)!==0&&(Ma&261930)===0?a.memoizedState=e:(a.memoizedState=t,a=G1(),ma.lanes|=a,$t|=a,t)}function Gd(a,e,t,n){return De(t,e)?t:fl.current!==null?(a=Qs(a,t,n),De(a,e)||(Ia=!0),a):(jt&42)===0||(jt&1073741824)!==0&&(Ma&261930)===0?(Ia=!0,a.memoizedState=t):(a=G1(),ma.lanes|=a,$t|=a,e)}function Hd(a,e,t,n,i){var s=Q.p;Q.p=s!==0&&8>s?s:8;var f=L.T,v={};L.T=v,Fs(a,!1,e,t);try{var S=i(),K=L.S;if(K!==null&&K(v,S),S!==null&&typeof S=="object"&&typeof S.then=="function"){var _=Km(S,n);gi(a,e,_,Re(a))}else gi(a,e,n,Re(a))}catch(q){gi(a,e,{then:function(){},status:"rejected",reason:q},Re())}finally{Q.p=s,f!==null&&v.types!==null&&(f.types=v.types),L.T=f}}function Pm(){}function Ws(a,e,t,n){if(a.tag!==5)throw Error(u(476));var i=Ld(a).queue;Hd(a,i,e,na,t===null?Pm:function(){return _d(a),t(n)})}function Ld(a){var e=a.memoizedState;if(e!==null)return e;e={memoizedState:na,baseState:na,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mt,lastRenderedState:na},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mt,lastRenderedState:t},next:null},a.memoizedState=e,a=a.alternate,a!==null&&(a.memoizedState=e),e}function _d(a){var e=Ld(a);e.next===null&&(e=a.alternate.memoizedState),gi(a,e.next.queue,{},Re())}function $s(){return oe(zi)}function Yd(){return Xa().memoizedState}function Jd(){return Xa().memoizedState}function Om(a){for(var e=a.return;e!==null;){switch(e.tag){case 24:case 3:var t=Re();a=qt(t);var n=Vt(e,a,t);n!==null&&(Te(n,e,t),ci(n,e,t)),e={cache:Ts()},a.payload=e;return}e=e.return}}function Gm(a,e,t){var n=Re();t={lane:n,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Ur(a)?Vd(e,t):(t=gs(a,e,t,n),t!==null&&(Te(t,a,n),Zd(t,e,n)))}function qd(a,e,t){var n=Re();gi(a,e,t,n)}function gi(a,e,t,n){var i={lane:n,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ur(a))Vd(e,i);else{var s=a.alternate;if(a.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var f=e.lastRenderedState,v=s(f,t);if(i.hasEagerState=!0,i.eagerState=v,De(v,f))return pr(a,e,i,0),Ua===null&&gr(),!1}catch{}if(t=gs(a,e,i,n),t!==null)return Te(t,a,n),Zd(t,e,n),!0}return!1}function Fs(a,e,t,n){if(n={lane:2,revertLane:Ko(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Ur(a)){if(e)throw Error(u(479))}else e=gs(a,t,n,2),e!==null&&Te(e,a,2)}function Ur(a){var e=a.alternate;return a===ma||e!==null&&e===ma}function Vd(a,e){ml=Dr=!0;var t=a.pending;t===null?e.next=e:(e.next=t.next,t.next=e),a.pending=e}function Zd(a,e,t){if((t&4194048)!==0){var n=e.lanes;n&=a.pendingLanes,t|=n,e.lanes=t,Fc(a,t)}}var pi={readContext:oe,use:zr,useCallback:qa,useContext:qa,useEffect:qa,useImperativeHandle:qa,useLayoutEffect:qa,useInsertionEffect:qa,useMemo:qa,useReducer:qa,useRef:qa,useState:qa,useDebugValue:qa,useDeferredValue:qa,useTransition:qa,useSyncExternalStore:qa,useId:qa,useHostTransitionStatus:qa,useFormState:qa,useActionState:qa,useOptimistic:qa,useMemoCache:qa,useCacheRefresh:qa};pi.useEffectEvent=qa;var Xd={readContext:oe,use:zr,useCallback:function(a,e){return ve().memoizedState=[a,e===void 0?null:e],a},useContext:oe,useEffect:Kd,useImperativeHandle:function(a,e,t){t=t!=null?t.concat([a]):null,Er(4194308,4,Rd.bind(null,e,a),t)},useLayoutEffect:function(a,e){return Er(4194308,4,a,e)},useInsertionEffect:function(a,e){Er(4,2,a,e)},useMemo:function(a,e){var t=ve();e=e===void 0?null:e;var n=a();if(Dn){Pt(!0);try{a()}finally{Pt(!1)}}return t.memoizedState=[n,e],n},useReducer:function(a,e,t){var n=ve();if(t!==void 0){var i=t(e);if(Dn){Pt(!0);try{t(e)}finally{Pt(!1)}}}else i=e;return n.memoizedState=n.baseState=i,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:i},n.queue=a,a=a.dispatch=Gm.bind(null,ma,a),[n.memoizedState,a]},useRef:function(a){var e=ve();return a={current:a},e.memoizedState=a},useState:function(a){a=qs(a);var e=a.queue,t=qd.bind(null,ma,e);return e.dispatch=t,[a.memoizedState,t]},useDebugValue:Xs,useDeferredValue:function(a,e){var t=ve();return Qs(t,a,e)},useTransition:function(){var a=qs(!1);return a=Hd.bind(null,ma,a.queue,!0,!1),ve().memoizedState=a,[!1,a]},useSyncExternalStore:function(a,e,t){var n=ma,i=ve();if(Aa){if(t===void 0)throw Error(u(407));t=t()}else{if(t=e(),Ua===null)throw Error(u(349));(Ma&127)!==0||gd(n,e,t)}i.memoizedState=t;var s={value:t,getSnapshot:e};return i.queue=s,Kd(yd.bind(null,n,s,a),[a]),n.flags|=2048,pl(9,{destroy:void 0},pd.bind(null,n,s,t,e),null),t},useId:function(){var a=ve(),e=Ua.identifierPrefix;if(Aa){var t=it,n=lt;t=(n&~(1<<32-Ce(n)-1)).toString(32)+t,e="_"+e+"R_"+t,t=Br++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=zm++,e="_"+e+"r_"+t.toString(32)+"_";return a.memoizedState=e},useHostTransitionStatus:$s,useFormState:Td,useActionState:Td,useOptimistic:function(a){var e=ve();e.memoizedState=e.baseState=a;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=Fs.bind(null,ma,!0,t),t.dispatch=e,[a,e]},useMemoCache:_s,useCacheRefresh:function(){return ve().memoizedState=Om.bind(null,ma)},useEffectEvent:function(a){var e=ve(),t={impl:a};return e.memoizedState=t,function(){if((ka&2)!==0)throw Error(u(440));return t.impl.apply(void 0,arguments)}}},Is={readContext:oe,use:zr,useCallback:Pd,useContext:oe,useEffect:Zs,useImperativeHandle:Ud,useInsertionEffect:wd,useLayoutEffect:Ed,useMemo:Od,useReducer:wr,useRef:Bd,useState:function(){return wr(Mt)},useDebugValue:Xs,useDeferredValue:function(a,e){var t=Xa();return Gd(t,wa.memoizedState,a,e)},useTransition:function(){var a=wr(Mt)[0],e=Xa().memoizedState;return[typeof a=="boolean"?a:mi(a),e]},useSyncExternalStore:md,useId:Yd,useHostTransitionStatus:$s,useFormState:kd,useActionState:kd,useOptimistic:function(a,e){var t=Xa();return jd(t,wa,a,e)},useMemoCache:_s,useCacheRefresh:Jd};Is.useEffectEvent=zd;var Qd={readContext:oe,use:zr,useCallback:Pd,useContext:oe,useEffect:Zs,useImperativeHandle:Ud,useInsertionEffect:wd,useLayoutEffect:Ed,useMemo:Od,useReducer:Js,useRef:Bd,useState:function(){return Js(Mt)},useDebugValue:Xs,useDeferredValue:function(a,e){var t=Xa();return wa===null?Qs(t,a,e):Gd(t,wa.memoizedState,a,e)},useTransition:function(){var a=Js(Mt)[0],e=Xa().memoizedState;return[typeof a=="boolean"?a:mi(a),e]},useSyncExternalStore:md,useId:Yd,useHostTransitionStatus:$s,useFormState:Dd,useActionState:Dd,useOptimistic:function(a,e){var t=Xa();return wa!==null?jd(t,wa,a,e):(t.baseState=a,[a,t.queue.dispatch])},useMemoCache:_s,useCacheRefresh:Jd};Qd.useEffectEvent=zd;function ao(a,e,t,n){e=a.memoizedState,t=t(n,e),t=t==null?e:j({},e,t),a.memoizedState=t,a.lanes===0&&(a.updateQueue.baseState=t)}var eo={enqueueSetState:function(a,e,t){a=a._reactInternals;var n=Re(),i=qt(n);i.payload=e,t!=null&&(i.callback=t),e=Vt(a,i,n),e!==null&&(Te(e,a,n),ci(e,a,n))},enqueueReplaceState:function(a,e,t){a=a._reactInternals;var n=Re(),i=qt(n);i.tag=1,i.payload=e,t!=null&&(i.callback=t),e=Vt(a,i,n),e!==null&&(Te(e,a,n),ci(e,a,n))},enqueueForceUpdate:function(a,e){a=a._reactInternals;var t=Re(),n=qt(t);n.tag=2,e!=null&&(n.callback=e),e=Vt(a,n,t),e!==null&&(Te(e,a,t),ci(e,a,t))}};function Wd(a,e,t,n,i,s,f){return a=a.stateNode,typeof a.shouldComponentUpdate=="function"?a.shouldComponentUpdate(n,s,f):e.prototype&&e.prototype.isPureReactComponent?!ti(t,n)||!ti(i,s):!0}function $d(a,e,t,n){a=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,n),e.state!==a&&eo.enqueueReplaceState(e,e.state,null)}function Bn(a,e){var t=e;if("ref"in e){t={};for(var n in e)n!=="ref"&&(t[n]=e[n])}if(a=a.defaultProps){t===e&&(t=j({},t));for(var i in a)t[i]===void 0&&(t[i]=a[i])}return t}function Fd(a){mr(a)}function Id(a){console.error(a)}function a1(a){mr(a)}function Pr(a,e){try{var t=a.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function e1(a,e,t){try{var n=a.onCaughtError;n(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function to(a,e,t){return t=qt(t),t.tag=3,t.payload={element:null},t.callback=function(){Pr(a,e)},t}function t1(a){return a=qt(a),a.tag=3,a}function n1(a,e,t,n){var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var s=n.value;a.payload=function(){return i(s)},a.callback=function(){e1(e,t,n)}}var f=t.stateNode;f!==null&&typeof f.componentDidCatch=="function"&&(a.callback=function(){e1(e,t,n),typeof i!="function"&&(Ft===null?Ft=new Set([this]):Ft.add(this));var v=n.stack;this.componentDidCatch(n.value,{componentStack:v!==null?v:""})})}function Hm(a,e,t,n,i){if(t.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=t.alternate,e!==null&&sl(e,t,i,!0),t=Ke.current,t!==null){switch(t.tag){case 31:case 13:return Je===null?Qr():t.alternate===null&&Va===0&&(Va=3),t.flags&=-257,t.flags|=65536,t.lanes=i,n===xr?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([n]):e.add(n),Co(a,n,i)),!1;case 22:return t.flags|=65536,n===xr?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([n]):t.add(n)),Co(a,n,i)),!1}throw Error(u(435,t.tag))}return Co(a,n,i),Qr(),!1}if(Aa)return e=Ke.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,n!==Ms&&(a=Error(u(422),{cause:n}),ii(He(a,t)))):(n!==Ms&&(e=Error(u(423),{cause:n}),ii(He(e,t))),a=a.current.alternate,a.flags|=65536,i&=-i,a.lanes|=i,n=He(n,t),i=to(a.stateNode,n,i),zs(a,i),Va!==4&&(Va=2)),!1;var s=Error(u(520),{cause:n});if(s=He(s,t),xi===null?xi=[s]:xi.push(s),Va!==4&&(Va=2),e===null)return!0;n=He(n,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,a=i&-i,t.lanes|=a,a=to(t.stateNode,n,a),zs(t,a),!1;case 1:if(e=t.type,s=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Ft===null||!Ft.has(s))))return t.flags|=65536,i&=-i,t.lanes|=i,i=t1(i),n1(i,a,t,n),zs(t,i),!1}t=t.return}while(t!==null);return!1}var no=Error(u(461)),Ia=!1;function ce(a,e,t,n){e.child=a===null?ud(e,null,t,n):Cn(e,a.child,t,n)}function l1(a,e,t,n,i){t=t.render;var s=e.ref;if("ref"in n){var f={};for(var v in n)v!=="ref"&&(f[v]=n[v])}else f=n;return xn(e),n=Os(a,e,t,f,s,i),v=Gs(),a!==null&&!Ia?(Hs(a,e,i),St(a,e,i)):(Aa&&v&&bs(e),e.flags|=1,ce(a,e,n,i),e.child)}function i1(a,e,t,n,i){if(a===null){var s=t.type;return typeof s=="function"&&!ps(s)&&s.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=s,r1(a,e,s,n,i)):(a=vr(t.type,null,n,e,e.mode,i),a.ref=e.ref,a.return=e,e.child=a)}if(s=a.child,!ho(a,i)){var f=s.memoizedProps;if(t=t.compare,t=t!==null?t:ti,t(f,n)&&a.ref===e.ref)return St(a,e,i)}return e.flags|=1,a=pt(s,n),a.ref=e.ref,a.return=e,e.child=a}function r1(a,e,t,n,i){if(a!==null){var s=a.memoizedProps;if(ti(s,n)&&a.ref===e.ref)if(Ia=!1,e.pendingProps=n=s,ho(a,i))(a.flags&131072)!==0&&(Ia=!0);else return e.lanes=a.lanes,St(a,e,i)}return lo(a,e,t,n,i)}function u1(a,e,t,n){var i=n.children,s=a!==null?a.memoizedState:null;if(a===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(s=s!==null?s.baseLanes|t:t,a!==null){for(n=e.child=a.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~s}else n=0,e.child=null;return s1(a,e,s,t,n)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},a!==null&&Sr(e,s!==null?s.cachePool:null),s!==null?cd(e,s):Es(),hd(e);else return n=e.lanes=536870912,s1(a,e,s!==null?s.baseLanes|t:t,t,n)}else s!==null?(Sr(e,s.cachePool),cd(e,s),Xt(),e.memoizedState=null):(a!==null&&Sr(e,null),Es(),Xt());return ce(a,e,i,t),e.child}function yi(a,e){return a!==null&&a.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function s1(a,e,t,n,i){var s=Cs();return s=s===null?null:{parent:$a._currentValue,pool:s},e.memoizedState={baseLanes:t,cachePool:s},a!==null&&Sr(e,null),Es(),hd(e),a!==null&&sl(a,e,n,!0),e.childLanes=i,null}function Or(a,e){return e=Hr({mode:e.mode,children:e.children},a.mode),e.ref=a.ref,a.child=e,e.return=a,e}function o1(a,e,t){return Cn(e,a.child,null,t),a=Or(e,e.pendingProps),a.flags|=2,ze(e),e.memoizedState=null,a}function Lm(a,e,t){var n=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,a===null){if(Aa){if(n.mode==="hidden")return a=Or(e,n),e.lanes=536870912,yi(null,a);if(Us(e),(a=Ga)?(a=M2(a,Ye),a=a!==null&&a.data==="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:Ht!==null?{id:lt,overflow:it}:null,retryLane:536870912,hydrationErrors:null},t=Vh(a),t.return=e,e.child=t,se=e,Ga=null)):a=null,a===null)throw _t(e);return e.lanes=536870912,null}return Or(e,n)}var s=a.memoizedState;if(s!==null){var f=s.dehydrated;if(Us(e),i)if(e.flags&256)e.flags&=-257,e=o1(a,e,t);else if(e.memoizedState!==null)e.child=a.child,e.flags|=128,e=null;else throw Error(u(558));else if(Ia||sl(a,e,t,!1),i=(t&a.childLanes)!==0,Ia||i){if(n=Ua,n!==null&&(f=Ic(n,t),f!==0&&f!==s.retryLane))throw s.retryLane=f,jn(a,f),Te(n,a,f),no;Qr(),e=o1(a,e,t)}else a=s.treeContext,Ga=qe(f.nextSibling),se=e,Aa=!0,Lt=null,Ye=!1,a!==null&&Qh(e,a),e=Or(e,n),e.flags|=4096;return e}return a=pt(a.child,{mode:n.mode,children:n.children}),a.ref=e.ref,e.child=a,a.return=e,a}function Gr(a,e){var t=e.ref;if(t===null)a!==null&&a.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(u(284));(a===null||a.ref!==t)&&(e.flags|=4194816)}}function lo(a,e,t,n,i){return xn(e),t=Os(a,e,t,n,void 0,i),n=Gs(),a!==null&&!Ia?(Hs(a,e,i),St(a,e,i)):(Aa&&n&&bs(e),e.flags|=1,ce(a,e,t,i),e.child)}function c1(a,e,t,n,i,s){return xn(e),e.updateQueue=null,t=fd(e,n,t,i),dd(a),n=Gs(),a!==null&&!Ia?(Hs(a,e,s),St(a,e,s)):(Aa&&n&&bs(e),e.flags|=1,ce(a,e,t,s),e.child)}function h1(a,e,t,n,i){if(xn(e),e.stateNode===null){var s=ll,f=t.contextType;typeof f=="object"&&f!==null&&(s=oe(f)),s=new t(n,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=eo,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=n,s.state=e.memoizedState,s.refs={},Bs(e),f=t.contextType,s.context=typeof f=="object"&&f!==null?oe(f):ll,s.state=e.memoizedState,f=t.getDerivedStateFromProps,typeof f=="function"&&(ao(e,t,f,n),s.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(f=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),f!==s.state&&eo.enqueueReplaceState(s,s.state,null),di(e,n,s,i),hi(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(a===null){s=e.stateNode;var v=e.memoizedProps,S=Bn(t,v);s.props=S;var K=s.context,_=t.contextType;f=ll,typeof _=="object"&&_!==null&&(f=oe(_));var q=t.getDerivedStateFromProps;_=typeof q=="function"||typeof s.getSnapshotBeforeUpdate=="function",v=e.pendingProps!==v,_||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(v||K!==f)&&$d(e,s,n,f),Jt=!1;var E=e.memoizedState;s.state=E,di(e,n,s,i),hi(),K=e.memoizedState,v||E!==K||Jt?(typeof q=="function"&&(ao(e,t,q,n),K=e.memoizedState),(S=Jt||Wd(e,t,S,n,E,K,f))?(_||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=K),s.props=n,s.state=K,s.context=f,n=S):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{s=e.stateNode,Ks(a,e),f=e.memoizedProps,_=Bn(t,f),s.props=_,q=e.pendingProps,E=s.context,K=t.contextType,S=ll,typeof K=="object"&&K!==null&&(S=oe(K)),v=t.getDerivedStateFromProps,(K=typeof v=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(f!==q||E!==S)&&$d(e,s,n,S),Jt=!1,E=e.memoizedState,s.state=E,di(e,n,s,i),hi();var G=e.memoizedState;f!==q||E!==G||Jt||a!==null&&a.dependencies!==null&&jr(a.dependencies)?(typeof v=="function"&&(ao(e,t,v,n),G=e.memoizedState),(_=Jt||Wd(e,t,_,n,E,G,S)||a!==null&&a.dependencies!==null&&jr(a.dependencies))?(K||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,G,S),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,G,S)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||f===a.memoizedProps&&E===a.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||f===a.memoizedProps&&E===a.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=G),s.props=n,s.state=G,s.context=S,n=_):(typeof s.componentDidUpdate!="function"||f===a.memoizedProps&&E===a.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||f===a.memoizedProps&&E===a.memoizedState||(e.flags|=1024),n=!1)}return s=n,Gr(a,e),n=(e.flags&128)!==0,s||n?(s=e.stateNode,t=n&&typeof t.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,a!==null&&n?(e.child=Cn(e,a.child,null,i),e.child=Cn(e,null,t,i)):ce(a,e,t,i),e.memoizedState=s.state,a=e.child):a=St(a,e,i),a}function d1(a,e,t,n){return Sn(),e.flags|=256,ce(a,e,t,n),e.child}var io={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ro(a){return{baseLanes:a,cachePool:ed()}}function uo(a,e,t){return a=a!==null?a.childLanes&~t:0,e&&(a|=Ee),a}function f1(a,e,t){var n=e.pendingProps,i=!1,s=(e.flags&128)!==0,f;if((f=s)||(f=a!==null&&a.memoizedState===null?!1:(Za.current&2)!==0),f&&(i=!0,e.flags&=-129),f=(e.flags&32)!==0,e.flags&=-33,a===null){if(Aa){if(i?Zt(e):Xt(),(a=Ga)?(a=M2(a,Ye),a=a!==null&&a.data!=="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:Ht!==null?{id:lt,overflow:it}:null,retryLane:536870912,hydrationErrors:null},t=Vh(a),t.return=e,e.child=t,se=e,Ga=null)):a=null,a===null)throw _t(e);return Jo(a)?e.lanes=32:e.lanes=536870912,null}var v=n.children;return n=n.fallback,i?(Xt(),i=e.mode,v=Hr({mode:"hidden",children:v},i),n=Mn(n,i,t,null),v.return=e,n.return=e,v.sibling=n,e.child=v,n=e.child,n.memoizedState=ro(t),n.childLanes=uo(a,f,t),e.memoizedState=io,yi(null,n)):(Zt(e),so(e,v))}var S=a.memoizedState;if(S!==null&&(v=S.dehydrated,v!==null)){if(s)e.flags&256?(Zt(e),e.flags&=-257,e=oo(a,e,t)):e.memoizedState!==null?(Xt(),e.child=a.child,e.flags|=128,e=null):(Xt(),v=n.fallback,i=e.mode,n=Hr({mode:"visible",children:n.children},i),v=Mn(v,i,t,null),v.flags|=2,n.return=e,v.return=e,n.sibling=v,e.child=n,Cn(e,a.child,null,t),n=e.child,n.memoizedState=ro(t),n.childLanes=uo(a,f,t),e.memoizedState=io,e=yi(null,n));else if(Zt(e),Jo(v)){if(f=v.nextSibling&&v.nextSibling.dataset,f)var K=f.dgst;f=K,n=Error(u(419)),n.stack="",n.digest=f,ii({value:n,source:null,stack:null}),e=oo(a,e,t)}else if(Ia||sl(a,e,t,!1),f=(t&a.childLanes)!==0,Ia||f){if(f=Ua,f!==null&&(n=Ic(f,t),n!==0&&n!==S.retryLane))throw S.retryLane=n,jn(a,n),Te(f,a,n),no;Yo(v)||Qr(),e=oo(a,e,t)}else Yo(v)?(e.flags|=192,e.child=a.child,e=null):(a=S.treeContext,Ga=qe(v.nextSibling),se=e,Aa=!0,Lt=null,Ye=!1,a!==null&&Qh(e,a),e=so(e,n.children),e.flags|=4096);return e}return i?(Xt(),v=n.fallback,i=e.mode,S=a.child,K=S.sibling,n=pt(S,{mode:"hidden",children:n.children}),n.subtreeFlags=S.subtreeFlags&65011712,K!==null?v=pt(K,v):(v=Mn(v,i,t,null),v.flags|=2),v.return=e,n.return=e,n.sibling=v,e.child=n,yi(null,n),n=e.child,v=a.child.memoizedState,v===null?v=ro(t):(i=v.cachePool,i!==null?(S=$a._currentValue,i=i.parent!==S?{parent:S,pool:S}:i):i=ed(),v={baseLanes:v.baseLanes|t,cachePool:i}),n.memoizedState=v,n.childLanes=uo(a,f,t),e.memoizedState=io,yi(a.child,n)):(Zt(e),t=a.child,a=t.sibling,t=pt(t,{mode:"visible",children:n.children}),t.return=e,t.sibling=null,a!==null&&(f=e.deletions,f===null?(e.deletions=[a],e.flags|=16):f.push(a)),e.child=t,e.memoizedState=null,t)}function so(a,e){return e=Hr({mode:"visible",children:e},a.mode),e.return=a,a.child=e}function Hr(a,e){return a=Be(22,a,null,e),a.lanes=0,a}function oo(a,e,t){return Cn(e,a.child,null,t),a=so(e,e.pendingProps.children),a.flags|=2,e.memoizedState=null,a}function m1(a,e,t){a.lanes|=e;var n=a.alternate;n!==null&&(n.lanes|=e),xs(a.return,e,t)}function co(a,e,t,n,i,s){var f=a.memoizedState;f===null?a.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:t,tailMode:i,treeForkCount:s}:(f.isBackwards=e,f.rendering=null,f.renderingStartTime=0,f.last=n,f.tail=t,f.tailMode=i,f.treeForkCount=s)}function g1(a,e,t){var n=e.pendingProps,i=n.revealOrder,s=n.tail;n=n.children;var f=Za.current,v=(f&2)!==0;if(v?(f=f&1|2,e.flags|=128):f&=1,X(Za,f),ce(a,e,n,t),n=Aa?li:0,!v&&a!==null&&(a.flags&128)!==0)a:for(a=e.child;a!==null;){if(a.tag===13)a.memoizedState!==null&&m1(a,t,e);else if(a.tag===19)m1(a,t,e);else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break a;for(;a.sibling===null;){if(a.return===null||a.return===e)break a;a=a.return}a.sibling.return=a.return,a=a.sibling}switch(i){case"forwards":for(t=e.child,i=null;t!==null;)a=t.alternate,a!==null&&Cr(a)===null&&(i=t),t=t.sibling;t=i,t===null?(i=e.child,e.child=null):(i=t.sibling,t.sibling=null),co(e,!1,i,t,s,n);break;case"backwards":case"unstable_legacy-backwards":for(t=null,i=e.child,e.child=null;i!==null;){if(a=i.alternate,a!==null&&Cr(a)===null){e.child=i;break}a=i.sibling,i.sibling=t,t=i,i=a}co(e,!0,t,null,s,n);break;case"together":co(e,!1,null,null,void 0,n);break;default:e.memoizedState=null}return e.child}function St(a,e,t){if(a!==null&&(e.dependencies=a.dependencies),$t|=e.lanes,(t&e.childLanes)===0)if(a!==null){if(sl(a,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(a!==null&&e.child!==a.child)throw Error(u(153));if(e.child!==null){for(a=e.child,t=pt(a,a.pendingProps),e.child=t,t.return=e;a.sibling!==null;)a=a.sibling,t=t.sibling=pt(a,a.pendingProps),t.return=e;t.sibling=null}return e.child}function ho(a,e){return(a.lanes&e)!==0?!0:(a=a.dependencies,!!(a!==null&&jr(a)))}function _m(a,e,t){switch(e.tag){case 3:Ja(e,e.stateNode.containerInfo),Yt(e,$a,a.memoizedState.cache),Sn();break;case 27:case 5:be(e);break;case 4:Ja(e,e.stateNode.containerInfo);break;case 10:Yt(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Us(e),null;break;case 13:var n=e.memoizedState;if(n!==null)return n.dehydrated!==null?(Zt(e),e.flags|=128,null):(t&e.child.childLanes)!==0?f1(a,e,t):(Zt(e),a=St(a,e,t),a!==null?a.sibling:null);Zt(e);break;case 19:var i=(a.flags&128)!==0;if(n=(t&e.childLanes)!==0,n||(sl(a,e,t,!1),n=(t&e.childLanes)!==0),i){if(n)return g1(a,e,t);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),X(Za,Za.current),n)break;return null;case 22:return e.lanes=0,u1(a,e,t,e.pendingProps);case 24:Yt(e,$a,a.memoizedState.cache)}return St(a,e,t)}function p1(a,e,t){if(a!==null)if(a.memoizedProps!==e.pendingProps)Ia=!0;else{if(!ho(a,t)&&(e.flags&128)===0)return Ia=!1,_m(a,e,t);Ia=(a.flags&131072)!==0}else Ia=!1,Aa&&(e.flags&1048576)!==0&&Xh(e,li,e.index);switch(e.lanes=0,e.tag){case 16:a:{var n=e.pendingProps;if(a=Tn(e.elementType),e.type=a,typeof a=="function")ps(a)?(n=Bn(a,n),e.tag=1,e=h1(null,e,a,n,t)):(e.tag=0,e=lo(null,e,a,n,t));else{if(a!=null){var i=a.$$typeof;if(i===F){e.tag=11,e=l1(null,e,a,n,t);break a}else if(i===W){e.tag=14,e=i1(null,e,a,n,t);break a}}throw e=xa(a)||a,Error(u(306,e,""))}}return e;case 0:return lo(a,e,e.type,e.pendingProps,t);case 1:return n=e.type,i=Bn(n,e.pendingProps),h1(a,e,n,i,t);case 3:a:{if(Ja(e,e.stateNode.containerInfo),a===null)throw Error(u(387));n=e.pendingProps;var s=e.memoizedState;i=s.element,Ks(a,e),di(e,n,null,t);var f=e.memoizedState;if(n=f.cache,Yt(e,$a,n),n!==s.cache&&Ns(e,[$a],t,!0),hi(),n=f.element,s.isDehydrated)if(s={element:n,isDehydrated:!1,cache:f.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=d1(a,e,n,t);break a}else if(n!==i){i=He(Error(u(424)),e),ii(i),e=d1(a,e,n,t);break a}else for(a=e.stateNode.containerInfo,a.nodeType===9?a=a.body:a=a.nodeName==="HTML"?a.ownerDocument.body:a,Ga=qe(a.firstChild),se=e,Aa=!0,Lt=null,Ye=!0,t=ud(e,null,n,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Sn(),n===i){e=St(a,e,t);break a}ce(a,e,n,t)}e=e.child}return e;case 26:return Gr(a,e),a===null?(t=k2(e.type,null,e.pendingProps,null))?e.memoizedState=t:Aa||(t=e.type,a=e.pendingProps,n=tu(sa.current).createElement(t),n[ue]=e,n[je]=a,he(n,t,a),le(n),e.stateNode=n):e.memoizedState=k2(e.type,a.memoizedProps,e.pendingProps,a.memoizedState),null;case 27:return be(e),a===null&&Aa&&(n=e.stateNode=x2(e.type,e.pendingProps,sa.current),se=e,Ye=!0,i=Ga,tn(e.type)?(qo=i,Ga=qe(n.firstChild)):Ga=i),ce(a,e,e.pendingProps.children,t),Gr(a,e),a===null&&(e.flags|=4194304),e.child;case 5:return a===null&&Aa&&((i=n=Ga)&&(n=v0(n,e.type,e.pendingProps,Ye),n!==null?(e.stateNode=n,se=e,Ga=qe(n.firstChild),Ye=!1,i=!0):i=!1),i||_t(e)),be(e),i=e.type,s=e.pendingProps,f=a!==null?a.memoizedProps:null,n=s.children,Ho(i,s)?n=null:f!==null&&Ho(i,f)&&(e.flags|=32),e.memoizedState!==null&&(i=Os(a,e,wm,null,null,t),zi._currentValue=i),Gr(a,e),ce(a,e,n,t),e.child;case 6:return a===null&&Aa&&((a=t=Ga)&&(t=b0(t,e.pendingProps,Ye),t!==null?(e.stateNode=t,se=e,Ga=null,a=!0):a=!1),a||_t(e)),null;case 13:return f1(a,e,t);case 4:return Ja(e,e.stateNode.containerInfo),n=e.pendingProps,a===null?e.child=Cn(e,null,n,t):ce(a,e,n,t),e.child;case 11:return l1(a,e,e.type,e.pendingProps,t);case 7:return ce(a,e,e.pendingProps,t),e.child;case 8:return ce(a,e,e.pendingProps.children,t),e.child;case 12:return ce(a,e,e.pendingProps.children,t),e.child;case 10:return n=e.pendingProps,Yt(e,e.type,n.value),ce(a,e,n.children,t),e.child;case 9:return i=e.type._context,n=e.pendingProps.children,xn(e),i=oe(i),n=n(i),e.flags|=1,ce(a,e,n,t),e.child;case 14:return i1(a,e,e.type,e.pendingProps,t);case 15:return r1(a,e,e.type,e.pendingProps,t);case 19:return g1(a,e,t);case 31:return Lm(a,e,t);case 22:return u1(a,e,t,e.pendingProps);case 24:return xn(e),n=oe($a),a===null?(i=Cs(),i===null&&(i=Ua,s=Ts(),i.pooledCache=s,s.refCount++,s!==null&&(i.pooledCacheLanes|=t),i=s),e.memoizedState={parent:n,cache:i},Bs(e),Yt(e,$a,i)):((a.lanes&t)!==0&&(Ks(a,e),di(e,null,null,t),hi()),i=a.memoizedState,s=e.memoizedState,i.parent!==n?(i={parent:n,cache:n},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),Yt(e,$a,n)):(n=s.cache,Yt(e,$a,n),n!==i.cache&&Ns(e,[$a],t,!0))),ce(a,e,e.pendingProps.children,t),e.child;case 29:throw e.pendingProps}throw Error(u(156,e.tag))}function At(a){a.flags|=4}function fo(a,e,t,n,i){if((e=(a.mode&32)!==0)&&(e=!1),e){if(a.flags|=16777216,(i&335544128)===i)if(a.stateNode.complete)a.flags|=8192;else if(Y1())a.flags|=8192;else throw kn=xr,Ds}else a.flags&=-16777217}function y1(a,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)a.flags&=-16777217;else if(a.flags|=16777216,!z2(e))if(Y1())a.flags|=8192;else throw kn=xr,Ds}function Lr(a,e){e!==null&&(a.flags|=4),a.flags&16384&&(e=a.tag!==22?Wc():536870912,a.lanes|=e,jl|=e)}function vi(a,e){if(!Aa)switch(a.tailMode){case"hidden":e=a.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?a.tail=null:t.sibling=null;break;case"collapsed":t=a.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e||a.tail===null?a.tail=null:a.tail.sibling=null:n.sibling=null}}function Ha(a){var e=a.alternate!==null&&a.alternate.child===a.child,t=0,n=0;if(e)for(var i=a.child;i!==null;)t|=i.lanes|i.childLanes,n|=i.subtreeFlags&65011712,n|=i.flags&65011712,i.return=a,i=i.sibling;else for(i=a.child;i!==null;)t|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=a,i=i.sibling;return a.subtreeFlags|=n,a.childLanes=t,e}function Ym(a,e,t){var n=e.pendingProps;switch(js(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ha(e),null;case 1:return Ha(e),null;case 3:return t=e.stateNode,n=null,a!==null&&(n=a.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),bt($a),Da(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(a===null||a.child===null)&&(ul(e)?At(e):a===null||a.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Ss())),Ha(e),null;case 26:var i=e.type,s=e.memoizedState;return a===null?(At(e),s!==null?(Ha(e),y1(e,s)):(Ha(e),fo(e,i,null,n,t))):s?s!==a.memoizedState?(At(e),Ha(e),y1(e,s)):(Ha(e),e.flags&=-16777217):(a=a.memoizedProps,a!==n&&At(e),Ha(e),fo(e,i,a,n,t)),null;case 27:if(ee(e),t=sa.current,i=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==n&&At(e);else{if(!n){if(e.stateNode===null)throw Error(u(166));return Ha(e),null}a=R.current,ul(e)?Wh(e):(a=x2(i,n,t),e.stateNode=a,At(e))}return Ha(e),null;case 5:if(ee(e),i=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==n&&At(e);else{if(!n){if(e.stateNode===null)throw Error(u(166));return Ha(e),null}if(s=R.current,ul(e))Wh(e);else{var f=tu(sa.current);switch(s){case 1:s=f.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:s=f.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":s=f.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":s=f.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":s=f.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof n.is=="string"?f.createElement("select",{is:n.is}):f.createElement("select"),n.multiple?s.multiple=!0:n.size&&(s.size=n.size);break;default:s=typeof n.is=="string"?f.createElement(i,{is:n.is}):f.createElement(i)}}s[ue]=e,s[je]=n;a:for(f=e.child;f!==null;){if(f.tag===5||f.tag===6)s.appendChild(f.stateNode);else if(f.tag!==4&&f.tag!==27&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break a;for(;f.sibling===null;){if(f.return===null||f.return===e)break a;f=f.return}f.sibling.return=f.return,f=f.sibling}e.stateNode=s;a:switch(he(s,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break a;case"img":n=!0;break a;default:n=!1}n&&At(e)}}return Ha(e),fo(e,e.type,a===null?null:a.memoizedProps,e.pendingProps,t),null;case 6:if(a&&e.stateNode!=null)a.memoizedProps!==n&&At(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(u(166));if(a=sa.current,ul(e)){if(a=e.stateNode,t=e.memoizedProps,n=null,i=se,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}a[ue]=e,a=!!(a.nodeValue===t||n!==null&&n.suppressHydrationWarning===!0||f2(a.nodeValue,t)),a||_t(e,!0)}else a=tu(a).createTextNode(n),a[ue]=e,e.stateNode=a}return Ha(e),null;case 31:if(t=e.memoizedState,a===null||a.memoizedState!==null){if(n=ul(e),t!==null){if(a===null){if(!n)throw Error(u(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(u(557));a[ue]=e}else Sn(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ha(e),a=!1}else t=Ss(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=t),a=!0;if(!a)return e.flags&256?(ze(e),e):(ze(e),null);if((e.flags&128)!==0)throw Error(u(558))}return Ha(e),null;case 13:if(n=e.memoizedState,a===null||a.memoizedState!==null&&a.memoizedState.dehydrated!==null){if(i=ul(e),n!==null&&n.dehydrated!==null){if(a===null){if(!i)throw Error(u(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(u(317));i[ue]=e}else Sn(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ha(e),i=!1}else i=Ss(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(ze(e),e):(ze(e),null)}return ze(e),(e.flags&128)!==0?(e.lanes=t,e):(t=n!==null,a=a!==null&&a.memoizedState!==null,t&&(n=e.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048)),t!==a&&t&&(e.child.flags|=8192),Lr(e,e.updateQueue),Ha(e),null);case 4:return Da(),a===null&&Ro(e.stateNode.containerInfo),Ha(e),null;case 10:return bt(e.type),Ha(e),null;case 19:if(O(Za),n=e.memoizedState,n===null)return Ha(e),null;if(i=(e.flags&128)!==0,s=n.rendering,s===null)if(i)vi(n,!1);else{if(Va!==0||a!==null&&(a.flags&128)!==0)for(a=e.child;a!==null;){if(s=Cr(a),s!==null){for(e.flags|=128,vi(n,!1),a=s.updateQueue,e.updateQueue=a,Lr(e,a),e.subtreeFlags=0,a=t,t=e.child;t!==null;)qh(t,a),t=t.sibling;return X(Za,Za.current&1|2),Aa&&yt(e,n.treeForkCount),e.child}a=a.sibling}n.tail!==null&&fe()>Vr&&(e.flags|=128,i=!0,vi(n,!1),e.lanes=4194304)}else{if(!i)if(a=Cr(s),a!==null){if(e.flags|=128,i=!0,a=a.updateQueue,e.updateQueue=a,Lr(e,a),vi(n,!0),n.tail===null&&n.tailMode==="hidden"&&!s.alternate&&!Aa)return Ha(e),null}else 2*fe()-n.renderingStartTime>Vr&&t!==536870912&&(e.flags|=128,i=!0,vi(n,!1),e.lanes=4194304);n.isBackwards?(s.sibling=e.child,e.child=s):(a=n.last,a!==null?a.sibling=s:e.child=s,n.last=s)}return n.tail!==null?(a=n.tail,n.rendering=a,n.tail=a.sibling,n.renderingStartTime=fe(),a.sibling=null,t=Za.current,X(Za,i?t&1|2:t&1),Aa&&yt(e,n.treeForkCount),a):(Ha(e),null);case 22:case 23:return ze(e),Rs(),n=e.memoizedState!==null,a!==null?a.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(t&536870912)!==0&&(e.flags&128)===0&&(Ha(e),e.subtreeFlags&6&&(e.flags|=8192)):Ha(e),t=e.updateQueue,t!==null&&Lr(e,t.retryQueue),t=null,a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==t&&(e.flags|=2048),a!==null&&O(Nn),null;case 24:return t=null,a!==null&&(t=a.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),bt($a),Ha(e),null;case 25:return null;case 30:return null}throw Error(u(156,e.tag))}function Jm(a,e){switch(js(e),e.tag){case 1:return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 3:return bt($a),Da(),a=e.flags,(a&65536)!==0&&(a&128)===0?(e.flags=a&-65537|128,e):null;case 26:case 27:case 5:return ee(e),null;case 31:if(e.memoizedState!==null){if(ze(e),e.alternate===null)throw Error(u(340));Sn()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 13:if(ze(e),a=e.memoizedState,a!==null&&a.dehydrated!==null){if(e.alternate===null)throw Error(u(340));Sn()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 19:return O(Za),null;case 4:return Da(),null;case 10:return bt(e.type),null;case 22:case 23:return ze(e),Rs(),a!==null&&O(Nn),a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 24:return bt($a),null;case 25:return null;default:return null}}function v1(a,e){switch(js(e),e.tag){case 3:bt($a),Da();break;case 26:case 27:case 5:ee(e);break;case 4:Da();break;case 31:e.memoizedState!==null&&ze(e);break;case 13:ze(e);break;case 19:O(Za);break;case 10:bt(e.type);break;case 22:case 23:ze(e),Rs(),a!==null&&O(Nn);break;case 24:bt($a)}}function bi(a,e){try{var t=e.updateQueue,n=t!==null?t.lastEffect:null;if(n!==null){var i=n.next;t=i;do{if((t.tag&a)===a){n=void 0;var s=t.create,f=t.inst;n=s(),f.destroy=n}t=t.next}while(t!==i)}}catch(v){za(e,e.return,v)}}function Qt(a,e,t){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&a)===a){var f=n.inst,v=f.destroy;if(v!==void 0){f.destroy=void 0,i=e;var S=t,K=v;try{K()}catch(_){za(i,S,_)}}}n=n.next}while(n!==s)}}catch(_){za(e,e.return,_)}}function b1(a){var e=a.updateQueue;if(e!==null){var t=a.stateNode;try{od(e,t)}catch(n){za(a,a.return,n)}}}function j1(a,e,t){t.props=Bn(a.type,a.memoizedProps),t.state=a.memoizedState;try{t.componentWillUnmount()}catch(n){za(a,e,n)}}function ji(a,e){try{var t=a.ref;if(t!==null){switch(a.tag){case 26:case 27:case 5:var n=a.stateNode;break;case 30:n=a.stateNode;break;default:n=a.stateNode}typeof t=="function"?a.refCleanup=t(n):t.current=n}}catch(i){za(a,e,i)}}function rt(a,e){var t=a.ref,n=a.refCleanup;if(t!==null)if(typeof n=="function")try{n()}catch(i){za(a,e,i)}finally{a.refCleanup=null,a=a.alternate,a!=null&&(a.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(i){za(a,e,i)}else t.current=null}function M1(a){var e=a.type,t=a.memoizedProps,n=a.stateNode;try{a:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&n.focus();break a;case"img":t.src?n.src=t.src:t.srcSet&&(n.srcset=t.srcSet)}}catch(i){za(a,a.return,i)}}function mo(a,e,t){try{var n=a.stateNode;d0(n,a.type,t,e),n[je]=e}catch(i){za(a,a.return,i)}}function S1(a){return a.tag===5||a.tag===3||a.tag===26||a.tag===27&&tn(a.type)||a.tag===4}function go(a){a:for(;;){for(;a.sibling===null;){if(a.return===null||S1(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(a.tag===27&&tn(a.type)||a.flags&2||a.child===null||a.tag===4)continue a;a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}function po(a,e,t){var n=a.tag;if(n===5||n===6)a=a.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(a,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(a),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=mt));else if(n!==4&&(n===27&&tn(a.type)&&(t=a.stateNode,e=null),a=a.child,a!==null))for(po(a,e,t),a=a.sibling;a!==null;)po(a,e,t),a=a.sibling}function _r(a,e,t){var n=a.tag;if(n===5||n===6)a=a.stateNode,e?t.insertBefore(a,e):t.appendChild(a);else if(n!==4&&(n===27&&tn(a.type)&&(t=a.stateNode),a=a.child,a!==null))for(_r(a,e,t),a=a.sibling;a!==null;)_r(a,e,t),a=a.sibling}function A1(a){var e=a.stateNode,t=a.memoizedProps;try{for(var n=a.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);he(e,n,t),e[ue]=a,e[je]=t}catch(s){za(a,a.return,s)}}var xt=!1,ae=!1,yo=!1,x1=typeof WeakSet=="function"?WeakSet:Set,ie=null;function qm(a,e){if(a=a.containerInfo,Oo=ou,a=Uh(a),os(a)){if("selectionStart"in a)var t={start:a.selectionStart,end:a.selectionEnd};else a:{t=(t=a.ownerDocument)&&t.defaultView||window;var n=t.getSelection&&t.getSelection();if(n&&n.rangeCount!==0){t=n.anchorNode;var i=n.anchorOffset,s=n.focusNode;n=n.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break a}var f=0,v=-1,S=-1,K=0,_=0,q=a,E=null;e:for(;;){for(var G;q!==t||i!==0&&q.nodeType!==3||(v=f+i),q!==s||n!==0&&q.nodeType!==3||(S=f+n),q.nodeType===3&&(f+=q.nodeValue.length),(G=q.firstChild)!==null;)E=q,q=G;for(;;){if(q===a)break e;if(E===t&&++K===i&&(v=f),E===s&&++_===n&&(S=f),(G=q.nextSibling)!==null)break;q=E,E=q.parentNode}q=G}t=v===-1||S===-1?null:{start:v,end:S}}else t=null}t=t||{start:0,end:0}}else t=null;for(Go={focusedElem:a,selectionRange:t},ou=!1,ie=e;ie!==null;)if(e=ie,a=e.child,(e.subtreeFlags&1028)!==0&&a!==null)a.return=e,ie=a;else for(;ie!==null;){switch(e=ie,s=e.alternate,a=e.flags,e.tag){case 0:if((a&4)!==0&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(t=0;t<a.length;t++)i=a[t],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((a&1024)!==0&&s!==null){a=void 0,t=e,i=s.memoizedProps,s=s.memoizedState,n=t.stateNode;try{var aa=Bn(t.type,i);a=n.getSnapshotBeforeUpdate(aa,s),n.__reactInternalSnapshotBeforeUpdate=a}catch(ua){za(t,t.return,ua)}}break;case 3:if((a&1024)!==0){if(a=e.stateNode.containerInfo,t=a.nodeType,t===9)_o(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":_o(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((a&1024)!==0)throw Error(u(163))}if(a=e.sibling,a!==null){a.return=e.return,ie=a;break}ie=e.return}}function N1(a,e,t){var n=t.flags;switch(t.tag){case 0:case 11:case 15:Tt(a,t),n&4&&bi(5,t);break;case 1:if(Tt(a,t),n&4)if(a=t.stateNode,e===null)try{a.componentDidMount()}catch(f){za(t,t.return,f)}else{var i=Bn(t.type,e.memoizedProps);e=e.memoizedState;try{a.componentDidUpdate(i,e,a.__reactInternalSnapshotBeforeUpdate)}catch(f){za(t,t.return,f)}}n&64&&b1(t),n&512&&ji(t,t.return);break;case 3:if(Tt(a,t),n&64&&(a=t.updateQueue,a!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{od(a,e)}catch(f){za(t,t.return,f)}}break;case 27:e===null&&n&4&&A1(t);case 26:case 5:Tt(a,t),e===null&&n&4&&M1(t),n&512&&ji(t,t.return);break;case 12:Tt(a,t);break;case 31:Tt(a,t),n&4&&C1(a,t);break;case 13:Tt(a,t),n&4&&D1(a,t),n&64&&(a=t.memoizedState,a!==null&&(a=a.dehydrated,a!==null&&(t=a0.bind(null,t),j0(a,t))));break;case 22:if(n=t.memoizedState!==null||xt,!n){e=e!==null&&e.memoizedState!==null||ae,i=xt;var s=ae;xt=n,(ae=e)&&!s?kt(a,t,(t.subtreeFlags&8772)!==0):Tt(a,t),xt=i,ae=s}break;case 30:break;default:Tt(a,t)}}function T1(a){var e=a.alternate;e!==null&&(a.alternate=null,T1(e)),a.child=null,a.deletions=null,a.sibling=null,a.tag===5&&(e=a.stateNode,e!==null&&Vu(e)),a.stateNode=null,a.return=null,a.dependencies=null,a.memoizedProps=null,a.memoizedState=null,a.pendingProps=null,a.stateNode=null,a.updateQueue=null}var _a=null,Se=!1;function Nt(a,e,t){for(t=t.child;t!==null;)k1(a,e,t),t=t.sibling}function k1(a,e,t){if(ke&&typeof ke.onCommitFiberUnmount=="function")try{ke.onCommitFiberUnmount(Fe,t)}catch{}switch(t.tag){case 26:ae||rt(t,e),Nt(a,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:ae||rt(t,e);var n=_a,i=Se;tn(t.type)&&(_a=t.stateNode,Se=!1),Nt(a,e,t),Di(t.stateNode),_a=n,Se=i;break;case 5:ae||rt(t,e);case 6:if(n=_a,i=Se,_a=null,Nt(a,e,t),_a=n,Se=i,_a!==null)if(Se)try{(_a.nodeType===9?_a.body:_a.nodeName==="HTML"?_a.ownerDocument.body:_a).removeChild(t.stateNode)}catch(s){za(t,e,s)}else try{_a.removeChild(t.stateNode)}catch(s){za(t,e,s)}break;case 18:_a!==null&&(Se?(a=_a,b2(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.stateNode),Cl(a)):b2(_a,t.stateNode));break;case 4:n=_a,i=Se,_a=t.stateNode.containerInfo,Se=!0,Nt(a,e,t),_a=n,Se=i;break;case 0:case 11:case 14:case 15:Qt(2,t,e),ae||Qt(4,t,e),Nt(a,e,t);break;case 1:ae||(rt(t,e),n=t.stateNode,typeof n.componentWillUnmount=="function"&&j1(t,e,n)),Nt(a,e,t);break;case 21:Nt(a,e,t);break;case 22:ae=(n=ae)||t.memoizedState!==null,Nt(a,e,t),ae=n;break;default:Nt(a,e,t)}}function C1(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null))){a=a.dehydrated;try{Cl(a)}catch(t){za(e,e.return,t)}}}function D1(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null&&(a=a.dehydrated,a!==null))))try{Cl(a)}catch(t){za(e,e.return,t)}}function Vm(a){switch(a.tag){case 31:case 13:case 19:var e=a.stateNode;return e===null&&(e=a.stateNode=new x1),e;case 22:return a=a.stateNode,e=a._retryCache,e===null&&(e=a._retryCache=new x1),e;default:throw Error(u(435,a.tag))}}function Yr(a,e){var t=Vm(a);e.forEach(function(n){if(!t.has(n)){t.add(n);var i=e0.bind(null,a,n);n.then(i,i)}})}function Ae(a,e){var t=e.deletions;if(t!==null)for(var n=0;n<t.length;n++){var i=t[n],s=a,f=e,v=f;a:for(;v!==null;){switch(v.tag){case 27:if(tn(v.type)){_a=v.stateNode,Se=!1;break a}break;case 5:_a=v.stateNode,Se=!1;break a;case 3:case 4:_a=v.stateNode.containerInfo,Se=!0;break a}v=v.return}if(_a===null)throw Error(u(160));k1(s,f,i),_a=null,Se=!1,s=i.alternate,s!==null&&(s.return=null),i.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)B1(e,a),e=e.sibling}var at=null;function B1(a,e){var t=a.alternate,n=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:Ae(e,a),xe(a),n&4&&(Qt(3,a,a.return),bi(3,a),Qt(5,a,a.return));break;case 1:Ae(e,a),xe(a),n&512&&(ae||t===null||rt(t,t.return)),n&64&&xt&&(a=a.updateQueue,a!==null&&(n=a.callbacks,n!==null&&(t=a.shared.hiddenCallbacks,a.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:var i=at;if(Ae(e,a),xe(a),n&512&&(ae||t===null||rt(t,t.return)),n&4){var s=t!==null?t.memoizedState:null;if(n=a.memoizedState,t===null)if(n===null)if(a.stateNode===null){a:{n=a.type,t=a.memoizedProps,i=i.ownerDocument||i;e:switch(n){case"title":s=i.getElementsByTagName("title")[0],(!s||s[Zl]||s[ue]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=i.createElement(n),i.head.insertBefore(s,i.querySelector("head > title"))),he(s,n,t),s[ue]=a,le(s),n=s;break a;case"link":var f=B2("link","href",i).get(n+(t.href||""));if(f){for(var v=0;v<f.length;v++)if(s=f[v],s.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&s.getAttribute("rel")===(t.rel==null?null:t.rel)&&s.getAttribute("title")===(t.title==null?null:t.title)&&s.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){f.splice(v,1);break e}}s=i.createElement(n),he(s,n,t),i.head.appendChild(s);break;case"meta":if(f=B2("meta","content",i).get(n+(t.content||""))){for(v=0;v<f.length;v++)if(s=f[v],s.getAttribute("content")===(t.content==null?null:""+t.content)&&s.getAttribute("name")===(t.name==null?null:t.name)&&s.getAttribute("property")===(t.property==null?null:t.property)&&s.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&s.getAttribute("charset")===(t.charSet==null?null:t.charSet)){f.splice(v,1);break e}}s=i.createElement(n),he(s,n,t),i.head.appendChild(s);break;default:throw Error(u(468,n))}s[ue]=a,le(s),n=s}a.stateNode=n}else K2(i,a.type,a.stateNode);else a.stateNode=D2(i,n,a.memoizedProps);else s!==n?(s===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):s.count--,n===null?K2(i,a.type,a.stateNode):D2(i,n,a.memoizedProps)):n===null&&a.stateNode!==null&&mo(a,a.memoizedProps,t.memoizedProps)}break;case 27:Ae(e,a),xe(a),n&512&&(ae||t===null||rt(t,t.return)),t!==null&&n&4&&mo(a,a.memoizedProps,t.memoizedProps);break;case 5:if(Ae(e,a),xe(a),n&512&&(ae||t===null||rt(t,t.return)),a.flags&32){i=a.stateNode;try{$n(i,"")}catch(aa){za(a,a.return,aa)}}n&4&&a.stateNode!=null&&(i=a.memoizedProps,mo(a,i,t!==null?t.memoizedProps:i)),n&1024&&(yo=!0);break;case 6:if(Ae(e,a),xe(a),n&4){if(a.stateNode===null)throw Error(u(162));n=a.memoizedProps,t=a.stateNode;try{t.nodeValue=n}catch(aa){za(a,a.return,aa)}}break;case 3:if(iu=null,i=at,at=nu(e.containerInfo),Ae(e,a),at=i,xe(a),n&4&&t!==null&&t.memoizedState.isDehydrated)try{Cl(e.containerInfo)}catch(aa){za(a,a.return,aa)}yo&&(yo=!1,K1(a));break;case 4:n=at,at=nu(a.stateNode.containerInfo),Ae(e,a),xe(a),at=n;break;case 12:Ae(e,a),xe(a);break;case 31:Ae(e,a),xe(a),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,Yr(a,n)));break;case 13:Ae(e,a),xe(a),a.child.flags&8192&&a.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(qr=fe()),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,Yr(a,n)));break;case 22:i=a.memoizedState!==null;var S=t!==null&&t.memoizedState!==null,K=xt,_=ae;if(xt=K||i,ae=_||S,Ae(e,a),ae=_,xt=K,xe(a),n&8192)a:for(e=a.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,i&&(t===null||S||xt||ae||Kn(a)),t=null,e=a;;){if(e.tag===5||e.tag===26){if(t===null){S=t=e;try{if(s=S.stateNode,i)f=s.style,typeof f.setProperty=="function"?f.setProperty("display","none","important"):f.display="none";else{v=S.stateNode;var q=S.memoizedProps.style,E=q!=null&&q.hasOwnProperty("display")?q.display:null;v.style.display=E==null||typeof E=="boolean"?"":(""+E).trim()}}catch(aa){za(S,S.return,aa)}}}else if(e.tag===6){if(t===null){S=e;try{S.stateNode.nodeValue=i?"":S.memoizedProps}catch(aa){za(S,S.return,aa)}}}else if(e.tag===18){if(t===null){S=e;try{var G=S.stateNode;i?j2(G,!0):j2(S.stateNode,!1)}catch(aa){za(S,S.return,aa)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===a)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break a;for(;e.sibling===null;){if(e.return===null||e.return===a)break a;t===e&&(t=null),e=e.return}t===e&&(t=null),e.sibling.return=e.return,e=e.sibling}n&4&&(n=a.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,Yr(a,t))));break;case 19:Ae(e,a),xe(a),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,Yr(a,n)));break;case 30:break;case 21:break;default:Ae(e,a),xe(a)}}function xe(a){var e=a.flags;if(e&2){try{for(var t,n=a.return;n!==null;){if(S1(n)){t=n;break}n=n.return}if(t==null)throw Error(u(160));switch(t.tag){case 27:var i=t.stateNode,s=go(a);_r(a,s,i);break;case 5:var f=t.stateNode;t.flags&32&&($n(f,""),t.flags&=-33);var v=go(a);_r(a,v,f);break;case 3:case 4:var S=t.stateNode.containerInfo,K=go(a);po(a,K,S);break;default:throw Error(u(161))}}catch(_){za(a,a.return,_)}a.flags&=-3}e&4096&&(a.flags&=-4097)}function K1(a){if(a.subtreeFlags&1024)for(a=a.child;a!==null;){var e=a;K1(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),a=a.sibling}}function Tt(a,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)N1(a,e.alternate,e),e=e.sibling}function Kn(a){for(a=a.child;a!==null;){var e=a;switch(e.tag){case 0:case 11:case 14:case 15:Qt(4,e,e.return),Kn(e);break;case 1:rt(e,e.return);var t=e.stateNode;typeof t.componentWillUnmount=="function"&&j1(e,e.return,t),Kn(e);break;case 27:Di(e.stateNode);case 26:case 5:rt(e,e.return),Kn(e);break;case 22:e.memoizedState===null&&Kn(e);break;case 30:Kn(e);break;default:Kn(e)}a=a.sibling}}function kt(a,e,t){for(t=t&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var n=e.alternate,i=a,s=e,f=s.flags;switch(s.tag){case 0:case 11:case 15:kt(i,s,t),bi(4,s);break;case 1:if(kt(i,s,t),n=s,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(K){za(n,n.return,K)}if(n=s,i=n.updateQueue,i!==null){var v=n.stateNode;try{var S=i.shared.hiddenCallbacks;if(S!==null)for(i.shared.hiddenCallbacks=null,i=0;i<S.length;i++)sd(S[i],v)}catch(K){za(n,n.return,K)}}t&&f&64&&b1(s),ji(s,s.return);break;case 27:A1(s);case 26:case 5:kt(i,s,t),t&&n===null&&f&4&&M1(s),ji(s,s.return);break;case 12:kt(i,s,t);break;case 31:kt(i,s,t),t&&f&4&&C1(i,s);break;case 13:kt(i,s,t),t&&f&4&&D1(i,s);break;case 22:s.memoizedState===null&&kt(i,s,t),ji(s,s.return);break;case 30:break;default:kt(i,s,t)}e=e.sibling}}function vo(a,e){var t=null;a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==t&&(a!=null&&a.refCount++,t!=null&&ri(t))}function bo(a,e){a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&ri(a))}function et(a,e,t,n){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)z1(a,e,t,n),e=e.sibling}function z1(a,e,t,n){var i=e.flags;switch(e.tag){case 0:case 11:case 15:et(a,e,t,n),i&2048&&bi(9,e);break;case 1:et(a,e,t,n);break;case 3:et(a,e,t,n),i&2048&&(a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&ri(a)));break;case 12:if(i&2048){et(a,e,t,n),a=e.stateNode;try{var s=e.memoizedProps,f=s.id,v=s.onPostCommit;typeof v=="function"&&v(f,e.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(S){za(e,e.return,S)}}else et(a,e,t,n);break;case 31:et(a,e,t,n);break;case 13:et(a,e,t,n);break;case 23:break;case 22:s=e.stateNode,f=e.alternate,e.memoizedState!==null?s._visibility&2?et(a,e,t,n):Mi(a,e):s._visibility&2?et(a,e,t,n):(s._visibility|=2,yl(a,e,t,n,(e.subtreeFlags&10256)!==0||!1)),i&2048&&vo(f,e);break;case 24:et(a,e,t,n),i&2048&&bo(e.alternate,e);break;default:et(a,e,t,n)}}function yl(a,e,t,n,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=a,f=e,v=t,S=n,K=f.flags;switch(f.tag){case 0:case 11:case 15:yl(s,f,v,S,i),bi(8,f);break;case 23:break;case 22:var _=f.stateNode;f.memoizedState!==null?_._visibility&2?yl(s,f,v,S,i):Mi(s,f):(_._visibility|=2,yl(s,f,v,S,i)),i&&K&2048&&vo(f.alternate,f);break;case 24:yl(s,f,v,S,i),i&&K&2048&&bo(f.alternate,f);break;default:yl(s,f,v,S,i)}e=e.sibling}}function Mi(a,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=a,n=e,i=n.flags;switch(n.tag){case 22:Mi(t,n),i&2048&&vo(n.alternate,n);break;case 24:Mi(t,n),i&2048&&bo(n.alternate,n);break;default:Mi(t,n)}e=e.sibling}}var Si=8192;function vl(a,e,t){if(a.subtreeFlags&Si)for(a=a.child;a!==null;)w1(a,e,t),a=a.sibling}function w1(a,e,t){switch(a.tag){case 26:vl(a,e,t),a.flags&Si&&a.memoizedState!==null&&z0(t,at,a.memoizedState,a.memoizedProps);break;case 5:vl(a,e,t);break;case 3:case 4:var n=at;at=nu(a.stateNode.containerInfo),vl(a,e,t),at=n;break;case 22:a.memoizedState===null&&(n=a.alternate,n!==null&&n.memoizedState!==null?(n=Si,Si=16777216,vl(a,e,t),Si=n):vl(a,e,t));break;default:vl(a,e,t)}}function E1(a){var e=a.alternate;if(e!==null&&(a=e.child,a!==null)){e.child=null;do e=a.sibling,a.sibling=null,a=e;while(a!==null)}}function Ai(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var n=e[t];ie=n,U1(n,a)}E1(a)}if(a.subtreeFlags&10256)for(a=a.child;a!==null;)R1(a),a=a.sibling}function R1(a){switch(a.tag){case 0:case 11:case 15:Ai(a),a.flags&2048&&Qt(9,a,a.return);break;case 3:Ai(a);break;case 12:Ai(a);break;case 22:var e=a.stateNode;a.memoizedState!==null&&e._visibility&2&&(a.return===null||a.return.tag!==13)?(e._visibility&=-3,Jr(a)):Ai(a);break;default:Ai(a)}}function Jr(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var n=e[t];ie=n,U1(n,a)}E1(a)}for(a=a.child;a!==null;){switch(e=a,e.tag){case 0:case 11:case 15:Qt(8,e,e.return),Jr(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,Jr(e));break;default:Jr(e)}a=a.sibling}}function U1(a,e){for(;ie!==null;){var t=ie;switch(t.tag){case 0:case 11:case 15:Qt(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var n=t.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:ri(t.memoizedState.cache)}if(n=t.child,n!==null)n.return=t,ie=n;else a:for(t=a;ie!==null;){n=ie;var i=n.sibling,s=n.return;if(T1(n),n===t){ie=null;break a}if(i!==null){i.return=s,ie=i;break a}ie=s}}}var Zm={getCacheForType:function(a){var e=oe($a),t=e.data.get(a);return t===void 0&&(t=a(),e.data.set(a,t)),t},cacheSignal:function(){return oe($a).controller.signal}},Xm=typeof WeakMap=="function"?WeakMap:Map,ka=0,Ua=null,ba=null,Ma=0,Ka=0,we=null,Wt=!1,bl=!1,jo=!1,Ct=0,Va=0,$t=0,zn=0,Mo=0,Ee=0,jl=0,xi=null,Ne=null,So=!1,qr=0,P1=0,Vr=1/0,Zr=null,Ft=null,te=0,It=null,Ml=null,Dt=0,Ao=0,xo=null,O1=null,Ni=0,No=null;function Re(){return(ka&2)!==0&&Ma!==0?Ma&-Ma:L.T!==null?Ko():ah()}function G1(){if(Ee===0)if((Ma&536870912)===0||Aa){var a=er;er<<=1,(er&3932160)===0&&(er=262144),Ee=a}else Ee=536870912;return a=Ke.current,a!==null&&(a.flags|=32),Ee}function Te(a,e,t){(a===Ua&&(Ka===2||Ka===9)||a.cancelPendingCommit!==null)&&(Sl(a,0),an(a,Ma,Ee,!1)),Vl(a,t),((ka&2)===0||a!==Ua)&&(a===Ua&&((ka&2)===0&&(zn|=t),Va===4&&an(a,Ma,Ee,!1)),ut(a))}function H1(a,e,t){if((ka&6)!==0)throw Error(u(327));var n=!t&&(e&127)===0&&(e&a.expiredLanes)===0||ql(a,e),i=n?$m(a,e):ko(a,e,!0),s=n;do{if(i===0){bl&&!n&&an(a,e,0,!1);break}else{if(t=a.current.alternate,s&&!Qm(t)){i=ko(a,e,!1),s=!1;continue}if(i===2){if(s=e,a.errorRecoveryDisabledLanes&s)var f=0;else f=a.pendingLanes&-536870913,f=f!==0?f:f&536870912?536870912:0;if(f!==0){e=f;a:{var v=a;i=xi;var S=v.current.memoizedState.isDehydrated;if(S&&(Sl(v,f).flags|=256),f=ko(v,f,!1),f!==2){if(jo&&!S){v.errorRecoveryDisabledLanes|=s,zn|=s,i=4;break a}s=Ne,Ne=i,s!==null&&(Ne===null?Ne=s:Ne.push.apply(Ne,s))}i=f}if(s=!1,i!==2)continue}}if(i===1){Sl(a,0),an(a,e,0,!0);break}a:{switch(n=a,s=i,s){case 0:case 1:throw Error(u(345));case 4:if((e&4194048)!==e)break;case 6:an(n,e,Ee,!Wt);break a;case 2:Ne=null;break;case 3:case 5:break;default:throw Error(u(329))}if((e&62914560)===e&&(i=qr+300-fe(),10<i)){if(an(n,e,Ee,!Wt),nr(n,0,!0)!==0)break a;Dt=e,n.timeoutHandle=y2(L1.bind(null,n,t,Ne,Zr,So,e,Ee,zn,jl,Wt,s,"Throttled",-0,0),i);break a}L1(n,t,Ne,Zr,So,e,Ee,zn,jl,Wt,s,null,-0,0)}}break}while(!0);ut(a)}function L1(a,e,t,n,i,s,f,v,S,K,_,q,E,G){if(a.timeoutHandle=-1,q=e.subtreeFlags,q&8192||(q&16785408)===16785408){q={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:mt},w1(e,s,q);var aa=(s&62914560)===s?qr-fe():(s&4194048)===s?P1-fe():0;if(aa=w0(q,aa),aa!==null){Dt=s,a.cancelPendingCommit=aa(Q1.bind(null,a,e,s,t,n,i,f,v,S,_,q,null,E,G)),an(a,s,f,!K);return}}Q1(a,e,s,t,n,i,f,v,S)}function Qm(a){for(var e=a;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var n=0;n<t.length;n++){var i=t[n],s=i.getSnapshot;i=i.value;try{if(!De(s(),i))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function an(a,e,t,n){e&=~Mo,e&=~zn,a.suspendedLanes|=e,a.pingedLanes&=~e,n&&(a.warmLanes|=e),n=a.expirationTimes;for(var i=e;0<i;){var s=31-Ce(i),f=1<<s;n[s]=-1,i&=~f}t!==0&&$c(a,t,e)}function Xr(){return(ka&6)===0?(Ti(0),!1):!0}function To(){if(ba!==null){if(Ka===0)var a=ba.return;else a=ba,vt=An=null,Ls(a),dl=null,si=0,a=ba;for(;a!==null;)v1(a.alternate,a),a=a.return;ba=null}}function Sl(a,e){var t=a.timeoutHandle;t!==-1&&(a.timeoutHandle=-1,g0(t)),t=a.cancelPendingCommit,t!==null&&(a.cancelPendingCommit=null,t()),Dt=0,To(),Ua=a,ba=t=pt(a.current,null),Ma=e,Ka=0,we=null,Wt=!1,bl=ql(a,e),jo=!1,jl=Ee=Mo=zn=$t=Va=0,Ne=xi=null,So=!1,(e&8)!==0&&(e|=e&32);var n=a.entangledLanes;if(n!==0)for(a=a.entanglements,n&=e;0<n;){var i=31-Ce(n),s=1<<i;e|=a[i],n&=~s}return Ct=e,gr(),t}function _1(a,e){ma=null,L.H=pi,e===hl||e===Ar?(e=ld(),Ka=3):e===Ds?(e=ld(),Ka=4):Ka=e===no?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,we=e,ba===null&&(Va=1,Pr(a,He(e,a.current)))}function Y1(){var a=Ke.current;return a===null?!0:(Ma&4194048)===Ma?Je===null:(Ma&62914560)===Ma||(Ma&536870912)!==0?a===Je:!1}function J1(){var a=L.H;return L.H=pi,a===null?pi:a}function q1(){var a=L.A;return L.A=Zm,a}function Qr(){Va=4,Wt||(Ma&4194048)!==Ma&&Ke.current!==null||(bl=!0),($t&134217727)===0&&(zn&134217727)===0||Ua===null||an(Ua,Ma,Ee,!1)}function ko(a,e,t){var n=ka;ka|=2;var i=J1(),s=q1();(Ua!==a||Ma!==e)&&(Zr=null,Sl(a,e)),e=!1;var f=Va;a:do try{if(Ka!==0&&ba!==null){var v=ba,S=we;switch(Ka){case 8:To(),f=6;break a;case 3:case 2:case 9:case 6:Ke.current===null&&(e=!0);var K=Ka;if(Ka=0,we=null,Al(a,v,S,K),t&&bl){f=0;break a}break;default:K=Ka,Ka=0,we=null,Al(a,v,S,K)}}Wm(),f=Va;break}catch(_){_1(a,_)}while(!0);return e&&a.shellSuspendCounter++,vt=An=null,ka=n,L.H=i,L.A=s,ba===null&&(Ua=null,Ma=0,gr()),f}function Wm(){for(;ba!==null;)V1(ba)}function $m(a,e){var t=ka;ka|=2;var n=J1(),i=q1();Ua!==a||Ma!==e?(Zr=null,Vr=fe()+500,Sl(a,e)):bl=ql(a,e);a:do try{if(Ka!==0&&ba!==null){e=ba;var s=we;e:switch(Ka){case 1:Ka=0,we=null,Al(a,e,s,1);break;case 2:case 9:if(td(s)){Ka=0,we=null,Z1(e);break}e=function(){Ka!==2&&Ka!==9||Ua!==a||(Ka=7),ut(a)},s.then(e,e);break a;case 3:Ka=7;break a;case 4:Ka=5;break a;case 7:td(s)?(Ka=0,we=null,Z1(e)):(Ka=0,we=null,Al(a,e,s,7));break;case 5:var f=null;switch(ba.tag){case 26:f=ba.memoizedState;case 5:case 27:var v=ba;if(f?z2(f):v.stateNode.complete){Ka=0,we=null;var S=v.sibling;if(S!==null)ba=S;else{var K=v.return;K!==null?(ba=K,Wr(K)):ba=null}break e}}Ka=0,we=null,Al(a,e,s,5);break;case 6:Ka=0,we=null,Al(a,e,s,6);break;case 8:To(),Va=6;break a;default:throw Error(u(462))}}Fm();break}catch(_){_1(a,_)}while(!0);return vt=An=null,L.H=n,L.A=i,ka=t,ba!==null?0:(Ua=null,Ma=0,gr(),Va)}function Fm(){for(;ba!==null&&!_l();)V1(ba)}function V1(a){var e=p1(a.alternate,a,Ct);a.memoizedProps=a.pendingProps,e===null?Wr(a):ba=e}function Z1(a){var e=a,t=e.alternate;switch(e.tag){case 15:case 0:e=c1(t,e,e.pendingProps,e.type,void 0,Ma);break;case 11:e=c1(t,e,e.pendingProps,e.type.render,e.ref,Ma);break;case 5:Ls(e);default:v1(t,e),e=ba=qh(e,Ct),e=p1(t,e,Ct)}a.memoizedProps=a.pendingProps,e===null?Wr(a):ba=e}function Al(a,e,t,n){vt=An=null,Ls(e),dl=null,si=0;var i=e.return;try{if(Hm(a,i,e,t,Ma)){Va=1,Pr(a,He(t,a.current)),ba=null;return}}catch(s){if(i!==null)throw ba=i,s;Va=1,Pr(a,He(t,a.current)),ba=null;return}e.flags&32768?(Aa||n===1?a=!0:bl||(Ma&536870912)!==0?a=!1:(Wt=a=!0,(n===2||n===9||n===3||n===6)&&(n=Ke.current,n!==null&&n.tag===13&&(n.flags|=16384))),X1(e,a)):Wr(e)}function Wr(a){var e=a;do{if((e.flags&32768)!==0){X1(e,Wt);return}a=e.return;var t=Ym(e.alternate,e,Ct);if(t!==null){ba=t;return}if(e=e.sibling,e!==null){ba=e;return}ba=e=a}while(e!==null);Va===0&&(Va=5)}function X1(a,e){do{var t=Jm(a.alternate,a);if(t!==null){t.flags&=32767,ba=t;return}if(t=a.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(a=a.sibling,a!==null)){ba=a;return}ba=a=t}while(a!==null);Va=6,ba=null}function Q1(a,e,t,n,i,s,f,v,S){a.cancelPendingCommit=null;do $r();while(te!==0);if((ka&6)!==0)throw Error(u(327));if(e!==null){if(e===a.current)throw Error(u(177));if(s=e.lanes|e.childLanes,s|=ms,Kf(a,t,s,f,v,S),a===Ua&&(ba=Ua=null,Ma=0),Ml=e,It=a,Dt=t,Ao=s,xo=i,O1=n,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(a.callbackNode=null,a.callbackPriority=0,t0(ha,function(){return a2(),null})):(a.callbackNode=null,a.callbackPriority=0),n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=L.T,L.T=null,i=Q.p,Q.p=2,f=ka,ka|=4;try{qm(a,e,t)}finally{ka=f,Q.p=i,L.T=n}}te=1,W1(),$1(),F1()}}function W1(){if(te===1){te=0;var a=It,e=Ml,t=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||t){t=L.T,L.T=null;var n=Q.p;Q.p=2;var i=ka;ka|=4;try{B1(e,a);var s=Go,f=Uh(a.containerInfo),v=s.focusedElem,S=s.selectionRange;if(f!==v&&v&&v.ownerDocument&&Rh(v.ownerDocument.documentElement,v)){if(S!==null&&os(v)){var K=S.start,_=S.end;if(_===void 0&&(_=K),"selectionStart"in v)v.selectionStart=K,v.selectionEnd=Math.min(_,v.value.length);else{var q=v.ownerDocument||document,E=q&&q.defaultView||window;if(E.getSelection){var G=E.getSelection(),aa=v.textContent.length,ua=Math.min(S.start,aa),Ra=S.end===void 0?ua:Math.min(S.end,aa);!G.extend&&ua>Ra&&(f=Ra,Ra=ua,ua=f);var k=Eh(v,ua),x=Eh(v,Ra);if(k&&x&&(G.rangeCount!==1||G.anchorNode!==k.node||G.anchorOffset!==k.offset||G.focusNode!==x.node||G.focusOffset!==x.offset)){var B=q.createRange();B.setStart(k.node,k.offset),G.removeAllRanges(),ua>Ra?(G.addRange(B),G.extend(x.node,x.offset)):(B.setEnd(x.node,x.offset),G.addRange(B))}}}}for(q=[],G=v;G=G.parentNode;)G.nodeType===1&&q.push({element:G,left:G.scrollLeft,top:G.scrollTop});for(typeof v.focus=="function"&&v.focus(),v=0;v<q.length;v++){var Y=q[v];Y.element.scrollLeft=Y.left,Y.element.scrollTop=Y.top}}ou=!!Oo,Go=Oo=null}finally{ka=i,Q.p=n,L.T=t}}a.current=e,te=2}}function $1(){if(te===2){te=0;var a=It,e=Ml,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=L.T,L.T=null;var n=Q.p;Q.p=2;var i=ka;ka|=4;try{N1(a,e.alternate,e)}finally{ka=i,Q.p=n,L.T=t}}te=3}}function F1(){if(te===4||te===3){te=0,Hu();var a=It,e=Ml,t=Dt,n=O1;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?te=5:(te=0,Ml=It=null,I1(a,a.pendingLanes));var i=a.pendingLanes;if(i===0&&(Ft=null),Ju(t),e=e.stateNode,ke&&typeof ke.onCommitFiberRoot=="function")try{ke.onCommitFiberRoot(Fe,e,void 0,(e.current.flags&128)===128)}catch{}if(n!==null){e=L.T,i=Q.p,Q.p=2,L.T=null;try{for(var s=a.onRecoverableError,f=0;f<n.length;f++){var v=n[f];s(v.value,{componentStack:v.stack})}}finally{L.T=e,Q.p=i}}(Dt&3)!==0&&$r(),ut(a),i=a.pendingLanes,(t&261930)!==0&&(i&42)!==0?a===No?Ni++:(Ni=0,No=a):Ni=0,Ti(0)}}function I1(a,e){(a.pooledCacheLanes&=e)===0&&(e=a.pooledCache,e!=null&&(a.pooledCache=null,ri(e)))}function $r(){return W1(),$1(),F1(),a2()}function a2(){if(te!==5)return!1;var a=It,e=Ao;Ao=0;var t=Ju(Dt),n=L.T,i=Q.p;try{Q.p=32>t?32:t,L.T=null,t=xo,xo=null;var s=It,f=Dt;if(te=0,Ml=It=null,Dt=0,(ka&6)!==0)throw Error(u(331));var v=ka;if(ka|=4,R1(s.current),z1(s,s.current,f,t),ka=v,Ti(0,!1),ke&&typeof ke.onPostCommitFiberRoot=="function")try{ke.onPostCommitFiberRoot(Fe,s)}catch{}return!0}finally{Q.p=i,L.T=n,I1(a,e)}}function e2(a,e,t){e=He(t,e),e=to(a.stateNode,e,2),a=Vt(a,e,2),a!==null&&(Vl(a,2),ut(a))}function za(a,e,t){if(a.tag===3)e2(a,a,t);else for(;e!==null;){if(e.tag===3){e2(e,a,t);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Ft===null||!Ft.has(n))){a=He(t,a),t=t1(2),n=Vt(e,t,2),n!==null&&(n1(t,n,e,a),Vl(n,2),ut(n));break}}e=e.return}}function Co(a,e,t){var n=a.pingCache;if(n===null){n=a.pingCache=new Xm;var i=new Set;n.set(e,i)}else i=n.get(e),i===void 0&&(i=new Set,n.set(e,i));i.has(t)||(jo=!0,i.add(t),a=Im.bind(null,a,e,t),e.then(a,a))}function Im(a,e,t){var n=a.pingCache;n!==null&&n.delete(e),a.pingedLanes|=a.suspendedLanes&t,a.warmLanes&=~t,Ua===a&&(Ma&t)===t&&(Va===4||Va===3&&(Ma&62914560)===Ma&&300>fe()-qr?(ka&2)===0&&Sl(a,0):Mo|=t,jl===Ma&&(jl=0)),ut(a)}function t2(a,e){e===0&&(e=Wc()),a=jn(a,e),a!==null&&(Vl(a,e),ut(a))}function a0(a){var e=a.memoizedState,t=0;e!==null&&(t=e.retryLane),t2(a,t)}function e0(a,e){var t=0;switch(a.tag){case 31:case 13:var n=a.stateNode,i=a.memoizedState;i!==null&&(t=i.retryLane);break;case 19:n=a.stateNode;break;case 22:n=a.stateNode._retryCache;break;default:throw Error(u(314))}n!==null&&n.delete(e),t2(a,t)}function t0(a,e){return dt(a,e)}var Fr=null,xl=null,Do=!1,Ir=!1,Bo=!1,en=0;function ut(a){a!==xl&&a.next===null&&(xl===null?Fr=xl=a:xl=xl.next=a),Ir=!0,Do||(Do=!0,l0())}function Ti(a,e){if(!Bo&&Ir){Bo=!0;do for(var t=!1,n=Fr;n!==null;){if(a!==0){var i=n.pendingLanes;if(i===0)var s=0;else{var f=n.suspendedLanes,v=n.pingedLanes;s=(1<<31-Ce(42|a)+1)-1,s&=i&~(f&~v),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(t=!0,r2(n,s))}else s=Ma,s=nr(n,n===Ua?s:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(s&3)===0||ql(n,s)||(t=!0,r2(n,s));n=n.next}while(t);Bo=!1}}function n0(){n2()}function n2(){Ir=Do=!1;var a=0;en!==0&&m0()&&(a=en);for(var e=fe(),t=null,n=Fr;n!==null;){var i=n.next,s=l2(n,e);s===0?(n.next=null,t===null?Fr=i:t.next=i,i===null&&(xl=t)):(t=n,(a!==0||(s&3)!==0)&&(Ir=!0)),n=i}te!==0&&te!==5||Ti(a),en!==0&&(en=0)}function l2(a,e){for(var t=a.suspendedLanes,n=a.pingedLanes,i=a.expirationTimes,s=a.pendingLanes&-62914561;0<s;){var f=31-Ce(s),v=1<<f,S=i[f];S===-1?((v&t)===0||(v&n)!==0)&&(i[f]=Bf(v,e)):S<=e&&(a.expiredLanes|=v),s&=~v}if(e=Ua,t=Ma,t=nr(a,a===e?t:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),n=a.callbackNode,t===0||a===e&&(Ka===2||Ka===9)||a.cancelPendingCommit!==null)return n!==null&&n!==null&&Jn(n),a.callbackNode=null,a.callbackPriority=0;if((t&3)===0||ql(a,t)){if(e=t&-t,e===a.callbackPriority)return e;switch(n!==null&&Jn(n),Ju(t)){case 2:case 8:t=Z;break;case 32:t=ha;break;case 268435456:t=ye;break;default:t=ha}return n=i2.bind(null,a),t=dt(t,n),a.callbackPriority=e,a.callbackNode=t,e}return n!==null&&n!==null&&Jn(n),a.callbackPriority=2,a.callbackNode=null,2}function i2(a,e){if(te!==0&&te!==5)return a.callbackNode=null,a.callbackPriority=0,null;var t=a.callbackNode;if($r()&&a.callbackNode!==t)return null;var n=Ma;return n=nr(a,a===Ua?n:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),n===0?null:(H1(a,n,e),l2(a,fe()),a.callbackNode!=null&&a.callbackNode===t?i2.bind(null,a):null)}function r2(a,e){if($r())return null;H1(a,e,!0)}function l0(){p0(function(){(ka&6)!==0?dt(Ii,n0):n2()})}function Ko(){if(en===0){var a=ol;a===0&&(a=ar,ar<<=1,(ar&261888)===0&&(ar=256)),en=a}return en}function u2(a){return a==null||typeof a=="symbol"||typeof a=="boolean"?null:typeof a=="function"?a:ur(""+a)}function s2(a,e){var t=e.ownerDocument.createElement("input");return t.name=e.name,t.value=e.value,a.id&&t.setAttribute("form",a.id),e.parentNode.insertBefore(t,e),a=new FormData(a),t.parentNode.removeChild(t),a}function i0(a,e,t,n,i){if(e==="submit"&&t&&t.stateNode===i){var s=u2((i[je]||null).action),f=n.submitter;f&&(e=(e=f[je]||null)?u2(e.formAction):f.getAttribute("formAction"),e!==null&&(s=e,f=null));var v=new hr("action","action",null,n,i);a.push({event:v,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(en!==0){var S=f?s2(i,f):new FormData(i);Ws(t,{pending:!0,data:S,method:i.method,action:s},null,S)}}else typeof s=="function"&&(v.preventDefault(),S=f?s2(i,f):new FormData(i),Ws(t,{pending:!0,data:S,method:i.method,action:s},s,S))},currentTarget:i}]})}}for(var zo=0;zo<fs.length;zo++){var wo=fs[zo],r0=wo.toLowerCase(),u0=wo[0].toUpperCase()+wo.slice(1);Ie(r0,"on"+u0)}Ie(Gh,"onAnimationEnd"),Ie(Hh,"onAnimationIteration"),Ie(Lh,"onAnimationStart"),Ie("dblclick","onDoubleClick"),Ie("focusin","onFocus"),Ie("focusout","onBlur"),Ie(Am,"onTransitionRun"),Ie(xm,"onTransitionStart"),Ie(Nm,"onTransitionCancel"),Ie(_h,"onTransitionEnd"),Qn("onMouseEnter",["mouseout","mouseover"]),Qn("onMouseLeave",["mouseout","mouseover"]),Qn("onPointerEnter",["pointerout","pointerover"]),Qn("onPointerLeave",["pointerout","pointerover"]),pn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),pn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),pn("onBeforeInput",["compositionend","keypress","textInput","paste"]),pn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),pn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),pn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ki="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),s0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ki));function o2(a,e){e=(e&4)!==0;for(var t=0;t<a.length;t++){var n=a[t],i=n.event;n=n.listeners;a:{var s=void 0;if(e)for(var f=n.length-1;0<=f;f--){var v=n[f],S=v.instance,K=v.currentTarget;if(v=v.listener,S!==s&&i.isPropagationStopped())break a;s=v,i.currentTarget=K;try{s(i)}catch(_){mr(_)}i.currentTarget=null,s=S}else for(f=0;f<n.length;f++){if(v=n[f],S=v.instance,K=v.currentTarget,v=v.listener,S!==s&&i.isPropagationStopped())break a;s=v,i.currentTarget=K;try{s(i)}catch(_){mr(_)}i.currentTarget=null,s=S}}}}function ja(a,e){var t=e[qu];t===void 0&&(t=e[qu]=new Set);var n=a+"__bubble";t.has(n)||(c2(e,a,2,!1),t.add(n))}function Eo(a,e,t){var n=0;e&&(n|=4),c2(t,a,n,e)}var au="_reactListening"+Math.random().toString(36).slice(2);function Ro(a){if(!a[au]){a[au]=!0,nh.forEach(function(t){t!=="selectionchange"&&(s0.has(t)||Eo(t,!1,a),Eo(t,!0,a))});var e=a.nodeType===9?a:a.ownerDocument;e===null||e[au]||(e[au]=!0,Eo("selectionchange",!1,e))}}function c2(a,e,t,n){switch(G2(e)){case 2:var i=U0;break;case 8:i=P0;break;default:i=Wo}t=i.bind(null,e,t,a),i=void 0,!as||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),n?i!==void 0?a.addEventListener(e,t,{capture:!0,passive:i}):a.addEventListener(e,t,!0):i!==void 0?a.addEventListener(e,t,{passive:i}):a.addEventListener(e,t,!1)}function Uo(a,e,t,n,i){var s=n;if((e&1)===0&&(e&2)===0&&n!==null)a:for(;;){if(n===null)return;var f=n.tag;if(f===3||f===4){var v=n.stateNode.containerInfo;if(v===i)break;if(f===4)for(f=n.return;f!==null;){var S=f.tag;if((S===3||S===4)&&f.stateNode.containerInfo===i)return;f=f.return}for(;v!==null;){if(f=Vn(v),f===null)return;if(S=f.tag,S===5||S===6||S===26||S===27){n=s=f;continue a}v=v.parentNode}}n=n.return}gh(function(){var K=s,_=Fu(t),q=[];a:{var E=Yh.get(a);if(E!==void 0){var G=hr,aa=a;switch(a){case"keypress":if(or(t)===0)break a;case"keydown":case"keyup":G=em;break;case"focusin":aa="focus",G=ls;break;case"focusout":aa="blur",G=ls;break;case"beforeblur":case"afterblur":G=ls;break;case"click":if(t.button===2)break a;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":G=vh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":G=Yf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":G=lm;break;case Gh:case Hh:case Lh:G=Vf;break;case _h:G=rm;break;case"scroll":case"scrollend":G=Lf;break;case"wheel":G=sm;break;case"copy":case"cut":case"paste":G=Xf;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":G=jh;break;case"toggle":case"beforetoggle":G=cm}var ua=(e&4)!==0,Ra=!ua&&(a==="scroll"||a==="scrollend"),k=ua?E!==null?E+"Capture":null:E;ua=[];for(var x=K,B;x!==null;){var Y=x;if(B=Y.stateNode,Y=Y.tag,Y!==5&&Y!==26&&Y!==27||B===null||k===null||(Y=Ql(x,k),Y!=null&&ua.push(Ci(x,Y,B))),Ra)break;x=x.return}0<ua.length&&(E=new G(E,aa,null,t,_),q.push({event:E,listeners:ua}))}}if((e&7)===0){a:{if(E=a==="mouseover"||a==="pointerover",G=a==="mouseout"||a==="pointerout",E&&t!==$u&&(aa=t.relatedTarget||t.fromElement)&&(Vn(aa)||aa[qn]))break a;if((G||E)&&(E=_.window===_?_:(E=_.ownerDocument)?E.defaultView||E.parentWindow:window,G?(aa=t.relatedTarget||t.toElement,G=K,aa=aa?Vn(aa):null,aa!==null&&(Ra=d(aa),ua=aa.tag,aa!==Ra||ua!==5&&ua!==27&&ua!==6)&&(aa=null)):(G=null,aa=K),G!==aa)){if(ua=vh,Y="onMouseLeave",k="onMouseEnter",x="mouse",(a==="pointerout"||a==="pointerover")&&(ua=jh,Y="onPointerLeave",k="onPointerEnter",x="pointer"),Ra=G==null?E:Xl(G),B=aa==null?E:Xl(aa),E=new ua(Y,x+"leave",G,t,_),E.target=Ra,E.relatedTarget=B,Y=null,Vn(_)===K&&(ua=new ua(k,x+"enter",aa,t,_),ua.target=B,ua.relatedTarget=Ra,Y=ua),Ra=Y,G&&aa)e:{for(ua=o0,k=G,x=aa,B=0,Y=k;Y;Y=ua(Y))B++;Y=0;for(var ia=x;ia;ia=ua(ia))Y++;for(;0<B-Y;)k=ua(k),B--;for(;0<Y-B;)x=ua(x),Y--;for(;B--;){if(k===x||x!==null&&k===x.alternate){ua=k;break e}k=ua(k),x=ua(x)}ua=null}else ua=null;G!==null&&h2(q,E,G,ua,!1),aa!==null&&Ra!==null&&h2(q,Ra,aa,ua,!0)}}a:{if(E=K?Xl(K):window,G=E.nodeName&&E.nodeName.toLowerCase(),G==="select"||G==="input"&&E.type==="file")var Na=Ch;else if(Th(E))if(Dh)Na=jm;else{Na=vm;var ta=ym}else G=E.nodeName,!G||G.toLowerCase()!=="input"||E.type!=="checkbox"&&E.type!=="radio"?K&&Wu(K.elementType)&&(Na=Ch):Na=bm;if(Na&&(Na=Na(a,K))){kh(q,Na,t,_);break a}ta&&ta(a,E,K),a==="focusout"&&K&&E.type==="number"&&K.memoizedProps.value!=null&&Qu(E,"number",E.value)}switch(ta=K?Xl(K):window,a){case"focusin":(Th(ta)||ta.contentEditable==="true")&&(el=ta,cs=K,ni=null);break;case"focusout":ni=cs=el=null;break;case"mousedown":hs=!0;break;case"contextmenu":case"mouseup":case"dragend":hs=!1,Ph(q,t,_);break;case"selectionchange":if(Sm)break;case"keydown":case"keyup":Ph(q,t,_)}var ga;if(rs)a:{switch(a){case"compositionstart":var Sa="onCompositionStart";break a;case"compositionend":Sa="onCompositionEnd";break a;case"compositionupdate":Sa="onCompositionUpdate";break a}Sa=void 0}else al?xh(a,t)&&(Sa="onCompositionEnd"):a==="keydown"&&t.keyCode===229&&(Sa="onCompositionStart");Sa&&(Mh&&t.locale!=="ko"&&(al||Sa!=="onCompositionStart"?Sa==="onCompositionEnd"&&al&&(ga=ph()):(Gt=_,es="value"in Gt?Gt.value:Gt.textContent,al=!0)),ta=eu(K,Sa),0<ta.length&&(Sa=new bh(Sa,a,null,t,_),q.push({event:Sa,listeners:ta}),ga?Sa.data=ga:(ga=Nh(t),ga!==null&&(Sa.data=ga)))),(ga=dm?fm(a,t):mm(a,t))&&(Sa=eu(K,"onBeforeInput"),0<Sa.length&&(ta=new bh("onBeforeInput","beforeinput",null,t,_),q.push({event:ta,listeners:Sa}),ta.data=ga)),i0(q,a,K,t,_)}o2(q,e)})}function Ci(a,e,t){return{instance:a,listener:e,currentTarget:t}}function eu(a,e){for(var t=e+"Capture",n=[];a!==null;){var i=a,s=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||s===null||(i=Ql(a,t),i!=null&&n.unshift(Ci(a,i,s)),i=Ql(a,e),i!=null&&n.push(Ci(a,i,s))),a.tag===3)return n;a=a.return}return[]}function o0(a){if(a===null)return null;do a=a.return;while(a&&a.tag!==5&&a.tag!==27);return a||null}function h2(a,e,t,n,i){for(var s=e._reactName,f=[];t!==null&&t!==n;){var v=t,S=v.alternate,K=v.stateNode;if(v=v.tag,S!==null&&S===n)break;v!==5&&v!==26&&v!==27||K===null||(S=K,i?(K=Ql(t,s),K!=null&&f.unshift(Ci(t,K,S))):i||(K=Ql(t,s),K!=null&&f.push(Ci(t,K,S)))),t=t.return}f.length!==0&&a.push({event:e,listeners:f})}var c0=/\r\n?/g,h0=/\u0000|\uFFFD/g;function d2(a){return(typeof a=="string"?a:""+a).replace(c0,`
`).replace(h0,"")}function f2(a,e){return e=d2(e),d2(a)===e}function Ea(a,e,t,n,i,s){switch(t){case"children":typeof n=="string"?e==="body"||e==="textarea"&&n===""||$n(a,n):(typeof n=="number"||typeof n=="bigint")&&e!=="body"&&$n(a,""+n);break;case"className":ir(a,"class",n);break;case"tabIndex":ir(a,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":ir(a,t,n);break;case"style":fh(a,n,s);break;case"data":if(e!=="object"){ir(a,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||t!=="href")){a.removeAttribute(t);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){a.removeAttribute(t);break}n=ur(""+n),a.setAttribute(t,n);break;case"action":case"formAction":if(typeof n=="function"){a.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(t==="formAction"?(e!=="input"&&Ea(a,e,"name",i.name,i,null),Ea(a,e,"formEncType",i.formEncType,i,null),Ea(a,e,"formMethod",i.formMethod,i,null),Ea(a,e,"formTarget",i.formTarget,i,null)):(Ea(a,e,"encType",i.encType,i,null),Ea(a,e,"method",i.method,i,null),Ea(a,e,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){a.removeAttribute(t);break}n=ur(""+n),a.setAttribute(t,n);break;case"onClick":n!=null&&(a.onclick=mt);break;case"onScroll":n!=null&&ja("scroll",a);break;case"onScrollEnd":n!=null&&ja("scrollend",a);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(u(61));if(t=n.__html,t!=null){if(i.children!=null)throw Error(u(60));a.innerHTML=t}}break;case"multiple":a.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":a.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){a.removeAttribute("xlink:href");break}t=ur(""+n),a.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(t,""+n):a.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(t,""):a.removeAttribute(t);break;case"capture":case"download":n===!0?a.setAttribute(t,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(t,n):a.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?a.setAttribute(t,n):a.removeAttribute(t);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?a.removeAttribute(t):a.setAttribute(t,n);break;case"popover":ja("beforetoggle",a),ja("toggle",a),lr(a,"popover",n);break;case"xlinkActuate":ft(a,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":ft(a,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":ft(a,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":ft(a,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":ft(a,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":ft(a,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":ft(a,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":ft(a,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":ft(a,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":lr(a,"is",n);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=Gf.get(t)||t,lr(a,t,n))}}function Po(a,e,t,n,i,s){switch(t){case"style":fh(a,n,s);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(u(61));if(t=n.__html,t!=null){if(i.children!=null)throw Error(u(60));a.innerHTML=t}}break;case"children":typeof n=="string"?$n(a,n):(typeof n=="number"||typeof n=="bigint")&&$n(a,""+n);break;case"onScroll":n!=null&&ja("scroll",a);break;case"onScrollEnd":n!=null&&ja("scrollend",a);break;case"onClick":n!=null&&(a.onclick=mt);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!lh.hasOwnProperty(t))a:{if(t[0]==="o"&&t[1]==="n"&&(i=t.endsWith("Capture"),e=t.slice(2,i?t.length-7:void 0),s=a[je]||null,s=s!=null?s[t]:null,typeof s=="function"&&a.removeEventListener(e,s,i),typeof n=="function")){typeof s!="function"&&s!==null&&(t in a?a[t]=null:a.hasAttribute(t)&&a.removeAttribute(t)),a.addEventListener(e,n,i);break a}t in a?a[t]=n:n===!0?a.setAttribute(t,""):lr(a,t,n)}}}function he(a,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ja("error",a),ja("load",a);var n=!1,i=!1,s;for(s in t)if(t.hasOwnProperty(s)){var f=t[s];if(f!=null)switch(s){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,e));default:Ea(a,e,s,f,t,null)}}i&&Ea(a,e,"srcSet",t.srcSet,t,null),n&&Ea(a,e,"src",t.src,t,null);return;case"input":ja("invalid",a);var v=s=f=i=null,S=null,K=null;for(n in t)if(t.hasOwnProperty(n)){var _=t[n];if(_!=null)switch(n){case"name":i=_;break;case"type":f=_;break;case"checked":S=_;break;case"defaultChecked":K=_;break;case"value":s=_;break;case"defaultValue":v=_;break;case"children":case"dangerouslySetInnerHTML":if(_!=null)throw Error(u(137,e));break;default:Ea(a,e,n,_,t,null)}}oh(a,s,v,S,K,f,i,!1);return;case"select":ja("invalid",a),n=f=s=null;for(i in t)if(t.hasOwnProperty(i)&&(v=t[i],v!=null))switch(i){case"value":s=v;break;case"defaultValue":f=v;break;case"multiple":n=v;default:Ea(a,e,i,v,t,null)}e=s,t=f,a.multiple=!!n,e!=null?Wn(a,!!n,e,!1):t!=null&&Wn(a,!!n,t,!0);return;case"textarea":ja("invalid",a),s=i=n=null;for(f in t)if(t.hasOwnProperty(f)&&(v=t[f],v!=null))switch(f){case"value":n=v;break;case"defaultValue":i=v;break;case"children":s=v;break;case"dangerouslySetInnerHTML":if(v!=null)throw Error(u(91));break;default:Ea(a,e,f,v,t,null)}hh(a,n,i,s);return;case"option":for(S in t)t.hasOwnProperty(S)&&(n=t[S],n!=null)&&(S==="selected"?a.selected=n&&typeof n!="function"&&typeof n!="symbol":Ea(a,e,S,n,t,null));return;case"dialog":ja("beforetoggle",a),ja("toggle",a),ja("cancel",a),ja("close",a);break;case"iframe":case"object":ja("load",a);break;case"video":case"audio":for(n=0;n<ki.length;n++)ja(ki[n],a);break;case"image":ja("error",a),ja("load",a);break;case"details":ja("toggle",a);break;case"embed":case"source":case"link":ja("error",a),ja("load",a);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in t)if(t.hasOwnProperty(K)&&(n=t[K],n!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,e));default:Ea(a,e,K,n,t,null)}return;default:if(Wu(e)){for(_ in t)t.hasOwnProperty(_)&&(n=t[_],n!==void 0&&Po(a,e,_,n,t,void 0));return}}for(v in t)t.hasOwnProperty(v)&&(n=t[v],n!=null&&Ea(a,e,v,n,t,null))}function d0(a,e,t,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,s=null,f=null,v=null,S=null,K=null,_=null;for(G in t){var q=t[G];if(t.hasOwnProperty(G)&&q!=null)switch(G){case"checked":break;case"value":break;case"defaultValue":S=q;default:n.hasOwnProperty(G)||Ea(a,e,G,null,n,q)}}for(var E in n){var G=n[E];if(q=t[E],n.hasOwnProperty(E)&&(G!=null||q!=null))switch(E){case"type":s=G;break;case"name":i=G;break;case"checked":K=G;break;case"defaultChecked":_=G;break;case"value":f=G;break;case"defaultValue":v=G;break;case"children":case"dangerouslySetInnerHTML":if(G!=null)throw Error(u(137,e));break;default:G!==q&&Ea(a,e,E,G,n,q)}}Xu(a,f,v,S,K,_,s,i);return;case"select":G=f=v=E=null;for(s in t)if(S=t[s],t.hasOwnProperty(s)&&S!=null)switch(s){case"value":break;case"multiple":G=S;default:n.hasOwnProperty(s)||Ea(a,e,s,null,n,S)}for(i in n)if(s=n[i],S=t[i],n.hasOwnProperty(i)&&(s!=null||S!=null))switch(i){case"value":E=s;break;case"defaultValue":v=s;break;case"multiple":f=s;default:s!==S&&Ea(a,e,i,s,n,S)}e=v,t=f,n=G,E!=null?Wn(a,!!t,E,!1):!!n!=!!t&&(e!=null?Wn(a,!!t,e,!0):Wn(a,!!t,t?[]:"",!1));return;case"textarea":G=E=null;for(v in t)if(i=t[v],t.hasOwnProperty(v)&&i!=null&&!n.hasOwnProperty(v))switch(v){case"value":break;case"children":break;default:Ea(a,e,v,null,n,i)}for(f in n)if(i=n[f],s=t[f],n.hasOwnProperty(f)&&(i!=null||s!=null))switch(f){case"value":E=i;break;case"defaultValue":G=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(u(91));break;default:i!==s&&Ea(a,e,f,i,n,s)}ch(a,E,G);return;case"option":for(var aa in t)E=t[aa],t.hasOwnProperty(aa)&&E!=null&&!n.hasOwnProperty(aa)&&(aa==="selected"?a.selected=!1:Ea(a,e,aa,null,n,E));for(S in n)E=n[S],G=t[S],n.hasOwnProperty(S)&&E!==G&&(E!=null||G!=null)&&(S==="selected"?a.selected=E&&typeof E!="function"&&typeof E!="symbol":Ea(a,e,S,E,n,G));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ua in t)E=t[ua],t.hasOwnProperty(ua)&&E!=null&&!n.hasOwnProperty(ua)&&Ea(a,e,ua,null,n,E);for(K in n)if(E=n[K],G=t[K],n.hasOwnProperty(K)&&E!==G&&(E!=null||G!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(E!=null)throw Error(u(137,e));break;default:Ea(a,e,K,E,n,G)}return;default:if(Wu(e)){for(var Ra in t)E=t[Ra],t.hasOwnProperty(Ra)&&E!==void 0&&!n.hasOwnProperty(Ra)&&Po(a,e,Ra,void 0,n,E);for(_ in n)E=n[_],G=t[_],!n.hasOwnProperty(_)||E===G||E===void 0&&G===void 0||Po(a,e,_,E,n,G);return}}for(var k in t)E=t[k],t.hasOwnProperty(k)&&E!=null&&!n.hasOwnProperty(k)&&Ea(a,e,k,null,n,E);for(q in n)E=n[q],G=t[q],!n.hasOwnProperty(q)||E===G||E==null&&G==null||Ea(a,e,q,E,n,G)}function m2(a){switch(a){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function f0(){if(typeof performance.getEntriesByType=="function"){for(var a=0,e=0,t=performance.getEntriesByType("resource"),n=0;n<t.length;n++){var i=t[n],s=i.transferSize,f=i.initiatorType,v=i.duration;if(s&&v&&m2(f)){for(f=0,v=i.responseEnd,n+=1;n<t.length;n++){var S=t[n],K=S.startTime;if(K>v)break;var _=S.transferSize,q=S.initiatorType;_&&m2(q)&&(S=S.responseEnd,f+=_*(S<v?1:(v-K)/(S-K)))}if(--n,e+=8*(s+f)/(i.duration/1e3),a++,10<a)break}}if(0<a)return e/a/1e6}return navigator.connection&&(a=navigator.connection.downlink,typeof a=="number")?a:5}var Oo=null,Go=null;function tu(a){return a.nodeType===9?a:a.ownerDocument}function g2(a){switch(a){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function p2(a,e){if(a===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return a===1&&e==="foreignObject"?0:a}function Ho(a,e){return a==="textarea"||a==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Lo=null;function m0(){var a=window.event;return a&&a.type==="popstate"?a===Lo?!1:(Lo=a,!0):(Lo=null,!1)}var y2=typeof setTimeout=="function"?setTimeout:void 0,g0=typeof clearTimeout=="function"?clearTimeout:void 0,v2=typeof Promise=="function"?Promise:void 0,p0=typeof queueMicrotask=="function"?queueMicrotask:typeof v2<"u"?function(a){return v2.resolve(null).then(a).catch(y0)}:y2;function y0(a){setTimeout(function(){throw a})}function tn(a){return a==="head"}function b2(a,e){var t=e,n=0;do{var i=t.nextSibling;if(a.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"||t==="/&"){if(n===0){a.removeChild(i),Cl(e);return}n--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")n++;else if(t==="html")Di(a.ownerDocument.documentElement);else if(t==="head"){t=a.ownerDocument.head,Di(t);for(var s=t.firstChild;s;){var f=s.nextSibling,v=s.nodeName;s[Zl]||v==="SCRIPT"||v==="STYLE"||v==="LINK"&&s.rel.toLowerCase()==="stylesheet"||t.removeChild(s),s=f}}else t==="body"&&Di(a.ownerDocument.body);t=i}while(t);Cl(e)}function j2(a,e){var t=a;a=0;do{var n=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),n&&n.nodeType===8)if(t=n.data,t==="/$"){if(a===0)break;a--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||a++;t=n}while(t)}function _o(a){var e=a.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":_o(t),Vu(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}a.removeChild(t)}}function v0(a,e,t,n){for(;a.nodeType===1;){var i=t;if(a.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(a.nodeName!=="INPUT"||a.type!=="hidden"))break}else if(n){if(!a[Zl])switch(e){case"meta":if(!a.hasAttribute("itemprop"))break;return a;case"link":if(s=a.getAttribute("rel"),s==="stylesheet"&&a.hasAttribute("data-precedence"))break;if(s!==i.rel||a.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||a.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||a.getAttribute("title")!==(i.title==null?null:i.title))break;return a;case"style":if(a.hasAttribute("data-precedence"))break;return a;case"script":if(s=a.getAttribute("src"),(s!==(i.src==null?null:i.src)||a.getAttribute("type")!==(i.type==null?null:i.type)||a.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&s&&a.hasAttribute("async")&&!a.hasAttribute("itemprop"))break;return a;default:return a}}else if(e==="input"&&a.type==="hidden"){var s=i.name==null?null:""+i.name;if(i.type==="hidden"&&a.getAttribute("name")===s)return a}else return a;if(a=qe(a.nextSibling),a===null)break}return null}function b0(a,e,t){if(e==="")return null;for(;a.nodeType!==3;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!t||(a=qe(a.nextSibling),a===null))return null;return a}function M2(a,e){for(;a.nodeType!==8;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!e||(a=qe(a.nextSibling),a===null))return null;return a}function Yo(a){return a.data==="$?"||a.data==="$~"}function Jo(a){return a.data==="$!"||a.data==="$?"&&a.ownerDocument.readyState!=="loading"}function j0(a,e){var t=a.ownerDocument;if(a.data==="$~")a._reactRetry=e;else if(a.data!=="$?"||t.readyState!=="loading")e();else{var n=function(){e(),t.removeEventListener("DOMContentLoaded",n)};t.addEventListener("DOMContentLoaded",n),a._reactRetry=n}}function qe(a){for(;a!=null;a=a.nextSibling){var e=a.nodeType;if(e===1||e===3)break;if(e===8){if(e=a.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return a}var qo=null;function S2(a){a=a.nextSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="/$"||t==="/&"){if(e===0)return qe(a.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}a=a.nextSibling}return null}function A2(a){a=a.previousSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return a;e--}else t!=="/$"&&t!=="/&"||e++}a=a.previousSibling}return null}function x2(a,e,t){switch(e=tu(t),a){case"html":if(a=e.documentElement,!a)throw Error(u(452));return a;case"head":if(a=e.head,!a)throw Error(u(453));return a;case"body":if(a=e.body,!a)throw Error(u(454));return a;default:throw Error(u(451))}}function Di(a){for(var e=a.attributes;e.length;)a.removeAttributeNode(e[0]);Vu(a)}var Ve=new Map,N2=new Set;function nu(a){return typeof a.getRootNode=="function"?a.getRootNode():a.nodeType===9?a:a.ownerDocument}var Bt=Q.d;Q.d={f:M0,r:S0,D:A0,C:x0,L:N0,m:T0,X:C0,S:k0,M:D0};function M0(){var a=Bt.f(),e=Xr();return a||e}function S0(a){var e=Zn(a);e!==null&&e.tag===5&&e.type==="form"?_d(e):Bt.r(a)}var Nl=typeof document>"u"?null:document;function T2(a,e,t){var n=Nl;if(n&&typeof e=="string"&&e){var i=Oe(e);i='link[rel="'+a+'"][href="'+i+'"]',typeof t=="string"&&(i+='[crossorigin="'+t+'"]'),N2.has(i)||(N2.add(i),a={rel:a,crossOrigin:t,href:e},n.querySelector(i)===null&&(e=n.createElement("link"),he(e,"link",a),le(e),n.head.appendChild(e)))}}function A0(a){Bt.D(a),T2("dns-prefetch",a,null)}function x0(a,e){Bt.C(a,e),T2("preconnect",a,e)}function N0(a,e,t){Bt.L(a,e,t);var n=Nl;if(n&&a&&e){var i='link[rel="preload"][as="'+Oe(e)+'"]';e==="image"&&t&&t.imageSrcSet?(i+='[imagesrcset="'+Oe(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(i+='[imagesizes="'+Oe(t.imageSizes)+'"]')):i+='[href="'+Oe(a)+'"]';var s=i;switch(e){case"style":s=Tl(a);break;case"script":s=kl(a)}Ve.has(s)||(a=j({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:a,as:e},t),Ve.set(s,a),n.querySelector(i)!==null||e==="style"&&n.querySelector(Bi(s))||e==="script"&&n.querySelector(Ki(s))||(e=n.createElement("link"),he(e,"link",a),le(e),n.head.appendChild(e)))}}function T0(a,e){Bt.m(a,e);var t=Nl;if(t&&a){var n=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+Oe(n)+'"][href="'+Oe(a)+'"]',s=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=kl(a)}if(!Ve.has(s)&&(a=j({rel:"modulepreload",href:a},e),Ve.set(s,a),t.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Ki(s)))return}n=t.createElement("link"),he(n,"link",a),le(n),t.head.appendChild(n)}}}function k0(a,e,t){Bt.S(a,e,t);var n=Nl;if(n&&a){var i=Xn(n).hoistableStyles,s=Tl(a);e=e||"default";var f=i.get(s);if(!f){var v={loading:0,preload:null};if(f=n.querySelector(Bi(s)))v.loading=5;else{a=j({rel:"stylesheet",href:a,"data-precedence":e},t),(t=Ve.get(s))&&Vo(a,t);var S=f=n.createElement("link");le(S),he(S,"link",a),S._p=new Promise(function(K,_){S.onload=K,S.onerror=_}),S.addEventListener("load",function(){v.loading|=1}),S.addEventListener("error",function(){v.loading|=2}),v.loading|=4,lu(f,e,n)}f={type:"stylesheet",instance:f,count:1,state:v},i.set(s,f)}}}function C0(a,e){Bt.X(a,e);var t=Nl;if(t&&a){var n=Xn(t).hoistableScripts,i=kl(a),s=n.get(i);s||(s=t.querySelector(Ki(i)),s||(a=j({src:a,async:!0},e),(e=Ve.get(i))&&Zo(a,e),s=t.createElement("script"),le(s),he(s,"link",a),t.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function D0(a,e){Bt.M(a,e);var t=Nl;if(t&&a){var n=Xn(t).hoistableScripts,i=kl(a),s=n.get(i);s||(s=t.querySelector(Ki(i)),s||(a=j({src:a,async:!0,type:"module"},e),(e=Ve.get(i))&&Zo(a,e),s=t.createElement("script"),le(s),he(s,"link",a),t.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function k2(a,e,t,n){var i=(i=sa.current)?nu(i):null;if(!i)throw Error(u(446));switch(a){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(e=Tl(t.href),t=Xn(i).hoistableStyles,n=t.get(e),n||(n={type:"style",instance:null,count:0,state:null},t.set(e,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){a=Tl(t.href);var s=Xn(i).hoistableStyles,f=s.get(a);if(f||(i=i.ownerDocument||i,f={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(a,f),(s=i.querySelector(Bi(a)))&&!s._p&&(f.instance=s,f.state.loading=5),Ve.has(a)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Ve.set(a,t),s||B0(i,a,t,f.state))),e&&n===null)throw Error(u(528,""));return f}if(e&&n!==null)throw Error(u(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=kl(t),t=Xn(i).hoistableScripts,n=t.get(e),n||(n={type:"script",instance:null,count:0,state:null},t.set(e,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,a))}}function Tl(a){return'href="'+Oe(a)+'"'}function Bi(a){return'link[rel="stylesheet"]['+a+"]"}function C2(a){return j({},a,{"data-precedence":a.precedence,precedence:null})}function B0(a,e,t,n){a.querySelector('link[rel="preload"][as="style"]['+e+"]")?n.loading=1:(e=a.createElement("link"),n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2}),he(e,"link",t),le(e),a.head.appendChild(e))}function kl(a){return'[src="'+Oe(a)+'"]'}function Ki(a){return"script[async]"+a}function D2(a,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var n=a.querySelector('style[data-href~="'+Oe(t.href)+'"]');if(n)return e.instance=n,le(n),n;var i=j({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return n=(a.ownerDocument||a).createElement("style"),le(n),he(n,"style",i),lu(n,t.precedence,a),e.instance=n;case"stylesheet":i=Tl(t.href);var s=a.querySelector(Bi(i));if(s)return e.state.loading|=4,e.instance=s,le(s),s;n=C2(t),(i=Ve.get(i))&&Vo(n,i),s=(a.ownerDocument||a).createElement("link"),le(s);var f=s;return f._p=new Promise(function(v,S){f.onload=v,f.onerror=S}),he(s,"link",n),e.state.loading|=4,lu(s,t.precedence,a),e.instance=s;case"script":return s=kl(t.src),(i=a.querySelector(Ki(s)))?(e.instance=i,le(i),i):(n=t,(i=Ve.get(s))&&(n=j({},t),Zo(n,i)),a=a.ownerDocument||a,i=a.createElement("script"),le(i),he(i,"link",n),a.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(u(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,lu(n,t.precedence,a));return e.instance}function lu(a,e,t){for(var n=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,s=i,f=0;f<n.length;f++){var v=n[f];if(v.dataset.precedence===e)s=v;else if(s!==i)break}s?s.parentNode.insertBefore(a,s.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(a,e.firstChild))}function Vo(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.title==null&&(a.title=e.title)}function Zo(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.integrity==null&&(a.integrity=e.integrity)}var iu=null;function B2(a,e,t){if(iu===null){var n=new Map,i=iu=new Map;i.set(t,n)}else i=iu,n=i.get(t),n||(n=new Map,i.set(t,n));if(n.has(a))return n;for(n.set(a,null),t=t.getElementsByTagName(a),i=0;i<t.length;i++){var s=t[i];if(!(s[Zl]||s[ue]||a==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var f=s.getAttribute(e)||"";f=a+f;var v=n.get(f);v?v.push(s):n.set(f,[s])}}return n}function K2(a,e,t){a=a.ownerDocument||a,a.head.insertBefore(t,e==="title"?a.querySelector("head > title"):null)}function K0(a,e,t){if(t===1||e.itemProp!=null)return!1;switch(a){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(a=e.disabled,typeof e.precedence=="string"&&a==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function z2(a){return!(a.type==="stylesheet"&&(a.state.loading&3)===0)}function z0(a,e,t,n){if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var i=Tl(n.href),s=e.querySelector(Bi(i));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(a.count++,a=ru.bind(a),e.then(a,a)),t.state.loading|=4,t.instance=s,le(s);return}s=e.ownerDocument||e,n=C2(n),(i=Ve.get(i))&&Vo(n,i),s=s.createElement("link"),le(s);var f=s;f._p=new Promise(function(v,S){f.onload=v,f.onerror=S}),he(s,"link",n),t.instance=s}a.stylesheets===null&&(a.stylesheets=new Map),a.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(a.count++,t=ru.bind(a),e.addEventListener("load",t),e.addEventListener("error",t))}}var Xo=0;function w0(a,e){return a.stylesheets&&a.count===0&&su(a,a.stylesheets),0<a.count||0<a.imgCount?function(t){var n=setTimeout(function(){if(a.stylesheets&&su(a,a.stylesheets),a.unsuspend){var s=a.unsuspend;a.unsuspend=null,s()}},6e4+e);0<a.imgBytes&&Xo===0&&(Xo=62500*f0());var i=setTimeout(function(){if(a.waitingForImages=!1,a.count===0&&(a.stylesheets&&su(a,a.stylesheets),a.unsuspend)){var s=a.unsuspend;a.unsuspend=null,s()}},(a.imgBytes>Xo?50:800)+e);return a.unsuspend=t,function(){a.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function ru(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)su(this,this.stylesheets);else if(this.unsuspend){var a=this.unsuspend;this.unsuspend=null,a()}}}var uu=null;function su(a,e){a.stylesheets=null,a.unsuspend!==null&&(a.count++,uu=new Map,e.forEach(E0,a),uu=null,ru.call(a))}function E0(a,e){if(!(e.state.loading&4)){var t=uu.get(a);if(t)var n=t.get(null);else{t=new Map,uu.set(a,t);for(var i=a.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<i.length;s++){var f=i[s];(f.nodeName==="LINK"||f.getAttribute("media")!=="not all")&&(t.set(f.dataset.precedence,f),n=f)}n&&t.set(null,n)}i=e.instance,f=i.getAttribute("data-precedence"),s=t.get(f)||n,s===n&&t.set(null,i),t.set(f,i),this.count++,n=ru.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),s?s.parentNode.insertBefore(i,s.nextSibling):(a=a.nodeType===9?a.head:a,a.insertBefore(i,a.firstChild)),e.state.loading|=4}}var zi={$$typeof:U,Provider:null,Consumer:null,_currentValue:na,_currentValue2:na,_threadCount:0};function R0(a,e,t,n,i,s,f,v,S){this.tag=1,this.containerInfo=a,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=_u(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_u(0),this.hiddenUpdates=_u(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=s,this.onRecoverableError=f,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=S,this.incompleteTransitions=new Map}function w2(a,e,t,n,i,s,f,v,S,K,_,q){return a=new R0(a,e,t,f,S,K,_,q,v),e=1,s===!0&&(e|=24),s=Be(3,null,null,e),a.current=s,s.stateNode=a,e=Ts(),e.refCount++,a.pooledCache=e,e.refCount++,s.memoizedState={element:n,isDehydrated:t,cache:e},Bs(s),a}function E2(a){return a?(a=ll,a):ll}function R2(a,e,t,n,i,s){i=E2(i),n.context===null?n.context=i:n.pendingContext=i,n=qt(e),n.payload={element:t},s=s===void 0?null:s,s!==null&&(n.callback=s),t=Vt(a,n,e),t!==null&&(Te(t,a,e),ci(t,a,e))}function U2(a,e){if(a=a.memoizedState,a!==null&&a.dehydrated!==null){var t=a.retryLane;a.retryLane=t!==0&&t<e?t:e}}function Qo(a,e){U2(a,e),(a=a.alternate)&&U2(a,e)}function P2(a){if(a.tag===13||a.tag===31){var e=jn(a,67108864);e!==null&&Te(e,a,67108864),Qo(a,67108864)}}function O2(a){if(a.tag===13||a.tag===31){var e=Re();e=Yu(e);var t=jn(a,e);t!==null&&Te(t,a,e),Qo(a,e)}}var ou=!0;function U0(a,e,t,n){var i=L.T;L.T=null;var s=Q.p;try{Q.p=2,Wo(a,e,t,n)}finally{Q.p=s,L.T=i}}function P0(a,e,t,n){var i=L.T;L.T=null;var s=Q.p;try{Q.p=8,Wo(a,e,t,n)}finally{Q.p=s,L.T=i}}function Wo(a,e,t,n){if(ou){var i=$o(n);if(i===null)Uo(a,e,n,cu,t),H2(a,n);else if(G0(i,a,e,t,n))n.stopPropagation();else if(H2(a,n),e&4&&-1<O0.indexOf(a)){for(;i!==null;){var s=Zn(i);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var f=gn(s.pendingLanes);if(f!==0){var v=s;for(v.pendingLanes|=2,v.entangledLanes|=2;f;){var S=1<<31-Ce(f);v.entanglements[1]|=S,f&=~S}ut(s),(ka&6)===0&&(Vr=fe()+500,Ti(0))}}break;case 31:case 13:v=jn(s,2),v!==null&&Te(v,s,2),Xr(),Qo(s,2)}if(s=$o(n),s===null&&Uo(a,e,n,cu,t),s===i)break;i=s}i!==null&&n.stopPropagation()}else Uo(a,e,n,null,t)}}function $o(a){return a=Fu(a),Fo(a)}var cu=null;function Fo(a){if(cu=null,a=Vn(a),a!==null){var e=d(a);if(e===null)a=null;else{var t=e.tag;if(t===13){if(a=m(e),a!==null)return a;a=null}else if(t===31){if(a=g(e),a!==null)return a;a=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;a=null}else e!==a&&(a=null)}}return cu=a,null}function G2(a){switch(a){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Yl()){case Ii:return 2;case Z:return 8;case ha:case Ba:return 32;case ye:return 268435456;default:return 32}default:return 32}}var Io=!1,nn=null,ln=null,rn=null,wi=new Map,Ei=new Map,un=[],O0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function H2(a,e){switch(a){case"focusin":case"focusout":nn=null;break;case"dragenter":case"dragleave":ln=null;break;case"mouseover":case"mouseout":rn=null;break;case"pointerover":case"pointerout":wi.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ei.delete(e.pointerId)}}function Ri(a,e,t,n,i,s){return a===null||a.nativeEvent!==s?(a={blockedOn:e,domEventName:t,eventSystemFlags:n,nativeEvent:s,targetContainers:[i]},e!==null&&(e=Zn(e),e!==null&&P2(e)),a):(a.eventSystemFlags|=n,e=a.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),a)}function G0(a,e,t,n,i){switch(e){case"focusin":return nn=Ri(nn,a,e,t,n,i),!0;case"dragenter":return ln=Ri(ln,a,e,t,n,i),!0;case"mouseover":return rn=Ri(rn,a,e,t,n,i),!0;case"pointerover":var s=i.pointerId;return wi.set(s,Ri(wi.get(s)||null,a,e,t,n,i)),!0;case"gotpointercapture":return s=i.pointerId,Ei.set(s,Ri(Ei.get(s)||null,a,e,t,n,i)),!0}return!1}function L2(a){var e=Vn(a.target);if(e!==null){var t=d(e);if(t!==null){if(e=t.tag,e===13){if(e=m(t),e!==null){a.blockedOn=e,eh(a.priority,function(){O2(t)});return}}else if(e===31){if(e=g(t),e!==null){a.blockedOn=e,eh(a.priority,function(){O2(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){a.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}a.blockedOn=null}function hu(a){if(a.blockedOn!==null)return!1;for(var e=a.targetContainers;0<e.length;){var t=$o(a.nativeEvent);if(t===null){t=a.nativeEvent;var n=new t.constructor(t.type,t);$u=n,t.target.dispatchEvent(n),$u=null}else return e=Zn(t),e!==null&&P2(e),a.blockedOn=t,!1;e.shift()}return!0}function _2(a,e,t){hu(a)&&t.delete(e)}function H0(){Io=!1,nn!==null&&hu(nn)&&(nn=null),ln!==null&&hu(ln)&&(ln=null),rn!==null&&hu(rn)&&(rn=null),wi.forEach(_2),Ei.forEach(_2)}function du(a,e){a.blockedOn===e&&(a.blockedOn=null,Io||(Io=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,H0)))}var fu=null;function Y2(a){fu!==a&&(fu=a,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){fu===a&&(fu=null);for(var e=0;e<a.length;e+=3){var t=a[e],n=a[e+1],i=a[e+2];if(typeof n!="function"){if(Fo(n||t)===null)continue;break}var s=Zn(t);s!==null&&(a.splice(e,3),e-=3,Ws(s,{pending:!0,data:i,method:t.method,action:n},n,i))}}))}function Cl(a){function e(S){return du(S,a)}nn!==null&&du(nn,a),ln!==null&&du(ln,a),rn!==null&&du(rn,a),wi.forEach(e),Ei.forEach(e);for(var t=0;t<un.length;t++){var n=un[t];n.blockedOn===a&&(n.blockedOn=null)}for(;0<un.length&&(t=un[0],t.blockedOn===null);)L2(t),t.blockedOn===null&&un.shift();if(t=(a.ownerDocument||a).$$reactFormReplay,t!=null)for(n=0;n<t.length;n+=3){var i=t[n],s=t[n+1],f=i[je]||null;if(typeof s=="function")f||Y2(t);else if(f){var v=null;if(s&&s.hasAttribute("formAction")){if(i=s,f=s[je]||null)v=f.formAction;else if(Fo(i)!==null)continue}else v=f.action;typeof v=="function"?t[n+1]=v:(t.splice(n,3),n-=3),Y2(t)}}}function J2(){function a(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(f){return i=f})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),n||setTimeout(t,20)}function t(){if(!n&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",a),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){n=!0,navigation.removeEventListener("navigate",a),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function ac(a){this._internalRoot=a}mu.prototype.render=ac.prototype.render=function(a){var e=this._internalRoot;if(e===null)throw Error(u(409));var t=e.current,n=Re();R2(t,n,a,e,null,null)},mu.prototype.unmount=ac.prototype.unmount=function(){var a=this._internalRoot;if(a!==null){this._internalRoot=null;var e=a.containerInfo;R2(a.current,2,null,a,null,null),Xr(),e[qn]=null}};function mu(a){this._internalRoot=a}mu.prototype.unstable_scheduleHydration=function(a){if(a){var e=ah();a={blockedOn:null,target:a,priority:e};for(var t=0;t<un.length&&e!==0&&e<un[t].priority;t++);un.splice(t,0,a),t===0&&L2(a)}};var q2=o.version;if(q2!=="19.2.3")throw Error(u(527,q2,"19.2.3"));Q.findDOMNode=function(a){var e=a._reactInternals;if(e===void 0)throw typeof a.render=="function"?Error(u(188)):(a=Object.keys(a).join(","),Error(u(268,a)));return a=y(e),a=a!==null?b(a):null,a=a===null?null:a.stateNode,a};var L0={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:L,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var gu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!gu.isDisabled&&gu.supportsFiber)try{Fe=gu.inject(L0),ke=gu}catch{}}return Pi.createRoot=function(a,e){if(!h(a))throw Error(u(299));var t=!1,n="",i=Fd,s=Id,f=a1;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(f=e.onRecoverableError)),e=w2(a,1,!1,null,null,t,n,null,i,s,f,J2),a[qn]=e.current,Ro(a),new ac(e)},Pi.hydrateRoot=function(a,e,t){if(!h(a))throw Error(u(299));var n=!1,i="",s=Fd,f=Id,v=a1,S=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(f=t.onCaughtError),t.onRecoverableError!==void 0&&(v=t.onRecoverableError),t.formState!==void 0&&(S=t.formState)),e=w2(a,1,!0,e,t??null,n,i,S,s,f,v,J2),e.context=E2(null),t=e.current,n=Re(),n=Yu(n),i=qt(n),i.callback=null,Vt(t,i,n),t=n,e.current.lanes=t,Vl(e,t),ut(e),a[qn]=e.current,Ro(a),new mu(e)},Pi.version="19.2.3",Pi}var e7;function F0(){if(e7)return nc.exports;e7=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(o){console.error(o)}}return r(),nc.exports=$0(),nc.exports}var I0=F0();function t7(r,o){try{const l=window.localStorage.getItem(r);return l?JSON.parse(l):o}catch(l){return console.warn(`Could not read "${r}":`,l),o}}function jc(r,o){const[l,u]=w.useState(()=>t7(r,o)),h=w.useRef(l),d=w.useRef(o),m=w.useCallback(g=>{const p=g instanceof Function?g(h.current):g;h.current=p,u(p);try{window.localStorage.setItem(r,JSON.stringify(p))}catch(y){console.warn(`Could not save "${r}":`,y)}},[r]);return w.useEffect(()=>{const g=p=>{p.key!==r&&p.key!==null||(h.current=t7(r,d.current),u(h.current))};return window.addEventListener("storage",g),()=>window.removeEventListener("storage",g)},[r]),[l,m]}const a8=`Mumbai|Maharashtra|19.073|72.883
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
Chiknayakanhalli|Karnataka|13.416|76.621`,e8=`Andorra|Andorra|42.5|1.517|Europe/Andorra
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
Harare|Zimbabwe|-17.833|31.05|Africa/Harare`,El={name:"New Delhi",latitude:28.6139,longitude:77.209,timezone:"Asia/Kolkata",timezoneOffset:5.5},t8=[{id:"new-delhi",name:"New Delhi",country:"India",latitude:28.6139,longitude:77.209,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"mumbai",name:"Mumbai",country:"India",latitude:19.076,longitude:72.8777,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"kolkata",name:"Kolkata",country:"India",latitude:22.5726,longitude:88.3639,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"chennai",name:"Chennai",country:"India",latitude:13.0827,longitude:80.2707,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"bangalore",name:"Bangalore",country:"India",latitude:12.9716,longitude:77.5946,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"hyderabad",name:"Hyderabad",country:"India",latitude:17.385,longitude:78.4867,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"ahmedabad",name:"Ahmedabad",country:"India",latitude:23.0225,longitude:72.5714,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"pune",name:"Pune",country:"India",latitude:18.5204,longitude:73.8567,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"jaipur",name:"Jaipur",country:"India",latitude:26.9124,longitude:75.7873,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"lucknow",name:"Lucknow",country:"India",latitude:26.8467,longitude:80.9462,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"varanasi",name:"Varanasi",country:"India",latitude:25.3176,longitude:82.9739,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"ujjain",name:"Ujjain",country:"India",latitude:23.1765,longitude:75.7885,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"patna",name:"Patna",country:"India",latitude:25.5941,longitude:85.1376,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"karachi",name:"Karachi",country:"Pakistan",latitude:24.8607,longitude:67.0011,timezone:"Asia/Karachi",timezoneOffset:5},{id:"lahore",name:"Lahore",country:"Pakistan",latitude:31.5497,longitude:74.3436,timezone:"Asia/Karachi",timezoneOffset:5},{id:"islamabad",name:"Islamabad",country:"Pakistan",latitude:33.6844,longitude:73.0479,timezone:"Asia/Karachi",timezoneOffset:5},{id:"dhaka",name:"Dhaka",country:"Bangladesh",latitude:23.8103,longitude:90.4125,timezone:"Asia/Dhaka",timezoneOffset:6},{id:"kathmandu",name:"Kathmandu",country:"Nepal",latitude:27.7172,longitude:85.324,timezone:"Asia/Kathmandu",timezoneOffset:5.75},{id:"colombo",name:"Colombo",country:"Sri Lanka",latitude:6.9271,longitude:79.8612,timezone:"Asia/Colombo",timezoneOffset:5.5},{id:"dubai",name:"Dubai",country:"UAE",latitude:25.2048,longitude:55.2708,timezone:"Asia/Dubai",timezoneOffset:4},{id:"riyadh",name:"Riyadh",country:"Saudi Arabia",latitude:24.7136,longitude:46.6753,timezone:"Asia/Riyadh",timezoneOffset:3},{id:"mecca",name:"Mecca",country:"Saudi Arabia",latitude:21.4225,longitude:39.8262,timezone:"Asia/Riyadh",timezoneOffset:3},{id:"singapore",name:"Singapore",country:"Singapore",latitude:1.3521,longitude:103.8198,timezone:"Asia/Singapore",timezoneOffset:8},{id:"kuala-lumpur",name:"Kuala Lumpur",country:"Malaysia",latitude:3.139,longitude:101.6869,timezone:"Asia/Kuala_Lumpur",timezoneOffset:8},{id:"jakarta",name:"Jakarta",country:"Indonesia",latitude:-6.2088,longitude:106.8456,timezone:"Asia/Jakarta",timezoneOffset:7},{id:"london",name:"London",country:"UK",latitude:51.5074,longitude:-.1278,timezone:"Europe/London",timezoneOffset:0},{id:"new-york",name:"New York",country:"USA",latitude:40.7128,longitude:-74.006,timezone:"America/New_York",timezoneOffset:-5},{id:"los-angeles",name:"Los Angeles",country:"USA",latitude:34.0522,longitude:-118.2437,timezone:"America/Los_Angeles",timezoneOffset:-8},{id:"toronto",name:"Toronto",country:"Canada",latitude:43.6532,longitude:-79.3832,timezone:"America/Toronto",timezoneOffset:-5},{id:"sydney",name:"Sydney",country:"Australia",latitude:-33.8688,longitude:151.2093,timezone:"Australia/Sydney",timezoneOffset:11},{id:"melbourne",name:"Melbourne",country:"Australia",latitude:-37.8136,longitude:144.9631,timezone:"Australia/Melbourne",timezoneOffset:11},{id:"johannesburg",name:"Johannesburg",country:"South Africa",latitude:-26.2041,longitude:28.0473,timezone:"Africa/Johannesburg",timezoneOffset:2},{id:"nairobi",name:"Nairobi",country:"Kenya",latitude:-1.2921,longitude:36.8219,timezone:"Africa/Nairobi",timezoneOffset:3}],n7={bengaluru:"bangalore",bangalore:"bengaluru",bombay:"mumbai",calcutta:"kolkata",madras:"chennai",gurgaon:"gurugram",gurugram:"gurgaon",allahabad:"prayagraj",prayagraj:"allahabad",baroda:"vadodara",mysore:"mysuru",mysuru:"mysore",panjim:"panaji",madgaon:"margao",trivandrum:"thiruvananthapuram",poona:"pune",benares:"varanasi",banaras:"varanasi",kashi:"varanasi",cochin:"kochi",kochi:"cochin",calicut:"kozhikode",mangalore:"mangaluru",mangaluru:"mangalore",pondicherry:"puducherry",simla:"shimla",vizag:"visakhapatnam",makkah:"mecca",madinah:"medina"},n8=`Panaji|Goa|15.499|73.828
Margao|Goa|15.273|73.958
Ponda|Goa|15.403|74.015
Bicholim|Goa|15.589|73.947
Canacona|Goa|15.01|74.05
Curchorem|Goa|15.263|74.109`,l8=`Medina|Saudi Arabia|24.469|39.611|Asia/Riyadh
Jeddah|Saudi Arabia|21.543|39.173|Asia/Riyadh
Abu Dhabi|United Arab Emirates|24.454|54.377|Asia/Dubai
Sharjah|United Arab Emirates|25.346|55.421|Asia/Dubai
Birmingham|Britain (UK)|52.486|-1.89|Europe/London
Manchester|Britain (UK)|53.481|-2.242|Europe/London
San Francisco|United States|37.775|-122.419|America/Los_Angeles
Houston|United States|29.76|-95.37|America/Chicago
Washington|United States|38.907|-77.037|America/New_York`,Au=r=>r.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function Z7(r,o=new Date){try{const l=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:r,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"}).formatToParts(o).map(u=>[u.type,Number(u.value)]));return Math.round((Date.UTC(l.year,l.month-1,l.day,l.hour,l.minute)-o.getTime())/9e5)/4}catch{return 0}}let uc=null;function i8(){if(uc)return uc;const r=new Set,o=[],l=h=>{const d=`${Au(h.name)}|${Math.round(h.latitude)}|${Math.round(h.longitude)}`;r.has(d)||(r.add(d),o.push({place:h,name:Au(h.name),region:Au(h.country)}))};t8.forEach(l);const u=(h,d)=>h.split(`
`).forEach(m=>{const[g,p,y,b,j=d??"UTC"]=m.split("|");l({id:`${g}-${y}-${b}`,name:g,country:d?`${p}, India`:p,latitude:Number(y),longitude:Number(b),timezone:j,timezoneOffset:d?5.5:NaN})});return u(n8,"Asia/Kolkata"),u(a8,"Asia/Kolkata"),u(l8),u(e8),uc=o}function r8(r,o=12){const l=Au(r);if(!l)return[];const u=[l,...n7[l]?[n7[l]]:[]],h=d=>Math.min(...u.map(m=>d.name===m?0:d.name.startsWith(m)?1:` ${d.name}`.includes(` ${m}`)?2:d.region.startsWith(m)?3:d.name.includes(m)?4:` ${d.region}`.includes(` ${m}`)?5:9));return i8().map((d,m)=>({f:d,i:m,s:h(d)})).filter(d=>d.s<9).sort((d,m)=>d.s-m.s||d.i-m.i).slice(0,o).map(({f:{place:d}})=>Number.isNaN(d.timezoneOffset)?{...d,timezoneOffset:Z7(d.timezone)}:d)}function u8(r){const o=r.match(/^\s*(-?\d{1,2}(?:\.\d+)?)\s*[, ]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/);if(!o||!s8(Number(o[1]),Number(o[2])))return null;const l=Intl.DateTimeFormat().resolvedOptions().timeZone;return{id:"typed",name:`${o[1]}, ${o[2]}`,country:"These coordinates",latitude:Number(o[1]),longitude:Number(o[2]),timezone:l,timezoneOffset:Z7(l)}}function s8(r,o){return r>=-90&&r<=90&&o>=-180&&o<=180}function o8(r,o){const l=r>=0?"N":"S",u=o>=0?"E":"W";return`${Math.abs(r).toFixed(4)}°${l}, ${Math.abs(o).toFixed(4)}°${u}`}const sc=r=>({fontSize:34,fontWeight:"semibold",textColor:"",language:"english",headerFormat:"full",...r}),wl={theme:"light",layout:"horizontal",cellShape:"square",monthView:"month",primaryCalendar:"gregorian",enabledCalendars:["gregorian","hijri"],firstDayOfWeek:1,showSunTimes:!0,weekdayColors:{default:"",friday:"",saturday:"",sunday:""},weekdayColorMode:"text",weekdayHeader:{fontSize:12,fontWeight:"semibold",format:"short-cap"},headerTypography:{fontSize:32,fontWeight:"normal"},pictureHeader:{enabled:!1,imageData:"",height:"medium",fit:"cover",position:"center",borderRadius:"medium",showCaption:!1,caption:"",captionPosition:"below"},gregorianSettings:sc({}),hijriSettings:sc({language:"urdu"}),panchangSettings:sc({language:"hindi"}),hijriAdjustment:0,hijriRule:"local",monthSystem:"purnimanta",panchangAdjustment:0,moonIconStyle:"realistic",userLocation:El,englishOnly:!1,glance:"day"};function c8(r){if(!r.englishOnly)return r;const o=l=>({...l,language:"english"});return{...r,gregorianSettings:o(r.gregorianSettings),hijriSettings:o(r.hijriSettings),panchangSettings:o(r.panchangSettings)}}const Rl=["gregorian","hijri","panchang"];function h8(r,o){const l=r.enabledCalendars.includes(o)?r.enabledCalendars:r.enabledCalendars.map(u=>u===r.primaryCalendar?o:u);return{primaryCalendar:o,enabledCalendars:Rl.filter(u=>l.includes(u))}}function d8(r,o,l){return{enabledCalendars:Rl.filter(u=>u===r.primaryCalendar||(u===o?l:r.enabledCalendars.includes(u)))}}const pu=r=>typeof r=="object"&&r!==null&&!Array.isArray(r),f8=new Set(["#000000","#1f2937","#059669","#7c3aed","#dc2626","#374151"]);function l7(r){if(!pu(r))return wl;const o=!("hijriRule"in r),l=Object.keys(r).length>0?{cellShape:"tall",theme:"dark"}:{},u={...wl,...l};for(const[g,p]of Object.entries(wl)){const y=r[g];if(y!=null)if(pu(p)){if(!pu(y))continue;const b=Object.fromEntries(Object.entries(y).filter(([j,M])=>j in p&&M!==void 0));if(o&&g!=="pictureHeader"&&g!=="userLocation")for(const[j,M]of Object.entries(b))(typeof M=="string"&&f8.has(M)||j==="fontSize"&&(M===70||M===24)||g==="weekdayHeader"&&j==="format")&&delete b[j];u[g]={...p,...b}}else typeof y==typeof p&&Array.isArray(y)===Array.isArray(p)&&(u[g]=y)}pu(r.calendars)&&(u.enabledCalendars=Object.keys(r.calendars).filter(g=>r.calendars[g]));const h=u,d=Rl,m=d.filter(g=>h.enabledCalendars.includes(g));return d.includes(h.primaryCalendar)||(h.primaryCalendar="gregorian"),r.displayMode==="single"?h.enabledCalendars=[h.primaryCalendar]:h.enabledCalendars=m.includes(h.primaryCalendar)?m:[h.primaryCalendar,...m],h}const m8=r=>r?{...wl,theme:"dark",cellShape:"tall"}:wl,i7="calendar-settings-v4",r7=()=>window.AndroidBridge,X7=w.createContext(void 0);function g8({children:r}){const[o,l]=jc(i7,m8(r7()?.wasUpdated?.()??!1));w.useEffect(()=>{window.localStorage.getItem(i7)===null&&l(g=>g)},[l]);const u=w.useMemo(()=>c8(l7(o)),[o]),h=w.useCallback(g=>{l(p=>{const y=l7(p);return{...y,...g(y)}})},[l]),d=w.useMemo(()=>({updateSettings:g=>h(()=>g),updateWeekdayColors:g=>h(p=>({weekdayColors:{...p.weekdayColors,...g}})),updatePictureHeader:g=>h(p=>({pictureHeader:{...p.pictureHeader,...g}})),updateCalendarSettings:(g,p)=>h(y=>{const b=`${g}Settings`;return{[b]:{...y[b],...p}}}),updateHeaderTypography:g=>h(p=>({headerTypography:{...p.headerTypography,...g}})),updateWeekdayHeader:g=>h(p=>({weekdayHeader:{...p.weekdayHeader,...g}})),updateLocation:g=>h(()=>({userLocation:g})),setMain:g=>h(p=>h8(p,g)),setBeside:(g,p)=>h(y=>d8(y,g,p)),toggleTheme:()=>h(g=>({theme:g.theme==="dark"?"light":"dark"})),resetSettings:()=>l(wl)}),[h,l]);w.useEffect(()=>{document.documentElement.setAttribute("data-theme",u.theme),r7()?.setTheme?.(u.theme==="light")},[u.theme]);const m=w.useMemo(()=>({settings:u,...d}),[u,d]);return c.jsx(X7.Provider,{value:m,children:r})}function ne(){const r=w.useContext(X7);if(!r)throw new Error("useSettings must be used within a SettingsProvider");return r}const p8=[{id:"1",title:"New Year",date:"2026-01-01",emoji:"🎉",recurring:"yearly",calendarType:"gregorian"}],oc=()=>`${Date.now()}-${Math.random().toString(36).slice(2,11)}`,Q7=w.createContext(void 0);function y8({children:r}){const[o,l]=jc("calendar-events",p8),[u,h]=jc("calendar-trackers",[]),d=w.useCallback(M=>{const T={...M,id:oc()};l(C=>[...C,T])},[l]),m=w.useCallback((M,T)=>{l(C=>C.map(H=>H.id===M?{...H,...T}:H))},[l]),g=w.useCallback(M=>{l(T=>T.filter(C=>C.id!==M))},[l]),p=w.useCallback(M=>{l(T=>[...T,...M.map(C=>({...C,id:oc()}))])},[l]),y=w.useCallback(M=>{h(T=>M.id?T.map(C=>C.id===M.id?{...M,id:C.id}:C):[...T,{...M,id:oc()}])},[h]),b=w.useCallback(M=>h(T=>T.filter(C=>C.id!==M)),[h]),j=w.useMemo(()=>({events:o,addEvent:d,addEvents:p,updateEvent:m,deleteEvent:g,trackers:u,saveTracker:y,deleteTracker:b}),[o,d,p,m,g,u,y,b]);return c.jsx(Q7.Provider,{value:j,children:r})}function Ut(){const r=w.useContext(Q7);if(r===void 0)throw new Error("useEvents must be used within an EventsProvider");return r}const Ku={light:300,normal:400,semibold:600,bold:700},v8={small:"80px",medium:"120px",large:"160px",xlarge:"200px"},b8={none:"0",small:"0.375rem",medium:"0.5rem",large:"0.75rem"},j8={western:["0","1","2","3","4","5","6","7","8","9"],arabic:["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"],urdu:["۰","۱","۲","۳","۴","۵","۶","۷","۸","۹"],hindi:["०","१","२","३","४","५","६","७","८","९"]};function Kt(r,o){const l=j8[o];return String(r).split("").map(u=>{if(u==="-")return"-";if(u===".")return".";const h=parseInt(u,10);return isNaN(h)?u:l[h]}).join("")}const W7={english:{full:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],short:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],letter:["S","M","T","W","T","F","S"]},arabic:{full:["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"],short:["أحد","إثن","ثلا","أرب","خمي","جمع","سبت"],letter:["ح","ن","ث","ر","خ","ج","س"]},urdu:{full:["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"],short:["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"],letter:["ا","پ","م","ب","ج","ج","ہ"]},hindi:{full:["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"],short:["रवि","सोम","मंगल","बुध","गुरु","शुक्र","शनि"],letter:["र","सो","मं","बु","गु","शु","श"]}},M8={english:["January","February","March","April","May","June","July","August","September","October","November","December"],urdu:["جنوری","فروری","مارچ","اپریل","مئی","جون","جولائی","اگست","ستمبر","اکتوبر","نومبر","دسمبر"],hindi:["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"]},Mc={english:["Muharram","Safar","Rabi al-Awwal","Rabi al-Thani","Jumada al-Awwal","Jumada al-Thani","Rajab","Shaban","Ramadan","Shawwal","Dhul Qadah","Dhul Hijjah"],arabic:["محرم","صفر","ربيع الأول","ربيع الثاني","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"],urdu:["محرم","صفر","ربیع الاول","ربیع الثانی","جمادی الاول","جمادی الثانی","رجب","شعبان","رمضان","شوال","ذوالقعدہ","ذوالحجہ"]},S8={english:["Chaitra","Vaishakha","Jyeshtha","Ashadha","Shravana","Bhadrapada","Ashwin","Kartik","Margashirsha","Pausha","Magha","Phalguna"],hindi:["चैत्र","वैशाख","ज्येष्ठ","आषाढ़","श्रावण","भाद्रपद","आश्विन","कार्तिक","मार्गशीर्ष","पौष","माघ","फाल्गुन"]};function xu(r,o,l){const u=r==="hijri"?Mc:r==="panchang"?S8:M8;return(u[l]??u.english)[o-1]}const On=r=>r==="english"?"western":r,A8=[[175347046,0,0],[3341656,4.6692568,6283.07585],[34894,4.6261,12566.1517],[3497,2.7441,5753.3849],[3418,2.8289,3.5231],[3136,3.6277,77713.7715],[2676,4.4181,7860.4194],[2343,6.1352,3930.2097],[1324,.7425,11506.7698],[1273,2.0371,529.691],[1199,1.1096,1577.3435],[990,5.233,5884.927],[902,2.045,26.298],[857,3.508,398.149],[780,1.179,5223.694],[753,2.533,5507.553],[505,4.583,18849.228],[492,4.205,775.523],[357,2.92,.067],[317,5.849,11790.629],[284,1.899,796.298],[271,.315,10977.079],[243,.345,5486.778],[206,4.806,2544.314],[205,1.869,5573.143],[202,2.458,6069.777],[156,.833,213.299],[132,3.411,2942.463],[126,1.083,20.775],[115,.645,.98],[103,.636,4694.003],[102,.976,15720.839],[102,4.267,7.114],[99,6.21,2146.17],[98,.68,155.42],[86,5.98,161000.69],[85,1.3,6275.96],[85,3.67,71430.7],[80,1.81,17260.15],[79,3.04,12036.46],[75,1.76,5088.63],[74,3.5,3154.69],[74,4.68,801.82],[70,.83,9437.76],[62,3.98,8827.39],[61,1.82,7084.9],[57,2.78,6286.6],[56,4.39,14143.5],[56,3.47,6279.55],[52,.19,12139.55],[52,1.33,1748.02],[51,.28,5856.48],[49,.49,1194.45],[41,5.37,8429.24],[41,2.4,19651.05],[39,6.17,10447.39],[37,6.04,10213.29],[37,2.57,1059.38],[36,1.71,2352.87],[36,1.78,6812.77],[33,.59,17789.85],[30,.44,83996.85],[30,2.74,1349.87],[25,3.16,4690.48]],x8=[[628331966747,0,0],[206059,2.678235,6283.07585],[4303,2.6351,12566.1517],[425,1.59,3.523],[119,5.796,26.298],[109,2.966,1577.344],[93,2.59,18849.23],[72,1.14,529.69],[68,1.87,398.15],[67,4.41,5507.55],[59,2.89,5223.69],[56,2.17,155.42],[45,.4,796.3],[36,.47,775.52],[29,2.65,7.11],[21,5.34,.98],[19,1.85,5486.78],[19,4.97,213.3],[17,2.99,6275.96],[16,.03,2544.31],[16,1.43,2146.17],[15,1.21,10977.08],[12,2.83,1748.02],[12,3.26,5088.63],[12,5.27,1194.45],[12,2.08,4694],[11,.77,553.57],[10,1.3,6286.6],[10,4.24,1349.87],[9,2.7,242.73],[9,5.64,951.72],[8,5.3,2352.87],[6,2.65,9437.76],[6,4.67,4690.48]],N8=[[52919,0,0],[8720,1.0721,6283.0758],[309,.867,12566.152],[27,.05,3.52],[16,5.19,26.3],[16,3.68,155.42],[10,.76,18849.23],[9,2.06,77713.77],[7,.83,775.52],[5,4.66,1577.34],[4,1.03,7.11],[4,3.44,5573.14],[3,5.14,796.3],[3,6.05,5507.55],[3,1.19,242.73],[3,6.12,529.69],[3,.31,398.15],[3,2.28,553.57],[2,4.38,5223.69],[2,3.75,.98]],T8=[[289,5.844,6283.076],[35,0,0],[17,5.49,12566.15],[3,5.2,155.42],[1,4.72,3.52],[1,5.3,18849.23],[1,5.97,242.73]],k8=[[114,3.142,0],[8,4.13,6283.08],[1,3.84,12566.15]],C8=[[1,3.14,0]],D8=[[280,3.199,84334.662],[102,5.422,5507.553],[80,3.88,5223.69],[44,3.7,2352.87],[32,4,1577.34]],B8=[[9,3.9,5507.55],[6,1.73,5223.69]],K8=[[100013989,0,0],[1670700,3.0984635,6283.07585],[13956,3.05525,12566.1517],[3084,5.1985,77713.7715],[1628,1.1739,5753.3849],[1576,2.8469,7860.4194],[925,5.453,11506.77],[542,4.564,3930.21],[472,3.661,5884.927],[346,.964,5507.553],[329,5.9,5223.694],[307,.299,5573.143],[243,4.273,11790.629],[212,5.847,1577.344],[186,5.022,10977.079],[175,3.012,18849.228],[110,5.055,5486.778],[98,.89,6069.78],[86,5.69,15720.84],[86,1.27,161000.69],[65,.27,17260.15],[63,.92,529.69],[57,2.01,83996.85],[56,5.24,71430.7],[49,3.25,2544.31],[47,2.58,775.52],[45,5.54,9437.76],[43,6.01,6275.96],[39,5.36,4694],[38,2.39,8827.39],[37,.83,19651.05],[37,4.9,12139.55],[36,1.67,12036.46],[35,1.84,2942.46],[33,.24,7084.9],[32,.18,5088.63],[32,1.78,398.15],[28,1.21,6286.6],[28,1.9,6279.55],[26,4.59,10447.39]],z8=[[103019,1.10749,6283.07585],[1721,1.0644,12566.1517],[702,3.142,0],[32,1.02,18849.23],[31,2.84,5507.55],[25,1.32,5223.69],[18,1.42,1577.34],[10,5.91,10977.08],[9,1.42,6275.96],[9,.27,5486.78]],w8=[[4359,5.7846,6283.0758],[124,5.579,12566.152],[12,3.14,0],[9,3.63,77713.77],[6,1.87,5573.14],[3,5.47,18849.23]],E8=[[145,4.273,6283.076],[7,3.92,12566.15]],R8=[[4,2.56,6283.08]];function Ue(r,o){let l=0;for(const[u,h,d]of r)l+=u*Math.cos(h+d*o);return l}function U8(r){const o=(r-2451545)/365250,l=Ue(A8,o),u=Ue(x8,o),h=Ue(N8,o),d=Ue(T8,o),m=Ue(k8,o),g=Ue(C8,o);let p=(l+u*o+h*o*o+d*o*o*o+m*o*o*o*o+g*o*o*o*o*o)/1e8;return p=p%(2*Math.PI),p<0&&(p+=2*Math.PI),p}function P8(r){const o=(r-2451545)/365250,l=Ue(D8,o),u=Ue(B8,o);return(l+u*o)/1e8}function O8(r){const o=(r-2451545)/365250,l=Ue(K8,o),u=Ue(z8,o),h=Ue(w8,o),d=Ue(E8,o),m=Ue(R8,o);return(l+u*o+h*o*o+d*o*o*o+m*o*o*o*o)/1e8}function G8(r,o){let l=r+Math.PI;l>=2*Math.PI&&(l-=2*Math.PI);const u=-o;return{longitude:l,latitude:u}}function H8(r,o,l){const u=(l-2451545)/36525,h=r-(1.397+31e-5*u)*Math.PI/180*u,d=-.09033/3600*Math.PI/180,m=.03916/3600*Math.PI/180*(Math.cos(h)-Math.sin(h));return{longitude:r+d,latitude:o+m}}function zu(r){const o=(r-2451545)/36525,l=(297.85036+445267.11148*o-.0019142*o*o)*Math.PI/180,u=(93.27191+483202.017538*o-.0036825*o*o)*Math.PI/180,h=(125.04452-1934.136261*o+.0020708*o*o)*Math.PI/180,d=(-17.2*Math.sin(h)-1.32*Math.sin(2*(u-l+h))-.23*Math.sin(2*(u+h))+.21*Math.sin(2*h))/3600*Math.PI/180,m=(9.2*Math.cos(h)+.57*Math.cos(2*(u-l+h))+.1*Math.cos(2*(u+h))-.09*Math.cos(2*h))/3600*Math.PI/180,p=(23.439291-.0130042*o-16e-8*o*o+m*180/Math.PI)*Math.PI/180;return{deltaPsi:d,deltaEpsilon:m,epsilon:p}}function L8(r){const o=U8(r),l=P8(r);let{longitude:u,latitude:h}=G8(o,l);({longitude:u,latitude:h}=H8(u,h,r));const{deltaPsi:d}=zu(r);u+=d;let m=u*180/Math.PI;return m=m%360,m<0&&(m+=360),m}function $7(r){return O8(r)}function F7(r){const{epsilon:o}=zu(r);return o*180/Math.PI}function Gc(r){const o=r*r,l=o*r,u=l*r,h=218.3164477+481267.88123421*r-.0015786*o+l/538841-u/65194e3,d=297.8501921+445267.1114034*r-.0018819*o+l/545868-u/113065e3,m=357.5291092+35999.0502909*r-1536e-7*o+l/2449e4,g=134.9633964+477198.8675055*r+.0087414*o+l/69699-u/14712e3,p=93.272095+483202.0175233*r-.0036539*o-l/3526e3+u/86331e4,y=119.75+131.849*r,b=53.09+479264.29*r,j=313.45+481266.484*r,M=1-.002516*r-74e-7*o;return{Lp:h,D:d,M:m,Mp:g,F:p,A1:y,A2:b,A3:j,E:M}}function ge(r){return r*Math.PI/180}function I7(r){let o=r%360;return o<0&&(o+=360),o}const _8=[[0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],[2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],[1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048],[2,0,1,-2,-1773],[2,0,0,2,-1595],[4,-1,-1,0,1215],[0,0,2,2,-1110],[3,0,-1,0,-892],[2,1,1,0,-810],[4,-1,-2,0,759],[0,2,-1,0,-713],[2,2,-1,0,-700],[2,1,-2,0,691],[2,-1,0,-2,596],[4,0,1,0,549],[0,0,4,0,537],[4,-1,0,0,520],[1,0,-2,0,-487],[2,1,0,-2,-399],[0,0,2,-2,-381],[1,1,1,0,351],[3,0,-2,0,-340],[4,0,-3,0,330],[2,-1,2,0,327],[0,2,1,0,-323],[1,1,-1,0,299],[2,0,3,0,294]],Y8=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833]],J8=[[0,0,1,0,-20905355],[2,0,-1,0,-3699111],[2,0,0,0,-2955968],[0,0,2,0,-569925],[0,1,0,0,48888],[0,0,0,2,-3149],[2,0,-2,0,246158],[2,-1,-1,0,-152138],[2,0,1,0,-170733],[2,-1,0,0,-204586],[0,1,-1,0,-129620],[1,0,0,0,108743],[0,1,1,0,104755],[2,0,0,-2,10321],[0,0,1,2,0],[0,0,1,-2,79661],[4,0,-1,0,-34782],[0,0,3,0,-23210],[4,0,-2,0,-21636],[2,1,-1,0,24208],[2,1,0,0,30824],[1,0,-1,0,-8379],[1,1,0,0,-16675],[2,-1,1,0,-12831],[2,0,2,0,-10445],[4,0,0,0,-11650],[2,0,-3,0,14403],[0,1,-2,0,-7003],[2,0,-1,2,0],[2,-1,-2,0,10056],[1,0,1,0,6322],[2,-2,0,0,-9884],[0,1,2,0,5751]];function q8(r){const o=(r-2451545)/36525,l=Gc(o);let u=l.Lp;for(const[h,d,m,g,p]of _8){const y=h*l.D+d*l.M+m*l.Mp+g*l.F;let b=p*Math.sin(ge(y));Math.abs(d)===1?b*=l.E:Math.abs(d)===2&&(b*=l.E*l.E),u+=b/1e6}return u+=3958*Math.sin(ge(l.A1))/1e6,u+=1962*Math.sin(ge(l.Lp-l.F))/1e6,u+=318*Math.sin(ge(l.A2))/1e6,I7(u)}function V8(r){const o=(r-2451545)/36525,l=Gc(o);let u=0;for(const[h,d,m,g,p]of Y8){const y=h*l.D+d*l.M+m*l.Mp+g*l.F;let b=p*Math.sin(ge(y));Math.abs(d)===1?b*=l.E:Math.abs(d)===2&&(b*=l.E*l.E),u+=b/1e6}return u-=2235*Math.sin(ge(l.Lp))/1e6,u+=382*Math.sin(ge(l.A3))/1e6,u+=175*Math.sin(ge(l.A1-l.F))/1e6,u+=175*Math.sin(ge(l.A1+l.F))/1e6,u+=127*Math.sin(ge(l.Lp-l.Mp))/1e6,u-=115*Math.sin(ge(l.Lp+l.Mp))/1e6,u}function Z8(r){const o=(r-2451545)/36525,l=Gc(o);let u=385000.56;for(const[h,d,m,g,p]of J8){const y=h*l.D+d*l.M+m*l.Mp+g*l.F;let b=p*Math.cos(ge(y));Math.abs(d)===1?b*=l.E:Math.abs(d)===2&&(b*=l.E*l.E),u+=b/1e3}return u}function X8(r){const o=(r-2451545)/36525;let l=q8(r);const u=297.85036+445267.11148*o,h=93.27191+483202.017538*o,d=125.04452-1934.136261*o,m=(-17.2*Math.sin(ge(d))-1.32*Math.sin(ge(2*(h-u+d)))-.23*Math.sin(ge(2*(h+d)))+.21*Math.sin(ge(2*d)))/3600;return l+=m,I7(l)}const st=864e5,pe=Math.PI/180,Wa=r=>Math.sin(r*pe),Ya=r=>Math.cos(r*pe),ot=r=>(r%360+360)%360,Yi=r=>ot(r+180)-180,Xe=r=>r/st+24405875e-1,Q8=r=>(r-24405875e-1)*st;function Hc(r){const o=2e3+(r-2451545)/365.25,l=o-2e3,u=(o-1820)/100;let h;if(o>=2005&&o<2050)h=62.92+.32217*l+.005589*l*l;else if(o>=1986&&o<2005)h=63.86+.3345*l-.060374*l*l+.0017275*l**3;else if(o>=1950&&o<1986){const d=o-1975;h=45.45+1.067*d-d*d/260-d**3/718}else h=-20+32*u*u-(o>=2050&&o<2150?.5628*(2150-o):0);return h/86400}function Ul(r){const o=Xe(r)+Hc(Xe(r));return ot(L8(o)-20.4898/3600/$7(o))}function Lc(r){return X8(Xe(r)+Hc(Xe(r)))}const zt=r=>ot(Lc(r)-Ul(r));function af(r){const o=Xe(r),l=(o-2451545)/36525;return 23.857092+1.396971*l+3086e-7*l*l+zu(o).deltaPsi/pe}const u7=new Map;function Pl(r,o){let l=u7.get(r.timezone);if(l===void 0){try{l=new Intl.DateTimeFormat("en-US",{timeZone:r.timezone,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"})}catch{l=null}u7.set(r.timezone,l)}if(!l)return r.timezoneOffset;const u={};for(const{type:d,value:m}of l.formatToParts(o))u[d]=Number(m);const h=Date.UTC(u.year,u.month-1,u.day,u.hour,u.minute);return Math.round((h-Math.floor(o/6e4)*6e4)/6e4)/60}function Tu(r,o){const l=Date.UTC(r.getFullYear(),r.getMonth(),r.getDate()),u=l-Pl(o,l)*36e5;return l-Pl(o,u)*36e5}function Oa(r,o,l=!1){if(r===null)return"—";const u=new Date(Math.round(r/6e4)*6e4+Pl(o,r)*36e5),h=u.getUTCHours(),d=String(u.getUTCMinutes()).padStart(2,"0");return`${h%12||12}:${d}${l?"":h<12?" AM":" PM"}`}function ef(r,o,l,u){const h=Math.asin(Wa(o)*Ya(l)+Ya(o)*Wa(l)*Wa(r))/pe;return{ra:ot(Math.atan2(Wa(r)*Ya(l)-Wa(o)/Ya(o)*Wa(l),Ya(r))/pe),dec:h,km:u}}function Zi(r){const o=Xe(r);return ef(Ul(r),0,F7(o),$7(o)*1495978707e-1)}function _c(r){const o=Xe(r)+Hc(Xe(r));return ef(Lc(r),V8(o),F7(o),Z8(o))}function Yc(r,o){const l=Xe(r)-2451545,{deltaPsi:u,epsilon:h}=zu(Xe(r));return ot(280.46061837+360.98564736629*l+u/pe*Math.cos(h)+o)}function En(r,o,l){const u=Yc(o,l.longitude),h=Math.atan(.99664719*Math.tan(l.latitude*pe)),d=6378.14,m=d*Math.cos(h)*Ya(u),g=d*Math.cos(h)*Wa(u),p=d*.99664719*Math.sin(h),y=r.km*Ya(r.dec)*Ya(r.ra)-m,b=r.km*Ya(r.dec)*Wa(r.ra)-g,j=r.km*Wa(r.dec)-p,M=Math.hypot(y,b,j),T=ot(Math.atan2(b,y)/pe),C=Math.asin(j/M)/pe,H=u-T,P=Math.asin(Wa(l.latitude)*Wa(C)+Ya(l.latitude)*Ya(C)*Ya(H))/pe,N=ot(Math.atan2(-Ya(C)*Wa(H),Wa(C)*Ya(l.latitude)-Ya(C)*Ya(H)*Wa(l.latitude))/pe);return{alt:P,az:N,ra:T,dec:C,km:M}}function ku(r,o,l,u){let h=r+st/2;for(let d=0;d<5;d++){const{ra:m,dec:g}=Zi(h),p=(Wa(l)-Wa(o.latitude)*Wa(g))/(Ya(o.latitude)*Ya(g));if(Math.abs(p)>1)return null;const y=u*Math.acos(p)/pe,b=Yi(Yc(h,o.longitude)-m);h+=Yi(y-b)/360.985647*st}return h}function Ln(r){const o=new Map;return(l,u)=>{const h=o.get(l);if(h!==void 0)return h;o.size>=r&&o.clear();const d=u();return o.set(l,d),d}}const Xi=r=>`${r.getFullYear()}-${r.getMonth()+1}-${r.getDate()}`,_n=r=>`${r.latitude},${r.longitude},${r.timezone},${r.timezoneOffset}`,W8=Ln(1500);function Qe(r,o){return W8(`${Xi(r)}|${_n(o)}`,()=>{const l=Tu(r,o);return{start:l,sunrise:ku(l,o,-.833,-1),sunset:ku(l,o,-.833,1)}})}function wu(r,o){const{start:l,sunrise:u,sunset:h}=Qe(r,o);let d=l+st/2;for(let g=0;g<3;g++)d-=Yi(Yc(d,o.longitude)-Zi(d).ra)/360.985647*st;const m=g=>[ku(l,o,g,-1),ku(l,o,g,1)];return{start:l,sunrise:u,sunset:h,noon:d,civil:m(-6),nautical:m(-12),astronomical:m(-18),golden:m(6)}}const Eu=29.530588861;function tf(r,o){let l=r;for(let u=0;u<12;u++){const h=Yi(o-zt(l))/12.1907*st;if(l+=h,Math.abs(h)<1e3)break}return l}const s7=new Map;function dn(r){let o=s7.get(r);return o===void 0&&(o=tf(Q8(245155009766e-5+Eu*r),0),s7.set(r,o)),o}function Jc(r){let o=Math.round((Xe(r)-245155009766e-5)/Eu);for(;dn(o)>r;)o--;for(;dn(o+1)<=r;)o++;return o}function wt(r,o){const l=ot(o-zt(r));return tf(r+l/360*Eu*st,o)}const Rn=(r,o)=>En(_c(r),r,o).alt;function Qi(r,o,l=24){let h=null,d=null,m=r,g=Rn(m,o)- -.833;for(let p=1;p<=l&&(h===null||d===null);p++){const y=r+p*36e5,b=Rn(y,o)- -.833;if(g<0!=b<0){let j=m,M=y;for(let T=0;T<12;T++){const C=(j+M)/2;Rn(C,o)- -.833<0==g<0?j=C:M=C}g<0?h??=(j+M)/2:d??=(j+M)/2}m=y,g=b}return{rise:h,set:d}}const $8=Ln(600);function Sc(r,o){return $8(`${Xi(r)}|${_n(o)}`,()=>{const{sunset:l}=Qe(r,o);if(l===null)return null;const u=dn(Math.round((Xe(l)-245155009766e-5)/Eu)),h=Rn(l,o)>-.833,d=h?Qi(l,o,14).set:null,m=d===null?0:(d-l)/6e4,g=l+m*6e4*4/9,p=En(Zi(g),g,o),y=En(_c(g),g,o),b=Math.acos(Math.min(1,Wa(p.dec)*Wa(y.dec)+Ya(p.dec)*Ya(y.dec)*Ya(p.ra-y.ra)))/pe,j=Math.asin(1737.4/y.km)/pe*60*(1-Ya(b)),M=y.alt-p.alt-(-.1018*j**3+.7319*j**2-6.3226*j+7.1651);return{band:!h||u>l||M<-.96?"none":M<2?"optical":M<5.65?"likely":"eye",v:M,sunset:l,bestTime:g,ageHours:(l-u)/36e5,altitude:Rn(l,o),elongation:b,lagMinutes:m}})}const Cu=(r,o)=>En(Zi(r),r,o).alt;function F8(r,o){let l=r+ot(o-Ul(r))/.98565*st;for(let u=0;u<6;u++)l+=Yi(o-Ul(l))/.98565*st;return l}function nf(r,o){const l=new Date(r+Pl(o,r)*36e5);return new Date(l.getUTCFullYear(),l.getUTCMonth(),l.getUTCDate())}const yu=696e3,vu=1737.4,bu=6378.14,Ze=(r,o)=>Math.asin(r/o)/pe,ju=(r,o)=>2*Math.asin(Math.sqrt(Wa((r.dec-o.dec)/2)**2+Ya(r.dec)*Ya(o.dec)*Wa((r.ra-o.ra)/2)**2))/pe;function I8(r,o,l){let u=1/0,h=r,d=!1,m=!1;for(let g=r-3.5*36e5;g<=r+3.5*36e5;g+=3e5){const p=Zi(g),y=_c(g);if(o==="moon"){const b={ra:ot(p.ra+180),dec:-p.dec},j=1.02*(.99834*Ze(bu,y.km)+Ze(bu,p.km)-Ze(yu,p.km)),M=ju(b,y),T=Ze(vu,y.km);M-j-T<u&&(u=M-j-T,h=g,m=M+T<j),M<j+T&&En(y,g,l).alt>0&&(d=!0)}else{const b=ju(p,y)-Ze(bu,y.km)+Ze(bu,p.km)-Ze(yu,p.km)-Ze(vu,y.km);b<u&&(u=b,h=g);const j=En(p,g,l),M=En(y,g,l),T=Ze(yu,j.km)+Ze(vu,M.km);j.alt>0&&ju(j,M)<T&&(d=!0,ju(j,M)<Ze(vu,M.km)-Ze(yu,j.km)&&(m=!0))}}return u<0?{at:h,body:o,total:m,seen:d}:null}const va=(r,o)=>new Date(r.getFullYear(),r.getMonth(),r.getDate()+o),la=r=>Math.round(Date.UTC(r.getFullYear(),r.getMonth(),r.getDate())/864e5),lf=r=>{const o=new Date(r*864e5);return new Date(o.getUTCFullYear(),o.getUTCMonth(),o.getUTCDate())},a3=(r,o)=>Math.ceil(29.5*(o-1))+(r-1)*354+Math.floor((3+11*r)/30)-492148,Ac=(r,o,l)=>{const u=r*12+(o-1)+l;return{year:Math.floor(u/12),month:u%12+1}};let Oi;function e3(r){if(Oi===void 0)try{const l=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{timeZone:"UTC",year:"numeric",month:"numeric",day:"numeric"});Oi=l.resolvedOptions().calendar==="islamic-umalqura"?l:null}catch{Oi=null}if(!Oi)return null;const o={};for(const{type:l,value:u}of Oi.formatToParts(r*864e5))o[l]=parseInt(u,10);return{year:o.year,month:o.month,day:o.day}}const t3=Ln(2e3);function xc(r,o,l,u){return t3(`${r}/${o}/${l==="local"?_n(u):""}`,()=>{const h=a3(r,o);if(l==="umalqura"){for(let p=h-4;p<=h+4;p++){const y=e3(p);if(y&&y.year===r&&y.month===o&&y.day===1)return p}return h}const d=Math.round(((h-1.5)*864e5-dn(0))/(29.530588861*864e5)),m=dn(d),g=Math.floor((m+u.longitude/15*36e5)/864e5);for(let p=g;p<g+4;p++){const y=Sc(lf(p),u);if(y&&(y.band==="eye"||y.band==="likely"))return p+1}return g+2})}function Nc(r,o,l,u={}){return lf(xc(r,o,u.rule??"local",u.place??El)+l-1-(u.adjustment??0))}const n3=Ln(3e3);function l3(r,o={}){const l=o.rule??"local",u=o.place??El,h=o.adjustment??0;return n3(`${Xi(r)}/${h}/${l}/${_n(u)}`,()=>{const d=la(r)+h,m=Math.floor((d+492148)/29.530588861);let g=Ac(1,1,m+1);for(;xc(g.year,g.month,l,u)>d;)g=Ac(g.year,g.month,-1);return{...g,day:d-xc(g.year,g.month,l,u)+1,monthName:Mc.english[g.month-1],monthNameArabic:Mc.arabic[g.month-1]}})}function rf(r,o,l={}){const u=Ac(r,o,1);return la(Nc(u.year,u.month,1,l))-la(Nc(r,o,1,l))}const i3={"1-1":"Islamic new year","1-10":"Ashura","3-12":"Mawlid","7-27":"Shab-e-Miraj (traditional date)","8-15":"Shab-e-Barat (mid-Shaban)","9-1":"Ramadan begins","9-20":"Last ten nights begin at sunset","10-1":"Eid al-Fitr","12-1":"First ten days of Dhul Hijjah","12-8":"Hajj begins","12-9":"Day of Arafah","12-10":"Eid al-Adha","12-11":"Days of Tashriq begin"},r3=r=>i3[`${r.month}-${r.day}`]??null,zl={english:["Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Purnima","Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Amavasya"],hindi:["प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","पूर्णिमा","प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","अमावस्या"]},o7={english:["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"],hindi:["अश्विनी","भरणी","कृत्तिका","रोहिणी","मृगशिरा","आर्द्रा","पुनर्वसु","पुष्य","आश्लेषा","मघा","पूर्वाफाल्गुनी","उत्तराफाल्गुनी","हस्त","चित्रा","स्वाति","विशाखा","अनुराधा","ज्येष्ठा","मूल","पूर्वाषाढ़ा","उत्तराषाढ़ा","श्रवण","धनिष्ठा","शतभिषा","पूर्वाभाद्रपद","उत्तराभाद्रपद","रेवती"]},c7={english:["Vishkumbha","Priti","Ayushman","Saubhagya","Shobhana","Atiganda","Sukarma","Dhriti","Shula","Ganda","Vriddhi","Dhruva","Vyaghata","Harshana","Vajra","Siddhi","Vyatipata","Variyan","Parigha","Shiva","Siddha","Sadhya","Shubha","Shukla","Brahma","Indra","Vaidhriti"],hindi:["विष्कुम्भ","प्रीति","आयुष्मान","सौभाग्य","शोभन","अतिगण्ड","सुकर्मा","धृति","शूल","गण्ड","वृद्धि","ध्रुव","व्याघात","हर्षण","वज्र","सिद्धि","व्यतीपात","वरीयान","परिघ","शिव","सिद्ध","साध्य","शुभ","शुक्ल","ब्रह्म","इन्द्र","वैधृति"]},h7={english:["Bava","Balava","Kaulava","Taitila","Garija","Vanija","Vishti","Shakuni","Chatushpada","Naga","Kimstughna"],hindi:["बव","बालव","कौलव","तैतिल","गरज","वणिज","विष्टि","शकुनि","चतुष्पद","नाग","किंस्तुघ्न"]},d7={english:["Ravivara","Somavara","Mangalavara","Budhavara","Guruvara","Shukravara","Shanivara"],hindi:["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"]},f7={english:["Chaitra","Vaishakha","Jyeshtha","Ashadha","Shravana","Bhadrapada","Ashwin","Kartik","Margashirsha","Pausha","Magha","Phalguna"],hindi:["चैत्र","वैशाख","ज्येष्ठ","आषाढ़","श्रावण","भाद्रपद","आश्विन","कार्तिक","मार्गशीर्ष","पौष","माघ","फाल्गुन"]},m7=360/27,Tc=r=>(r%360+360)%360;function u3(r){const o=Math.floor(r/6);return o===0?10:o>=57?o-50:(o-1)%7}const Du=r=>Math.floor(Tc(Ul(r)-af(r))/30),g7=new Map;function qc(r){let o=g7.get(r);if(!o){const l=dn(r),u=Du(l),h=(u+1)%12,d=new Date(l),m=d.getUTCFullYear()-(h>=8&&d.getUTCMonth()<6?1:0);o={index:h,isAdhik:Du(dn(r+1))===u,samvat:m+57},g7.set(r,o)}return o}function p7(r,o){const{start:l,sunrise:u}=Qe(r,o);return Math.floor(zt(u??l+6*36e5)/12)}const s3=Ln(3e3);function uf(r,o="purnimanta",l=El,u=0){return s3(`${Xi(r)}/${o}/${u}/${_n(l)}`,()=>{const h=va(r,u),{start:d,sunrise:m}=Qe(h,l),g=m??d+6*36e5,p=zt(g),y=af(g),b=Math.floor(p/12),j=Tc(Lc(g)-y),M=Math.floor(j/m7),T=Math.floor(Tc(j+Ul(g)-y)/m7),C=u3(p),H=b>=15,P=qc(Jc(g)),N=o==="purnimanta"&&H&&!P.isAdhik?(P.index+1)%12:P.index,V=r.getDay(),U=(p7(va(h,1),l)-b+30)%30===2?(b+1)%30:-1;return{tithi:{name:zl.english[b],nameHindi:zl.hindi[b],number:b%15+1,paksha:H?"krishna":"shukla"},nakshatra:{name:o7.english[M],nameHindi:o7.hindi[M],number:M+1},yoga:{name:c7.english[T],nameHindi:c7.hindi[T],number:T+1},karana:{name:h7.english[C],nameHindi:h7.hindi[C],number:C+1},vara:{name:d7.english[V],nameHindi:d7.hindi[V]},masa:{name:f7.english[N],nameHindi:f7.hindi[N],isAdhik:P.isAdhik,month:N+1},samvat:P.samvat,skipped:U<0?null:{name:zl.english[U],nameHindi:zl.hindi[U],number:U%15+1,paksha:U>=15?"krishna":"shukla"},repeated:p7(va(h,-1),l)===b}})}function Vc(r,o){const l=[];let u=Math.floor(zt(r)/12),h=wt(r-1.3*864e5,u*12);for(;h<o;){const d=wt(h+432e5,(u+1)%30*12);l.push({index:u,from:h,to:d,number:u%15+1,paksha:u>=15?"krishna":"shukla",name:zl.english[u],nameHindi:zl.hindi[u]}),u=(u+1)%30,h=d}return l}const y7=(r,o)=>{const{sunset:l}=Qe(r,o);return l!==null&&Math.floor(zt(l)/12)===29?l:null};function o3(r,o,l,u="purnimanta"){const h=y7(o,l);if(h!==null&&y7(va(o,-1),l)===null){const m=qc(Jc(h));if(m.index===6&&!m.isAdhik)return"Diwali"}if([r.repeated?null:r.tithi,r.skipped].some(m=>m?.paksha==="shukla"&&m.number===1)){const m=uf(va(o,1),u,l);if(m.masa.month===1&&!m.masa.isAdhik&&m.tithi.paksha==="shukla")return"Hindu new year"}for(const m of[r.tithi,r.skipped]){if(m?.number===11)return"Ekadashi";if(m?.number===15)return m.paksha==="shukla"?"Purnima":"Amavasya"}return null}const c3=[["Ram Navami",0,8,"midday"],["Hanuman Jayanti",0,14,"sunrise"],["Buddha Purnima",1,14,"sunrise"],["Guru Purnima",3,14,"sunrise"],["Raksha Bandhan",4,14,"sunrise"],["Janmashtami",4,22,"midnight"],["Ganesh Chaturthi",5,3,"midday"],["Navratri begins",6,0,"sunrise"],["Dussehra",6,9,"afternoon"],["Karwa Chauth",6,18,"dusk"],["Dhanteras",6,27,"dusk"],["Govardhan Puja",7,0,"sunrise"],["Bhai Dooj",7,1,"midday"],["Chhath Puja",7,5,"sunrise"],["Guru Nanak Jayanti",7,14,"sunrise"],["Vasant Panchami",10,4,"morning"],["Maha Shivaratri",10,28,"midnight"]];function Zc(r,o,l){const{start:u,sunrise:h,sunset:d}=Qe(r,l),m=h??u+6*36e5,g=d??u+18*36e5,p={sunrise:0,morning:.25,midday:.5,afternoon:.66,dusk:1,midnight:0}[o];return o==="midnight"?g+(864e5-(g-m))/2:m+(g-m)*p}function v7(r,o,l,u){const h=nf(r,u);for(let d=-1;d<3;d++){const m=va(h,d),g=Zc(m,l,u);if(g>=r&&g<o)return m}return h}const h3=Ln(200);function d3(r,o){return h3(`${r}|${_n(o)}`,()=>{const l=new Map,u=qc(r),h=dn(r),d=(g,p)=>l.set(la(g),[...l.get(la(g))??[],p]);if(u.isAdhik)return l;const m=g=>{const p=g===0?h:wt(h+(g-1.5)*.984*864e5,g*12);return[p,wt(p+432e5,(g+1)*12%360)]};for(const[g,p,y,b]of c3)p===u.index&&d(v7(...m(y),b,o),g);if(u.index===11){const[g,p]=m(14),y=v7(g,p,"dusk",o),b=Qe(va(y,1),o),j=wt(g+36e5,174)>Zc(y,"midnight",o)&&b.sunrise!==null&&b.sunset!==null&&p>b.sunrise+(b.sunset-b.sunrise)*7/8,M=va(y,j?1:0);d(M,"Holika Dahan"),d(va(M,1),"Holi")}return l})}function f3(r,o){const l=Qe(r,o).start,u=Jc(l+432e5),h=[];for(const d of[u-1,u,u+1])h.push(...d3(d,o).get(la(r))??[]);if(r.getMonth()===0&&r.getDate()>10&&r.getDate()<20){const d=m=>Zc(m,"dusk",o);Du(d(r))===9&&Du(d(va(r,-1)))===8&&h.push("Makar Sankranti")}return h}function m3(r,o,l){const u=[8,2,7,5,6,4,3][r],h=(l-o)/8;return[o+(u-1)*h,o+u*h]}const b7={"1-1":"New Year's Day","3-8":"Women's Day","4-22":"Earth Day","5-1":"Labour Day","12-25":"Christmas"},j7={"1-26":"Republic Day","4-14":"Ambedkar Jayanti","8-15":"Independence Day","9-5":"Teachers' Day","10-2":"Gandhi Jayanti","11-14":"Children's Day"};function g3(r){const o=r%19,l=Math.floor(r/100),u=r%100,h=(19*o+l-Math.floor(l/4)-Math.floor((l-Math.floor((l+8)/25)+1)/3)+15)%30,d=(32+2*(l%4)+2*Math.floor(u/4)-h-u%4)%7,m=h+d-7*Math.floor((o+11*h+22*d)/451)+114;return new Date(r,Math.floor(m/31)-1,m%31+1)}function p3(r,o){const l=`${r.getMonth()+1}-${r.getDate()}`,u=[];if(b7[l]&&u.push(b7[l]),j7[l]&&/^Asia\/(Kolkata|Calcutta)$/.test(o.timezone)&&u.push(j7[l]),r.getMonth()===2||r.getMonth()===3){const h=g3(r.getFullYear()),d=Math.round((h.getTime()-r.getTime())/864e5);d===2&&u.push("Good Friday"),d===0&&u.push("Easter")}return u}const M7={"2-14":"Valentine's Day","3-20":"Day of Happiness","3-22":"Water Day","4-7":"World Health Day","4-23":"Book Day","5-31":"No Tobacco Day","6-5":"Environment Day","6-21":"Yoga Day","7-11":"Population Day","8-19":"Photography Day","9-21":"Day of Peace","10-5":"World Teachers' Day","10-10":"Mental Health Day","10-31":"Halloween","11-19":"Men's Day","12-1":"AIDS Day","12-3":"Day of Persons with Disabilities","12-10":"Human Rights Day","12-24":"Christmas Eve","12-31":"New Year's Eve"},S7={"1-12":"National Youth Day","1-15":"Army Day","1-23":"Netaji Jayanti","1-25":"Voters' Day","1-30":"Martyrs' Day","2-28":"Science Day","4-24":"Panchayati Raj Day","5-11":"Technology Day","7-1":"Doctors' Day","7-26":"Kargil Victory Day","8-7":"Handloom Day","8-29":"Sports Day","9-14":"Hindi Diwas","9-15":"Engineers' Day","10-8":"Air Force Day","10-31":"National Unity Day","11-26":"Constitution Day","12-4":"Navy Day","12-16":"Victory Day","12-23":"Farmers' Day"};function y3(r,o){const l=r.getMonth()+1,u=r.getDate(),h=`${l}-${u}`,d=[];if(M7[h]&&d.push(M7[h]),S7[h]&&/^Asia\/(Kolkata|Calcutta)$/.test(o.timezone)&&d.push(S7[h]),r.getDay()===0){const m=Math.ceil(u/7);l===5&&m===2&&d.push("Mother's Day"),l===6&&m===3&&d.push("Father's Day"),l===8&&m===1&&d.push("Friendship Day")}return d}const Ru=r=>({adjustment:r.hijriAdjustment,rule:r.hijriRule,place:r.userLocation}),ct=(r,o)=>l3(r,Ru(o)),Et=(r,o)=>uf(r,o.monthSystem,o.userLocation,o.panchangAdjustment),de=r=>`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`;function Ji(r){const[o,l,u]=r.split("-").map(Number);return new Date(o,l-1,u)}const sf=(r,o)=>la(r)===la(o);function v3(r,o,l){const u=Ji(r.date);if(sf(u,o))return!0;if(r.recurring==="none"||la(o)<la(u))return!1;if(r.recurring==="weekly")return u.getDay()===o.getDay();const h=r.recurring==="yearly";if(r.calendarType==="hijri"){const m=ct(u,l),g=ct(o,l);return h&&m.month!==g.month?!1:g.day===m.day||m.day===30&&g.day===29&&rf(g.year,g.month,Ru(l))===29}if(r.calendarType==="panchang"){const m=Et(u,l),g=Et(o,l);return h&&(m.masa.month!==g.masa.month||g.masa.isAdhik)?!1:[g.repeated?null:g.tithi,g.skipped].some(y=>y?.number===m.tithi.number&&y.paksha===m.tithi.paksha)}if(h&&u.getMonth()!==o.getMonth())return!1;const d=new Date(o.getFullYear(),o.getMonth()+1,0).getDate();return o.getDate()===Math.min(u.getDate(),d)}function fn(r,o,l,u=!0){return{date:r,gregorian:{day:r.getDate(),month:r.getMonth(),year:r.getFullYear()},hijri:ct(r,l),panchang:Et(r,l),events:o.filter(h=>v3(h,r,l)),isToday:sf(r,new Date),isCurrentMonth:u,dayOfWeek:r.getDay()}}function mn(r,o,l){const u=[];if(o.includes("gregorian"))for(const d of p3(r.date,l.userLocation))u.push({calendar:"gregorian",name:d});const h=o.includes("hijri")&&r3(r.hijri);if(h&&u.push({calendar:"hijri",name:h}),o.includes("panchang")){const d=f3(r.date,l.userLocation),m=o3(r.panchang,r.date,l.userLocation,l.monthSystem);m&&(!d.length||!kc.has(m))&&d.push(m);for(const g of d)u.push({calendar:"panchang",name:g})}return u}const kc=new Set(["Ekadashi","Purnima","Amavasya"]);function Xc(r,o){if(r.hijri.day>3&&r.hijri.day<27)return null;const l=Sc(r.date,o.userLocation);if(!l||l.ageHours<-12||l.ageHours>72)return null;const u=Sc(va(r.date,-1),o.userLocation);return u&&u.ageHours>0&&(u.band==="eye"||u.band==="likely")?null:l}const Bu={none:{short:"No moon",long:"The new crescent cannot be seen this evening, even with a telescope."},optical:{short:"Telescope",long:"The new crescent may be found with binoculars or a telescope, not by eye."},likely:{short:"Faint moon",long:"The new crescent may be seen by eye if the sky is very clear."},eye:{short:"Crescent",long:"The new crescent should be easy to see by eye in a clear sky."}},Un=(r,o,l)=>{if(o==="gregorian")return`${r.getFullYear()}-${r.getMonth()}`;if(o==="hijri"){const h=ct(r,l);return`${h.year}-${h.month}`}const u=Et(r,l);return`${u.masa.month}-${u.masa.isAdhik}`};function Ol(r,o,l){if(o==="gregorian")return{first:new Date(r.getFullYear(),r.getMonth(),1),last:new Date(r.getFullYear(),r.getMonth()+1,0)};if(o==="hijri"){const m=ct(r,l),g=va(r,1-m.day);return{first:g,last:va(g,rf(m.year,m.month,Ru(l))-1)}}const u=Un(r,o,l);let h=va(r,0),d=h;for(;Un(va(h,-1),o,l)===u;)h=va(h,-1);for(;Un(va(d,1),o,l)===u;)d=va(d,1);return{first:h,last:d}}function b3(r,o,l,u){const{first:h,last:d}=Ol(r,o,u);return l>0?va(d,1):Ol(va(h,-1),o,u).first}function Cc(r,o,l){return o==="gregorian"?r.getFullYear():o==="hijri"?ct(r,l).year:Et(r,l).samvat}function j3(r,o,l,u){if(r==="gregorian")return new Date(o,l-1,1);if(r==="hijri")return Nc(o,l,1,Ru(u));let h=new Date(o-57,2+l-1,1);for(let d=0;d<80;d++,h=va(h,1)){const m=Et(h,u);if(m.masa.month===l&&!m.masa.isAdhik&&m.samvat===o)return Ol(h,r,u).first}return new Date(o-57,2+l-1,15)}function M3(r,o,l,u,h){const{first:d,last:m}=Ol(r,o,h),g=(d.getDay()-l+7)%7,p=la(m)-la(d)+1,y=Math.ceil((g+p)/7)*7,b=Array.from({length:y},(j,M)=>fn(va(d,M-g),u,h,M>=g&&M<g+p));return{first:d,last:m,days:b}}function Gn(r,o,l){const u=o==="gregorian"?r.gregorian.day:o==="hijri"?r.hijri.day:r.panchang.tithi.number;return Kt(u,On(l))}const Pn=(r,o)=>o==="hindi"?r==="shukla"?"शुक्ल":"कृष्ण":r==="shukla"?"Shukla":"Krishna";function hn(r,o,l){if(o==="gregorian")return xu(o,r.gregorian.month+1,l);if(o==="hijri")return xu(o,r.hijri.month,l);const{month:u,isAdhik:h}=r.panchang.masa;return`${h?l==="hindi"?"अधिक ":"Adhik ":""}${xu(o,u,l)}`}const Wi=(r,o,l)=>Un(r.date,o,l)!==Un(va(r.date,-1),o,l);function qi(r,o,l,u,h){const d=[];for(let j=r.first;la(j)<=la(r.last);j=va(j,1))(!d.length||Un(j,o,h)!==Un(d[d.length-1].date,o,h))&&d.push(fn(j,[],h));const m=On(l),g=j=>{if(u==="numeric"){const T=o==="gregorian"?j.gregorian.month+1:o==="hijri"?j.hijri.month:j.panchang.masa.month;return Kt(T,m).padStart(2,Kt(0,m))}const M=hn(j,o,l);return o==="gregorian"&&l==="english"&&(u.startsWith("short")||d.length>1)?M.slice(0,3):M},p=j=>{const M=Cc(j,o,h);return Kt(u==="short-year"?M%100:M,m)},y=p(r.first),b=p(r.last);return{months:[...new Set(d.map(g))].join(" – "),year:u==="month-only"?"":y===b?b:`${y} – ${b}`}}const S3=(r,o)=>Qe(r.date,o.userLocation);function Dc(r,o,l=0){const u=Math.floor(r/7),h=r%7,d=o.tops[u]+l,m=o.bottoms[u]+l,g=h*o.width/7+l;return h===0?[[0,d],[o.width,d]]:[[0,m],[g,m],[g,d],[o.width,d]]}function Bc(r,o,l=!1){const u=r.filter((g,p)=>p===0||Math.hypot(g[0]-r[p-1][0],g[1]-r[p-1][1])>.01),h=g=>String(Math.round(g*100)/100);let d=`M${h(u[0][0])} ${h(u[0][1])}`;for(let g=1;g<u.length-1;g++){const[p,y,b]=[u[g-1],u[g],u[g+1]],j=Math.hypot(y[0]-p[0],y[1]-p[1]),M=Math.hypot(b[0]-y[0],b[1]-y[1]),T=Math.min(o,j/2,M/2);d+=`L${h(y[0]+(p[0]-y[0])/j*T)} ${h(y[1]+(p[1]-y[1])/j*T)}Q${h(y[0])} ${h(y[1])} ${h(y[0]+(b[0]-y[0])/M*T)} ${h(y[1]+(b[1]-y[1])/M*T)}`}const m=u[u.length-1];return`${d}L${h(m[0])} ${h(m[1])}${l?"Z":""}`}function A3(r,o,l){let u="";for(let h=0;h<r.length;h+=2){const d=r[h+1],m=d===void 0?[[o.width,o.height],[0,o.height]]:[...Dc(d,o)].reverse(),g=Bc(Dc(r[h],o),l),p=Bc(m,l);u+=`${g}${p.replace("M","L")}Z`}return u}const A7=12;function of({days:r,others:o,basis:l,firsts:u,vertical:h=!1}){const d=w.useRef(null),m=w.useRef(u),[g,p]=w.useState(null);w.useLayoutEffect(()=>{const b=d.current?.parentElement;if(!b)return;const j=m.current(b),M=()=>{const C=b.getBoundingClientRect(),[H,P]=h?[C.height,C.width]:[C.width,C.height],N=[],V=[];for(const U of j){const F=U.getBoundingClientRect(),z=U.tagName==="BUTTON"?0:parseFloat(getComputedStyle(U).paddingTop);N.push(h?F.left-C.left:F.top-C.top+z),V.push(h?F.right-C.left:F.bottom-C.top)}p(U=>U&&U.width===H&&U.height===P&&U.tops.every((F,z)=>F===N[z])&&U.bottoms.every((F,z)=>F===V[z])?U:{width:H,height:P,tops:N,bottoms:V})};M();const T=new ResizeObserver(M);return T.observe(b),j.forEach(C=>T.observe(C)),()=>T.disconnect()},[r,h]);const y=w.useMemo(()=>o.map(b=>({calendar:b,at:r.flatMap((j,M)=>M>0&&Wi(j,b,l)?[M]:[])})),[r,o,l]);return c.jsx("svg",{ref:d,className:"month-lines","aria-hidden":!0,viewBox:g?h?`0 0 ${g.height} ${g.width}`:`0 0 ${g.width} ${g.height}`:void 0,preserveAspectRatio:"none",children:g&&g.tops.length*7===r.length&&c.jsx("g",{transform:h?"matrix(0 1 1 0 0 0)":void 0,children:y.map(({calendar:b,at:j},M)=>c.jsxs("g",{className:b,children:[M===0&&c.jsx("path",{className:"shade",d:A3(j,g,A7)}),j.filter(T=>g.bottoms[Math.floor(T/7)]-g.tops[Math.floor(T/7)]>8).map(T=>c.jsx("path",{className:"line",d:Bc(Dc(T,g,M*4),A7)},T))]},b))})})}const nt={gregorian:"Gregorian",hijri:"Hijri",panchang:"Panchang"};function Qa({options:r,value:o,onChange:l,labels:u}){return c.jsx("div",{className:"choices",role:"radiogroup",children:r.map(h=>c.jsx("button",{type:"button",role:"radio","aria-checked":o===h,onClick:()=>l(h),children:u?.[h]??h},h))})}function Pa({label:r,hint:o,children:l}){return c.jsxs("div",{className:"form-row",children:[c.jsx("p",{className:"form-label",children:r}),o&&c.jsx("p",{className:"form-hint",children:o}),l]})}function Li({label:r,value:o,onChange:l}){return c.jsxs("div",{className:"color-row",children:[c.jsxs("label",{children:[c.jsx("input",{type:"color",value:o||"#8795aa",onChange:u=>l(u.target.value)}),c.jsx("span",{children:r})]}),o?c.jsx("button",{type:"button",onClick:()=>l(""),children:"Reset"}):c.jsx("small",{children:"Follows the theme"})]})}function Hn({checked:r,onChange:o,label:l,description:u}){return c.jsxs("label",{className:"toggle",children:[c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("span",{className:"form-label",children:l}),u&&c.jsx("span",{className:"form-hint",children:u})]}),c.jsx("input",{type:"checkbox",role:"switch",checked:r,onChange:h=>o(h.target.checked)}),c.jsx("i",{"aria-hidden":!0})]})}function x3({value:r,onChange:o,options:l,labels:u,label:h}){return c.jsx("select",{className:"field","aria-label":h,value:r,onChange:d=>o(d.target.value),children:l.map(d=>c.jsx("option",{value:d,children:u?.[d]??d},d))})}function Kc({value:r,onChange:o,min:l,max:u,label:h}){const[d,m]=w.useState(null);return c.jsxs("span",{className:"flex items-center gap-2",children:[c.jsx("input",{className:"field !w-24",type:"number","aria-label":h,min:l,max:u,value:d??r,onChange:g=>m(g.target.value),onBlur:()=>{d!==null&&o(Math.max(l,Math.min(u,parseInt(d)||r))),m(null)},onKeyDown:g=>g.key==="Enter"&&g.currentTarget.blur()}),c.jsxs("span",{className:"form-hint",children:["pixels, ",l," to ",u]})]})}const N3={month:"M8 3v4m8-4v4M4 10h16M6 5h12a2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2z",day:"M12 3v2m0 14v2m9-9h-2M5 12H3m15.4-6.4L17 7M7 17l-1.4 1.4m12.8 0L17 17M7 7L5.6 5.6M16 12a4 4 0 11-8 0 4 4 0 018 0z",events:"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01",settings:"M4 7h9m5 0h2M4 17h2m5 0h9M15.5 9.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM8.5 19.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",calendars:"M8 4h10a2 2 0 012 2v10M6 8h8a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8a2 2 0 012-2z",look:"M12 3a9 9 0 100 18c1.4 0 2-.9 2-1.8 0-1.300-1-1.500-1-2.700 0-.9.8-1.500 1.800-1.500H17a4 4 0 004-4c0-4.400-4-8-9-8zM7.500 11h.01M10 7.500h.01M14.500 7.500h.01",week:"M4 5h16v14H4zM9.300 5v14M14.700 5v14",title:"M5 6h14M12 6v13M9 19h6",picture:"M4 5h16v14H4zM4 16l4.500-4.500 4 4L15 13l5 5M15.500 9h.01",place:"M12 21s7-6.100 7-11.500a7 7 0 10-14 0C5 14.900 12 21 12 21zM12 12a2.500 2.500 0 100-5 2.500 2.500 0 000 5z",save:"M12 4v11m0 0l-4-4m4 4l4-4M5 19h14",back:"M15 19l-7-7 7-7",next:"M9 5l7 7-7 7",add:"M12 5v14M5 12h14",close:"M6 18L18 6M6 6l12 12",light:"M12 3v2m0 14v2m9-9h-2M5 12H3m15.4-6.4L17 7M7 17l-1.4 1.4m12.8 0L17 17M7 7L5.6 5.6M16 12a4 4 0 11-8 0 4 4 0 018 0z",dark:"M20.400 15.400A9 9 0 018.600 3.600 9 9 0 1020.400 15.400z",tick:"M5 12.500l4.500 4.500L19 7.500",all:"M5 5h5.500v5.500H5zM13.500 5H19v5.500h-5.500zM5 13.500h5.500V19H5zM13.500 13.500H19V19h-5.500z",star:"M12 3.800l2.500 5.200 5.700.800-4.100 4 1 5.700-5.100-2.700-5.100 2.700 1-5.700-4.100-4 5.700-.800z",crescent:"M17.500 16.800A8 8 0 1114 4.300a6.600 6.600 0 103.500 12.500z",lamp:"M3.500 13h17c-.600 4-3.900 6-8.500 6s-7.900-2-8.500-6zM12 10.500c-1.600 0-2.600-1-2.600-2.400C9.400 6.300 12 3.500 12 3.500s2.600 2.800 2.600 4.600c0 1.400-1 2.400-2.600 2.400z",moon:"M12 20.500a8.500 8.500 0 100-17 8.500 8.500 0 000 17zM9.500 10a1.800 1.800 0 100-3.600 1.800 1.800 0 000 3.600zM14.800 15.600a2.200 2.200 0 100-4.400 2.200 2.200 0 000 4.400zM9 15.500h.01"};function La({name:r,size:o=22}){return c.jsx("svg",{width:o,height:o,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.9,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,className:"shrink-0",children:c.jsx("path",{d:N3[r]})})}function Vi(){const{settings:r,toggleTheme:o}=ne(),l=r.theme==="dark";return c.jsx("button",{type:"button",className:"round theme-button",onClick:o,"aria-label":l?"Use the light theme":"Use the dark theme",children:c.jsx(La,{name:l?"light":"dark",size:20})})}const T3={gregorian:"CE",hijri:"AH",panchang:"Vikram Samvat"};function cf({settings:r,basis:o,span:l,onPick:u,onClose:h}){const d=r.primaryCalendar,m=r[`${d}Settings`].language,g=P=>d==="gregorian"?P.getMonth()+1:d==="hijri"?ct(P,o).month:Et(P,o).masa.month,p={year:Cc(l.last,d,o),month:g(l.last)},y=new Date,b={year:Cc(y,d,o),month:g(y)},[j,M]=w.useState(p.year),T=Number.isInteger(j)&&j>=1&&j<=9999,C=w.useMemo(()=>T?Array.from({length:12},(P,N)=>j3(d,j,N+1,o)):[],[T,d,j,o]),H=P=>{u(P),h()};return c.jsx("div",{className:"modal-overlay",onClick:h,onKeyDown:P=>P.key==="Escape"&&h(),children:c.jsxs("div",{className:"month-picker",role:"dialog","aria-label":"Choose a month",onClick:P=>P.stopPropagation(),children:[c.jsxs("div",{className:"picker-head",children:[c.jsx("h3",{children:"Choose a month"}),c.jsx("button",{type:"button",className:"round",onClick:h,"aria-label":"Close",children:c.jsx(La,{name:"close",size:20})})]}),c.jsxs("div",{className:"picker-year",children:[c.jsx("button",{type:"button",className:"round",onClick:()=>M(j-1),"aria-label":"Previous year",children:c.jsx(La,{name:"back"})}),c.jsxs("label",{children:[c.jsx("input",{type:"number",inputMode:"numeric",value:j,"aria-label":"Year",onChange:P=>M(Number(P.target.value)),className:"year-input"}),c.jsxs("small",{children:[nt[d],", ",T3[d]]})]}),c.jsx("button",{type:"button",className:"round",onClick:()=>M(j+1),"aria-label":"Next year",children:c.jsx(La,{name:"next"})})]}),c.jsx("div",{className:"picker-grid",children:Array.from({length:12},(P,N)=>N+1).map(P=>{const N=j===p.year&&P===p.month,V=j===b.year&&P===b.month;return c.jsxs("button",{type:"button",disabled:!T,"aria-pressed":N,className:`month-choice ${N?"on":""} ${V?"now":""}`,onClick:()=>H(C[P-1]),children:[c.jsxs("small",{children:[Kt(P,On(m)),V&&c.jsx("em",{children:"Now"})]}),c.jsx("span",{className:m,children:xu(d,P,m)}),d!=="gregorian"&&c.jsx("small",{children:C[P-1]?.toLocaleDateString("en-US",{day:"numeric",month:"short",year:"2-digit"})})]},P)})}),c.jsx("button",{type:"button",className:"main-button w-full mt-3",onClick:()=>H(y),children:"Go to this month"})]})})}function x7({back:r=!1}){return c.jsx("svg",{className:"w-5 h-5",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,"aria-hidden":!0,children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:r?"M15 19l-7-7 7-7":"M9 5l7 7-7 7"})})}function k3({settings:r,basis:o,span:l,hasToday:u,onGo:h,onJump:d,onToday:m,onLead:g,onCalendars:p}){const[y,b]=w.useState(!1),j=r.primaryCalendar,M=r[`${j}Settings`],T=qi(l,j,M.language,M.headerFormat,o),C=r.enabledCalendars.filter(H=>H!==j);return c.jsxs("div",{className:"month-header",children:[c.jsx("button",{onClick:()=>h(-1),className:"nav-button","aria-label":"Previous month",children:c.jsx(x7,{back:!0})}),c.jsxs("div",{className:"min-w-0 flex-1 text-center",children:[c.jsxs("button",{className:`month-title ${M.language}`,onClick:()=>b(!0),title:"Choose a month",style:{fontSize:r.headerTypography.fontSize,fontWeight:Ku[r.headerTypography.fontWeight]},children:[T.months," ",c.jsx("span",{className:"month-year",children:T.year})]}),c.jsxs("div",{className:"flex flex-wrap justify-center gap-2 mt-2",children:[C.map(H=>{const P=r[`${H}Settings`],N=qi(l,H,P.language,P.headerFormat,o);return c.jsxs("button",{onClick:()=>g(H),className:`calendar-tag ${H}`,title:`Make ${nt[H]} the main calendar`,children:[c.jsxs("span",{className:P.language,children:[N.months," ",N.year]}),c.jsx("svg",{className:"w-3 h-3 opacity-60",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,"aria-hidden":!0,children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M7 16V5m0 0L3.5 8.5M7 5l3.5 3.5M17 8v11m0 0l3.5-3.5M17 19l-3.5-3.5"})})]},H)}),c.jsxs("button",{type:"button",onClick:p,className:"calendars-button no-print",children:[c.jsx(La,{name:"calendars",size:16}),"Calendars"]})]})]}),c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx("button",{onClick:m,className:`today-button ${u?"here":""}`,children:"Today"}),c.jsx("button",{onClick:()=>h(1),className:"nav-button","aria-label":"Next month",children:c.jsx(x7,{})})]}),y&&c.jsx(cf,{settings:r,basis:o,span:l,onPick:d,onClose:()=>b(!1)})]})}function hf(r,o){return r===5&&o.friday||r===6&&o.saturday||r===0&&o.sunday||o.default}const df=r=>Array.from({length:7},(o,l)=>(r+l)%7);function C3(r,o,l){const u=l.startsWith("full")?o:r;return l.endsWith("upper")?u.toUpperCase():u}function D3({firstDayOfWeek:r,vertical:o,weekdayHeader:l,language:u}){const h=W7[u];return c.jsx("div",{className:o?"weekday-header vertical":"weekday-header",children:df(r).map(d=>c.jsx("div",{className:`weekday-cell ${u}`,style:{fontSize:l.fontSize,fontWeight:Ku[l.fontWeight]},children:C3(h.short[d],h.full[d],l.format)},d))})}const B3={new:"New Moon","waxing-crescent":"Waxing Crescent","first-quarter":"First Quarter","waxing-gibbous":"Waxing Gibbous",full:"Full Moon","waning-gibbous":"Waning Gibbous","last-quarter":"Last Quarter","waning-crescent":"Waning Crescent"};function $i(r){const o=zt(r),l=zt(r-432e5),u=(zt(r+432e5)-l+360)%360,h=m=>(m-l+360)%360<u,d=h(0)?"new":h(90)?"first-quarter":h(180)?"full":h(270)?"last-quarter":o<90?"waxing-crescent":o<180?"waxing-gibbous":o<270?"waning-gibbous":"waning-crescent";return{phase:d,name:B3[d],angle:o,waxing:o<180,illumination:Math.round((1-Math.cos(o*Math.PI/180))*50)}}const K3=Ln(1500);function Uu(r,o){return K3(`${Xi(r)}|${_n(o)}`,()=>{const{start:l,sunset:u}=Qe(r,o);return $i(u??l+18*36e5)})}const N7=.145,z3=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;function Pu(r,o){if(!/^#[0-9a-f]{6}$/i.test(r))return r;const[l,u,h]=[1,3,5].map(C=>z3(parseInt(r.slice(C,C+2),16)/255)),d=Math.cbrt(.4122214708*l+.5363325363*u+.0514459929*h),m=Math.cbrt(.2119034982*l+.6806995451*u+.1073969566*h),g=Math.cbrt(.0883024619*l+.2817188376*u+.6299787005*h),p=.2104542553*d+.793617785*m-.0040720468*g,y=1.9779984951*d-2.428592205*m+.4505937099*g,b=.0259040371*d+.7827717662*m-.808675766*g;if(Math.hypot(y,b)<=N7)return r;const[j,M]=o==="dark"?[.72,.82]:[.46,.54],T=(Math.atan2(b,y)*180/Math.PI+360)%360;return`oklch(${Math.min(M,Math.max(j,p)).toFixed(3)} ${N7} ${T.toFixed(1)})`}const w3="data:image/webp;base64,UklGRt4gAABXRUJQVlA4WAoAAAAQAAAAxwAAxwAAQUxQSHcFAAABziCbtEn+/7tk7BgRyRL5wE73KShr+2dGlJJqjW376ArG1srm2sZdGGvbM8vji9DYtqf7dFLP06lWOvmPZ37/+lf9ExEQJMmN22ABg1gvgNyhvuA4km1VyfN7hg5k9KLAnVWz/P4jQm3AtI39RAoCZlQJaautcLDz7hdGRbXbb+GSiwOewrbfqn69cPeQOGhrTEEQ2GgEgM7uZ9381Oovv7I/7Fc+IJ61eycB0FLDtDBRAWDH4259dvMP1kF2fNrzuxnWp4U4iP7ZW5sdnTWtlBSmt+TmF7+wBYZbguYsPyyzhqBSAC/GJT0qCOMwx9+1qV98aULIWEoCIwQWkf4mPd4hTM317DJ2hDDMpXSwBhnBJdLI9T0BWHrzJmduxrIgMJyxm+LSBGildZ3dPWVl32FkwXCI/krfreNoicC21xf6cWbxRCFXnyCaus054q7Xi18slopg7FN4/a6mTmO4DTT3/WRlmEnFABXh0IzG1OMQgf3DT87sCgKhOOyfINZgicBf/8HolEtFwaOD121hpPpdl74+fqry4XWteFMEVqwaP1X9sApVblJsc/PPNoPUAID4uE2ilZ154gYrQ6kJVCQGGKmm7K5pXXVo0gqqUoPla6Z01aRJlyeGqyUDrvQ2SO0QxEfAVGvbI1Nn1mhkrNIyxcEbJMullmBIbCrjLVz84SRZHVUfXoxYkTv1lRNlNVXFKty9TcTDVjOpNaASFv84JMCjk2R1VjWL3ijY+jE7sARgYLmBWfTKICQgOBsXGe8UQYW/szg3Y0GJL+hNkUOcIMXZyEJCXy+CFn9dF+BpC48VQY1z+f+IWd3/V/R4Ay3ZO8nDMrAEYWADOiUvvKoImryBlhrnj56caTIOcj60zIWfZbBEAYhspLTpndftUMiCyuuIXBb38OTpFA1/uCQqoimCNm8QS7nNLRkMc9qMdbAEpoR/vHH9uIgyzfrY5vlFd7kcdZTOrYk4bhhy+oyDNohz7tpqs2RCICA+zreqjZtdjkIqzkUZXvLLpInUDQxLUjPP+2utCpFQQRLniIuKoNN5Zk/jth/mGZ0GDn7WljauHu+hsgUzthjZ96MMlBqg0chs+aEi05oemikZPuinSSuo3PBTTM3Mmf5k+JCfs5xaY/hDUlPK/Zri+zabbd7JM3oNHLYx6bR8TZEpTjwtme7bNqPYIL47+Y0WTsiGlmQoTkjiRDNrLdUmMJNMcGjf4Uim2Cdm7sdPgh9I095blu4XeavHE9RHu2qqxT6JM90hiL5LTKlJLyfXxJcTa+LLiTX9pcGhv+WWdHDjYYr6tqKmvfRFqeY1+u01o0ix3WeW+kJiQNrCkVuGQjw0NIht3FnU1JcNVPHc74Ep2rzNZsmoN4jfhpM9fi6U1At9AM7MRjX5JXyCm+X3wCQCT/8+GKO7yg7pN5VVfudvCyX9QoTdv/x9ML/7haz2dwDKiCbDTFGumK1UzHJQzLhXzFApZgvTWTDDFCbG5r8f8bc5/roa5DgPOc6njvuC4/7muE873jcc702O9z/He6zjfdzxX8H4P3L850H+Vx3/3Q79gUMP4tDnOPRSDv0aQ0/o0Hc69LYM/bNDj+7gAxi8hoOfcfBMDL7Mwfs5+EsGD+vgkxm8uIPfd/gpMPwtHH4jDP8Xhx8Pwx/J4VfF8A9z+Lkx/PUYfocO/0mGH6jDn5Xhl8vwL3b4STP8vRl+6wz/e0ceASMfgpHXwchPYeTZOPKFGHlPjPwtRh4aI5+OkRfIyG9k5Gky8k0ZebOM/F9FHjMjH5uRV87Ij2fk+Sv6FTD6Lij6RzD6YDD6eSj6kij6qzD6xCj63Sj69ij6Dyn6KCn6QSH6Win6cyH6jP0X/dIYfd8AAFZQOCBAGwAAEHEAnQEqyADIAD5dJo5FI6IhGUo2+DgFxLOTgN+U1MYisZMdHdIW3Q53znZusN9AD9Zusg/cv0Yc0r/mf4V/pn8S/F7FN0x4VeVxEvsS8rmAjiz2ZoBt23xAOIaoCfqT1cO/l+weoP+s3ph9RZ+pjCFIGYeAcPRoztdfnyuZiVsMhFduLE+tqIIuLg9Pqxq0qyAv8KBBLtjxKJ7b7+5TG0TkcrSpiG4qXQG93Z0C5IvtbnxCX+IMwqrH073vX5JMrjVtUE0S+cMWAms1N/35ixc++nsnSiNnptcpCBp9gqErQYNx+eCw3Vkk7VGFZKBQOlBghHhRFb/UtbJCn/jis7AvIA1KMGILoA03G8y9AmzNbRcnImR4cwzwEJdpPppih+4Aj8vylYwnIrKJNNgaAouel3Y/RW2eLG+cqIKPOuZKDXDXfLvAnVXWEiWoBgq0w5wUZVWAam0G1AMqeP8TkX49+1c0SsePH3w0UQw82+TGJKn0BZQB3Xii/E6G/l3eAlSZbx7M6EoIZwy9PoByQXZ+8Gw7+YANQGGpsRSuCHJ/BgJ3MUeX/STxkaTuIgsHsVzxOCZTkw1P0gKfm82Y5/M1adZTupr3WhpAEuVwTpPLfQXyS+k3MfVmZXuK0SebiFaRnYtLQqPHb4vkgMvnFuXWkUfPR1dNEN9HQAThn2IAHqo8xS28ndGZw5AahGG5q7QLD/xbsSek51zV7BtrdQwKXOBg0qJmdc9LQeUkOIsCJOiB2jATBufywXPJBdayBHEuWhlVIuAgOzD5VFy6cC932mVJhvpqydzkyZpWCxrdN2RSn7OUZ0uuu2NN3XBYYu9heRlQJTi3sMscQkNp9f51WYZCEwAFPhjRKp5vGKZmbLyt9y6XZmai8pdkhTUidiI7lWU73vvFHeqbFkj+F3a5PMpcSPPnDHuhdkKxjcBKz0ydHsr+1J+EQnOWKOt0tYtbKXamMfYpL5xcGBqbtihKivKqRpAHSznuPRwKHgBjCfO9Ez4ukDfkZsEZyZxo1ottTTb+K18Ou5obyNcw0ZMN/bV+PuRA0vxVYkI4qn5RmpgP8/au/QbQWeraJ1Fl1elrs6dArTl9Mf5aySxb9Q7QUg8zyTQW83y8tTJBekYQhj5ILeGhuTc11SGSL6+c367AvjmVOINvv3p4AqZ43yZyEP6AH9vfumZEJZkUvl2YKcC6RFKwSwc+6FxkUuYwAAD+6C+NllU1D/ZwP+IFISfEmPbKN2UHdSTqvc8XcivWsf0/2J+0d185M+y+7pvuNytvZB//x5E/dD4gI8e6LUXVlPhd6+B3s6rHYTXjgSC5J0GFoUMx0eO5oVnqMJbI2ZFST+IMzKgFnr7tL0RiAnj7tK4V9QkgnurRe5hzsGFmTVej0S17u7yXpMIPy/23BITxZMW5YwjeQPf3wIQE8O/ta5nOHNvdITPvb0Cg58CLon8d4ynfHLAUI8IwvEtKKjQSXLbxI0wFXt7kx9TzCF9dC1Gpvcx59F74QtQSS39NT1wZpK7HXKOE39b7lrRutRmasrBWzQLqH4HC85AuZVduYnjxHB5ykmyfmFTCrXkHI6m1SZZhUGoGekoYlx+UjFQhR4OVMHH9cTgTVkkSFmvu2GorzjL/6oPEJ1pOuaBk7AGti1lBkgeDp/+m2e32J36vkifKUKF+xFZIHch1o4qsBHyI5lrDBgiQMwk974ZjFXmHNmDR1uf93K6NxeQhROrPtQjnzckUpcdpcSA0XAgM5dMwp3CHM/eB+ufBicJ4e5S7+3ShiSQpxalEudPMJilxySZSrN+zi/XVdlFfcAJA946mov7KzXLDeavn/8KMAIRHmPDm9Sm0PNquWk+ONsWX+OJhV7+CtP55WZcL4OqN2LANSV34fABaN17BKLwkYiWRWy8LcvMDS8VW31SdzmlSb+um2XanZ1uq2xwYMgLRGq2mYJlmQFp/NCPtYYPC2x6OBu9YwQvwfUinUbjsNKjYQZZcQHQZ4oB1YFtnvJ4GsS5yT3d0q8o+MHsu+AS48emkqi8CdVZFJYYmorcYbeNAOyKTFevuLvcNmR8PJMvf+H9vZrxuyWLsYICKrLIpVieWgW40CgYbx9AMvi4VbwFUnboI6NTP1akerlhkULbWoU+r52DG2fZ34GfH3SkLuFkYcTbUS1GUQ/FVIipryqn8bap1+YnrCrqyU9LixVtsKYpWsezVdN6StFwL/FBfFIMVjGGN71F+a/ccj3xSa1VD3AFDpjN78C6CHmNqSFXx9Cs7umP2pu/iQ0Gbk0wkLTzvB4/RQvRPo2EE0djqrgseizQGLbkRwf//k4asfMzgmvIMIkCI8R5md0/0N+e6RN7v+KZTJs77l5rHBEJQ+UBisrUoT1gz49kT8GOY8P/i+LnFFYjX6oKEdnKBWF0fy+MLQi5Pgj6QwMPNIgffAkHac0lUyWuqWdisMrNx4XJod9yMsteHx7EpfQ+vhchgNiyN4QxL0jIXSQhBuxegXCs7JiqEni2EyLWVNReKXN6k5zad+IqiP358siN5p4XWxVEyk9q6uzFI6/RYqqtrptdYn6NaFiKkPOAmP4HZzaheQ4EMnnuA82MjE4ZyUPm4XlvnOU83izaFpHaY6DJiybjxdM//kYo1Tpoh9vfr7CQulR6M88Xj+6sRfiS6fJwKo+9UtcwG6VCJRN9qD586DC+knSaecI0EgiLicgOuQDsN1p5WXX8E3OQNstn4pAZ4fowPOv7IglOYG3axGDRiESbmYEgLnx7Dgbex6JD9B8UBuqhlgcl1hUT0EXXbEx+HWwNYAhzvEn/PTL/jaY+pPv07Ohcb6xYAo+kyoG1XFhurNzKKP14v29ts+u2SG8+KPLG6Iryt/9PMYWfssg7y+3mucTFOp/9isPotXPBWAUrguZJXXZ4yweFNH+Rlm1azZZXBzPN7EvAHK2Y0gt4xxnxNzUqbjTVgUetT1hxXRPTkFD24t/9e3CmfvSp7hW2vt+33sqChOeUJ9msWM5R+npYoKknVEA1TV3GSsuAllccb9pw5oyguP7HFJdQLIr1b7cl/0MtSMLcsfiRHyynGqFcyaOhitwAiEwcFIbjtOb1LfjmaGlL5zs/pNmxjnS1TUYdRmLe8C8vAg6W7Dw/F/WS/MUe2AAZe2MAxIDM18KZT3pWWGgS3jZCo09zxGPSaATYn2VYrrLmJHNjdt8ZqWYjWyukLkGDLdj3E9tMBBEAQVAlkdU8277IbLVBRSFZCUhxdWOOxucYFXDflb6GFIlmUXFSS0Go4IiWnBKuneFRN0KQuz1GzFwexfuAF595Ojl3fu04ySfwP2eR5VoiSqoy2wz+JSqCldBQplJiJ/yRJRuLO23BkcqbsLIflpQBKLO1kIq2RohvIMuUg7tRhki9bnmjvI0o5CRnIlrJWgs9uEeTIoSzk2HjGsFto/fWKE8AGFHxSZjFFdTnFJpRBvapJ4dIQF5YdyZdaiJdTICeYgaC2uH0wBYbl89U4URUxRK05qfqigD7Su8uemT0B7hUU8TonyqZhx94LXCfO551uys+Yi3cIkGiqv4ccGR37OMRqc4a/lDT63nFmL2V+WRf/TjBfYkKl1iMAwWrIW1ofK259gKdNQ2NV/VuThMScV1xwv2KXwYNXq5dL2wnFnagns/sFN5rOzQ8ZsIdhdyXiL+ytTKEhz+U1ChLgo5jVgNUCJ311Hq7l0xQqFRtkhV3D4as4IErCE1HwBFtXyVqofNdbqLecfdBW+6Y/0fSBh/lLN5SdiaZEdjq2LdjJHCUYVQyWFh2VSSKD2URIuUcYHAdCg516c7Pjc9iUeMgHqydxty34OdhvfXqzAvyjGdE1h1D5i5u/o5y4FAZveBlNBhcj5yOmZu9EghvUAsCP+dfsS0/ptn12lU9lmPtDr5Qg5q3teRbokpiHtVLRbJAJrcah89RfWzaymd2XHcS4DDOQ6DKTyBM4/6ZWaZb7InuvPiJVvsfJ7KRwqtY5e2obyRFYOJy+7ITSxL5PgB17WYGH8MswlzzAJyxxlxRostDtaRhHDhcLUKClbp6aiJ4UfaZdOcvDP3OfxFXja8crJtdkEtiP7ApvuW154e9v0ehd4YY9RfaOUj/dC+3P8gx0bKEYFKA9S6YaRlh+nTUyZO33odUuJ8Q4aHfeMYAHty/Y8zPHimeuAEi5//CeBc6TUYEG1tNazwUXnWjBhhA+d1++rJzhIZBN8hjpSK6uw2OakyLKZBgqQ37w169k/tkrfBC18LJk4WeDS+vHznoD1ZCGE6MHwYVskV3shYkEpTFeB7/7hfLErfSem2f3KRV/cxI+Tlv3prZ69UccSu/HMRLjr/gSYLrBM+YbZ5HK1LHjWX3snRee4BLbww7Mi0i9smRCTqazb557kSXyEN2gF6JSkNMa373/XzQRSJzr7Gddu1aexcmI7uMJyIjx9uF394FfKUZrnIi9WFfN6mRlRIzB0M0jBsXET7ykRCX381eqlR+IbmpABlQb2wx3TbhRVlXEqCQushpDXC4etSGKIW7WxAFV/zLbxtAOhCOjxNAKP7/mJS8wtzb5KU7wap72/3ovTozEIV9X4zvOR9M82LWx0D1x/5ziSuIV13sORBHVCNumH6TksP6ns4Lf7exUY2h+ASwpnVUWdAnpF8aBYHMcpi2kBvNG4OL4AEirsGhCwLYi4415k1jy/dkw8Kw8BCRn5feWY+73mc/UZ5Q5TuUY4+ItMRdZ9p+++TjAGDvkmErN6o0zXzfhb4kzqHC9njJPrppLLcAjeblJz8xi4Zk+S174ch7Zvk2lDnyzAmzFcbULYrQV+YQcpWqD3LRsdCFi8gFGlUHqcBrZ0Y5UdTyhTo/DK8yKYY8T3kCwAJZNfRqLuXd/EZVt+uOZRHDs+SsoDK1QB7NGQqYQvvB9W6gerxmw7aE/wRhGdkL/uR3SCIsmXVMPncuDbT6qIzFfEbz3hiN7VZb0waXu9rEwKfJ3mV+BfTnbJxn8/qy22Xs02ID2zzmwsWHwjq8j8I52yx/IfXVu6or/srcCCbi3Zwe9+hAK6EH/JDi7fxxRyq+vMhBBLtFaYAcslj9KZE0YeQ62QGVMtoo2htOZiJx42kYRNN0YJLsgJq4KK1GQZeDDP0G0F3QzVP1iCsvjbxVQhB7UQFOwvwaDxb5YVTW8A0ijlB0FLI7/eMgzB7gLcGbBELBVBZFwXUuhD0cU7XfSYjm7svgMJ/NuOpSf7gfhi8Zfsnv+44GLBrciabfUU6vkbY/o8vH65CkRcX1qdB0IOBTVDp3UArS2vSOmDr5LgmbH6XEsQzzOpAcxRfSgUOsl/Dp44oW5VBd+YSMWAjsUqzqagwolBXl0QB39+dLHrl/3DyvbImQgc66nizY0e5x7VUwu75ISJMhTXSf8Ijbo+KFoenDOjr5I3WrsF9z+EQkkLhIRKHYgET76nov8jSD1yLylPa2It2s0iUTJ+QUWWDoVV6zlazGb85mVpOx7V85LAFuCd9b1sHk4JQcol+bsPzRP+bYifGXr2liu+ZbEwVHDGzljeHreY8VVWFzmCOH8sD8j1uUcs5Sqq0Cays/geaL0uDlhog06xuSUH0xQ2pHrbHi35i/1HxQNsw5kYUKzvc2tFM0osh/9GOovJ6Jyg+jUBO+WNprPpO2K4OGBCD2fDNgGwTwb5JN2O0+PdXH1y1gCLKtN4wzyMUVA0uUD4vp2TbKPWLiYOFVvR7NfwXdxbcdjEURprwjoGeWhQmU166CicZTX1+PyOfRc5Ndw50nTLU2Zwbj1Ap769bhDz6e2EjtbkTmTAMfv8YFXOsrlYPSz+QWp4p1fj7fauJqDmc5J/AxDYf5ZMwlDGHx0vG2Pc43T9YXofuxRAAvxhz9frXQvq6BDAV3+BEq6qSGDcvZDEIp8teUXiKfB8up+V1FJb2r1n3PJ8hnlsRENi7XqN5mFwx3L8nMklTyJG0P/gjpOFiTUA9hun3lJIaDIMz9eYkViFD4DnbdpxS9ZHU6nTK+PucPj0pIWTlu5IG6ziESTYLac7vtBsZX1NuhGMgJOyhVhA9RFp60dlEu+dYyFGCz+8l4YvmB8sG72++1lbdYqggdw7Ub8sKio4CYpryq9Uj0PizPl+iDCxYwHsEYXDPCAh1LzmOCb3j7gEtFF7LTDyTfKh9Sc0zAcHyF/19McPhAyqNjwKb1X8/u3l4cEl6iWBFPEvrZpL1YDY5gaSwqv+rhxoLW8A1xWMJkijVk1Ig3e4y6DqU+ZBgdJ30UxcUoILR9sB+J9AvuQf0Gu6C1gSPBLtIqNVJ6uUAOy9EpEJNxtxaBZYRwwoOwg2UFJ8BsjasAdJ0LHZ9MzIJ2RqnzhhyGtB7VsFV0vLKDRdrMkYB0PEYrjLXy8gmMkZWnj1X9Bl3HCfA6ClzaeNjOKM5TzOX+i7jyQtcPvQiUpe5enxrEPOOim/i2HEusRNWu9sLBtBeIKPXqMvGGNUxNyOjtK+goxohRBQNXEwVhSA04FJoDKJsFIwlHI2p7bjUh0QDPEyp3K8Ig2gfVulQJTSsYU/0YiGGd9ANTMY3mqhyfeTc/ilbjfu7M0dKDkmv6WYPuRPvoWQ+kPtIMABiFmlGqNusLToO6hZtl/gYzp39K1IVf8Q1EbhBrmtR8nMZ3o6uPrtKmoGcPL7rzzMbW8F+73lt2N7+Jwng26ddEqizYvGBRvMhIUfJX9NgWROkQXBBFSOxfvwFMwHDfFDjSPy+ooVgvRPcj4KxM/a2NiEaFsy7QtGWEsuvzRZ+dKQngH/trStMlF7xSNj8GUkdL/PnnmOkCv3k2owYSQG61FnFV15nTfWoBe7sPu+VZf2ZopKa09g2NUIHVXQ3oJQ0liiDCD6Grwxe1mg7iS7wJWhvnx9Umsimx8Jnd5+l4vXl/GLoKODOtmcVTwgiJc80y8a18jsOVXVSh7NJpjMyivXrGQMEIjWGsdDsbXQPw6Wbqa9wp90W+5Mii0lgMOZ2Z4Mo7vUyywufxOQyX/llcGHaKft3hnmINFG/QHXs1sYUXL3rm5MjeZ4//0Q150eesRkS6DYMHsX+ldjzpHKDEWab1MWDkHT1wwG+wpu7qbYRknSduc1slmeMVTOKuKeia6H+EUPW13FuYOLOnFwH7pW73nQboEG6BgsJtyZyN1yryXKC5YkrqhwZTkIzje302fBexPO5/jbUSHGAjrUjBO5kIrY6Mo8yD17gPvhIfCiGTfwN2T0WPERzhMll5/FaW8ZuBp5ZvNmxG+wZ8yF7UBLmC84Httl/fWTUtu/zAP5FCt8JQMqgsKF8O+TAfgp355x1IK/N+ySWpOYozr1jsopLVzKvg6VqwPSpT2PI3OPkyb49HAsnGMLn3pJqtiPo0+Wrb/HL1IQ8XH7C2d6pwQiHKekVwd0iPWNWXo4OxXJFfN3ddE67LvKjAykTy82RYJgoMOtz49CnHiBgpE26rLJ1LQWjJqPbuRqGKYSbGEu3unWej/rmtt/kkTgWROwpAnLWZ4gEE3VBPlOX1UUyklP5N3cCXpbWymgqY/ykGBldUsxkShRE7/ZMaDGmcKKXgTznhKZ5hGG38h2f5iiXOowwOC+3UpsYrzSj13WTyycN4CR3WmJyRfGbtUcfZ1zNAUanNyOe37DKCqbPQJ6h5AZ3F0HmpkPXJ652/S4pF9SEVBAsaIOGLVu1dPXt0anobPSGB3JbDXCPiTtuB8kl/RxxxbJ1jjkIm8KdZPn/GDnfCl0Tfie4v4oMvHYfLPVuIXeikPbR6hN7LlMP7C0GxdeEsWqODIWiV4d/C5VFOabfJ7NyP6olqfPXjDL3yhguCjIH+n7ODHi2yJxMqStO51MQIL9nW9R+W2E1ic96Bn0YfAMfKYFmdvYHuWWF1MiOZuPwUj1YyQuj9QClL9SnbSz5Ssn1HOc5IOnPoMOAjKtfO+5SiV2jaLFPFzqS9RrS8dL/fW7HCyYqwUvXtYt7vWQoHvnPC8Mg4dzeMdfU4xlsjZOhGApIhjcJpbcz6Ahy+NzoZOVmqRI4ztwNapJv6eFqQz4sS/UpFBf+vyY251hjhnA/cWdAMk8s5guBNuuLcgiwq3zzFLUnN4FwYuYRbQaxIAgsSOGy/PpUouBAkJFj7zCblRtan9Txf/k2JyMyJDFDuSqoe4DjObCewC/f+t7BZqnP4Q7/qI/6HLNrwf0+hB/iglCQYxl7903ru2r3kv0U2TARDPyEVijcgEskSvJ9SRyKdE6VlgFafXnGb3Pzu4+Z/m2URwGu/YWh6SjSMxWcutT5V0AkXocJYvC4hSZ47lhMsCMw5aXnHt8xFMI7EM4e7LS9iRW2tIeWkm2hJfRFlaKPVs8gLIgCsMSAyvWQM6tk7Z/nMNxsht5NmaSadz57idzF95kN7RmQ7yI/jL5sr0FwDGbc10oP/L/cLiZln8z8fS3wJ+nxhZRO2p9ABVxCgdxMMjbbKxTg/gDeaS+jbJU1etiKiBK4J1rVJ5SejHfSjGjnCcMUmx7LJTW5sM0ZPRmIlalqYtUOBjzoup/xxjSgtLCnRvxS+NWBX9mEp3OdjDPhnmBIEkOgBa8INL1Fz5CbvRENyxf2gf1zNQeUgLqWPMPzP3pS9yQqBKgmGh8SuV6arxnwHU4oCKdFV+tu8Xw05qsfVK4xdIp/KFQJSXbUC9u1L3q7RZlS5ZGRBVjsRBy0aVX+BkLDH/2BKzsJe2yvjisRqUZG9oc1XhZz+H43YAbQ8Rb4XsJD8CRJBuj+DwLG6PyUZ+XBh2+FuFqKzTX2pC0Vivkq4egL/1hSPrB0LFDsa0TPN+xiu8jeCX8B+oGumkZWmZ3ETq+6GCYzsgEeHM+9BScR1jLuPSy2K4b7iYgwZFDgABupGznCKx8sDPojx2JXAXPhiTAh0rLx7784dIOV+IesC7PD2QGslH0wAAxheiQ4haieenl7078aO72353djcTxz/Xo0LAROVVvQMDyhRsXGa7aESo25o4iYuqpk06M/u+cEd7FU97VCRO+fQCZ6Wh2yrLrP5pI1+wu8RZzyGfiMh7ih/tXuF+//+WB7/DKlUaOEyS9Z3jnOIL0E1jxAXnQMw//QgvvfWDAAaaiHXSPRim4aTQHA+EUfR31M2W/RQfPndldcT0fTzg8S0LNI6Sh1hCkAeYSDsfCEI2aRqzEBIZO+YjKLfQp5ZfsJA840/hx+DuDkZtyQcAK8dlIFj3SkW8yky+RIyKGJtkVsoDjwVNlpjryJ/1UMwzlCQl/7IApeRqMQGMaH1aWy06+Al9b4xRP4J9Pd/OOacV3h0axv/D1L+3RYb/7sIbO1MwAAAAAA==",E3="data:image/webp;base64,UklGRvoEAABXRUJQVlA4WAoAAAAQAAAANwAANwAAQUxQSH0BAAABgFxbe9rol+VdmNdDJaSHpIHhXoJdDBQQaIRqGGbexrK+hSGJvikgIhi4baRoOrPMdL0vyDooX0TyreFo9gdr8TcbDVt5EfGVpGOjUO58fIM1uBmf57YMaJFG9xGANSa0AGBDYyyAx25DRG+c6km9+wpEI1wDawzw2q2Lt1miJ3L8BAQWG8EGwNOxiLdRsfxFMrR54CIvegM7mCVCWwVmB2tVS/MLAbZGgK+m6HX2DQMHMPhOV092YuZId1IaUzozj8yVzjNaJdOuEcAZAlyLTtghVnCIFQ5jqrzKWxi6lDB8q3gq8rvxNJdJXdGiVPXTWrdi7WdVKV96MHAMg574KvMe+a6994yS08h3752KTBG4lwBTKd7DuheL+2I7Moa2OzAMMeiMWTJeImRIiOUfK/kPNFia8QQ08IrwGuKdN9755t0n3v3lvRe894n2HhLfX957T/u+8L5ntO8n7XvN4wc0PkLjPzS+ReN3ND5J4680vszi5//jf4D2/yEAVlA4IFYDAABwEACdASo4ADgAPmkskUWkIqGYDAZ8QAaEs4BmNP/7Jcn0fQGFAWJP4XQyurvR1Bv1f3xT9ay2889OSvnZfnTMRg9SrMhf9f2QbCU3ufuqO/dsjQit6mbzH/sRL0wq20aSVks8AkqaQovdu/y+MmHN6EZA6HZFbsnlwxCxoH5ZtSJSvko8YDiaGZhQAAD+6ntuewKilFSd+7fBk4L2mVm/6Z3lWgAkm6KT8lRI1cx24d2Ur0kx2wwc1PhTbD8jnWUQRJboEQ5h9GOGtb9+lD6lzrl3XiLVAGp9guHK5w0wQY8QO4moBdhRqIBsfV3yXNUUkHXsXSnULbnAeBzeLXzRvXEzFpogyd6PLQIczeqDyVMNDLsbuJXdpRPXfh6fd+hUnexGmSbVCci4dzmP1FSp/wDvD+fD0Hm2bb+YBIXbhk+78HJbwss25hCU5Q87HJeWJJbdh/7dKuP0eLzW91YxsgU3e0Vwm6P4Tre0aon65gaA/r7yWc5jprquyOLEJwHZxB6laPNVu1EX2v0OB55oExRJslobd31hEg8iJnnDWN28n828auG/Ly72e6wccVmR/ziNNP3lgpqI0oYgitGHOembC29z9eJajBtaKPorIvXaAxlZO7CIuRTsHuUGVKnWXbVpa9bsgAa5SFs8KjRqkUei9DwveFrV28+iOD01aWarKM0VdZD+0n0lc3JJxAGfPUO6cgqVrhFR6vZpmKrytYWXm4gEIw51HjtYNIgk4G/NER4qJYuf/lDcSd4dd4BOfwcP50TsLGuz7JYz9P6ZDNBrbMVLeQlvccFVgeZMmg4Wd2XlpJ0qDhS87GbR0/g28nIxCbug7VTyuKld4uOHDqxLxW3jvR8RIB/VPfAIipxhA76AXdYkPWuu8JTtq6x5MHf9Le/EYryv/uEkxTfgy5CEzs8aHAZopSnA+oiReI8z2d5RCVDXhyOfLcKAcyNHn43sQk4/whT4enlqa4mCFVWnHdrDmp4Vku01uILzUUi7bmH4JmVCTd/M26BkeiVW/EGh0VIZmgD8n2h7d4RcmeIK/2bntYJ2EkR86KyeH7dIBTewY1CyAmxUAhyZAALAu8TOB7aA0Q9TIBZiPxLgMtWWtv8IDsgWsDo9/N29CaRyXrgAAA==",R3={new:"🌑","waxing-crescent":"🌒","first-quarter":"🌓","waxing-gibbous":"🌔",full:"🌕","waning-gibbous":"🌖","last-quarter":"🌗","waning-crescent":"🌘"},Rt=w.memo(function({phase:o,angle:l,style:u,size:h=16,south:d=!1}){if(u==="emoji")return c.jsx("span",{"aria-hidden":!0,style:{fontSize:h*.9,lineHeight:1},children:R3[o]});const m=u==="realistic"?48:46,g=(l%360+360)%360,p=g<180,y=Math.abs(Math.cos(g*Math.PI/180))*m,b=g<90||g>270,j=`M50 ${50-m}A${m} ${m} 0 0 1 50 ${50+m}A${y} ${m} 0 0 ${b?0:1} 50 ${50-m}Z`,M=d?{transform:"rotate(180deg)"}:void 0,T=p?void 0:"matrix(-1 0 0 1 100 0)";if(u!=="realistic")return c.jsxs("svg",{width:h,height:h,viewBox:"0 0 100 100","aria-hidden":!0,className:"shrink-0 block",style:M,children:[c.jsx("circle",{cx:"50",cy:"50",r:m,fill:"none",stroke:"var(--moon-rim)",strokeWidth:5}),c.jsx("path",{d:j,transform:T,fill:"currentColor"})]});const C=h>=24,H=`moon-${Math.round(g*10)}-${C?"l":"s"}`,P=C?w3:E3;return c.jsxs("svg",{width:h,height:h,viewBox:"0 0 100 100","aria-hidden":!0,className:"shrink-0 block",style:M,children:[c.jsxs("defs",{children:[c.jsx("clipPath",{id:`${H}-disc`,children:c.jsx("circle",{cx:"50",cy:"50",r:m})}),C&&c.jsx("filter",{id:`${H}-soft`,x:"-20%",y:"-20%",width:"140%",height:"140%",children:c.jsx("feGaussianBlur",{stdDeviation:b?1.1:2.4})}),c.jsx("mask",{id:`${H}-lit`,children:c.jsx("path",{d:j,transform:T,fill:"#fff",stroke:"#fff",strokeWidth:C?1:3,filter:C?`url(#${H}-soft)`:void 0})})]}),c.jsx("circle",{cx:"50",cy:"50",r:m,fill:"#10151f"}),c.jsxs("g",{clipPath:`url(#${H}-disc)`,children:[c.jsx("image",{href:P,width:"100",height:"100",opacity:C?.2:.3}),c.jsx("image",{href:P,width:"100",height:"100",mask:`url(#${H}-lit)`})]}),c.jsx("circle",{cx:"50",cy:"50",r:m,fill:"none",stroke:"var(--moon-rim)",strokeWidth:C?.8:3})]})}),U3=(r,o)=>({fontWeight:Ku[r.fontWeight],color:Pu(r.textColor,o)||void 0});function P3({day:r,calendar:o,settings:l,first:u}){const h=l[`${o}Settings`],d=Wi(r,o,l),m=hn(r,o,h.language),g=o==="panchang"&&!d&&!u?Pn(r.panchang.tithi.paksha,h.language):m;return c.jsxs("div",{className:`other-date ${o} ${d?"opens":""}`,style:{color:Pu(h.textColor,l.theme)||void 0},children:[c.jsx("span",{className:`other-day ${h.language}`,style:{fontWeight:Ku[h.fontWeight]},children:Gn(r,o,h.language)}),c.jsx("span",{className:`other-word ${h.language}`,children:g})]})}const O3=w.memo(function({day:o,settings:l,isSelected:u,first:h,tabIndex:d,onSelect:m}){const{primaryCalendar:g,userLocation:p}=l,y=l.enabledCalendars,b=l[`${g}Settings`],j=Uu(o.date,p),M=y.includes("hijri")?Xc(o,l):null,T=mn(o,y,l),{sunrise:C,sunset:H}=S3(o,l),P=Pu(hf(o.dayOfWeek,l.weekdayColors),l.theme),N=o.events.some(U=>U.holiday),V=o.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric"});return c.jsxs("button",{type:"button",onClick:()=>m(o),tabIndex:d,"data-day":o.date.getTime(),"aria-label":[V,...o.events.filter(U=>U.holiday).map(U=>U.title),...T.map(U=>U.name)].join(", "),"aria-current":o.isToday?"date":void 0,"aria-pressed":u,className:`day-cell ${o.isToday?"today":""} ${u?"selected":""} ${o.isCurrentMonth?"":"other-month"}`,style:P&&l.weekdayColorMode==="grid"?{background:`color-mix(in srgb, ${P} 16%, var(--bg-surface))`}:void 0,children:[c.jsxs("span",{className:"day-top",children:[c.jsx("span",{className:`day-main ${b.language}`,style:{...U3(b,l.theme),fontSize:Math.min(b.fontSize,64),...P&&l.weekdayColorMode==="text"?{color:P}:null,...N?{color:"var(--holiday)"}:null},children:Gn(o,g,b.language)}),g==="panchang"&&c.jsx("span",{className:"day-half",children:Pn(o.panchang.tithi.paksha,b.language)}),c.jsx("span",{className:"day-moon",title:`${j.name}, ${j.illumination}% lit at sunset`,children:c.jsx(Rt,{phase:j.phase,angle:j.angle,style:l.moonIconStyle,size:18,south:p.latitude<0})})]}),c.jsxs("span",{className:"day-notes",children:[T.map(U=>c.jsx("span",{className:`key-day ${U.calendar}`,children:U.name},U.name)),M&&c.jsx("span",{className:`sighting ${M.band}`,title:Bu[M.band].long,children:Bu[M.band].short}),o.events.slice(0,2).map(U=>c.jsxs("span",{className:`event-badge ${U.holiday?"holiday":""}`,style:{"--own":U.color||"var(--gold-primary)"},children:[U.emoji&&c.jsx("span",{children:U.emoji}),U.imageUrl&&c.jsx("img",{src:U.imageUrl,alt:"",className:"w-3 h-3 rounded-full object-cover"}),c.jsx("span",{className:"truncate",children:U.title})]},U.id)),o.events.length>2&&c.jsxs("span",{className:"more",children:["+",o.events.length-2," more"]})]}),c.jsxs("span",{className:"day-others",children:[y.filter(U=>U!==g).map(U=>c.jsx(P3,{day:o,calendar:U,settings:l,first:h},U)),l.showSunTimes&&c.jsxs("span",{className:"day-sun",title:"Sunrise and sunset",children:[c.jsxs("span",{children:["↑",Oa(C,p,!0)]}),c.jsxs("span",{children:["↓",Oa(H,p,!0)]})]})]})]})});function G3({pictureHeader:r}){if(!r.enabled||!r.imageData)return null;const o=v8[r.height],l=b8[r.borderRadius],u={width:"100%",height:o,objectFit:r.fit,objectPosition:r.position,borderRadius:r.borderRadius!=="none"?`${l} ${l} 0 0`:void 0},h={position:"relative",overflow:"hidden"},d={textAlign:"center",padding:"0.5rem 1rem",fontSize:"0.875rem",fontWeight:500},m={...d,position:"absolute",bottom:0,left:0,right:0,backgroundColor:"rgba(0, 0, 0, 0.6)",color:"white"},g={...d,backgroundColor:"#f8fafc",color:"#374151",borderBottom:"1px solid #e5e7eb"},p={...d,backgroundColor:"#f8fafc",color:"#374151",borderBottom:"1px solid #e5e7eb"};return c.jsxs("div",{style:h,children:[r.showCaption&&r.caption&&r.captionPosition==="above"&&c.jsx("div",{style:p,children:r.caption}),c.jsxs("div",{style:{position:"relative"},children:[c.jsx("img",{src:r.imageData,alt:r.caption||"Calendar header",style:u}),r.showCaption&&r.caption&&r.captionPosition==="overlay"&&c.jsx("div",{style:m,children:r.caption})]}),r.showCaption&&r.caption&&r.captionPosition==="below"&&c.jsx("div",{style:g,children:r.caption})]})}function ff(){const[r,o]=w.useState(()=>new Date);return w.useEffect(()=>{const l=()=>o(h=>la(h)===la(new Date)?h:new Date),u=setInterval(l,3e4);return document.addEventListener("visibilitychange",l),()=>{clearInterval(u),document.removeEventListener("visibilitychange",l)}},[]),r}function mf(){const{settings:r,setMain:o}=ne(),{events:l}=Ut(),u=ff(),[h,d]=w.useState(u),[m,g]=w.useState(1),{primaryCalendar:p,firstDayOfWeek:y,hijriAdjustment:b,hijriRule:j,monthSystem:M,panchangAdjustment:T,userLocation:C}=r,H=w.useMemo(()=>({hijriAdjustment:b,hijriRule:j,monthSystem:M,panchangAdjustment:T,userLocation:C}),[b,j,M,T,C]),P=w.useMemo(()=>M3(h,p,y,l,H),[h,p,y,l,H,u]),N=w.useCallback(z=>{g(z),d(D=>b3(D,p,z,H))},[p,H]),V=w.useCallback(z=>{d(D=>(g(z<D?-1:1),z))},[]),U=la(u)>=la(P.first)&&la(u)<=la(P.last),F=w.useCallback(z=>{U&&d(new Date),o(z)},[U,o]);return{...P,basis:H,today:u,hasToday:U,direction:m,go:N,jump:V,lead:F,anchor:h}}function H3({onDaySelect:r,selectedDate:o,onCalendars:l}){const{settings:u}=ne(),h=mf(),{days:d,basis:m,first:g,last:p,go:y,jump:b}=h,j=w.useRef(null),M=w.useRef(null),T=u.layout==="vertical",C=d.length/7,H=w.useCallback(D=>{r(D.date),D.isCurrentMonth||b(D.date)},[r,b]);w.useEffect(()=>{M.current!==null&&(j.current?.querySelector(`[data-day="${M.current}"]`)?.focus(),M.current=null)},[d]);const P=D=>{const W=Number(D.target.dataset.day);if(!W)return;const I=T?{ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1}:{ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7};if(D.key==="PageUp"||D.key==="PageDown"){D.preventDefault(),y(D.key==="PageUp"?-1:1);return}const ya=I[D.key];if(!ya)return;D.preventDefault();const pa=va(new Date(W),ya),J=j.current?.querySelector(`[data-day="${pa.getTime()}"]:not(.other-month)`);J?J.focus():(M.current=pa.getTime(),b(pa))},N=o?la(o):null,V=d.filter(D=>D.isCurrentMonth),U=(V.find(D=>la(D.date)===N)??V.find(D=>D.isToday)??V[0]).date,F=u.enabledCalendars.filter(D=>D!==u.primaryCalendar),z=T?Array.from({length:d.length},(D,W)=>d[W%C*7+Math.floor(W/C)]):d;return c.jsxs("div",{className:"calendar-container","data-export-name":L3(g,p),children:[c.jsx(G3,{pictureHeader:u.pictureHeader}),c.jsx(k3,{settings:u,basis:m,span:{first:g,last:p},hasToday:h.hasToday,onGo:y,onJump:b,onToday:()=>{const D=new Date;r(D),b(D)},onLead:h.lead,onCalendars:l}),c.jsxs("div",{className:`month-well ${T?"flex gap-1":""}`,children:[c.jsx(D3,{firstDayOfWeek:u.firstDayOfWeek,vertical:T,weekdayHeader:u.weekdayHeader,language:u.enabledCalendars.length===1?u[`${u.primaryCalendar}Settings`].language:"english"}),c.jsxs("div",{ref:j,onKeyDown:P,className:`day-grid ${u.cellShape} ${h.direction>0?"from-right":"from-left"}`,style:{gridTemplateColumns:`repeat(${T?C:7}, minmax(0, 1fr))`},children:[c.jsx(of,{days:d,others:F,basis:m,vertical:T,firsts:D=>{const W=[...D.querySelectorAll(":scope > button")];return T?W.slice(0,C):W.filter((I,ya)=>ya%7===0)}}),z.map(D=>c.jsx(O3,{day:D,settings:u,first:D===d[0],isSelected:la(D.date)===N,tabIndex:D.date===U?0:-1,onSelect:H},de(D.date)))]},g.getTime())]})]})}function L3(r,o){return r.getDate()===1&&o.getMonth()===r.getMonth()?de(r).slice(0,7):`${de(r)}-to-${de(o)}`}const _3={gregorian:"Always at midnight.",hijri:"The Islamic day starts at sunset, so this time follows the sun.",panchang:"The Hindu date follows the moon. Every hour the moon moves a little further from the sun in the sky. Each time the gap grows by one thirtieth of a circle, a new date starts. That takes 19 to 26 hours, so the time is different every day."};function gf({day:r,settings:o,basis:l,calendars:u}){const h=l.userLocation,d=u.includes(o.primaryCalendar)?o.primaryCalendar:u[0],m=N=>Tu(va(r.date,N),h),g=N=>Qe(va(r.date,N),h).sunset??m(N+1),p=N=>Qe(va(r.date,N),h).sunrise??m(N),[y,b]=d==="hijri"?[g(-1),g(0)]:d==="panchang"?[p(0),p(1)]:[m(0),m(1)],j=N=>Math.min(100,Math.max(0,(N-y)/(b-y)*100)),M=(N,V)=>Kt(V,On(o[`${N}Settings`].language)),T=N=>new Date(N+Pl(h,N)*36e5).toLocaleDateString("en-US",{timeZone:"UTC",weekday:"short",day:"numeric",month:"short"}),C=[d,...u.filter(N=>N!==d)].map(N=>{const V=N==="panchang"?Vc(y,b+1).map(I=>({from:I.from,to:I.to,number:M(N,I.number)})):[-1,0,1,2].map(I=>N==="hijri"?{from:g(I-1),to:g(I),number:M(N,ct(va(r.date,I),l).day)}:{from:m(I),to:m(I+1),number:M(N,va(r.date,I).getDate())}),U=V.filter(I=>I.to>y+6e4&&I.from<b-6e4),F=U.slice(1).map(I=>I.from),z=U[U.length-1],D=F[0]??z.to,W=V.find(I=>Math.abs(I.from-D)<6e4);return{calendar:N,pieces:U,turns:F,next:D,was:U[0].number,will:W?.number}}),H=C.flatMap(N=>N.turns.map(V=>({ms:V,calendar:N.calendar}))).sort((N,V)=>N.ms-V.ms),P=d==="hijri"?["Sunset","Next sunset"]:d==="panchang"?["Sunrise","Next sunrise"]:["Midnight","Midnight"];return c.jsxs("section",{className:"details-card",children:[c.jsx("h4",{children:"When does the date change?"}),c.jsxs("p",{className:"quiet",children:["The bars show one ",nt[d]," day. Each line marks the moment another calendar moves to its next date."]}),c.jsxs("div",{className:"turns",children:[c.jsxs("div",{className:"turns-scale",children:[c.jsxs("span",{children:[P[0],c.jsx("b",{children:Oa(y,h)}),c.jsx("small",{children:T(y)})]}),c.jsxs("span",{children:[P[1],c.jsx("b",{children:Oa(b,h)}),c.jsx("small",{children:T(b)})]})]}),c.jsxs("div",{className:"turns-stage",style:{paddingTop:H.length*28+4},children:[C.map(N=>{const{language:V}=o[`${N.calendar}Settings`];return c.jsxs(w.Fragment,{children:[c.jsx("span",{className:`turn-name ${N.calendar}`,children:nt[N.calendar]}),c.jsx("div",{className:`turn-bar ${N.calendar}`,children:N.pieces.map((U,F)=>c.jsx("span",{className:F%2?"next":"",style:{left:`${j(U.from)}%`,width:`${j(U.to)-j(U.from)}%`},children:j(U.to)-j(U.from)>7&&c.jsx("b",{className:V,children:U.number})},U.from))})]},N.calendar)}),H.map(({ms:N,calendar:V},U)=>{const F=j(N);return c.jsx("div",{className:`turn-line ${V}`,style:{left:`${F}%`,top:U*28},children:c.jsx("b",{style:{transform:`translateX(-${F<18?8:F>82?92:50}%)`},children:Oa(N,h)})},`${V}${N}`)})]}),c.jsx("ul",{className:"turn-list",children:C.map(N=>{const{language:V}=o[`${N.calendar}Settings`];return c.jsxs("li",{className:N.calendar,children:[c.jsxs("p",{children:[c.jsx("b",{children:nt[N.calendar]})," ",c.jsxs("span",{className:V,children:[hn(r,N.calendar,V),N.calendar==="panchang"&&` ${Pn(r.panchang.tithi.paksha,V)}`]})]}),c.jsxs("p",{className:"turn-when",children:[c.jsx("span",{className:V,children:N.was}),N.will&&c.jsxs(c.Fragment,{children:[" to ",c.jsx("span",{className:V,children:N.will})]})," at ",Oa(N.next,h),", ",T(N.next)]}),N.turns[1]!==void 0&&c.jsxs("p",{className:"turn-when",children:["and again at ",Oa(N.turns[1],h),", ",T(N.turns[1])]}),c.jsx("small",{children:_3[N.calendar]})]},N.calendar)})})]})]})}function Qc({sun:r,moon:o,moonTimes:l,settings:u}){const h=u.userLocation,d=c.jsx(Rt,{phase:o.phase,angle:o.angle,style:u.moonIconStyle,size:34,south:h.latitude<0});return c.jsxs("div",{className:"rise-set",children:[c.jsx(Mu,{kind:"sun up",name:"Sunrise",at:r.sunrise,none:"No sunrise",settings:u,children:c.jsx("i",{className:"sun-disc"})}),c.jsx(Mu,{kind:"sun down",name:"Sunset",at:r.sunset,none:"No sunset",settings:u,children:c.jsx("i",{className:"sun-disc"})}),c.jsx(Mu,{kind:"moon up",name:"Moonrise",at:l.rise,none:"Not on this day",settings:u,children:d}),c.jsx(Mu,{kind:"moon down",name:"Moonset",at:l.set,none:"Not on this day",settings:u,children:d})]})}function Mu({kind:r,name:o,at:l,none:u,settings:h,children:d}){return c.jsxs("div",{className:`rise-scene ${r} ${l===null?"none":""}`,children:[c.jsx("span",{className:"rise-glow","aria-hidden":!0}),c.jsx("span",{className:"rise-disc","aria-hidden":!0,children:d}),c.jsxs("svg",{className:"rise-land",viewBox:"0 0 170 26",preserveAspectRatio:"none","aria-hidden":!0,children:[c.jsx("path",{d:"M0 12C22 4 40 6 62 11S104 17 124 10 156 5 170 9V26H0Z"}),c.jsx("path",{d:"M0 19C30 12 58 20 88 18S140 13 170 18V26H0Z"})]}),c.jsxs("span",{className:"rise-text",children:[c.jsx("small",{children:o}),c.jsx("b",{children:l===null?u:Oa(l,h.userLocation)})]})]})}const Dl=[[-18,12,19,38],[-12,24,36,76],[-7,53,67,120],[-3,137,99,131],[0,216,138,99],[4,232,184,125],[10,137,182,215],[35,88,150,206]];function T7(r){const o=Dl.findIndex(d=>d[0]>=r);if(o===0)return`rgb(${Dl[0].slice(1).join(",")})`;if(o<0)return`rgb(${Dl[Dl.length-1].slice(1).join(",")})`;const l=Dl[o-1],u=Dl[o],h=(r-l[0])/(u[0]-l[0]);return`rgb(${[1,2,3].map(d=>Math.round(l[d]+(u[d]-l[d])*h)).join(",")})`}const _i={day:{name:"Daylight",looks:"Full, clear light",scene:["#5694ce","#c1def0"],land:"#447153",stars:0,sun:11},golden:{name:"Golden hour",looks:"Low sun, long shadows",scene:["#84afd0","#f7cd8e"],land:"#695a37",stars:0,sun:27},civil:{name:"Civil twilight",looks:"Sun is down, still easy to see",scene:["#5265a0","#e59970"],land:"#34344e",stars:1,sun:null},nautical:{name:"Nautical twilight",looks:"Only outlines are left",scene:["#223063","#86648c"],land:"#161b33",stars:4,sun:null},astronomical:{name:"Astronomical twilight",looks:"A last trace of glow",scene:["#121c3c","#2e3a6a"],land:"#0c1124",stars:6,sun:null},night:{name:"Night",looks:"Fully dark, all stars out",scene:["#080d1c","#131b35"],land:"#05080e",stars:8,sun:null}},pf=r=>r>=6?"day":r>=-.833?"golden":r>=-6?"civil":r>=-12?"nautical":r>=-18?"astronomical":"night",Bl=[[-18,[6,11,25],[17,27,54]],[-12,[11,20,46],[38,52,98]],[-6,[27,42,88],[142,96,124]],[-1,[44,70,124],[226,140,92]],[4,[48,90,148],[243,190,128]],[12,[38,98,164],[176,208,228]],[40,[26,92,164],[132,182,222]]];function Y3(r){const o=Bl[Bl.length-1],l=Math.min(o[0],Math.max(Bl[0][0],r)),u=Math.max(1,Bl.findIndex(p=>p[0]>=l)),h=Bl[u-1],d=Bl[u],m=(l-h[0])/(d[0]-h[0]),g=(p,y)=>`rgb(${p.map((b,j)=>Math.round(b+(y[j]-b)*m)).join(",")})`;return[g(h[1],d[1]),g(h[2],d[2])]}const tt=360,on=190,k7=22,C7=24,Kl=36e5;function J3({sun:r,place:o,isToday:l}){const u=w.useId().replace(/:/g,""),[h]=w.useState(()=>Date.now()),[d,m]=w.useState(null),g=r.start+24*Kl,p=d??(l&&h>=r.start&&h<g?h:r.noon),{path:y,stops:b,ground:j,y:M}=w.useMemo(()=>{const z=Array.from({length:97},(J,ea)=>{const Ca=r.start+ea*Kl/4;return{t:Ca,alt:Cu(Ca,o)}}),D=J=>Math.sin(J*Math.PI/180),W=Math.max(...z.map(J=>D(J.alt)),.12),I=Math.min(...z.map(J=>D(J.alt)),-.12),ya=J=>k7+(W-D(J))/(W-I)*(on-k7-C7-12),pa=J=>(J-r.start)/(24*Kl)*tt;return{y:ya,ground:ya(0),path:z.map((J,ea)=>`${ea?"L":"M"}${pa(J.t).toFixed(1)} ${ya(J.alt).toFixed(1)}`).join(""),stops:z.filter((J,ea)=>ea%2===0).map(J=>({at:(J.t-r.start)/(24*Kl),color:T7(J.alt)}))}},[r,o]),T=z=>(z-r.start)/(24*Kl)*tt,C=Cu(p,o),H=pf(C),P=z=>{const D=z.currentTarget.getBoundingClientRect();m(r.start+Math.min(.9999,Math.max(0,(z.clientX-D.left)/D.width))*24*Kl)},N=[["↑",r.sunrise],["↓",r.sunset]].filter(z=>z[1]!==null),V=(z,D)=>z===null||D===null?"—":`${Oa(z,o,!0)} – ${Oa(D,o,!0)}`,U={night:`until ${Oa(r.astronomical[0],o,!0)}`,astronomical:V(r.astronomical[0],r.nautical[0]),nautical:V(r.nautical[0],r.civil[0]),civil:V(r.civil[0],r.sunrise),golden:V(r.sunrise,r.golden[0]),day:`from ${Oa(r.golden[0],o,!0)}`},F={night:`from ${Oa(r.astronomical[1],o,!0)}`,astronomical:V(r.nautical[1],r.astronomical[1]),nautical:V(r.civil[1],r.nautical[1]),civil:V(r.sunset,r.civil[1]),golden:V(r.golden[1],r.sunset),day:`until ${Oa(r.golden[1],o,!0)}`};return c.jsxs(c.Fragment,{children:[c.jsxs("p",{className:"sun-now","aria-live":"polite",children:[c.jsx("i",{style:{background:T7(C)}}),c.jsxs("span",{children:[c.jsx("b",{children:Oa(p,o)})," ",_i[H].name]}),c.jsxs("small",{children:["Sun ",Math.abs(C).toFixed(0),"° ",C>=0?"up":"below horizon"]})]}),c.jsxs("svg",{className:"sun-chart",viewBox:`0 0 ${tt} ${on}`,role:"img","aria-label":`The sun from midnight to midnight. Sunrise ${Oa(r.sunrise,o)}, sunset ${Oa(r.sunset,o)}.`,onPointerDown:z=>{z.currentTarget.setPointerCapture(z.pointerId),P(z)},onPointerMove:z=>z.buttons>0&&P(z),children:[c.jsxs("defs",{children:[c.jsx("linearGradient",{id:`${u}s`,children:b.map(z=>c.jsx("stop",{offset:z.at,stopColor:z.color},z.at))}),c.jsxs("radialGradient",{id:`${u}g`,children:[c.jsx("stop",{offset:"0",stopColor:"#f9d791",stopOpacity:"0.75"}),c.jsx("stop",{offset:"1",stopColor:"#f2b053",stopOpacity:"0"})]}),c.jsx("clipPath",{id:`${u}a`,children:c.jsx("rect",{width:tt,height:j})}),c.jsx("clipPath",{id:`${u}b`,children:c.jsx("rect",{y:j,width:tt,height:on-j})})]}),c.jsx("rect",{width:tt,height:on,fill:`url(#${u}s)`}),c.jsx("path",{d:`M0 ${j}C50 ${j-9} 90 ${j-2} 140 ${j-6}S230 ${j-11} 280 ${j-4}S340 ${j-8} ${tt} ${j-3}V${on}H0Z`,fill:"#0c1320",opacity:"0.42"}),c.jsx("rect",{y:j,width:tt,height:on-j,fill:"#0c1320",opacity:"0.5"}),c.jsx("path",{d:y,clipPath:`url(#${u}b)`,fill:"none",stroke:"#fff",strokeOpacity:"0.45",strokeWidth:"1.5",strokeDasharray:"3 4"}),c.jsx("path",{d:y,clipPath:`url(#${u}a)`,fill:"none",stroke:"#fff",strokeOpacity:"0.95",strokeWidth:"2.2"}),c.jsx("line",{x2:tt,y1:j,y2:j,stroke:"#fff",strokeOpacity:"0.5"}),N.map(([z,D])=>c.jsxs("g",{children:[c.jsx("circle",{cx:T(D),cy:j,r:"3.4",fill:"#fff"}),c.jsxs("text",{x:T(D),y:j+15,textAnchor:"middle",className:"sun-mark",children:[z," ",Oa(D,o)]})]},z)),c.jsx("line",{x1:T(p),x2:T(p),y1:0,y2:on-C7+6,stroke:"#fff",strokeOpacity:"0.55"}),C>-1&&c.jsx("circle",{cx:T(p),cy:M(C),r:"26",fill:`url(#${u}g)`}),c.jsx("circle",{cx:T(p),cy:M(C),r:"8",fill:C>-1?"#fae1a6":"none",stroke:C>-1?"#fff":"#fae1a6",strokeWidth:"1.6",strokeDasharray:C>-1?void 0:"3 2.4"}),["12 AM","6 AM","12 PM","6 PM","12 AM"].map((z,D)=>c.jsx("text",{x:D===0?8:D===4?tt-8:D*tt/4,y:on-8,textAnchor:D===0?"start":D===4?"end":"middle",className:"sun-hour",children:z},D))]}),c.jsx("p",{className:"quiet sun-hint",children:"Drag across the picture to see any moment of the day."}),c.jsxs("div",{className:"stages",children:[c.jsxs("div",{className:"stages-head",children:[c.jsx("span",{}),c.jsx("b",{children:"Morning"}),c.jsx("b",{children:"Evening"})]}),["day","golden","civil","nautical","astronomical","night"].map(z=>c.jsxs("div",{className:`stage ${z===H?"on":""}`,children:[c.jsx(q3,{stage:z}),c.jsxs("p",{children:[c.jsx("b",{children:_i[z].name}),c.jsx("small",{children:_i[z].looks})]}),c.jsx("span",{children:U[z]}),c.jsx("span",{children:F[z]})]},z))]})]})}function q3({stage:r}){const{scene:[o,l],land:u,stars:h,sun:d}=_i[r],m=`scene-${r}`;return c.jsxs("svg",{viewBox:"0 0 56 44",className:"scene","aria-hidden":!0,children:[c.jsx("defs",{children:c.jsxs("linearGradient",{id:m,x2:"0",y2:"1",children:[c.jsx("stop",{stopColor:o}),c.jsx("stop",{offset:"0.85",stopColor:l})]})}),c.jsx("rect",{width:"56",height:"44",fill:`url(#${m})`}),[[9,7],[31,5],[46,12],[20,14],[39,19],[5,20],[27,23],[50,25]].slice(0,h).map(([g,p])=>c.jsx("circle",{cx:g,cy:p,r:"0.9",fill:"#fff"},g)),d!==null&&c.jsx("circle",{cx:"38",cy:d,r:"5",fill:"#fcf1d1"}),c.jsx("path",{d:"M0 35Q14 29 28 34T56 32V44H0Z",fill:u}),c.jsx("path",{d:"M12 36V27M12 28c-5 0-5-7 0-8 5 1 5 8 0 8Z",fill:u,stroke:u,strokeWidth:"1.6"})]})}function cn({label:r,children:o}){return c.jsxs("div",{className:"details-row",children:[c.jsx("span",{children:r}),c.jsx("span",{children:o})]})}function yf({date:r,onAddEvent:o,onEditEvent:l}){const{settings:u}=ne(),{events:h}=Ut(),d=u.userLocation,m=u.enabledCalendars,g=u.panchangSettings.language==="hindi",p=w.useMemo(()=>fn(r,h,u),[r,h,u]),y=w.useMemo(()=>{const z=wu(r,d),D=z.sunset??z.start+18*36e5;return{sun:z,moon:$i(D),rise:Qi(z.start,d),nextNew:wt(D,0),nextFull:wt(D,180),tithi:Vc(z.sunrise??D,(z.sunrise??D)+1)[0]}},[r,d]),{sun:b,moon:j}=y,{hijri:M,panchang:T}=p,C=z=>Oa(z,d),H=z=>new Date(z+Pl(d,z)*36e5).toLocaleDateString("en-US",{timeZone:"UTC",day:"numeric",month:"short"}),P=z=>g?z.nameHindi:z.name,N=m.includes("hijri")?Xc(p,u):null,V=mn(p,m,u),U=b.sunrise&&b.sunset?Math.round((b.sunset-b.sunrise)/6e4):null,F=b.sunrise&&b.sunset?m3(r.getDay(),b.sunrise,b.sunset):null;return c.jsxs("div",{className:"day-details",children:[c.jsxs("header",{children:[c.jsxs("div",{className:"min-w-0 flex-1",children:[c.jsxs("p",{children:[r.toLocaleDateString("en-US",{weekday:"long"}),p.isToday&&c.jsx("span",{className:"today-pill",children:"Today"})]}),c.jsx("h3",{children:r.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}),m.includes("hijri")&&c.jsxs("div",{className:"also hijri",children:[M.day," ",M.monthName," ",M.year," ",!u.englishOnly&&c.jsx("span",{dir:"rtl",className:"arabic",children:M.monthNameArabic})]}),m.includes("panchang")&&c.jsxs("div",{className:"also panchang",children:[T.masa.isAdhik&&"Adhik ",T.masa.name," ",T.tithi.paksha==="shukla"?"Shukla":"Krishna"," ",T.tithi.name,", ",T.samvat," ",!u.englishOnly&&c.jsx("span",{className:"hindi",children:T.masa.nameHindi})]}),V.length>0&&c.jsx("div",{className:"flex flex-wrap gap-1.5 mt-3",children:V.map(z=>c.jsx("span",{className:`key-day big ${z.calendar}`,children:z.name},z.name))})]}),c.jsxs("figure",{children:[c.jsx(Rt,{phase:j.phase,angle:j.angle,style:u.moonIconStyle,size:72,south:d.latitude<0}),c.jsxs("figcaption",{children:[j.illumination,"% lit"]})]})]}),c.jsxs("section",{className:"details-card",children:[c.jsxs("div",{className:"card-head",children:[c.jsx("h4",{children:"Events"}),c.jsx("button",{onClick:o,className:"add-event",children:"+ Add"})]}),p.events.length===0?c.jsx("p",{className:"quiet",children:"Nothing planned"}):p.events.map(z=>c.jsxs("button",{onClick:()=>l(z),className:`event-row ${z.holiday?"holiday":""}`,style:{"--own":z.color||"var(--gold-primary)"},children:[z.emoji&&c.jsx("span",{className:"text-lg",children:z.emoji}),z.imageUrl&&c.jsx("img",{src:z.imageUrl,alt:"",className:"w-7 h-7 rounded-full object-cover"}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("span",{className:"block truncate",children:z.title}),(z.holiday||z.recurring!=="none"||z.description)&&c.jsx("small",{className:"block truncate",children:[z.holiday&&"Holiday",z.recurring!=="none"&&`Repeats ${z.recurring}`,z.description].filter(Boolean).join(" · ")})]})]},z.id))]}),c.jsxs("section",{className:"details-card",children:[c.jsx("h4",{children:"Rise and set"}),c.jsx(Qc,{sun:b,moon:j,moonTimes:y.rise,settings:u})]}),m.length>1&&c.jsx(gf,{day:p,settings:u,basis:u,calendars:m}),c.jsxs("section",{className:"details-card",children:[c.jsxs("div",{className:"card-head",children:[c.jsx("h4",{children:j.name}),c.jsx("span",{className:"quiet",children:j.waxing?"Growing":"Shrinking"})]}),N&&c.jsxs("div",{className:`sighting-box ${N.band}`,children:[c.jsx("strong",{children:Bu[N.band].long}),N.band!=="none"&&c.jsxs("span",{children:["Best at ",C(N.bestTime),", ",N.altitude.toFixed(1),"° up at sunset, ",Math.round(N.ageHours)," hours old."]}),c.jsxs("span",{children:["Calculated for ",d.name,". The local announcement decides the month."]})]}),c.jsxs("div",{className:"tiles",children:[c.jsxs("span",{children:[c.jsx("small",{children:"Next full moon"}),H(y.nextFull),c.jsx("em",{children:C(y.nextFull)})]}),c.jsxs("span",{children:[c.jsx("small",{children:"Next new moon"}),H(y.nextNew),c.jsx("em",{children:C(y.nextNew)})]})]})]}),c.jsxs("section",{className:"details-card",children:[c.jsxs("div",{className:"card-head",children:[c.jsxs("h4",{children:["Sun in ",d.name]}),U!==null&&c.jsxs("span",{className:"quiet",children:[Math.floor(U/60)," h ",U%60," min of daylight"]})]}),c.jsx(J3,{sun:b,place:d,isToday:p.isToday},b.start)]}),m.includes("panchang")&&c.jsxs("section",{className:"details-card",children:[c.jsx("h4",{children:"Panchang at sunrise"}),c.jsx(cn,{label:"Tithi",children:P(T.tithi)}),u.panchangAdjustment===0&&c.jsxs(cn,{label:"Tithi ends",children:[H(y.tithi.to),", ",C(y.tithi.to)]}),T.skipped&&c.jsx(cn,{label:"Skipped today",children:P(T.skipped)}),c.jsx(cn,{label:"Nakshatra",children:P(T.nakshatra)}),c.jsx(cn,{label:"Yoga",children:P(T.yoga)}),c.jsx(cn,{label:"Karana",children:P(T.karana)}),F&&c.jsxs(cn,{label:"Rahu Kaal",children:[C(F[0])," – ",C(F[1])]}),c.jsxs(cn,{label:"Samvat",children:["Vikram ",T.samvat,", Shaka ",T.samvat-135]})]})]})}var zc=function(r,o){return zc=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(l,u){l.__proto__=u}||function(l,u){for(var h in u)Object.prototype.hasOwnProperty.call(u,h)&&(l[h]=u[h])},zc(r,o)};function V3(r,o){if(typeof o!="function"&&o!==null)throw new TypeError("Class extends value "+String(o)+" is not a constructor or null");zc(r,o);function l(){this.constructor=r}r.prototype=o===null?Object.create(o):(l.prototype=o.prototype,new l)}var re=function(){return re=Object.assign||function(o){for(var l,u=1,h=arguments.length;u<h;u++){l=arguments[u];for(var d in l)Object.prototype.hasOwnProperty.call(l,d)&&(o[d]=l[d])}return o},re.apply(this,arguments)};var cc,D7;function Z3(){if(D7)return cc;D7=1;var r=!1,o,l,u,h,d,m,g,p,y,b,j,M,T,C,H;function P(){if(!r){r=!0;var V=navigator.userAgent,U=/(?:MSIE.(\d+\.\d+))|(?:(?:Firefox|GranParadiso|Iceweasel).(\d+\.\d+))|(?:Opera(?:.+Version.|.)(\d+\.\d+))|(?:AppleWebKit.(\d+(?:\.\d+)?))|(?:Trident\/\d+\.\d+.*rv:(\d+\.\d+))/.exec(V),F=/(Mac OS X)|(Windows)|(Linux)/.exec(V);if(M=/\b(iPhone|iP[ao]d)/.exec(V),T=/\b(iP[ao]d)/.exec(V),b=/Android/i.exec(V),C=/FBAN\/\w+;/i.exec(V),H=/Mobile/i.exec(V),j=!!/Win64/.exec(V),U){o=U[1]?parseFloat(U[1]):U[5]?parseFloat(U[5]):NaN,o&&document&&document.documentMode&&(o=document.documentMode);var z=/(?:Trident\/(\d+.\d+))/.exec(V);m=z?parseFloat(z[1])+4:o,l=U[2]?parseFloat(U[2]):NaN,u=U[3]?parseFloat(U[3]):NaN,h=U[4]?parseFloat(U[4]):NaN,h?(U=/(?:Chrome\/(\d+\.\d+))/.exec(V),d=U&&U[1]?parseFloat(U[1]):NaN):d=NaN}else o=l=u=d=h=NaN;if(F){if(F[1]){var D=/(?:Mac OS X (\d+(?:[._]\d+)?))/.exec(V);g=D?parseFloat(D[1].replace("_",".")):!0}else g=!1;p=!!F[2],y=!!F[3]}else g=p=y=!1}}var N={ie:function(){return P()||o},ieCompatibilityMode:function(){return P()||m>o},ie64:function(){return N.ie()&&j},firefox:function(){return P()||l},opera:function(){return P()||u},webkit:function(){return P()||h},safari:function(){return N.webkit()},chrome:function(){return P()||d},windows:function(){return P()||p},osx:function(){return P()||g},linux:function(){return P()||y},iphone:function(){return P()||M},mobile:function(){return P()||M||T||b||H},nativeApp:function(){return P()||C},android:function(){return P()||b},ipad:function(){return P()||T}};return cc=N,cc}var hc,B7;function X3(){if(B7)return hc;B7=1;var r=!!(typeof window<"u"&&window.document&&window.document.createElement),o={canUseDOM:r,canUseWorkers:typeof Worker<"u",canUseEventListeners:r&&!!(window.addEventListener||window.attachEvent),canUseViewport:r&&!!window.screen,isInWorker:!r};return hc=o,hc}var dc,K7;function Q3(){if(K7)return dc;K7=1;var r=X3(),o;r.canUseDOM&&(o=document.implementation&&document.implementation.hasFeature&&document.implementation.hasFeature("","")!==!0);function l(u,h){if(!r.canUseDOM||h&&!("addEventListener"in document))return!1;var d="on"+u,m=d in document;if(!m){var g=document.createElement("div");g.setAttribute(d,"return;"),m=typeof g[d]=="function"}return!m&&o&&u==="wheel"&&(m=document.implementation.hasFeature("Events.wheel","3.0")),m}return dc=l,dc}var fc,z7;function W3(){if(z7)return fc;z7=1;var r=Z3(),o=Q3(),l=10,u=40,h=800;function d(m){var g=0,p=0,y=0,b=0;return"detail"in m&&(p=m.detail),"wheelDelta"in m&&(p=-m.wheelDelta/120),"wheelDeltaY"in m&&(p=-m.wheelDeltaY/120),"wheelDeltaX"in m&&(g=-m.wheelDeltaX/120),"axis"in m&&m.axis===m.HORIZONTAL_AXIS&&(g=p,p=0),y=g*l,b=p*l,"deltaY"in m&&(b=m.deltaY),"deltaX"in m&&(y=m.deltaX),(y||b)&&m.deltaMode&&(m.deltaMode==1?(y*=u,b*=u):(y*=h,b*=h)),y&&!g&&(g=y<1?-1:1),b&&!p&&(p=b<1?-1:1),{spinX:g,spinY:p,pixelX:y,pixelY:b}}return d.getEventType=function(){return r.firefox()?"DOMMouseScroll":o("wheel")?"wheel":"mousewheel"},fc=d,fc}var mc,w7;function $3(){return w7||(w7=1,mc=W3()),mc}var F3=$3();const I3=Y0(F3);function a5(r,o,l,u,h,d){d===void 0&&(d=0);var m=Gl(r,o,d),g=m.width,p=m.height,y=Math.min(g,l),b=Math.min(p,u);return y>b*h?{width:b*h,height:b}:{width:y,height:y/h}}function e5(r){return r.width>r.height?r.width/r.naturalWidth:r.height/r.naturalHeight}function Gi(r,o,l,u,h){h===void 0&&(h=0);var d=Gl(o.width,o.height,h),m=d.width,g=d.height;return{x:E7(r.x,m,l.width,u),y:E7(r.y,g,l.height,u)}}function E7(r,o,l,u){var h=o*u/2-l/2;return Ou(r,-h,h)}function R7(r,o){return Math.sqrt(Math.pow(r.y-o.y,2)+Math.pow(r.x-o.x,2))}function U7(r,o){return Math.atan2(o.y-r.y,o.x-r.x)*180/Math.PI}function t5(r,o,l,u,h,d,m){d===void 0&&(d=0),m===void 0&&(m=!0);var g=m?n5:l5,p=Gl(o.width,o.height,d),y=Gl(o.naturalWidth,o.naturalHeight,d),b={x:g(100,((p.width-l.width/h)/2-r.x/h)/p.width*100),y:g(100,((p.height-l.height/h)/2-r.y/h)/p.height*100),width:g(100,l.width/p.width*100/h),height:g(100,l.height/p.height*100/h)},j=Math.round(g(y.width,b.width*y.width/100)),M=Math.round(g(y.height,b.height*y.height/100)),T=y.width>=y.height*u,C=T?{width:Math.round(M*u),height:M}:{width:j,height:Math.round(j/u)},H=re(re({},C),{x:Math.round(g(y.width-C.width,b.x*y.width/100)),y:Math.round(g(y.height-C.height,b.y*y.height/100))});return{croppedAreaPercentages:b,croppedAreaPixels:H}}function n5(r,o){return Math.min(r,Math.max(0,o))}function l5(r,o){return o}function i5(r,o,l,u,h,d){var m=Gl(o.width,o.height,l),g=Ou(u.width/m.width*(100/r.width),h,d),p={x:g*m.width/2-u.width/2-m.width*g*(r.x/100),y:g*m.height/2-u.height/2-m.height*g*(r.y/100)};return{crop:p,zoom:g}}function r5(r,o,l){var u=e5(o);return l.height>l.width?l.height/(r.height*u):l.width/(r.width*u)}function u5(r,o,l,u,h,d){l===void 0&&(l=0);var m=Gl(o.naturalWidth,o.naturalHeight,l),g=Ou(r5(r,o,u),h,d),p=u.height>u.width?u.height/r.height:u.width/r.width,y={x:((m.width-r.width)/2-r.x)*p,y:((m.height-r.height)/2-r.y)*p};return{crop:y,zoom:g}}function P7(r,o){return{x:(o.x+r.x)/2,y:(o.y+r.y)/2}}function s5(r){return r*Math.PI/180}function Gl(r,o,l){var u=s5(l);return{width:Math.abs(Math.cos(u)*r)+Math.abs(Math.sin(u)*o),height:Math.abs(Math.sin(u)*r)+Math.abs(Math.cos(u)*o)}}function Ou(r,o,l){return Math.min(Math.max(r,o),l)}function Su(){for(var r=[],o=0;o<arguments.length;o++)r[o]=arguments[o];return r.filter(function(l){return typeof l=="string"&&l.length>0}).join(" ").trim()}var o5=`.reactEasyCrop_Container {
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
`,c5=1,h5=3,d5=1,f5=(function(r){V3(o,r);function o(){var l=r!==null&&r.apply(this,arguments)||this;return l.cropperRef=w.createRef(),l.imageRef=w.createRef(),l.videoRef=w.createRef(),l.containerPosition={x:0,y:0},l.containerRef=null,l.styleRef=null,l.containerRect=null,l.mediaSize={width:0,height:0,naturalWidth:0,naturalHeight:0},l.dragStartPosition={x:0,y:0},l.dragStartCrop={x:0,y:0},l.gestureZoomStart=0,l.gestureRotationStart=0,l.isTouching=!1,l.lastPinchDistance=0,l.lastPinchRotation=0,l.rafDragTimeout=null,l.rafPinchTimeout=null,l.wheelTimer=null,l.currentDoc=typeof document<"u"?document:null,l.currentWindow=typeof window<"u"?window:null,l.resizeObserver=null,l.previousCropSize=null,l.isInitialized=!1,l.state={cropSize:null,hasWheelJustStarted:!1,mediaObjectFit:void 0},l.initResizeObserver=function(){if(!(typeof window.ResizeObserver>"u"||!l.containerRef)){var u=!0;l.resizeObserver=new window.ResizeObserver(function(h){if(u){u=!1;return}l.computeSizes()}),l.resizeObserver.observe(l.containerRef)}},l.preventZoomSafari=function(u){return u.preventDefault()},l.cleanEvents=function(){l.currentDoc&&(l.currentDoc.removeEventListener("mousemove",l.onMouseMove),l.currentDoc.removeEventListener("mouseup",l.onDragStopped),l.currentDoc.removeEventListener("touchmove",l.onTouchMove),l.currentDoc.removeEventListener("touchend",l.onDragStopped),l.currentDoc.removeEventListener("gesturechange",l.onGestureChange),l.currentDoc.removeEventListener("gestureend",l.onGestureEnd),l.currentDoc.removeEventListener("scroll",l.onScroll))},l.clearScrollEvent=function(){l.containerRef&&l.containerRef.removeEventListener("wheel",l.onWheel),l.wheelTimer&&clearTimeout(l.wheelTimer)},l.onMediaLoad=function(){var u=l.computeSizes();u&&(l.previousCropSize=u,l.emitCropData(),l.setInitialCrop(u),l.isInitialized=!0),l.props.onMediaLoaded&&l.props.onMediaLoaded(l.mediaSize)},l.setInitialCrop=function(u){if(l.props.initialCroppedAreaPercentages){var h=i5(l.props.initialCroppedAreaPercentages,l.mediaSize,l.props.rotation,u,l.props.minZoom,l.props.maxZoom),d=h.crop,m=h.zoom;l.props.onCropChange(d),l.props.onZoomChange&&l.props.onZoomChange(m)}else if(l.props.initialCroppedAreaPixels){var g=u5(l.props.initialCroppedAreaPixels,l.mediaSize,l.props.rotation,u,l.props.minZoom,l.props.maxZoom),d=g.crop,m=g.zoom;l.props.onCropChange(d),l.props.onZoomChange&&l.props.onZoomChange(m)}},l.computeSizes=function(){var u,h,d,m,g,p,y=l.imageRef.current||l.videoRef.current;if(y&&l.containerRef){l.containerRect=l.containerRef.getBoundingClientRect(),l.saveContainerPosition();var b=l.containerRect.width/l.containerRect.height,j=((u=l.imageRef.current)===null||u===void 0?void 0:u.naturalWidth)||((h=l.videoRef.current)===null||h===void 0?void 0:h.videoWidth)||0,M=((d=l.imageRef.current)===null||d===void 0?void 0:d.naturalHeight)||((m=l.videoRef.current)===null||m===void 0?void 0:m.videoHeight)||0,T=y.offsetWidth<j||y.offsetHeight<M,C=j/M,H=void 0;if(T)switch(l.state.mediaObjectFit){default:case"contain":H=b>C?{width:l.containerRect.height*C,height:l.containerRect.height}:{width:l.containerRect.width,height:l.containerRect.width/C};break;case"horizontal-cover":H={width:l.containerRect.width,height:l.containerRect.width/C};break;case"vertical-cover":H={width:l.containerRect.height*C,height:l.containerRect.height};break}else H={width:y.offsetWidth,height:y.offsetHeight};l.mediaSize=re(re({},H),{naturalWidth:j,naturalHeight:M}),l.props.setMediaSize&&l.props.setMediaSize(l.mediaSize);var P=l.props.cropSize?l.props.cropSize:a5(l.mediaSize.width,l.mediaSize.height,l.containerRect.width,l.containerRect.height,l.props.aspect,l.props.rotation);return(((g=l.state.cropSize)===null||g===void 0?void 0:g.height)!==P.height||((p=l.state.cropSize)===null||p===void 0?void 0:p.width)!==P.width)&&l.props.onCropSizeChange&&l.props.onCropSizeChange(P),l.setState({cropSize:P},l.recomputeCropPosition),l.props.setCropSize&&l.props.setCropSize(P),P}},l.saveContainerPosition=function(){if(l.containerRef){var u=l.containerRef.getBoundingClientRect();l.containerPosition={x:u.left,y:u.top}}},l.onMouseDown=function(u){l.currentDoc&&(u.preventDefault(),l.currentDoc.addEventListener("mousemove",l.onMouseMove),l.currentDoc.addEventListener("mouseup",l.onDragStopped),l.saveContainerPosition(),l.onDragStart(o.getMousePoint(u)))},l.onMouseMove=function(u){return l.onDrag(o.getMousePoint(u))},l.onScroll=function(u){l.currentDoc&&(u.preventDefault(),l.saveContainerPosition())},l.onTouchStart=function(u){l.currentDoc&&(l.isTouching=!0,!(l.props.onTouchRequest&&!l.props.onTouchRequest(u))&&(l.currentDoc.addEventListener("touchmove",l.onTouchMove,{passive:!1}),l.currentDoc.addEventListener("touchend",l.onDragStopped),l.saveContainerPosition(),u.touches.length===2?l.onPinchStart(u):u.touches.length===1&&l.onDragStart(o.getTouchPoint(u.touches[0]))))},l.onTouchMove=function(u){u.preventDefault(),u.touches.length===2?l.onPinchMove(u):u.touches.length===1&&l.onDrag(o.getTouchPoint(u.touches[0]))},l.onGestureStart=function(u){l.currentDoc&&(u.preventDefault(),l.currentDoc.addEventListener("gesturechange",l.onGestureChange),l.currentDoc.addEventListener("gestureend",l.onGestureEnd),l.gestureZoomStart=l.props.zoom,l.gestureRotationStart=l.props.rotation)},l.onGestureChange=function(u){if(u.preventDefault(),!l.isTouching){var h=o.getMousePoint(u),d=l.gestureZoomStart-1+u.scale;if(l.setNewZoom(d,h,{shouldUpdatePosition:!0}),l.props.onRotationChange){var m=l.gestureRotationStart+u.rotation;l.props.onRotationChange(m)}}},l.onGestureEnd=function(u){l.cleanEvents()},l.onDragStart=function(u){var h,d,m=u.x,g=u.y;l.dragStartPosition={x:m,y:g},l.dragStartCrop=re({},l.props.crop),(d=(h=l.props).onInteractionStart)===null||d===void 0||d.call(h)},l.onDrag=function(u){var h=u.x,d=u.y;l.currentWindow&&(l.rafDragTimeout&&l.currentWindow.cancelAnimationFrame(l.rafDragTimeout),l.rafDragTimeout=l.currentWindow.requestAnimationFrame(function(){if(l.state.cropSize&&!(h===void 0||d===void 0)){var m=h-l.dragStartPosition.x,g=d-l.dragStartPosition.y,p={x:l.dragStartCrop.x+m,y:l.dragStartCrop.y+g},y=l.props.restrictPosition?Gi(p,l.mediaSize,l.state.cropSize,l.props.zoom,l.props.rotation):p;l.props.onCropChange(y)}}))},l.onDragStopped=function(){var u,h;l.isTouching=!1,l.cleanEvents(),l.emitCropData(),(h=(u=l.props).onInteractionEnd)===null||h===void 0||h.call(u)},l.onWheel=function(u){if(l.currentWindow&&!(l.props.onWheelRequest&&!l.props.onWheelRequest(u))){u.preventDefault();var h=o.getMousePoint(u),d=I3(u).pixelY,m=l.props.zoom-d*l.props.zoomSpeed/200;l.setNewZoom(m,h,{shouldUpdatePosition:!0}),l.state.hasWheelJustStarted||l.setState({hasWheelJustStarted:!0},function(){var g,p;return(p=(g=l.props).onInteractionStart)===null||p===void 0?void 0:p.call(g)}),l.wheelTimer&&clearTimeout(l.wheelTimer),l.wheelTimer=l.currentWindow.setTimeout(function(){return l.setState({hasWheelJustStarted:!1},function(){var g,p;return(p=(g=l.props).onInteractionEnd)===null||p===void 0?void 0:p.call(g)})},250)}},l.getPointOnContainer=function(u,h){var d=u.x,m=u.y;if(!l.containerRect)throw new Error("The Cropper is not mounted");return{x:l.containerRect.width/2-(d-h.x),y:l.containerRect.height/2-(m-h.y)}},l.getPointOnMedia=function(u){var h=u.x,d=u.y,m=l.props,g=m.crop,p=m.zoom;return{x:(h+g.x)/p,y:(d+g.y)/p}},l.setNewZoom=function(u,h,d){var m=d===void 0?{}:d,g=m.shouldUpdatePosition,p=g===void 0?!0:g;if(!(!l.state.cropSize||!l.props.onZoomChange)){var y=Ou(u,l.props.minZoom,l.props.maxZoom);if(p){var b=l.getPointOnContainer(h,l.containerPosition),j=l.getPointOnMedia(b),M={x:j.x*y-b.x,y:j.y*y-b.y},T=l.props.restrictPosition?Gi(M,l.mediaSize,l.state.cropSize,y,l.props.rotation):M;l.props.onCropChange(T)}l.props.onZoomChange(y)}},l.getCropData=function(){if(!l.state.cropSize)return null;var u=l.props.restrictPosition?Gi(l.props.crop,l.mediaSize,l.state.cropSize,l.props.zoom,l.props.rotation):l.props.crop;return t5(u,l.mediaSize,l.state.cropSize,l.getAspect(),l.props.zoom,l.props.rotation,l.props.restrictPosition)},l.emitCropData=function(){var u=l.getCropData();if(u){var h=u.croppedAreaPercentages,d=u.croppedAreaPixels;l.props.onCropComplete&&l.props.onCropComplete(h,d),l.props.onCropAreaChange&&l.props.onCropAreaChange(h,d)}},l.emitCropAreaChange=function(){var u=l.getCropData();if(u){var h=u.croppedAreaPercentages,d=u.croppedAreaPixels;l.props.onCropAreaChange&&l.props.onCropAreaChange(h,d)}},l.recomputeCropPosition=function(){var u,h;if(l.state.cropSize){var d=l.props.crop;if(l.isInitialized&&(!((u=l.previousCropSize)===null||u===void 0)&&u.width)&&(!((h=l.previousCropSize)===null||h===void 0)&&h.height)){var m=Math.abs(l.previousCropSize.width-l.state.cropSize.width)>1e-6||Math.abs(l.previousCropSize.height-l.state.cropSize.height)>1e-6;if(m){var g=l.state.cropSize.width/l.previousCropSize.width,p=l.state.cropSize.height/l.previousCropSize.height;d={x:l.props.crop.x*g,y:l.props.crop.y*p}}}var y=l.props.restrictPosition?Gi(d,l.mediaSize,l.state.cropSize,l.props.zoom,l.props.rotation):d;l.previousCropSize=l.state.cropSize,l.props.onCropChange(y),l.emitCropData()}},l.onKeyDown=function(u){var h,d,m=l.props,g=m.crop,p=m.onCropChange,y=m.keyboardStep,b=m.zoom,j=m.rotation,M=y;if(l.state.cropSize){u.shiftKey&&(M*=.2);var T=re({},g);switch(u.key){case"ArrowUp":T.y-=M,u.preventDefault();break;case"ArrowDown":T.y+=M,u.preventDefault();break;case"ArrowLeft":T.x-=M,u.preventDefault();break;case"ArrowRight":T.x+=M,u.preventDefault();break;default:return}l.props.restrictPosition&&(T=Gi(T,l.mediaSize,l.state.cropSize,b,j)),u.repeat||(d=(h=l.props).onInteractionStart)===null||d===void 0||d.call(h),p(T)}},l.onKeyUp=function(u){var h,d;switch(u.key){case"ArrowUp":case"ArrowDown":case"ArrowLeft":case"ArrowRight":u.preventDefault();break;default:return}l.emitCropData(),(d=(h=l.props).onInteractionEnd)===null||d===void 0||d.call(h)},l}return o.prototype.componentDidMount=function(){!this.currentDoc||!this.currentWindow||(this.containerRef&&(this.containerRef.ownerDocument&&(this.currentDoc=this.containerRef.ownerDocument),this.currentDoc.defaultView&&(this.currentWindow=this.currentDoc.defaultView),this.initResizeObserver(),typeof window.ResizeObserver>"u"&&this.currentWindow.addEventListener("resize",this.computeSizes),this.props.zoomWithScroll&&this.containerRef.addEventListener("wheel",this.onWheel,{passive:!1}),this.containerRef.addEventListener("gesturestart",this.onGestureStart)),this.currentDoc.addEventListener("scroll",this.onScroll),this.props.disableAutomaticStylesInjection||(this.styleRef=this.currentDoc.createElement("style"),this.styleRef.setAttribute("type","text/css"),this.props.nonce&&this.styleRef.setAttribute("nonce",this.props.nonce),this.styleRef.innerHTML=o5,this.currentDoc.head.appendChild(this.styleRef)),this.imageRef.current&&this.imageRef.current.complete&&this.onMediaLoad(),this.props.setImageRef&&this.props.setImageRef(this.imageRef),this.props.setVideoRef&&this.props.setVideoRef(this.videoRef),this.props.setCropperRef&&this.props.setCropperRef(this.cropperRef))},o.prototype.componentWillUnmount=function(){var l,u;!this.currentDoc||!this.currentWindow||(typeof window.ResizeObserver>"u"&&this.currentWindow.removeEventListener("resize",this.computeSizes),(l=this.resizeObserver)===null||l===void 0||l.disconnect(),this.containerRef&&this.containerRef.removeEventListener("gesturestart",this.preventZoomSafari),this.styleRef&&((u=this.styleRef.parentNode)===null||u===void 0||u.removeChild(this.styleRef)),this.cleanEvents(),this.props.zoomWithScroll&&this.clearScrollEvent())},o.prototype.componentDidUpdate=function(l){var u,h,d,m,g,p,y,b,j;l.rotation!==this.props.rotation?(this.computeSizes(),this.recomputeCropPosition()):l.aspect!==this.props.aspect?this.computeSizes():l.objectFit!==this.props.objectFit?this.computeSizes():l.zoom!==this.props.zoom?this.recomputeCropPosition():((u=l.cropSize)===null||u===void 0?void 0:u.height)!==((h=this.props.cropSize)===null||h===void 0?void 0:h.height)||((d=l.cropSize)===null||d===void 0?void 0:d.width)!==((m=this.props.cropSize)===null||m===void 0?void 0:m.width)?this.computeSizes():(((g=l.crop)===null||g===void 0?void 0:g.x)!==((p=this.props.crop)===null||p===void 0?void 0:p.x)||((y=l.crop)===null||y===void 0?void 0:y.y)!==((b=this.props.crop)===null||b===void 0?void 0:b.y))&&this.emitCropAreaChange(),l.zoomWithScroll!==this.props.zoomWithScroll&&this.containerRef&&(this.props.zoomWithScroll?this.containerRef.addEventListener("wheel",this.onWheel,{passive:!1}):this.clearScrollEvent()),l.video!==this.props.video&&((j=this.videoRef.current)===null||j===void 0||j.load());var M=this.getObjectFit();M!==this.state.mediaObjectFit&&this.setState({mediaObjectFit:M},this.computeSizes)},o.prototype.getAspect=function(){var l=this.props,u=l.cropSize,h=l.aspect;return u?u.width/u.height:h},o.prototype.getObjectFit=function(){var l,u,h,d;if(this.props.objectFit==="cover"){var m=this.imageRef.current||this.videoRef.current;if(m&&this.containerRef){this.containerRect=this.containerRef.getBoundingClientRect();var g=this.containerRect.width/this.containerRect.height,p=((l=this.imageRef.current)===null||l===void 0?void 0:l.naturalWidth)||((u=this.videoRef.current)===null||u===void 0?void 0:u.videoWidth)||0,y=((h=this.imageRef.current)===null||h===void 0?void 0:h.naturalHeight)||((d=this.videoRef.current)===null||d===void 0?void 0:d.videoHeight)||0,b=p/y;return b<g?"horizontal-cover":"vertical-cover"}return"horizontal-cover"}return this.props.objectFit},o.prototype.onPinchStart=function(l){var u=o.getTouchPoint(l.touches[0]),h=o.getTouchPoint(l.touches[1]);this.lastPinchDistance=R7(u,h),this.lastPinchRotation=U7(u,h),this.onDragStart(P7(u,h))},o.prototype.onPinchMove=function(l){var u=this;if(!(!this.currentDoc||!this.currentWindow)){var h=o.getTouchPoint(l.touches[0]),d=o.getTouchPoint(l.touches[1]),m=P7(h,d);this.onDrag(m),this.rafPinchTimeout&&this.currentWindow.cancelAnimationFrame(this.rafPinchTimeout),this.rafPinchTimeout=this.currentWindow.requestAnimationFrame(function(){var g=R7(h,d),p=u.props.zoom*(g/u.lastPinchDistance);u.setNewZoom(p,m,{shouldUpdatePosition:!1}),u.lastPinchDistance=g;var y=U7(h,d),b=u.props.rotation+(y-u.lastPinchRotation);u.props.onRotationChange&&u.props.onRotationChange(b),u.lastPinchRotation=y})}},o.prototype.render=function(){var l=this,u,h=this.props,d=h.image,m=h.video,g=h.mediaProps,p=h.cropperProps,y=h.transform,b=h.crop,j=b.x,M=b.y,T=h.rotation,C=h.zoom,H=h.cropShape,P=h.showGrid,N=h.roundCropAreaPixels,V=h.style,U=V.containerStyle,F=V.cropAreaStyle,z=V.mediaStyle,D=h.classes,W=D.containerClassName,I=D.cropAreaClassName,ya=D.mediaClassName,pa=(u=this.state.mediaObjectFit)!==null&&u!==void 0?u:this.getObjectFit();return w.createElement("div",{onMouseDown:this.onMouseDown,onTouchStart:this.onTouchStart,ref:function(ea){return l.containerRef=ea},"data-testid":"container",style:U,className:Su("reactEasyCrop_Container",W)},d?w.createElement("img",re({alt:"",className:Su("reactEasyCrop_Image",pa==="contain"&&"reactEasyCrop_Contain",pa==="horizontal-cover"&&"reactEasyCrop_Cover_Horizontal",pa==="vertical-cover"&&"reactEasyCrop_Cover_Vertical",ya)},g,{src:d,ref:this.imageRef,style:re(re({},z),{transform:y||"translate(".concat(j,"px, ").concat(M,"px) rotate(").concat(T,"deg) scale(").concat(C,")")}),onLoad:this.onMediaLoad})):m&&w.createElement("video",re({autoPlay:!0,playsInline:!0,loop:!0,muted:!0,className:Su("reactEasyCrop_Video",pa==="contain"&&"reactEasyCrop_Contain",pa==="horizontal-cover"&&"reactEasyCrop_Cover_Horizontal",pa==="vertical-cover"&&"reactEasyCrop_Cover_Vertical",ya)},g,{ref:this.videoRef,onLoadedMetadata:this.onMediaLoad,style:re(re({},z),{transform:y||"translate(".concat(j,"px, ").concat(M,"px) rotate(").concat(T,"deg) scale(").concat(C,")")}),controls:!1}),(Array.isArray(m)?m:[{src:m}]).map(function(J){return w.createElement("source",re({key:J.src},J))})),this.state.cropSize&&w.createElement("div",re({ref:this.cropperRef,style:re(re({},F),{width:N?Math.round(this.state.cropSize.width):this.state.cropSize.width,height:N?Math.round(this.state.cropSize.height):this.state.cropSize.height}),tabIndex:0,onKeyDown:this.onKeyDown,onKeyUp:this.onKeyUp,"data-testid":"cropper",className:Su("reactEasyCrop_CropArea",H==="round"&&"reactEasyCrop_CropAreaRound",P&&"reactEasyCrop_CropAreaGrid",I)},p)))},o.defaultProps={zoom:1,rotation:0,aspect:4/3,maxZoom:h5,minZoom:c5,cropShape:"rect",objectFit:"contain",showGrid:!0,style:{},classes:{},mediaProps:{},cropperProps:{},zoomSpeed:1,restrictPosition:!0,zoomWithScroll:!0,keyboardStep:d5},o.getMousePoint=function(l){return{x:Number(l.clientX),y:Number(l.clientY)}},o.getTouchPoint=function(l){return{x:Number(l.clientX),y:Number(l.clientY)}},o})(w.Component);async function m5(r,o,l=0){const u=await g5(r),h=document.createElement("canvas"),d=h.getContext("2d");if(!d)throw new Error("Could not get canvas context");const m=vf(l),{width:g,height:p}=p5(u.width,u.height,l);h.width=g,h.height=p,d.translate(g/2,p/2),d.rotate(m),d.translate(-u.width/2,-u.height/2),d.drawImage(u,0,0);const y=document.createElement("canvas"),b=y.getContext("2d");if(!b)throw new Error("Could not get cropped canvas context");return y.width=o.width,y.height=o.height,b.drawImage(h,o.x,o.y,o.width,o.height,0,0,o.width,o.height),y.toDataURL("image/jpeg",.9)}function g5(r){return new Promise((o,l)=>{const u=new Image;u.addEventListener("load",()=>o(u)),u.addEventListener("error",h=>l(h)),u.setAttribute("crossOrigin","anonymous"),u.src=r})}function vf(r){return r*Math.PI/180}function p5(r,o,l){const u=vf(l);return{width:Math.abs(Math.cos(u)*r)+Math.abs(Math.sin(u)*o),height:Math.abs(Math.sin(u)*r)+Math.abs(Math.cos(u)*o)}}function bf({isOpen:r,imageSource:o,onComplete:l,onCancel:u,aspectRatio:h}){const[d,m]=w.useState({x:0,y:0}),[g,p]=w.useState(1),[y,b]=w.useState(0),[j,M]=w.useState(null),[T,C]=w.useState(!1),H=w.useCallback((U,F)=>{M(F)},[]),P=async()=>{if(j){C(!0);try{const U=await m5(o,j,y);l(U)}catch(U){console.error("Error cropping image:",U)}finally{C(!1)}}},N=()=>{m({x:0,y:0}),p(1),b(0)},V=U=>{switch(U){case"top":m({x:0,y:-50});break;case"center":m({x:0,y:0});break;case"bottom":m({x:0,y:50});break}};return r?c.jsx("div",{className:"fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4",children:c.jsxs("div",{className:"bg-[var(--bg-surface)] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col",children:[c.jsxs("div",{className:"flex items-center justify-between p-4 border-b",children:[c.jsx("h2",{className:"text-lg font-semibold text-[var(--text-primary)]",children:"Edit Image"}),c.jsx("button",{onClick:u,className:"p-2 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:c.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),c.jsx("div",{className:"relative h-80 bg-gray-900",children:c.jsx(f5,{image:o,crop:d,zoom:g,rotation:y,aspect:h,onCropChange:m,onCropComplete:H,onZoomChange:p,onRotationChange:b})}),c.jsxs("div",{className:"p-4 space-y-4 overflow-y-auto",children:[c.jsxs("div",{className:"space-y-2",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Zoom"}),c.jsxs("span",{className:"text-sm text-[var(--text-muted)]",children:[g.toFixed(1),"x"]})]}),c.jsx("input",{type:"range",min:1,max:3,step:.1,value:g,onChange:U=>p(Number(U.target.value)),className:"w-full h-2 bg-[var(--bg-elevated)] rounded-lg appearance-none cursor-pointer accent-[var(--gold-primary)]"})]}),c.jsxs("div",{className:"space-y-2",children:[c.jsxs("div",{className:"flex items-center justify-between",children:[c.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Rotation"}),c.jsxs("span",{className:"text-sm text-[var(--text-muted)]",children:[y,"°"]})]}),c.jsx("input",{type:"range",min:0,max:360,step:1,value:y,onChange:U=>b(Number(U.target.value)),className:"w-full h-2 bg-[var(--bg-elevated)] rounded-lg appearance-none cursor-pointer accent-[var(--gold-primary)]"})]}),c.jsxs("div",{className:"space-y-2",children:[c.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Position Presets"}),c.jsxs("div",{className:"flex gap-2",children:[c.jsx("button",{onClick:()=>V("top"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Top"}),c.jsx("button",{onClick:()=>V("center"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Center"}),c.jsx("button",{onClick:()=>V("bottom"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Bottom"})]})]}),c.jsxs("div",{className:"space-y-2",children:[c.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Quick Rotate"}),c.jsxs("div",{className:"flex gap-2",children:[c.jsxs("button",{onClick:()=>b(U=>(U-90+360)%360),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors flex items-center justify-center gap-1",children:[c.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"})}),"-90°"]}),c.jsxs("button",{onClick:()=>b(U=>(U+90)%360),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors flex items-center justify-center gap-1",children:[c.jsx("svg",{className:"w-4 h-4 transform scale-x-[-1]",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"})}),"+90°"]}),c.jsx("button",{onClick:N,className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Reset"})]})]})]}),c.jsxs("div",{className:"flex gap-3 p-4 border-t bg-gray-50",children:[c.jsx("button",{onClick:u,className:"flex-1 px-4 py-2 text-[var(--text-secondary)] bg-[var(--bg-surface)] border border-[var(--border-accent)] rounded-lg hover:bg-[var(--bg-elevated)] transition-colors",children:"Cancel"}),c.jsx("button",{onClick:P,disabled:T,className:"flex-1 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-[var(--gold-light)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed",children:T?"Processing...":"Apply"})]})]})}):null}const y5=["🎂","🎉","🎊","🎁","💝","❤️","💕","🌹","🌸","🌺","⭐","🌟","✨","🔔","📅","📌","🏠","🏢","✈️","🚗","🎓","📚","💼","💰","🏆","🎖️","🎯","🎪","🎭","🎬","🍰","🎂","🥂","🍾","🎈","🪅","🎇","🎆","🕯️","💐","👶","👧","👦","👨","👩","👴","👵","👪","💑","💏","🌙","☀️","🕌","🕉️","☪️","✝️","☸️","🛕","⛪","🕍","🤲","📿","🪔","🎑","🏮","🧧","🎋","🎍","🎎","🎏"];function jf(r){return r.isOpen?c.jsx(v5,{...r},r.editEvent?.id??"new"):null}function v5({onClose:r,selectedDate:o,editEvent:l}){const{settings:u}=ne(),{addEvent:h,updateEvent:d,deleteEvent:m}=Ut(),g=w.useRef(null),[p,y]=w.useState(l?.title??""),[b,j]=w.useState(l?.date??de(o??new Date)),[M,T]=w.useState(l?.holiday??!1),[C,H]=w.useState(l?.emoji),[P,N]=w.useState(l?.imageUrl),[V,U]=w.useState(l?.color||"#dcae58"),[F,z]=w.useState(l?.recurring??"none"),[D,W]=w.useState(l?.calendarType??u.primaryCalendar),[I,ya]=w.useState(l?.description??""),[pa,J]=w.useState(!1),[ea,Ca]=w.useState(!1),[xa,ra]=w.useState(""),L=O=>{if(O.preventDefault(),!p.trim()||!b)return;const X={title:p.trim(),date:b,holiday:M||void 0,emoji:C,imageUrl:P,color:V,recurring:F,calendarType:D,description:I.trim()||void 0};l?d(l.id,X):h(X),r()},Q=()=>{l&&window.confirm("Delete this event?")&&(m(l.id),r())},na=O=>{const X=O.target.files?.[0];if(X){const R=new FileReader;R.onloadend=()=>{ra(R.result),Ca(!0)},R.readAsDataURL(X)}O.target.value=""},oa=O=>{N(O),H(void 0),Ca(!1),ra("")},da=()=>{P&&(ra(P),Ca(!0))},A=O=>{H(O),N(void 0),J(!1)};return c.jsxs("div",{className:"fixed inset-0 bg-black/60 z-[90] flex items-center justify-center p-4",children:[c.jsxs("div",{className:"event-form bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto",children:[c.jsxs("div",{className:"sticky top-0 z-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] p-4 flex items-center justify-between",children:[c.jsx("h2",{className:"text-lg font-bold text-[var(--text-primary)]",children:l?"Edit Event":"Add Event"}),c.jsx("button",{onClick:r,className:"p-2 hover:bg-[var(--bg-elevated)] rounded-full transition-colors","aria-label":"Close",children:c.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-5 w-5",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:c.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),c.jsxs("form",{onSubmit:L,className:"p-4 space-y-4",children:[c.jsxs("label",{className:"block",children:[c.jsx("span",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:l&&l.recurring!=="none"?"First date":"Date"}),c.jsx("input",{type:"date",className:"field",value:b,onChange:O=>j(O.target.value),required:!0})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Event Title *"}),c.jsx("input",{type:"text",value:p,onChange:O=>y(O.target.value),className:"field",placeholder:"Enter event title",required:!0})]}),c.jsx(Hn,{checked:M,onChange:T,label:"Holiday",description:"Shows the date in red"}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Icon (Emoji or Image)"}),c.jsxs("div",{className:"flex gap-2 items-center",children:[c.jsxs("div",{className:"icon-well",children:[C&&c.jsx("span",{className:"text-2xl",children:C}),P&&c.jsx("img",{src:P,alt:"Event icon",className:"w-10 h-10 object-cover rounded"}),!C&&!P&&c.jsx("span",{className:"text-[var(--text-muted)] text-xs",children:"No icon"})]}),c.jsx("button",{type:"button",onClick:()=>J(!pa),className:"soft-button",children:"Pick Emoji"}),c.jsx("button",{type:"button",onClick:()=>g.current?.click(),className:"soft-button",children:"Upload Image"}),c.jsx("input",{ref:g,type:"file",accept:"image/*",onChange:na,className:"hidden"}),P&&c.jsx("button",{type:"button",onClick:da,className:"soft-button",children:"Edit"}),(C||P)&&c.jsx("button",{type:"button",onClick:()=>{H(void 0),N(void 0)},className:"text-red-500 text-sm hover:underline",children:"Clear"})]}),pa&&c.jsx("div",{className:"mt-2 p-2 border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-surface)] shadow-lg max-h-48 overflow-y-auto",children:c.jsx("div",{className:"grid grid-cols-10 gap-1",children:y5.map(O=>c.jsx("button",{type:"button",onClick:()=>A(O),className:"text-xl p-1 hover:bg-[var(--bg-elevated)] rounded transition-colors",children:O},O))})})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Event Color"}),c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx("input",{type:"color",value:V,onChange:O=>U(O.target.value),className:"w-10 h-10 rounded cursor-pointer"}),c.jsxs("div",{className:"flex-1 p-2 rounded text-sm",style:{borderLeft:`4px solid ${V}`,background:"var(--bg-elevated)"},children:["Preview: ",p||"Event Title"]})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Repeat"}),c.jsxs("select",{value:F,onChange:O=>z(O.target.value),className:"field",children:[c.jsx("option",{value:"none",children:"Does not repeat"}),c.jsx("option",{value:"weekly",children:"Every week"}),c.jsx("option",{value:"monthly",children:"Every month"}),c.jsx("option",{value:"yearly",children:"Every year"})]})]}),F!=="none"&&c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Repeats by"}),c.jsxs("select",{value:D,onChange:O=>W(O.target.value),className:"field",children:[c.jsx("option",{value:"gregorian",children:"Gregorian"}),c.jsx("option",{value:"hijri",children:"Hijri (Islamic)"}),c.jsx("option",{value:"panchang",children:"Panchang (Hindu)"})]})]}),c.jsxs("div",{children:[c.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Description (Optional)"}),c.jsx("textarea",{value:I,onChange:O=>ya(O.target.value),className:"field",rows:3,placeholder:"Add notes or details..."})]}),c.jsxs("div",{className:"flex gap-2 pt-2",children:[l&&c.jsx("button",{type:"button",onClick:Q,className:"px-4 py-2 text-red-400 border border-red-400/40 rounded-lg hover:bg-red-500/10 transition-colors",children:"Delete"}),c.jsx("button",{type:"button",onClick:r,className:"soft-button flex-1",children:"Cancel"}),c.jsx("button",{type:"submit",className:"save-button flex-1",children:l?"Update":"Add Event"})]})]})]}),c.jsx(bf,{isOpen:ea,imageSource:xa,onComplete:oa,onCancel:()=>{Ca(!1),ra("")},aspectRatio:1})]})}const wc=(r,o)=>new Date(o,r.getMonth(),Math.min(r.getDate(),new Date(o,r.getMonth()+1,0).getDate()));function b5(r,o){const l=wc(r,o.getFullYear());return la(l)>=la(o)?l:wc(r,o.getFullYear()+1)}function j5(r,o){let l=(o.getFullYear()-r.getFullYear())*12+o.getMonth()-r.getMonth();const u=h=>{const d=r.getFullYear(),m=r.getMonth()+h;return new Date(d,m,Math.min(r.getDate(),new Date(d,m+1,0).getDate()))};return la(u(l))>la(o)&&l--,{years:Math.floor(l/12),months:l%12,days:la(o)-la(u(l))}}const wn=(r,o)=>`${r.toLocaleString("en-IN")} ${o}${r===1?"":"s"}`,M5=r=>r===0?"today":r===1?"tomorrow":`in ${wn(r,"day")}`;function S5(r,o){const l=Ji(r.date),u=la(l)-la(o),h=b5(l,o),d=la(h)-la(o),m=wc(l,h.getFullYear()-1),g=1-d/Math.max(1,la(h)-la(m));if(r.kind==="up"&&u<=0){const{years:T,months:C,days:H}=j5(l,o),P=[T&&wn(T,"year"),C&&wn(C,"month"),(H||!T&&!C)&&wn(H,"day")].filter(Boolean).join(", "),[N,V]=T?[T,"year"]:C?[C,"month"]:[H,"day"];return{value:String(N),unit:N===1?V:`${V}s`,line:P,note:`${wn(-u,"day")} in all. Next anniversary ${M5(d)}`,part:g}}const p=r.yearly?d:u,b=(r.yearly?h:l).toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric"});if(p===0)return{value:"Today",unit:"",line:b,note:"",part:1};const j=Math.floor(Math.abs(p)/7),M=Math.abs(p)%7;return{value:Math.abs(p).toLocaleString("en-IN"),unit:`${Math.abs(p)===1?"day":"days"} ${p>0?"left":"ago"}`,line:b,note:j?`${wn(j,"week")}${M?` and ${wn(M,"day")}`:""}`:"",part:r.yearly?g:null}}const A5=["🎂","💍","🎓","💼","🏠","✈️","👶","🕌","🛕","⭐"];function Mf({today:r}){const{trackers:o}=Ut(),[l,u]=w.useState(null);return l?c.jsx(x5,{tracker:l==="new"?null:l,today:r,onClose:()=>u(null)},l==="new"?"new":l.id):c.jsxs("div",{className:"trackers",children:[o.length===0&&c.jsx("p",{className:"quiet",children:"Keep the dates that matter to you here: your age, an anniversary, or the days left until a trip."}),o.map(h=>{const d=S5(h,r);return c.jsxs("button",{type:"button",className:"tracker",onClick:()=>u(h),children:[c.jsxs("span",{className:"tracker-count",children:[c.jsx("b",{children:d.value}),c.jsx("small",{children:d.unit})]}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsxs("strong",{children:[h.emoji," ",h.title]}),c.jsx("span",{children:d.line}),d.note&&c.jsx("small",{children:d.note}),d.part!==null&&c.jsx("i",{className:"tracker-bar","aria-hidden":!0,children:c.jsx("i",{style:{width:`${Math.round(d.part*100)}%`}})})]})]},h.id)}),c.jsx("button",{type:"button",className:"main-button w-full",onClick:()=>u("new"),children:"Add a tracker"})]})}function x5({tracker:r,today:o,onClose:l}){const{saveTracker:u,deleteTracker:h}=Ut(),[d,m]=w.useState(r?.title??""),[g,p]=w.useState(r?.date??de(o)),[y,b]=w.useState(r?.kind??"up"),[j,M]=w.useState(r?.yearly??!1),[T,C]=w.useState(r?.emoji??""),H=y==="up"&&g>de(o),P=N=>{N.preventDefault(),!(!d.trim()||!g||H)&&(u({id:r?.id,title:d.trim(),date:g,kind:y,yearly:y==="down"&&j,emoji:T||void 0}),l())};return c.jsxs("form",{className:"tracker-form",onSubmit:P,children:[c.jsxs("div",{className:"card-head",children:[c.jsx("h4",{children:r?"Change tracker":"New tracker"}),c.jsx("button",{type:"button",className:"round",onClick:l,"aria-label":"Close","data-back":!0,children:c.jsx(La,{name:"close",size:20})})]}),c.jsx(Qa,{options:["up","down"],value:y,onChange:b,labels:{up:"Time since",down:"Days until"}}),c.jsxs("label",{children:[c.jsx("span",{className:"form-label",children:"Name"}),c.jsx("input",{className:"field",value:d,onChange:N=>m(N.target.value),placeholder:y==="up"?"My age":"Trip to Goa",required:!0,maxLength:60})]}),c.jsxs("label",{children:[c.jsx("span",{className:"form-label",children:y==="up"?"Date it began":"Date"}),c.jsx("input",{className:"field",type:"date",value:g,onChange:N=>p(N.target.value),required:!0})]}),H&&c.jsx("p",{className:"form-hint",children:"That date has not come yet. Choose “Days until” to count down to it."}),y==="down"&&c.jsx(Hn,{checked:j,onChange:M,label:"Comes round every year",description:"Starts again after each one"}),c.jsx("div",{className:"emoji-row",role:"group","aria-label":"Icon",children:A5.map(N=>c.jsx("button",{type:"button","aria-pressed":T===N,onClick:()=>C(T===N?"":N),children:N},N))}),c.jsxs("div",{className:"flex gap-2",children:[r&&c.jsx("button",{type:"button",className:"plain-button",onClick:()=>{window.confirm(`Delete “${r.title}”?`)&&(h(r.id),l())},children:"Delete"}),c.jsx("button",{type:"submit",className:"main-button flex-1",disabled:H,children:"Save"})]})]})}const N5=[[0,"March equinox","Day and night are about equal"],[90,"June solstice","Longest day in the north"],[180,"September equinox","Day and night are about equal"],[270,"December solstice","Shortest day in the north"]];function T5(r,o,l){const u=l.userLocation,h=Tu(r,u),d=Tu(o,u),m=[],g=(p,y,b,j)=>m.push({date:nf(p,u),name:y,family:"sky",regular:b,note:j??Oa(p,u)});for(const[p,y]of[[0,"sun"],[180,"moon"]])for(let b=wt(h,p);b<d;b=wt(b+20*864e5,p)){if(b<h)continue;g(b,y==="sun"?"New moon":"Full moon",!0);const j=I8(b,y,u);j&&g(j.at,`${y==="sun"?"Solar":"Lunar"} eclipse`,!1,j.seen?`${j.total?"Total":"Partial"}, visible from ${u.name}`:`Not visible from ${u.name}`)}for(const[p,y,b]of N5){const j=F8(h,p);j<d&&g(j,y,!1,`${b}, ${Oa(j,u)}`)}return m}function k5(r,o,l,u){const h=T5(r,o,u),d=u.enabledCalendars,m=["gregorian",...d.filter(g=>g!=="gregorian")];for(let g=r;la(g)<la(o);g=va(g,1)){const p=fn(g,l,u);for(const y of p.events)h.push({date:g,name:y.title,family:"yours",color:y.color,event:y,regular:y.recurring==="weekly",note:y.description});for(const y of mn(p,m,u))y.name==="New Year's Day"&&p.events.some(b=>b.title.startsWith("New Year"))||kc.has(y.name)&&p.panchang.repeated||h.push({date:g,name:y.name,family:y.calendar,regular:kc.has(y.name)});for(const y of y3(g,u.userLocation))h.push({date:g,name:y,family:"gregorian",regular:!0});d.includes("hijri")&&(Wi(p,"hijri",u)&&![1,9,10,12].includes(p.hijri.month)&&h.push({date:g,name:`${p.hijri.monthName} begins`,family:"hijri",regular:!0}),p.hijri.day===13&&p.hijri.month!==9&&p.hijri.month!==12&&h.push({date:g,name:"White days (13–15)",family:"hijri",regular:!0}))}return h.sort((g,p)=>la(g.date)-la(p.date)||Number(g.regular)-Number(p.regular))}const gc=12,C5={none:"Once",weekly:"Every week",monthly:"Every month",yearly:"Every year"},O7={all:"All",yours:"Yours",hijri:"Islamic",panchang:"Hindu",gregorian:"General",sky:"Moon"},D5={all:"all",yours:"star",hijri:"crescent",panchang:"lamp",gregorian:"month",sky:"moon"},pc=r=>r.color||(r.family==="yours"?"var(--gold-primary)":`var(--${r.family})`);function Sf(r){const{settings:o}=ne();return c.jsx(B5,{...r},o.primaryCalendar)}function B5({today:r,onDay:o,onAdd:l,onEdit:u,onHolidays:h,phone:d=!1}){const{settings:m}=ne(),{events:g}=Ut(),p=m.primaryCalendar,{language:y}=m[`${p}Settings`],[b,j]=w.useState("main"),[M,T]=w.useState(2);w.useEffect(()=>{if(M>=gc)return;const J=setTimeout(()=>T(M+1),30);return()=>clearTimeout(J)},[M]);const C=w.useMemo(()=>{const J=[Ol(r,p,m)];for(;J.length<gc;)J.push(Ol(va(J[J.length-1].last,1),p,m));return J},[r,p,m]),H=w.useCallback(J=>k5(C[J].first,va(C[J].last,1),g,m),[C,g,m]),P=J=>{const ea=la(J)-la(r);return ea<0?ea===-1?"Yesterday":`${-ea} days ago`:ea===0?"Today":ea===1?"Tomorrow":ea<60?`In ${ea} days`:`In ${Math.round(ea/30.4)} months`},N=J=>Kt(J,On(y)),V=J=>p==="gregorian"?c.jsxs(c.Fragment,{children:[c.jsx("b",{className:y,children:N(J.getDate())}),J.toLocaleDateString("en-US",{weekday:"short"})]}):c.jsxs(c.Fragment,{children:[c.jsx("b",{className:y,children:N(p==="hijri"?ct(J,m).day:Et(J,m).tithi.number)}),J.toLocaleDateString("en-US",{day:"numeric",month:"short"})]}),U=J=>{if(J.family===p)return p==="gregorian"?null:J.date.toLocaleDateString("en-US",{weekday:"long"});if(J.family==="hijri"){const Ca=ct(J.date,m);return`${Ca.day} ${Ca.monthName} ${Ca.year}`}if(J.family!=="panchang")return null;const ea=Et(J.date,m);return`${ea.masa.name} ${ea.tithi.paksha==="shukla"?"Shukla":"Krishna"} ${ea.tithi.name}`},F=["yours",...m.enabledCalendars.filter(J=>J!==p),...m.enabledCalendars.includes("gregorian")?[]:["gregorian"],"sky"],z=b==="all"||b==="main"||F.includes(b)?b:"main",D=["main","all",...F],W=J=>z==="all"?J.name!=="Purnima"&&J.name!=="Amavasya":z==="main"?J.family===p||J.family==="yours"||p==="gregorian"&&J.family==="sky"&&!J.regular:J.family===z,ya=w.useMemo(()=>Array.from({length:M},(J,ea)=>ea).map(H),[M,H]).map((J,ea)=>({span:C[ea],list:J.filter(W)})),pa=ya.flatMap(J=>J.list).find(J=>!J.regular&&la(J.date)>=la(r));return c.jsxs("div",{className:"events",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("h2",{children:"Events"}),c.jsx("button",{type:"button",className:"main-button",onClick:l,children:"Add event"}),d&&c.jsx(Vi,{})]}),c.jsx("div",{className:"family-picker",role:"radiogroup","aria-label":"Show",style:{"--of":D.length,"--at":D.indexOf(z)},children:D.map(J=>{const ea=J==="main"?p:J;return c.jsxs("button",{type:"button",role:"radio","aria-checked":z===J,"aria-label":J==="all"?"All events":ea==="sky"?"Moon and sky":O7[ea],className:ea,onClick:()=>j(J),children:[c.jsx(La,{name:D5[ea],size:22}),c.jsx("span",{children:O7[ea]})]},J)})}),pa&&c.jsxs("button",{type:"button",className:"next-up",style:{"--own":pc(pa)},onClick:()=>o(pa.date),children:[c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("small",{children:"Next up"}),c.jsxs("strong",{children:[pa.event?.emoji," ",pa.name]}),c.jsx("span",{children:pa.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"})})]}),c.jsxs("span",{className:"next-moon",children:[c.jsx(G7,{date:pa.date,settings:m,size:60}),c.jsx("b",{children:P(pa.date)})]})]}),ya.map(({span:J,list:ea})=>{const Ca=ea.filter(ra=>!ra.regular),xa=ea.filter(ra=>ra.regular);return ea.length?c.jsxs("section",{children:[c.jsx(K5,{span:J,settings:m}),Ca.length>0&&c.jsx("div",{className:"settings-list",children:Ca.map(ra=>{const L=[ra.note,U(ra)].filter(Boolean).join(" · ");return c.jsxs("button",{type:"button",className:`occasion ${la(ra.date)<la(r)?"past":""}`,style:{"--own":pc(ra)},onClick:()=>o(ra.date),children:[c.jsx("span",{className:"date-block",children:V(ra.date)}),c.jsx(G7,{date:ra.date,settings:m,size:26}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsxs("span",{children:[ra.event?.emoji," ",ra.name]}),L&&c.jsx("small",{children:L})]}),c.jsx("small",{className:"away",children:P(ra.date)})]},`${de(ra.date)}${ra.family}${ra.event?.id??ra.name}`)})}),xa.length>0&&c.jsxs("div",{className:"lesser-days",children:[Ca.length>0&&c.jsx("h4",{children:"Also this month"}),c.jsx("ul",{children:xa.map(ra=>{const L=la(ra.date)-la(r);return c.jsx("li",{children:c.jsxs("button",{type:"button",className:L<0?"past":"",style:{"--own":pc(ra)},onClick:()=>o(ra.date),children:[c.jsx("b",{children:ra.date.toLocaleDateString("en-US",{day:"numeric",month:p==="gregorian"?void 0:"short"})}),c.jsxs("span",{children:[ra.name.replace("–","⁠–⁠"),L===0&&c.jsx("em",{children:"Today"})]})]})},`${de(ra.date)}${ra.event?.id??ra.name}`)})})]})]},J.first.getTime()):null}),z==="yours"&&M>=gc&&!pa&&c.jsx("p",{className:"quiet p-1",children:"Nothing of yours in the next 12 months."}),c.jsxs("p",{className:"quiet px-1 mt-4",children:["Islamic dates are calculated for ",m.userLocation.name,"; your local announcement decides. Festival dates can differ by a day between regions."]}),c.jsxs("section",{children:[c.jsx("h3",{children:"My trackers"}),c.jsx("div",{className:"settings-card",children:c.jsx(Mf,{today:r})})]}),c.jsxs("section",{children:[c.jsxs("div",{className:"card-head",children:[c.jsx("h3",{children:"All your events"}),c.jsx("button",{type:"button",className:"add-event",onClick:h,children:"My holidays"})]}),g.length===0?c.jsx("p",{className:"quiet px-1",children:"You have not added any yet"}):c.jsx("div",{className:"settings-list",children:[...g].sort((J,ea)=>J.date.localeCompare(ea.date)).map(J=>c.jsxs("button",{type:"button",onClick:()=>u(J),children:[c.jsx("i",{className:"mark",style:{background:J.color||"var(--gold-primary)"}}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsxs("span",{children:[J.emoji," ",J.title]}),c.jsxs("small",{children:[J.holiday&&"Holiday. ",C5[J.recurring],", from ",Ji(J.date).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})]})]}),c.jsx("small",{children:"Edit"})]},J.id))})]})]})}const G7=w.memo(function({date:o,settings:l,size:u}){const h=Uu(o,l.userLocation);return c.jsx("span",{title:`${h.name}, ${h.illumination}% lit`,children:c.jsx(Rt,{phase:h.phase,angle:h.angle,style:l.moonIconStyle,size:u,south:l.userLocation.latitude<0})})});function K5({span:r,settings:o}){const l=o.primaryCalendar,{language:u}=o[`${l}Settings`],h=qi(r,l,u,"full",o),d=m=>m.toLocaleDateString("en-US",{day:"numeric",month:"short"});return c.jsxs("h3",{children:[c.jsx("b",{className:u,children:h.months})," ",c.jsx("span",{className:u,children:h.year}),l!=="gregorian"&&c.jsxs("small",{children:[d(r.first)," to ",d(r.last)]})]})}const Af=36e5,Hi=24*Af,yc=r=>Math.sin(r*Math.PI/180),z5=Array.from({length:46},(r,o)=>({x:(o*61.8+7)%100,y:(o*37.7+11)%83,r:o%7===0?2:o%3===0?1.5:1})),w5=()=>{const r=new Date;return r.getHours()+r.getMinutes()/60};function Ec({date:r,settings:o,short:l=!1,arc:u,children:h}){const d=u??(l?60:108),m=d<70?26:40,g=o.userLocation,p=o.primaryCalendar,[y,b]=w.useState(null),j=w.useRef(null),{sun:M,moonUp:T,sunPath:C,moonPath:H,top:P}=w.useMemo(()=>{const R=wu(r,g),$=Array.from({length:97},(be,ee)=>R.start+ee*Hi/96),sa=$.map(be=>yc(Cu(be,g))),fa=$.map(be=>yc(Rn(be,g))),Ja=Math.max(.2,...sa,...fa),Da=be=>be.map((ee,We)=>`${We?"L":"M"}${(We/96*100).toFixed(2)} ${((1-ee/Ja)*d).toFixed(1)}`).join("");return{sun:R,moonUp:Qi(R.start,g),sunPath:Da(sa),moonPath:Da(fa),top:Ja}},[r,g,d]),N=fn(r,[],o),V=w.useMemo(()=>fn(va(r,1),[],o),[r,o]),U=w.useMemo(()=>Vc(M.start,M.start+Hi),[M]),F=M.sunset??M.start+Hi,z=y??w5(),D=M.start+z*Af,W=z/24*100,I=Cu(D,g),ya=Rn(D,g),pa=R=>(1-yc(R)/P)*d,[J,ea]=Y3(I),Ca=Math.min(1,Math.max(0,(-I-3)/11)),xa=$i(D),ra=R=>{const{language:$}=o[`${R}Settings`];if(R==="panchang"&&o.panchangAdjustment===0){const fa=U.find(Da=>D>=Da.from&&D<Da.to)??U[0],Ja=fa.name===V.panchang.tithi.name&&fa.paksha===V.panchang.tithi.paksha?V:N;return{number:Kt(fa.number,On($)),month:`${Pn(fa.paksha,$)} ${hn(Ja,R,$)}`}}const sa=R==="hijri"&&D>=F?V:N;return{number:Gn(sa,R,$),month:`${R==="panchang"?`${Pn(sa.panchang.tithi.paksha,$)} `:""}${hn(sa,R,$)}`}},L=[p,...o.enabledCalendars.filter(R=>R!==p)],Q=o[`${p}Settings`].language,na=[...M.sunrise?[{ms:M.sunrise}]:[],...M.sunset?[o.enabledCalendars.includes("hijri")?{ms:M.sunset,calendar:"hijri",text:`${Gn(V,"hijri",o.hijriSettings.language)} ${hn(V,"hijri",o.hijriSettings.language)}`,language:o.hijriSettings.language}:{ms:M.sunset}]:[],...o.enabledCalendars.includes("panchang")&&o.panchangAdjustment===0?U.slice(1).filter(R=>R.from<M.start+Hi).map(R=>({ms:R.from,calendar:"panchang",language:o.panchangSettings.language,text:`${Pn(R.paksha,o.panchangSettings.language)} ${Kt(R.number,On(o.panchangSettings.language))}`})):[]].sort((R,$)=>R.ms-$.ms),oa=21,da=na.map(R=>Math.min(89,Math.max(11,(R.ms-M.start)/Hi*100)));for(let R=1;R<da.length;R++)da[R]=Math.max(da[R],da[R-1]+oa);for(let R=da.length-1;R>=0;R--)da[R]=Math.min(da[R],89-oa*(da.length-1-R));const A=R=>{const $=j.current.getBoundingClientRect();b(Math.min(23.98,Math.max(0,(R.clientX-$.left)/$.width*24)))},O=R=>{const $={ArrowLeft:-.25,ArrowRight:.25,PageDown:-1,PageUp:1}[R.key];$&&(R.preventDefault(),b(Math.min(23.98,Math.max(0,z+$))))},X=la(r)===la(new Date);return c.jsxs("div",{className:`sky ${u===void 0?"":"trim"}`,children:[c.jsxs("div",{className:"sky-air",style:{"--high":J,"--low":ea},children:[c.jsx("div",{className:"sky-stars","aria-hidden":!0,style:{opacity:Ca},children:z5.map((R,$)=>c.jsx("i",{style:{left:`${R.x}%`,top:`${R.y}%`,width:R.r,height:R.r}},$))}),h,c.jsxs("div",{className:"sky-date","aria-live":"polite",children:[c.jsx("span",{className:`sky-day ${Q}`,children:ra(p).number}),c.jsxs("div",{className:"sky-reads",children:[c.jsx("strong",{children:r.toLocaleDateString("en-US",{weekday:"long"})}),L.map((R,$)=>{const sa=ra(R),{language:fa}=o[`${R}Settings`];return c.jsxs("span",{className:fa,children:[$>0&&`${sa.number} `,sa.month,$===0&&` ${R==="gregorian"?r.getFullYear():""}`]},R)})]})]}),c.jsxs("div",{ref:j,className:"sky-arc",style:{height:d},role:"slider",tabIndex:0,"aria-label":"Time of day","aria-valuemin":0,"aria-valuemax":24,"aria-valuenow":Math.round(z*4)/4,"aria-valuetext":`${Oa(D,g)}, ${_i[pf(I)].name}. ${L.map(R=>`${nt[R]} ${ra(R).number} ${ra(R).month}`).join(", ")}`,onKeyDown:O,onTouchStart:R=>R.stopPropagation(),onTouchEnd:R=>R.stopPropagation(),onPointerDown:R=>{R.currentTarget.setPointerCapture(R.pointerId),A(R)},onPointerMove:R=>R.buttons>0&&A(R),children:[c.jsxs("svg",{viewBox:`0 0 100 ${d}`,preserveAspectRatio:"none","aria-hidden":!0,children:[c.jsx("path",{d:H,className:"moon-path"}),c.jsx("path",{d:C})]}),c.jsx("i",{className:"sky-now",style:{left:`${W}%`}}),c.jsx("span",{className:"sky-moon",style:{left:`${W}%`,top:pa(ya),opacity:.55+Ca*.45},children:c.jsx(Rt,{phase:xa.phase,angle:xa.angle,style:o.moonIconStyle==="emoji"?"emoji":"realistic",size:m,south:g.latitude<0})}),c.jsx("span",{className:"sky-sun",style:{width:m*.85,height:m*.85,left:`${W}%`,top:pa(I),background:I<7?"#ffd08a":"#fff6da"}}),c.jsxs("b",{className:"sky-time",style:{left:`${Math.min(88,Math.max(12,W))}%`},children:[y===null&&X?"Now ":"",Oa(D,g)]})]})]}),c.jsx("div",{className:"sky-marks",children:na.map((R,$)=>c.jsxs("span",{className:R.calendar,style:{left:`${da[$]}%`},children:[c.jsx("i",{className:R.ms===M.sunrise?"up":R.ms===M.sunset?"down":"turn"}),Oa(R.ms,g),R.text&&c.jsx("b",{className:R.language,children:R.text})]},R.ms))}),c.jsxs("p",{className:"sr-only",children:["Moonrise ",Oa(T.rise,g),", moonset ",Oa(T.set,g),"."]})]})}const H7=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],L7="(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?",E5=[[/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/,r=>[+r[1],+r[2],+r[3]]],[/\b(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d{2})\b/,r=>[r[3].length===2?2e3+ +r[3]:+r[3],+r[2],+r[1]]],[new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?[\\s,-]+${L7}(?:[\\s,-]+(\\d{4}))?`,"i"),r=>[r[3]?+r[3]:null,H7.indexOf(r[2].toLowerCase())+1,+r[1]]],[new RegExp(`\\b${L7}[\\s-]+(\\d{1,2})(?:st|nd|rd|th)?\\b(?:[\\s,-]+(\\d{4}))?`,"i"),r=>[r[3]?+r[3]:null,H7.indexOf(r[1].toLowerCase())+1,+r[2]]]],R5=/\(?\b(?:mon|tues?|wed(?:nes)?|thu(?:rs)?|fri|sat(?:ur)?|sun)(?:day)?\b\.?\)?/gi;function U5(r,o){const l=[],u=[];for(const h of r.split(`
`)){const d=h.replace(/^\s*\d{1,3}(?:[.)]\s+|\t+)/,"").trim();if(!d)continue;const m=E5.map(([M,T])=>{const C=d.match(M);return C&&{text:C[0],date:T(C)}}).find(Boolean),g=m?d.replace(m.text," ").replace(R5," ").replace(/[\s,:;|–—-]+/g,M=>/[-–—]/.test(M)&&!/\s/.test(M)?M:" ").trim().replace(/^[-–—*•\s]+|[-–—\s]+$/g,""):"",[p,y,b]=m?m.date:[null,0,0],j=new Date(p??o,y-1,b);if(!g||j.getMonth()!==y-1||j.getDate()!==b){u.push(h.trim());continue}l.push({title:g,date:`${j.getFullYear()}-${String(y).padStart(2,"0")}-${String(b).padStart(2,"0")}`})}return{found:l,missed:u}}function P5(){const{events:r,addEvents:o,deleteEvent:l}=Ut(),u=new Date,[h,d]=w.useState(""),[m,g]=w.useState(de(u)),[p,y]=w.useState(!1),[b,j]=w.useState(""),[M,T]=w.useState(u.getMonth()>9?u.getFullYear()+1:u.getFullYear()),[C,H]=w.useState(""),P=r.filter(z=>z.holiday).sort((z,D)=>z.date.localeCompare(D.date)),{found:N,missed:V}=U5(b,M),U=z=>{const D=new Set(P.map(I=>`${I.date}|${I.title.toLowerCase()}`)),W=z.filter(I=>{const ya=`${I.date}|${I.title.toLowerCase()}`;return!D.has(ya)&&!!D.add(ya)});o(W.map(I=>({...I,holiday:!0,color:"#d9545c",recurring:p?"yearly":"none",calendarType:"gregorian"}))),H(`${W.length} added${W.length<z.length?`, ${z.length-W.length} already there`:""}`)},F=z=>{z.preventDefault(),!(!h.trim()||!m)&&(U([{title:h.trim(),date:m}]),d(""))};return c.jsxs(c.Fragment,{children:[c.jsxs("form",{className:"settings-card holiday-form",onSubmit:F,children:[c.jsx("p",{className:"form-label",children:"Add one holiday"}),c.jsx("input",{className:"field",value:h,onChange:z=>d(z.target.value),placeholder:"Goa Liberation Day","aria-label":"Name of the holiday",maxLength:80}),c.jsx("input",{className:"field",type:"date",value:m,onChange:z=>g(z.target.value),"aria-label":"Date of the holiday"}),c.jsx(Hn,{checked:p,onChange:y,label:"Same date every year",description:"Leave off for Eid, Diwali and others that move"}),c.jsx("button",{type:"submit",className:"main-button",disabled:!h.trim()||!m,children:"Add holiday"})]}),c.jsxs("div",{className:"settings-card holiday-form",children:[c.jsx("p",{className:"form-label",children:"Paste a whole list"}),c.jsx("p",{className:"form-hint",children:"One holiday to a line, with its date, such as “26 Jan Republic Day” or “19/12/2027 Goa Liberation Day”."}),c.jsx("textarea",{className:"field",rows:5,value:b,onChange:z=>{j(z.target.value),H("")},"aria-label":"List of holidays",placeholder:`26 Jan Republic Day
19 Dec Goa Liberation Day`}),c.jsxs("label",{className:"flex items-center gap-3",children:[c.jsx("span",{className:"form-hint flex-1",children:"Year, for lines that leave it out"}),c.jsx("input",{className:"field !w-24",type:"number",value:M,min:1900,max:2200,onChange:z=>T(Number(z.target.value))})]}),N.length>0&&c.jsx("ul",{className:"holiday-found",children:N.map((z,D)=>c.jsxs("li",{children:[c.jsx("b",{children:Ji(z.date).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})})," ",z.title]},D))}),V.length>0&&c.jsxs("p",{className:"form-hint",children:["No date and name found in: ",V.join("; ")]}),c.jsx("button",{type:"button",className:"main-button",disabled:!N.length,onClick:()=>{U(N),j("")},children:N.length?`Add ${N.length} holiday${N.length===1?"":"s"}`:"Add holidays"}),C&&c.jsx("p",{className:"form-hint",role:"status",children:C})]}),P.length>0&&c.jsx("div",{className:"settings-list",children:P.map(z=>c.jsxs("div",{className:"holiday-row",children:[c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("b",{children:z.title}),c.jsxs("small",{children:[Ji(z.date).toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short",year:"numeric"}),z.recurring==="yearly"&&", every year"]})]}),c.jsx("button",{type:"button",className:"round","aria-label":`Remove ${z.title}`,onClick:()=>{window.confirm(`Remove ${z.title}?`)&&l(z.id)},children:c.jsx(La,{name:"close",size:18})})]},z.id))})]})}const vc={calendars:{title:"Calendars to show",icon:"calendars"},gregorian:{title:"Gregorian",icon:"month"},hijri:{title:"Hijri",icon:"month"},panchang:{title:"Panchang",icon:"month"},look:{title:"Appearance",icon:"look"},week:{title:"Week and weekday colours",icon:"week"},title:{title:"Month title",icon:"title"},picture:{title:"Picture above the month",icon:"picture"},place:{title:"Location",icon:"place"},holidays:{title:"My holidays",icon:"events"},save:{title:"Save as picture or PDF",icon:"save"}},O5="modulepreload",G5=function(r){return"/"+r},_7={},xf=function(o,l,u){let h=Promise.resolve();if(l&&l.length>0){let p=function(y){return Promise.all(y.map(b=>Promise.resolve(b).then(j=>({status:"fulfilled",value:j}),j=>({status:"rejected",reason:j}))))};document.getElementsByTagName("link");const m=document.querySelector("meta[property=csp-nonce]"),g=m?.nonce||m?.getAttribute("nonce");h=p(l.map(y=>{if(y=G5(y),y in _7)return;_7[y]=!0;const b=y.endsWith(".css"),j=b?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${y}"]${j}`))return;const M=document.createElement("link");if(M.rel=b?"stylesheet":O5,b||(M.as="script"),M.crossOrigin="",M.href=y,g&&M.setAttribute("nonce",g),document.head.appendChild(M),b)return new Promise((T,C)=>{M.addEventListener("load",T),M.addEventListener("error",()=>C(new Error(`Unable to preload CSS for ${y}`)))})}))}function d(m){const g=new Event("vite:preloadError",{cancelable:!0});if(g.payload=m,window.dispatchEvent(g),!g.defaultPrevented)throw m}return h.then(m=>{for(const g of m||[])g.status==="rejected"&&d(g.reason);return o().catch(d)})};function H5(){return typeof window<"u"&&!!window.AndroidBridge}const Nf=r=>window.AndroidBridge?.setStatusIcons?.(r),L5=()=>window.AndroidBridge?.holdFeedback?.();function _5(r){const o=r.indexOf(",");return o===-1?r:r.slice(o+1)}function Y7(r,o,l){if(H5())return window.AndroidBridge.saveFile(r,o,_5(l));const u=document.createElement("a");return u.href=l,u.download=r,document.body.appendChild(u),u.click(),u.remove(),"your downloads folder"}const Y5="calendar-export-root",J5=()=>`celestial-calendar-${document.querySelector("[data-export-name]")?.dataset.exportName??"month"}`;async function q5(r){const o=document.getElementById(Y5);if(!o)throw new Error("Calendar not found");const l=document.documentElement,u=l.getAttribute("data-theme")??"dark";l.setAttribute("data-theme",r);try{await new Promise(d=>requestAnimationFrame(()=>requestAnimationFrame(d))),await document.fonts?.ready;const{default:h}=await xf(async()=>{const{default:d}=await import("./html2canvas-pro.esm-DK5AoSyl.js");return{default:d}},[]);return await h(o,{scale:2,backgroundColor:r==="dark"?"#22262e":"#e3e7ee",useCORS:!1,logging:!1,windowWidth:o.scrollWidth,windowHeight:o.scrollHeight,onclone:d=>{const m=d.createElement("style");m.textContent="*, *::before, *::after { animation: none !important; transition: none !important; } .other-word { text-overflow: clip !important; } .today-button, .nav-button, .calendars-button { visibility: hidden; } .export-title { display: block !important; } .puck { display: none !important; } .track-week { height: calc(var(--row) + var(--caps) * 17px) !important; padding-top: calc(var(--caps) * 17px) !important; opacity: 1 !important; overflow: visible !important; } .track-days.week .phone-other small, .track-days.week .month-lines { display: none; }",d.head.append(m)}})}finally{l.setAttribute("data-theme",u)}}function V5(r,o){const l=r.width/2*.75,u=r.height/2*.75,h=new o({orientation:l>=u?"landscape":"portrait",unit:"pt",format:[l,u],compress:!0});return h.addImage(r.toDataURL("image/png"),"PNG",0,0,l,u),h.output("datauristring")}function Z5(){const{settings:r}=ne(),[o,l]=w.useState(r.theme),[u,h]=w.useState("png"),[d,m]=w.useState(!1),[g,p]=w.useState([]),y=async()=>{m(!0),p([]);const b=[];try{const j=await q5(o),M=J5();for(const T of u==="both"?["png","pdf"]:[u]){const C=`${M}.${T}`;try{const H=T==="png"?Y7(C,"image/png",j.toDataURL("image/png")):Y7(C,"application/pdf",V5(j,(await xf(async()=>{const{jsPDF:P}=await import("./jspdf.es.min-BsgnGar2.js").then(N=>N.j);return{jsPDF:P}},[])).jsPDF));b.push({success:!0,message:`${C} saved to ${H}`})}catch(H){b.push({success:!1,message:`${C} was not saved: ${H.message}`})}}}catch(j){b.push({success:!1,message:`Nothing was saved: ${j.message}`})}p(b),m(!1)};return c.jsxs("div",{className:"settings-card",children:[c.jsx("p",{className:"form-hint",children:"Saves the month that is open in the calendar, just as it looks there. To save another month, open it first."}),c.jsx(Pa,{label:"Save as",children:c.jsx(Qa,{options:["png","pdf","both"],value:u,onChange:h,labels:{png:"Picture",pdf:"PDF",both:"Both"}})}),c.jsx(Pa,{label:"Colours",children:c.jsx(Qa,{options:["light","dark"],value:o,onChange:l,labels:{light:"Light",dark:"Dark"}})}),c.jsx("button",{type:"button",className:"main-button w-full",onClick:y,disabled:d,children:d?"Saving…":"Save this month"}),c.jsx("div",{role:"status",children:g.map(b=>c.jsx("p",{className:`save-result ${b.success?"":"failed"}`,children:b.message},b.message))})]})}const Rc=["light","normal","semibold","bold"],Uc={light:"Light",normal:"Regular",semibold:"Semi-bold",bold:"Bold"},Nu={english:"English",arabic:"العربية",urdu:"اردو",hindi:"हिन्दी"},X5={gregorian:["english","urdu","hindi"],hijri:["english","arabic","urdu"],panchang:["english","hindi"]},J7={gregorian:"Changes at midnight",hijri:"Changes at sunset, months by the moon",panchang:"Changes with the lunar day"},Q5=["full","short","short-year","month-only","numeric"],W5={gregorian:{full:"January 2026",short:"Jan 2026","short-year":"Jan 26","month-only":"January",numeric:"01 2026"},hijri:{full:"Muharram 1448",short:"Muharram 1448","short-year":"Muharram 48","month-only":"Muharram",numeric:"01 1448"},panchang:{full:"Pausha 2083",short:"Pausha 2083","short-year":"Pausha 83","month-only":"Pausha",numeric:"10 2083"}},$5=r=>r>0?`+${r}`:String(r);function Tf({page:r,onPage:o,phone:l=!1}){const{settings:u,updateSettings:h,resetSettings:d}=ne();if(r)return c.jsxs("div",{className:"settings",children:[c.jsxs("div",{className:"page-head",children:[c.jsx("button",{type:"button",className:"round",onClick:()=>o(null),"aria-label":"Back to settings",children:c.jsx(La,{name:"back"})}),c.jsx("h2",{children:vc[r].title}),l&&c.jsx(Vi,{})]}),c.jsx(F5,{page:r,phone:l})]});const m=u.enabledCalendars.filter(y=>y!==u.primaryCalendar).map(y=>nt[y]),g={calendars:`${nt[u.primaryCalendar]}${m.length?` with ${m.join(" and ")}`:" only"}`,gregorian:Nu[u.gregorianSettings.language],hijri:`${Nu[u.hijriSettings.language]}, ${u.hijriRule==="local"?"local moon":"Umm al-Qura"}${u.hijriAdjustment?`, ${$5(u.hijriAdjustment)} days`:""}`,panchang:`${Nu[u.panchangSettings.language]}, ${u.monthSystem==="amanta"?"Amanta":"Purnimanta"}`,look:`${u.cellShape==="square"?"Square":"Tall"} days`,week:`Starts on ${{0:"Sunday",1:"Monday",6:"Saturday"}[u.firstDayOfWeek]}`,place:u.userLocation.name},p=[{name:"Calendars",pages:["calendars","gregorian","hijri","panchang"]},{name:"Look",pages:l?["look","week"]:["look","week","title","picture"]},{name:"Place and days",pages:["place","holidays"]},{name:"Share",pages:["save"]}];return c.jsxs("div",{className:"settings",children:[l&&c.jsxs("div",{className:"page-head",children:[c.jsx("h2",{children:"Settings"}),c.jsx(Vi,{})]}),c.jsx(Qa,{options:["light","dark"],value:u.theme,onChange:y=>h({theme:y}),labels:{light:"Light",dark:"Dark"}}),p.map(y=>c.jsxs("section",{children:[c.jsx("h3",{children:y.name}),c.jsx("div",{className:"settings-list",children:y.pages.map(b=>c.jsxs("button",{type:"button",onClick:()=>o(b),children:[c.jsx(La,{name:vc[b].icon,size:20}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsx("span",{children:vc[b].title}),g[b]&&c.jsx("small",{children:g[b]})]}),c.jsx(La,{name:"next",size:16})]},b))})]},y.name)),c.jsx("button",{type:"button",className:"reset",onClick:()=>{window.confirm("Put every setting back to how it came? Your events stay.")&&d()},children:"Reset all settings"})]})}function F5({page:r,phone:o}){const{settings:l,updateSettings:u,updateWeekdayColors:h,updateWeekdayHeader:d,updateHeaderTypography:m}=ne();switch(r){case"calendars":return c.jsx(I5,{});case"gregorian":case"hijri":case"panchang":return c.jsx(a6,{calendar:r,phone:o});case"place":return c.jsx(e6,{});case"holidays":return c.jsx(P5,{});case"picture":return c.jsx(t6,{});case"save":return c.jsx(Z5,{});case"look":return c.jsxs("div",{className:"settings-card",children:[c.jsx(Pa,{label:"Theme",children:c.jsx(Qa,{options:["light","dark"],value:l.theme,onChange:g=>u({theme:g}),labels:{light:"Light",dark:"Dark"}})}),c.jsx(Pa,{label:"Shape of each day",hint:o?"Square leaves room below for the day you tap. Tall fills the screen with the month.":void 0,children:c.jsx(Qa,{options:["tall","square"],value:l.cellShape,onChange:g=>u({cellShape:g}),labels:{tall:"Tall",square:"Square"}})}),!o&&c.jsx(Pa,{label:"Weeks run",children:c.jsx(Qa,{options:["horizontal","vertical"],value:l.layout,onChange:g=>u({layout:g}),labels:{horizontal:"Across",vertical:"Down"}})}),c.jsx(Pa,{label:"Moon",children:c.jsx(Qa,{options:["realistic","bw","emoji"],value:l.moonIconStyle,onChange:g=>u({moonIconStyle:g}),labels:{realistic:"Realistic",bw:"Outline",emoji:"Emoji"}})}),!o&&c.jsx(Hn,{checked:l.showSunTimes,onChange:g=>u({showSunTimes:g}),label:"Sunrise and sunset in each day"})]});case"week":return c.jsxs("div",{className:"settings-card",children:[c.jsx(Pa,{label:"Week starts on",children:c.jsx(Qa,{options:["0","1","6"],value:String(l.firstDayOfWeek),onChange:g=>u({firstDayOfWeek:Number(g)}),labels:{0:"Sunday",1:"Monday",6:"Saturday"}})}),c.jsxs(Pa,{label:"Colours",hint:"For the date numbers in that column. Holidays of your own stay red. Strong colours are softened to suit the theme.",children:[c.jsx(Li,{label:"Every day",value:l.weekdayColors.default,onChange:g=>h({default:g})}),c.jsx(Li,{label:"Friday",value:l.weekdayColors.friday,onChange:g=>h({friday:g})}),c.jsx(Li,{label:"Saturday",value:l.weekdayColors.saturday,onChange:g=>h({saturday:g})}),c.jsx(Li,{label:"Sunday",value:l.weekdayColors.sunday,onChange:g=>h({sunday:g})})]}),!o&&c.jsxs(c.Fragment,{children:[c.jsx(Pa,{label:"Colour how",children:c.jsx(Qa,{options:["text","grid"],value:l.weekdayColorMode,onChange:g=>u({weekdayColorMode:g}),labels:{text:"The numbers",grid:"The background"}})}),c.jsx(Pa,{label:"Weekday names",children:c.jsx(Qa,{options:["short-cap","short-upper","full-cap","full-upper"],value:l.weekdayHeader.format,onChange:g=>d({format:g}),labels:{"short-cap":"Sun","short-upper":"SUN","full-cap":"Sunday","full-upper":"SUNDAY"}})}),c.jsx(Pa,{label:"Size of the names",children:c.jsx(Kc,{label:"Size of the weekday names",value:l.weekdayHeader.fontSize,onChange:g=>d({fontSize:g}),min:10,max:72})}),c.jsx(Pa,{label:"Weight of the names",children:c.jsx(Qa,{options:Rc,value:l.weekdayHeader.fontWeight,onChange:g=>d({fontWeight:g}),labels:Uc})})]})]});case"title":return c.jsxs("div",{className:"settings-card",children:[c.jsx(Pa,{label:"Size",children:c.jsx(Kc,{label:"Size of the month title",value:l.headerTypography.fontSize,onChange:g=>m({fontSize:g}),min:14,max:48})}),c.jsx(Pa,{label:"Weight",children:c.jsx(Qa,{options:Rc,value:l.headerTypography.fontWeight,onChange:g=>m({fontWeight:g}),labels:Uc})})]})}}function I5(){const{settings:r,updateSettings:o,setMain:l,setBeside:u}=ne(),h=r.primaryCalendar;return c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"settings-card",children:c.jsx(Pa,{label:"Main calendar",hint:"Its months make the grid, and its dates are the large ones",children:c.jsx("div",{className:"calendar-choices",role:"radiogroup","aria-label":"Main calendar",children:Rl.map(d=>c.jsxs("button",{type:"button",role:"radio","aria-checked":d===h,className:d,onClick:()=>l(d),children:[c.jsx("span",{children:nt[d]}),c.jsx("small",{children:J7[d]})]},d))})})}),c.jsxs("div",{className:"settings-card",children:[c.jsx("p",{className:"form-label",children:"Shown alongside"}),c.jsx("p",{className:"form-hint",children:"Turn on one, both or neither"}),Rl.filter(d=>d!==h).map(d=>c.jsx(Hn,{checked:r.enabledCalendars.includes(d),onChange:m=>u(d,m),label:c.jsx("span",{className:`dot ${d}`,children:nt[d]}),description:J7[d]},d))]}),c.jsx("div",{className:"settings-card",children:c.jsx(Hn,{checked:r.englishOnly,onChange:d=>o({englishOnly:d}),label:"Everything in English",description:"Month names and numbers in English letters and 0 to 9, for every calendar"})})]})}function a6({calendar:r,phone:o}){const{settings:l,updateSettings:u,updateCalendarSettings:h}=ne(),d=l[`${r}Settings`];return c.jsxs("div",{className:"settings-card",children:[l.englishOnly?c.jsx(Pa,{label:"Language",hint:"“Everything in English” is on. Turn it off under Calendars to show to pick another.",children:c.jsx("span",{})}):c.jsx(Pa,{label:"Language",children:c.jsx(Qa,{options:X5[r],value:d.language,onChange:m=>h(r,{language:m}),labels:Nu})}),r==="hijri"&&c.jsxs(c.Fragment,{children:[c.jsx(Pa,{label:"A month begins",hint:l.hijriRule==="local"?`When the new moon can be seen by eye from ${l.userLocation.name}`:"By the printed Saudi calendar",children:c.jsx(Qa,{options:["local","umalqura"],value:l.hijriRule,onChange:m=>u({hijriRule:m}),labels:{local:"Local moon",umalqura:"Umm al-Qura"}})}),c.jsx(Pa,{label:"Move the dates",hint:"In days, if your area announced a different one",children:c.jsx(Qa,{options:["-3","-2","-1","0","1","2","3"],value:String(l.hijriAdjustment),onChange:m=>u({hijriAdjustment:Number(m)}),labels:{"-3":"-3","-2":"-2","-1":"-1",0:"0",1:"+1",2:"+2",3:"+3"}})})]}),r==="panchang"&&c.jsxs(c.Fragment,{children:[c.jsx(Pa,{label:"A month ends at",hint:l.monthSystem==="purnimanta"?"Purnimanta, used in the north":"Amanta, used in the south and west",children:c.jsx(Qa,{options:["purnimanta","amanta"],value:l.monthSystem,onChange:m=>u({monthSystem:m}),labels:{purnimanta:"Full moon",amanta:"New moon"}})}),c.jsx(Pa,{label:"Move the lunar day",hint:"If your printed panchang differs",children:c.jsx(Qa,{options:["-2","-1","0","1","2"],value:String(l.panchangAdjustment),onChange:m=>u({panchangAdjustment:Number(m)}),labels:{"-2":"-2","-1":"-1",0:"0",1:"+1",2:"+2"}})})]}),c.jsx(Pa,{label:"Month title",children:c.jsx(x3,{label:"Month title",value:d.headerFormat,onChange:m=>h(r,{headerFormat:m}),options:Q5,labels:W5[r]})}),!o&&c.jsxs(c.Fragment,{children:[c.jsx(Pa,{label:"Size of the dates",hint:"When this is the main calendar",children:c.jsx(Kc,{label:"Size of the dates",value:d.fontSize,onChange:m=>h(r,{fontSize:m}),min:16,max:64})}),c.jsx(Pa,{label:"Weight",children:c.jsx(Qa,{options:Rc,value:d.fontWeight,onChange:m=>h(r,{fontWeight:m}),labels:Uc})})]}),c.jsx(Pa,{label:"Colour",children:c.jsx(Li,{label:"Dates",value:d.textColor,onChange:m=>h(r,{textColor:m})})})]})}function e6(){const{settings:r,updateLocation:o}=ne(),[l,u]=w.useState(""),h=l.trim().length>=2?[u8(l)??[],r8(l)].flat():[],{name:d,latitude:m,longitude:g}=r.userLocation;return c.jsxs("div",{className:"settings-card",children:[c.jsx("p",{className:"form-label",children:d}),c.jsxs("p",{className:"form-hint",children:[o8(m,g),". Sun, moon, Hijri and Panchang are all worked out for here."]}),c.jsx("input",{className:"field mt-3",type:"search",value:l,onChange:p=>u(p.target.value),placeholder:"Find your city or town","aria-label":"Find your city or town"}),l.trim().length>=2&&h.length===0&&c.jsx("p",{className:"form-hint mt-3",children:"No place by that name. Try the nearest town, or type its latitude and longitude, such as 15.49, 73.83."}),h.length>0&&c.jsx("div",{className:"settings-list mt-3",children:h.map(p=>c.jsxs("button",{type:"button",onClick:()=>{o({name:p.name,latitude:p.latitude,longitude:p.longitude,timezone:p.timezone,timezoneOffset:p.timezoneOffset}),u("")},children:[c.jsx("span",{className:"flex-1",children:p.name}),c.jsx("small",{children:p.country})]},p.id))}),d!==El.name&&!l&&c.jsx("button",{type:"button",className:"plain-button !px-0",onClick:()=>o(El),children:"Back to New Delhi"}),c.jsx("p",{className:"form-hint mt-3",children:"2,500 Indian towns and the main cities of every country, all kept in the app. Indian places from GeoNames, CC BY 4.0."})]})}function t6(){const{settings:{pictureHeader:r},updatePictureHeader:o}=ne(),l=w.useRef(null),[u,h]=w.useState(""),d=m=>{const g=m.target.files?.[0];if(m.target.value="",!g)return;const p=new FileReader;p.onloadend=()=>h(p.result),p.readAsDataURL(g)};return c.jsxs("div",{className:"settings-card",children:[c.jsx(Hn,{checked:r.enabled,onChange:m=>o({enabled:m}),label:"Show a picture"}),r.enabled&&c.jsxs(c.Fragment,{children:[c.jsxs(Pa,{label:"Picture",children:[c.jsxs("div",{className:"flex gap-2",children:[c.jsx("button",{type:"button",className:"main-button",onClick:()=>l.current?.click(),children:r.imageData?"Change":"Choose"}),r.imageData&&c.jsx("button",{type:"button",className:"plain-button",onClick:()=>o({imageData:"",enabled:!1}),children:"Remove"})]}),c.jsx("input",{ref:l,type:"file",accept:"image/*",onChange:d,className:"hidden"})]}),c.jsx(Pa,{label:"Height",children:c.jsx(Qa,{options:["small","medium","large","xlarge"],value:r.height,onChange:m=>o({height:m}),labels:{small:"Small",medium:"Medium",large:"Large",xlarge:"Extra large"}})})]}),c.jsx(bf,{isOpen:u!=="",imageSource:u,aspectRatio:16/9,onCancel:()=>h(""),onComplete:m=>{o({imageData:m,enabled:!0}),h("")}})]})}const Pc=49,q7=72,n6=34,l6=108;function i6(r,o,l){const u=l?1/0:q7+14,h=Math.round(Math.min(l6,Math.max(n6,r-q7*o)));return{arc:h,week:Math.max(Pc,Math.min(u,Math.floor((r-h)/o)))}}function r6(){const{settings:r,setMain:o,setBeside:l}=ne();return c.jsx("div",{className:"calendar-switch no-print",role:"group","aria-label":"Calendars",children:Rl.map(u=>{const h=u===r.primaryCalendar,d=r.enabledCalendars.includes(u),m=nt[u];return c.jsxs("div",{className:`${u} ${h?"main":d?"on":""}`,children:[c.jsxs("button",{type:"button","aria-pressed":h,"aria-label":h?`${m} is the main calendar`:`Make ${m} the main calendar`,onClick:()=>o(u),children:[c.jsx("b",{children:m}),c.jsx("small",{children:h?"Main":d?"Alongside":"Hidden"})]}),!h&&c.jsx("button",{type:"button",role:"checkbox","aria-checked":d,"aria-label":`Show ${m} alongside`,onClick:()=>l(u,!d),children:c.jsx("i",{children:d&&c.jsx(La,{name:"tick",size:14})})})]},u)})})}function u6({date:r,onClose:o,onOpen:l,onAdd:u,onEdit:h}){const{settings:d}=ne(),{events:m}=Ut(),g=d.userLocation,p=d.primaryCalendar,y=[p,...d.enabledCalendars.filter(N=>N!==p)],b=w.useMemo(()=>fn(r,m,d),[r,m,d]),{sun:j,moon:M,moonTimes:T}=w.useMemo(()=>{const N=wu(r,g);return{sun:N,moonTimes:Qi(N.start,g),moon:$i(N.sunset??N.start+18*36e5)}},[r,g]),C=mn(b,y,d),H=r.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"}),P=w.useRef(null);return w.useEffect(()=>{const N=document.activeElement;P.current?.focus();const V=U=>{U.key==="Escape"&&o()};return window.addEventListener("keydown",V),()=>{window.removeEventListener("keydown",V),N?.focus?.({preventScroll:!0})}},[o]),c.jsx("div",{className:"modal-overlay day-card-overlay",onClick:o,children:c.jsxs("div",{ref:P,className:"day-card",role:"dialog","aria-modal":"true","aria-label":H,tabIndex:-1,onClick:N=>N.stopPropagation(),children:[c.jsxs("header",{className:"day-card-sky",children:[c.jsx("button",{type:"button",onClick:o,"aria-label":"Close",children:c.jsx(La,{name:"close",size:20})}),c.jsx("span",{className:"day-card-moon",children:c.jsx(Rt,{phase:M.phase,angle:M.angle,style:d.moonIconStyle==="emoji"?"emoji":"realistic",size:76,south:g.latitude<0})}),c.jsx("h3",{children:r.toLocaleDateString("en-US",{weekday:"long"})}),c.jsx("p",{className:"day-card-dates",children:y.map(N=>{const{language:V}=d[`${N}Settings`];return c.jsxs("span",{className:V,children:[Gn(b,N,V)," ",hn(b,N,V)]},N)})}),c.jsxs("small",{children:[M.name,", ",M.illumination,"% lit"]})]}),c.jsxs("div",{className:"day-card-body",children:[c.jsx(Qc,{sun:j,moon:M,moonTimes:T,settings:d}),(b.events.length>0||C.length>0)&&c.jsxs("ul",{className:"day-card-list",children:[b.events.map(N=>c.jsx("li",{children:c.jsxs("button",{type:"button",onClick:()=>h(N),style:{"--own":N.holiday?"var(--holiday)":N.color||"var(--gold-primary)"},children:[c.jsx("i",{}),c.jsxs("b",{children:[N.emoji&&`${N.emoji} `,N.title]}),N.holiday&&c.jsx("small",{children:"Holiday"}),c.jsx(La,{name:"next",size:16})]})},N.id)),C.map(N=>c.jsxs("li",{style:{"--own":`var(--${N.calendar})`},children:[c.jsx("i",{}),c.jsx("b",{children:N.name})]},N.name))]}),c.jsxs("div",{className:"day-card-do",children:[c.jsxs("button",{type:"button",className:"main-button",onClick:u,children:[c.jsx(La,{name:"add",size:18}),"Add event"]}),c.jsx("button",{type:"button",className:"day-card-full",onClick:l,children:"Full day"})]})]})]})})}const s6=new Set(["new","first-quarter","full","last-quarter"]);function o6({today:r,date:o,days:l,calendars:u,onOpen:h,onPick:d,onAdd:m,onEdit:g}){const{settings:p,updateSettings:y}=ne(),{events:b}=Ut(),j=p.userLocation,M=w.useMemo(()=>fn(o,b,p),[o,b,p]),{sun:T,moon:C,moonTimes:H}=w.useMemo(()=>{const D=wu(o,j);return{sun:D,moonTimes:Qi(D.start,j),moon:$i(D.sunset??D.start+18*36e5)}},[o,j]),{hijri:P,panchang:N}=M,V=u.includes("hijri")?Xc(M,p):null,U=mn(M,u,p),F=w.useMemo(()=>l.filter(D=>D.isCurrentMonth&&de(D.date)!==de(o)).flatMap(D=>[...mn(D,[p.primaryCalendar],p).map(W=>({date:D.date,name:W.name,mark:W.calendar,color:void 0})),...D.events.map(W=>({date:D.date,name:W.title,mark:"event",color:W.color||"var(--gold-primary)"}))]),[l,o,p]),z=w.useMemo(()=>l.filter(D=>D.isCurrentMonth).map(D=>({date:D.date,moon:Uu(D.date,j)})).filter(D=>s6.has(D.moon.phase)),[l,j]);return c.jsxs("section",{className:"glance","aria-label":"Chosen day",children:[c.jsx(Qa,{options:["day","trackers"],value:p.glance,onChange:D=>y({glance:D}),labels:{day:"Day",trackers:"My trackers"}}),p.glance==="trackers"?c.jsx(Mf,{today:r}):c.jsxs(c.Fragment,{children:[c.jsxs("button",{className:"glance-day",onClick:h,children:[c.jsx(Rt,{phase:C.phase,angle:C.angle,style:p.moonIconStyle,size:44,south:j.latitude<0}),c.jsxs("span",{className:"min-w-0 flex-1",children:[c.jsxs("strong",{children:[o.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"short"}),M.isToday&&c.jsx("span",{className:"today-pill",children:"Today"})]}),u.includes("hijri")&&c.jsxs("span",{className:"also hijri",children:[P.day," ",P.monthName," ",P.year]}),u.includes("panchang")&&c.jsxs("span",{className:"also panchang",children:[N.masa.isAdhik&&"Adhik ",N.masa.name," ",N.tithi.paksha==="shukla"?"Shukla":"Krishna"," ",N.tithi.name]}),c.jsxs("small",{children:[C.name,", ",C.illumination,"% lit"]})]}),c.jsxs("span",{className:"glance-more",children:["Full day ",c.jsx(La,{name:"next",size:16})]})]}),c.jsx(Qc,{sun:T,moon:C,moonTimes:H,settings:p}),V&&c.jsx("p",{className:`sighting ${V.band}`,children:Bu[V.band].long}),c.jsxs("div",{className:"glance-list",children:[U.map(D=>c.jsx("span",{className:`key-day big ${D.calendar}`,children:D.name},D.name)),M.events.map(D=>c.jsxs("button",{onClick:()=>g(D),className:`glance-event ${D.holiday?"holiday":""}`,style:{"--own":D.color||"var(--gold-primary)"},children:[D.emoji," ",D.title]},D.id)),c.jsxs("button",{onClick:m,className:"add-event big",children:[c.jsx(La,{name:"add",size:20}),"Add event on ",o.toLocaleDateString("en-US",{day:"numeric",month:"short"})]})]}),c.jsx("div",{className:"glance-moons",children:z.map(D=>c.jsxs("button",{onClick:()=>d(D.date),children:[c.jsx(Rt,{phase:D.moon.phase,angle:D.moon.angle,style:p.moonIconStyle,size:26,south:j.latitude<0}),c.jsx("span",{children:D.moon.name}),c.jsx("small",{children:D.date.toLocaleDateString("en-US",{day:"numeric",month:"short"})})]},de(D.date)))}),F.length>0&&c.jsxs("div",{className:"glance-ahead",children:[c.jsx("h4",{children:"Also this month"}),F.map(D=>c.jsxs("button",{onClick:()=>d(D.date),children:[c.jsx("i",{className:D.mark,style:{background:D.color}}),c.jsx("span",{className:"flex-1 truncate",children:D.name}),c.jsx("small",{children:D.date.toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short"})})]},`${de(D.date)}-${D.name}`))]}),u.length>1&&c.jsx("div",{className:"glance-line",children:c.jsx(gf,{day:M,settings:p,basis:p,calendars:u})})]})]})}const V7={month:"Month",day:"Day",events:"Events",settings:"Settings"};function c6(){const{settings:r,updateSettings:o}=ne(),l=mf(),{days:u,basis:h,first:d,last:m,go:g,jump:p,hasToday:y,today:b}=l,[j,M]=w.useState("month"),[T,C]=w.useState(null),[H,P]=w.useState(b),[N,V]=w.useState(!1),[U,F]=w.useState(null),[z,D]=w.useState(0),[W,I]=w.useState(null),ya=r.primaryCalendar,pa=r[`${ya}Settings`],J=r.enabledCalendars.filter(Z=>Z!==ya),ea=qi({first:d,last:m},ya,pa.language,pa.headerFormat,h),Ca=u.filter(Z=>Z.isCurrentMonth),xa=Ca.find(Z=>la(Z.date)===la(H))??Ca.find(Z=>Z.isToday)??Ca[0],ra=u.indexOf(xa),L=Math.floor(ra/7),Q=ra%7,na=Array.from({length:u.length/7},(Z,ha)=>u.slice(ha*7,ha*7+7)),oa=r.monthView==="week",da=na.map(Z=>J.flatMap(ha=>Z.flatMap((Ba,ye)=>Wi(Ba,ha,r)?[{calendar:ha,column:ye,name:hn(Ba,ha,r[`${ha}Settings`].language)}]:[]))),A=da.map(Z=>Z.length>1&&Math.abs(Z[0].column-Z[1].column)<3?2:Math.min(1,Z.length)),O=A.slice(0,L+1).reduce((Z,ha)=>Z+ha,0),X=!oa&&r.cellShape==="tall",R=w.useRef(null),[$,sa]=w.useState({week:66,arc:60}),[fa,Ja]=w.useState(!1),Da=A.reduce((Z,ha)=>Z+ha,0)*17;w.useLayoutEffect(()=>{const Z=R.current;if(!Z)return;const ha=()=>{const ye=Fe=>Z.querySelector(Fe)?.offsetHeight??0,Lu=ye("header")-ye(".sky-arc")+ye(".track-names")+(X?ye(".planned")+12:0)+Da+10;Ja(Z.clientHeight<413+55*na.length);const Jl=i6(Z.clientHeight-Lu,na.length,X);sa(Fe=>Fe.week===Jl.week&&Fe.arc===Jl.arc?Fe:Jl)};ha();const Ba=new ResizeObserver(ha);return[Z,...Z.querySelectorAll("header, .planned")].forEach(ye=>Ba.observe(ye)),()=>Ba.disconnect()},[X,Da,na.length]);const be=X&&$.week>=58+21*J.length+(ya==="panchang"?16:0)?"tall":"square",ee=w.useCallback(Z=>{P(Z),(la(Z)<la(d)||la(Z)>la(m))&&p(Z)},[d,m,p]),We=Z=>{ee(Z),M("day")},Hl=()=>{ee(new Date),D(Z=>Z+1)},$e=Z=>oa?ee(va(xa.date,7*Z)):g(Z),Yn=w.useRef(0);w.useEffect(()=>{Yn.current=la(xa.date)},[xa]);const Ll=w.useCallback(Z=>{X||la(Z)===Yn.current?(ee(Z),M("day")):ee(Z)},[ee,X]),Gu=w.useCallback(Z=>{L5(),F(Z)},[]),Fi=w.useCallback(()=>F(null),[]),ht=[...xa.events.map(Z=>({name:`${Z.emoji?`${Z.emoji} `:""}${Z.title}`,color:Z.holiday?"var(--holiday)":Z.color||"var(--gold-primary)"})),...mn(xa,[ya,...J],r).map(Z=>({name:Z.name,color:`var(--${Z.calendar})`}))],dt=w.useRef(null),Jn=Z=>({onTouchStart:ha=>{dt.current={x:ha.touches[0].clientX,y:ha.touches[0].clientY}},onTouchEnd:ha=>{if(!dt.current)return;const Ba=ha.changedTouches[0].clientX-dt.current.x,ye=ha.changedTouches[0].clientY-dt.current.y;dt.current=null,Math.abs(Ba)>56&&Math.abs(Ba)>Math.abs(ye)*1.8&&Z(Ba<0?1:-1)}});w.useEffect(()=>{const Z=window;return Z.__closeTopLayer=()=>{const ha=document.querySelector("[data-back]");if(W)I(null);else if(U)F(null);else if(N)V(!1);else if(ha)ha.click();else if(j==="settings"&&T)C(null);else if(j!=="month")M("month");else return!1;return!0},()=>{delete Z.__closeTopLayer}},[W,U,N,T,j]);const[_l,Hu]=w.useState(!1),fe=w.useRef(null),Yl=w.useCallback(Z=>{if(!Z)return;const ha=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--status-bar"))||0,Ba=Z.querySelector(".sky-air");Hu(Z.scrollTop>(Ba?Ba.clientHeight-ha:4))},[]);w.useEffect(()=>{const Z=requestAnimationFrame(()=>Yl(fe.current?.querySelector(j==="month"?".month-page":".phone-page")));return()=>cancelAnimationFrame(Z)},[Yl,j,T]),w.useEffect(()=>Nf(r.theme==="light"&&(_l||j!=="month"&&j!=="day")),[j,r.theme,_l]);const Ii=la(H)===la(b);return c.jsxs("div",{className:"phone-app",children:[c.jsxs("div",{ref:fe,className:"phone-stage",onScrollCapture:Z=>{const ha=Z.target;ha.matches(".month-page, .phone-page")&&Yl(ha)},children:[c.jsx("div",{className:`under-clock ${_l?"on":""}`,"aria-hidden":"true"}),c.jsxs("div",{ref:R,className:`month-page ${X?"roomy":""} ${fa&&!oa?"tight":""}`,inert:j!=="month",children:[c.jsxs("header",{children:[c.jsx(Ec,{date:xa.date,settings:r,arc:oa?96:$.arc,children:c.jsxs("div",{className:"sky-bar",children:[c.jsx("div",{className:`view-switch ${oa?"":"second"}`,role:"radiogroup","aria-label":"Show",children:["week","month"].map(Z=>c.jsx("button",{type:"button",role:"radio","aria-checked":r.monthView===Z,onClick:()=>{P(xa.date),o({monthView:Z})},children:Z==="week"?"Week":"Month"},Z))}),c.jsx("button",{type:"button",onClick:Hl,className:`today-button ${y?"here":""}`,children:"Today"}),c.jsx(Vi,{})]})},z),c.jsx(r6,{}),c.jsxs("div",{className:"month-line",children:[c.jsx("button",{type:"button",onClick:()=>$e(-1),"aria-label":oa?"Previous week":"Previous month",children:c.jsx(La,{name:"back",size:20})}),c.jsxs("button",{type:"button",onClick:()=>V(!0),className:pa.language,"aria-label":`${ea.months} ${ea.year}, choose a month`,children:[ea.months," ",ea.year]}),c.jsx("button",{type:"button",onClick:()=>$e(1),"aria-label":oa?"Next week":"Next month",children:c.jsx(La,{name:"next",size:20})})]}),J.length>0&&c.jsx("p",{className:"month-spans",children:J.map(Z=>{const ha=r[`${Z}Settings`],Ba=qi({first:d,last:m},Z,ha.language,ha.headerFormat,h);return c.jsxs("span",{className:`${Z} ${ha.language}`,children:[Ba.months," ",Ba.year]},Z)})})]}),c.jsxs("main",{className:"track",id:"calendar-export-root","data-export-name":de(d).slice(0,7),style:{"--fit":`${$.week}px`},...Jn($e),children:[c.jsxs("h2",{className:`export-title ${pa.language}`,children:[ea.months," ",ea.year]}),c.jsx("div",{className:"track-names",children:df(r.firstDayOfWeek).map(Z=>c.jsx("span",{children:W7.english.short[Z]},Z))}),c.jsxs("div",{className:`track-days ${oa?"week":be} ${oa||$.week>=Pc+12?"":$.week<Pc+8?"snug least":"snug"}`,children:[c.jsx("i",{className:"puck","aria-hidden":!0,style:{transform:`translate(${Q*100}%, calc(${oa?0:L*100}% + ${(oa?A[L]:O)*17}px))`}}),c.jsxs("div",{className:`track-weeks ${l.direction>0?"from-right":"from-left"}`,children:[c.jsx(of,{days:u,others:J,basis:h,firsts:h6}),na.map((Z,ha)=>c.jsxs("div",{style:{"--caps":A[ha]},className:`track-week ${oa&&ha!==L?"folded":""}`,inert:oa&&ha!==L,children:[da[ha].map((Ba,ye)=>c.jsx("span",{className:`opening ${Ba.calendar} ${r[`${Ba.calendar}Settings`].language} ${Ba.column>3?"left":""}`,style:{"--at":Ba.column,top:A[ha]===2?ye*17:0},children:Ba.name},Ba.calendar+Ba.column)),Z.map(Ba=>c.jsx(g6,{day:Ba,settings:r,others:J,onSelect:Ll,onHold:Gu,chosen:Ba===xa},de(Ba.date)))]},de(Z[0].date)))]},d.getTime())]})]}),c.jsxs("div",{className:"planned",children:[c.jsxs("button",{type:"button",className:"planned-text",onClick:()=>We(xa.date),children:[ht.length>0&&c.jsx("i",{style:{background:ht[0].color}}),c.jsx("span",{children:ht[0]?.name??"Nothing planned"}),ht.length>1&&c.jsxs("small",{children:["+",ht.length-1," more"]})]}),c.jsxs("button",{type:"button",className:"planned-add","aria-label":`Add an event on ${xa.date.toLocaleDateString("en-US",{day:"numeric",month:"long"})}`,onClick:()=>{P(xa.date),I("new")},children:[c.jsx(La,{name:"add",size:18}),"Add event"]})]}),!X&&c.jsx(o6,{date:xa.date,days:u,calendars:r.enabledCalendars,today:b,onOpen:()=>We(xa.date),onPick:ee,onAdd:()=>{P(xa.date),I("new")},onEdit:I})]}),j!=="month"&&c.jsxs("div",{className:"phone-page",children:[j==="day"&&c.jsxs("div",{...Jn(Z=>ee(va(H,Z))),className:"day-page min-h-full",children:[c.jsx(Ec,{date:H,settings:r,children:c.jsxs("div",{className:"sky-bar",children:[c.jsx("button",{type:"button",onClick:Hl,className:`today-button ${Ii?"here":""}`,children:"Today"}),c.jsx("button",{type:"button",onClick:()=>ee(va(H,-1)),"aria-label":"Previous day",className:"round",children:c.jsx(La,{name:"back"})}),c.jsx("button",{type:"button",onClick:()=>ee(va(H,1)),"aria-label":"Next day",className:"round",children:c.jsx(La,{name:"next"})}),c.jsx(Vi,{})]})},z),c.jsx(yf,{date:H,onAddEvent:()=>I("new"),onEditEvent:I})]}),j==="events"&&c.jsx(Sf,{phone:!0,today:b,onDay:We,onAdd:()=>I("new"),onEdit:I,onHolidays:()=>{C("holidays"),M("settings")}}),j==="settings"&&c.jsx(Tf,{phone:!0,page:T,onPage:C})]},j==="settings"?`settings-${T}`:j)]}),c.jsx("nav",{className:"tab-bar","aria-label":"Main",children:Object.keys(V7).map(Z=>c.jsxs("button",{type:"button","aria-current":j===Z?"page":void 0,onClick:()=>{C(null),Z==="day"&&j==="month"&&P(xa.date),M(Z)},children:[c.jsx("span",{children:c.jsx(La,{name:Z})}),V7[Z]]},Z))}),U&&c.jsx(u6,{date:U,onClose:Fi,onOpen:()=>{F(null),We(U)},onAdd:()=>{F(null),P(U),I("new")},onEdit:Z=>{F(null),P(U),I(Z)}}),N&&c.jsx(cf,{settings:r,basis:h,span:{first:d,last:m},onPick:p,onClose:()=>V(!1)}),c.jsx(jf,{isOpen:W!==null,onClose:()=>I(null),selectedDate:H,editEvent:W==="new"?null:W})]})}const h6=r=>[...r.querySelectorAll(".track-week")],d6=new Set(["new","first-quarter","full","last-quarter"]),f6=(r,o)=>o==="hindi"?r==="shukla"?"शु":"कृ":r==="shukla"?"S":"K";function m6(r,o){const l=w.useRef(null),u=w.useRef(!1),h=()=>{l.current&&clearTimeout(l.current.timer),l.current=null},d=()=>{h(),u.current||(u.current=!0,o())};return w.useEffect(()=>h,[]),{onPointerDown:m=>{h(),u.current=!1,m.button===0&&(l.current={x:m.clientX,y:m.clientY,timer:window.setTimeout(d,420)})},onPointerMove:m=>{l.current&&Math.hypot(m.clientX-l.current.x,m.clientY-l.current.y)>10&&h()},onPointerUp:h,onPointerCancel:h,onPointerLeave:h,onContextMenu:m=>{m.preventDefault(),d()},onClick:()=>{h(),u.current?u.current=!1:r()}}}const g6=w.memo(function({day:o,settings:l,others:u,onSelect:h,onHold:d,chosen:m}){const g=l.primaryCalendar,p=l[`${g}Settings`],y=l.userLocation,b=Uu(o.date,y),j=m6(()=>h(o.date),()=>d(o.date)),M=mn(o,[g,...u],l),T=o.events.filter(H=>H.holiday),C=T.length?"var(--holiday)":Pu(hf(o.dayOfWeek,l.weekdayColors)||p.textColor,l.theme)||void 0;return c.jsxs("button",{...j,"aria-current":o.isToday?"date":void 0,"aria-label":[o.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"}),...T.map(H=>H.title),...M.map(H=>H.name)].join(", "),className:`phone-day ${m?"chosen":""} ${o.isToday?"today":""} ${o.isCurrentMonth?"":"other-month"}`,children:[c.jsx("span",{className:`phone-moon ${d6.has(b.phase)?"main":""}`,children:c.jsx(Rt,{phase:b.phase,angle:b.angle,style:l.moonIconStyle,size:18,south:y.latitude<0})}),c.jsx("span",{className:`phone-main ${p.language}`,style:{color:C},children:Gn(o,g,p.language)}),g==="panchang"&&c.jsx("span",{className:"phone-half",children:Pn(o.panchang.tithi.paksha,p.language)}),c.jsx("span",{className:"phone-others",children:u.map(H=>{const P=l[`${H}Settings`],N=Wi(o,H,l);return c.jsxs("span",{className:`phone-other ${H} ${P.language} ${N?"opens":""}`,children:[Gn(o,H,P.language),H==="panchang"&&c.jsxs("small",{children:[" ",f6(o.panchang.tithi.paksha,P.language)]})]},H)})}),c.jsxs("span",{className:"phone-dots",children:[M.map(H=>c.jsx("i",{className:H.calendar},H.name)),o.events.slice(0,3).map(H=>c.jsx("i",{style:{background:H.color||"var(--gold-primary)"}},H.id))]})]})}),bc={day:"Day",events:"Events",settings:"Settings"};function p6(){const{settings:r,toggleTheme:o}=ne(),l=ff(),[u,h]=w.useState("day"),[d,m]=w.useState(null),[g,p]=w.useState(l),[y,b]=w.useState(null);w.useEffect(()=>Nf(r.theme==="light"),[r.theme]);const j=M=>{p(new Date(M)),h("day")};return c.jsxs("div",{className:"h-screen flex flex-col relative z-10",children:[c.jsxs("header",{className:"top-bar no-print",children:[c.jsx("h1",{children:"Celestial Calendar"}),c.jsx("nav",{"aria-label":"Panels",children:Object.keys(bc).map(M=>c.jsxs("button",{type:"button","aria-pressed":u===M,onClick:()=>{m(null),h(u===M&&!(M==="settings"&&d)?null:M)},children:[c.jsx(La,{name:M,size:18}),bc[M]]},M))}),c.jsx("button",{type:"button",className:"round",onClick:o,"aria-label":r.theme==="dark"?"Use the light theme":"Use the dark theme",children:c.jsx(La,{name:r.theme==="dark"?"light":"dark",size:20})})]}),c.jsxs("main",{className:"flex flex-1 min-h-0",children:[u&&c.jsxs("aside",{className:"side-panel no-print","aria-label":bc[u],children:[u==="day"&&c.jsx(yf,{date:g,onAddEvent:()=>b("new"),onEditEvent:b}),u==="events"&&c.jsx(Sf,{today:l,onDay:j,onAdd:()=>b("new"),onEdit:b,onHolidays:()=>{h("settings"),m("holidays")}}),u==="settings"&&c.jsx(Tf,{page:d,onPage:m})]}),c.jsxs("div",{className:"flex-1 min-w-0 overflow-y-auto p-5",children:[c.jsx("div",{className:"max-w-6xl mx-auto no-print wide-sky",children:c.jsx(Ec,{date:g,settings:r,short:!0})}),c.jsx("div",{className:"max-w-6xl mx-auto",id:"calendar-export-root",children:c.jsx(H3,{onDaySelect:j,selectedDate:g,onCalendars:()=>{h("settings"),m("calendars")}})})]})]}),c.jsx(jf,{isOpen:y!==null,onClose:()=>b(null),selectedDate:g,editEvent:y==="new"?null:y})]})}function y6(){const r="(max-width: 1023px)",[o,l]=w.useState(()=>window.matchMedia(r).matches);return w.useEffect(()=>{const u=window.matchMedia(r),h=d=>l(d.matches);return u.addEventListener("change",h),()=>u.removeEventListener("change",h)},[]),o}function v6(){return y6()?c.jsx(c6,{}):c.jsx(p6,{})}function b6(){return c.jsx(g8,{children:c.jsx(y8,{children:c.jsx(v6,{})})})}I0.createRoot(document.getElementById("root")).render(c.jsx(w.StrictMode,{children:c.jsx(b6,{})}));export{xf as _,j6 as c,Y0 as g};
