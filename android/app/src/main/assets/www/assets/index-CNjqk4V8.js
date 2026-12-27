(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))s(h);new MutationObserver(h=>{for(const d of h)if(d.type==="childList")for(const f of d.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&s(f)}).observe(document,{childList:!0,subtree:!0});function i(h){const d={};return h.integrity&&(d.integrity=h.integrity),h.referrerPolicy&&(d.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?d.credentials="include":h.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function s(h){if(h.ep)return;h.ep=!0;const d=i(h);fetch(h.href,d)}})();function e3(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Oc={exports:{}},hr={};var O2;function t3(){if(O2)return hr;O2=1;var n=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function i(s,h,d){var f=null;if(d!==void 0&&(f=""+d),h.key!==void 0&&(f=""+h.key),"key"in h){d={};for(var g in h)g!=="key"&&(d[g]=h[g])}else d=h;return h=d.ref,{$$typeof:n,type:s,key:f,ref:h!==void 0?h:null,props:d}}return hr.Fragment=r,hr.jsx=i,hr.jsxs=i,hr}var G2;function n3(){return G2||(G2=1,Oc.exports=t3()),Oc.exports}var o=n3(),Gc={exports:{}},Sa={};var H2;function l3(){if(H2)return Sa;H2=1;var n=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),d=Symbol.for("react.consumer"),f=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),A=Symbol.for("react.activity"),j=Symbol.iterator;function M(x){return x===null||typeof x!="object"?null:(x=j&&x[j]||x["@@iterator"],typeof x=="function"?x:null)}var N={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,C={};function S(x,Q,aa){this.props=x,this.context=Q,this.refs=C,this.updater=aa||N}S.prototype.isReactComponent={},S.prototype.setState=function(x,Q){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,Q,"setState")},S.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function L(){}L.prototype=S.prototype;function k(x,Q,aa){this.props=x,this.context=Q,this.refs=C,this.updater=aa||N}var F=k.prototype=new L;F.constructor=k,E(F,S.prototype),F.isPureReactComponent=!0;var z=Array.isArray;function G(){}var V={H:null,A:null,T:null,S:null},X=Object.prototype.hasOwnProperty;function I(x,Q,aa){var ta=aa.ref;return{$$typeof:n,type:x,key:Q,ref:ta!==void 0?ta:null,props:aa}}function la(x,Q){return I(x.type,Q,x.props)}function O(x){return typeof x=="object"&&x!==null&&x.$$typeof===n}function ea(x){var Q={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(aa){return Q[aa]})}var ba=/\/+/g;function ja(x,Q){return typeof x=="object"&&x!==null&&x.key!=null?ea(""+x.key):Q.toString(36)}function ca(x){switch(x.status){case"fulfilled":return x.value;case"rejected":throw x.reason;default:switch(typeof x.status=="string"?x.then(G,G):(x.status="pending",x.then(function(Q){x.status==="pending"&&(x.status="fulfilled",x.value=Q)},function(Q){x.status==="pending"&&(x.status="rejected",x.reason=Q)})),x.status){case"fulfilled":return x.value;case"rejected":throw x.reason}}throw x}function R(x,Q,aa,ta,ma){var ua=typeof x;(ua==="undefined"||ua==="boolean")&&(x=null);var xa=!1;if(x===null)xa=!0;else switch(ua){case"bigint":case"string":case"number":xa=!0;break;case"object":switch(x.$$typeof){case n:case r:xa=!0;break;case v:return xa=x._init,R(xa(x._payload),Q,aa,ta,ma)}}if(xa)return ma=ma(x),xa=ta===""?"."+ja(x,0):ta,z(ma)?(aa="",xa!=null&&(aa=xa.replace(ba,"$&/")+"/"),R(ma,Q,aa,"",function(ne){return ne})):ma!=null&&(O(ma)&&(ma=la(ma,aa+(ma.key==null||x&&x.key===ma.key?"":(""+ma.key).replace(ba,"$&/")+"/")+xa)),Q.push(ma)),1;xa=0;var ya=ta===""?".":ta+":";if(z(x))for(var Ma=0;Ma<x.length;Ma++)ta=x[Ma],ua=ya+ja(ta,Ma),xa+=R(ta,Q,aa,ua,ma);else if(Ma=M(x),typeof Ma=="function")for(x=Ma.call(x),Ma=0;!(ta=x.next()).done;)ta=ta.value,ua=ya+ja(ta,Ma++),xa+=R(ta,Q,aa,ua,ma);else if(ua==="object"){if(typeof x.then=="function")return R(ca(x),Q,aa,ta,ma);throw Q=String(x),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return xa}function $(x,Q,aa){if(x==null)return x;var ta=[],ma=0;return R(x,ta,"","",function(ua){return Q.call(aa,ua,ma++)}),ta}function ia(x){if(x._status===-1){var Q=x._result;Q=Q(),Q.then(function(aa){(x._status===0||x._status===-1)&&(x._status=1,x._result=aa)},function(aa){(x._status===0||x._status===-1)&&(x._status=2,x._result=aa)}),x._status===-1&&(x._status=0,x._result=Q)}if(x._status===1)return x._result.default;throw x._result}var ha=typeof reportError=="function"?reportError:function(x){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof x=="object"&&x!==null&&typeof x.message=="string"?String(x.message):String(x),error:x});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",x);return}console.error(x)},fa={map:$,forEach:function(x,Q,aa){$(x,function(){Q.apply(this,arguments)},aa)},count:function(x){var Q=0;return $(x,function(){Q++}),Q},toArray:function(x){return $(x,function(Q){return Q})||[]},only:function(x){if(!O(x))throw Error("React.Children.only expected to receive a single React element child.");return x}};return Sa.Activity=A,Sa.Children=fa,Sa.Component=S,Sa.Fragment=i,Sa.Profiler=h,Sa.PureComponent=k,Sa.StrictMode=s,Sa.Suspense=m,Sa.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=V,Sa.__COMPILER_RUNTIME={__proto__:null,c:function(x){return V.H.useMemoCache(x)}},Sa.cache=function(x){return function(){return x.apply(null,arguments)}},Sa.cacheSignal=function(){return null},Sa.cloneElement=function(x,Q,aa){if(x==null)throw Error("The argument must be a React element, but you passed "+x+".");var ta=E({},x.props),ma=x.key;if(Q!=null)for(ua in Q.key!==void 0&&(ma=""+Q.key),Q)!X.call(Q,ua)||ua==="key"||ua==="__self"||ua==="__source"||ua==="ref"&&Q.ref===void 0||(ta[ua]=Q[ua]);var ua=arguments.length-2;if(ua===1)ta.children=aa;else if(1<ua){for(var xa=Array(ua),ya=0;ya<ua;ya++)xa[ya]=arguments[ya+2];ta.children=xa}return I(x.type,ma,ta)},Sa.createContext=function(x){return x={$$typeof:f,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null},x.Provider=x,x.Consumer={$$typeof:d,_context:x},x},Sa.createElement=function(x,Q,aa){var ta,ma={},ua=null;if(Q!=null)for(ta in Q.key!==void 0&&(ua=""+Q.key),Q)X.call(Q,ta)&&ta!=="key"&&ta!=="__self"&&ta!=="__source"&&(ma[ta]=Q[ta]);var xa=arguments.length-2;if(xa===1)ma.children=aa;else if(1<xa){for(var ya=Array(xa),Ma=0;Ma<xa;Ma++)ya[Ma]=arguments[Ma+2];ma.children=ya}if(x&&x.defaultProps)for(ta in xa=x.defaultProps,xa)ma[ta]===void 0&&(ma[ta]=xa[ta]);return I(x,ua,ma)},Sa.createRef=function(){return{current:null}},Sa.forwardRef=function(x){return{$$typeof:g,render:x}},Sa.isValidElement=O,Sa.lazy=function(x){return{$$typeof:v,_payload:{_status:-1,_result:x},_init:ia}},Sa.memo=function(x,Q){return{$$typeof:p,type:x,compare:Q===void 0?null:Q}},Sa.startTransition=function(x){var Q=V.T,aa={};V.T=aa;try{var ta=x(),ma=V.S;ma!==null&&ma(aa,ta),typeof ta=="object"&&ta!==null&&typeof ta.then=="function"&&ta.then(G,ha)}catch(ua){ha(ua)}finally{Q!==null&&aa.types!==null&&(Q.types=aa.types),V.T=Q}},Sa.unstable_useCacheRefresh=function(){return V.H.useCacheRefresh()},Sa.use=function(x){return V.H.use(x)},Sa.useActionState=function(x,Q,aa){return V.H.useActionState(x,Q,aa)},Sa.useCallback=function(x,Q){return V.H.useCallback(x,Q)},Sa.useContext=function(x){return V.H.useContext(x)},Sa.useDebugValue=function(){},Sa.useDeferredValue=function(x,Q){return V.H.useDeferredValue(x,Q)},Sa.useEffect=function(x,Q){return V.H.useEffect(x,Q)},Sa.useEffectEvent=function(x){return V.H.useEffectEvent(x)},Sa.useId=function(){return V.H.useId()},Sa.useImperativeHandle=function(x,Q,aa){return V.H.useImperativeHandle(x,Q,aa)},Sa.useInsertionEffect=function(x,Q){return V.H.useInsertionEffect(x,Q)},Sa.useLayoutEffect=function(x,Q){return V.H.useLayoutEffect(x,Q)},Sa.useMemo=function(x,Q){return V.H.useMemo(x,Q)},Sa.useOptimistic=function(x,Q){return V.H.useOptimistic(x,Q)},Sa.useReducer=function(x,Q,aa){return V.H.useReducer(x,Q,aa)},Sa.useRef=function(x){return V.H.useRef(x)},Sa.useState=function(x){return V.H.useState(x)},Sa.useSyncExternalStore=function(x,Q,aa){return V.H.useSyncExternalStore(x,Q,aa)},Sa.useTransition=function(){return V.H.useTransition()},Sa.version="19.2.3",Sa}var L2;function Nh(){return L2||(L2=1,Gc.exports=l3()),Gc.exports}var B=Nh(),Hc={exports:{}},dr={},Lc={exports:{}},Qc={};var Q2;function i3(){return Q2||(Q2=1,(function(n){function r(R,$){var ia=R.length;R.push($);a:for(;0<ia;){var ha=ia-1>>>1,fa=R[ha];if(0<h(fa,$))R[ha]=$,R[ia]=fa,ia=ha;else break a}}function i(R){return R.length===0?null:R[0]}function s(R){if(R.length===0)return null;var $=R[0],ia=R.pop();if(ia!==$){R[0]=ia;a:for(var ha=0,fa=R.length,x=fa>>>1;ha<x;){var Q=2*(ha+1)-1,aa=R[Q],ta=Q+1,ma=R[ta];if(0>h(aa,ia))ta<fa&&0>h(ma,aa)?(R[ha]=ma,R[ta]=ia,ha=ta):(R[ha]=aa,R[Q]=ia,ha=Q);else if(ta<fa&&0>h(ma,ia))R[ha]=ma,R[ta]=ia,ha=ta;else break a}}return $}function h(R,$){var ia=R.sortIndex-$.sortIndex;return ia!==0?ia:R.id-$.id}if(n.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var d=performance;n.unstable_now=function(){return d.now()}}else{var f=Date,g=f.now();n.unstable_now=function(){return f.now()-g}}var m=[],p=[],v=1,A=null,j=3,M=!1,N=!1,E=!1,C=!1,S=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,k=typeof setImmediate<"u"?setImmediate:null;function F(R){for(var $=i(p);$!==null;){if($.callback===null)s(p);else if($.startTime<=R)s(p),$.sortIndex=$.expirationTime,r(m,$);else break;$=i(p)}}function z(R){if(E=!1,F(R),!N)if(i(m)!==null)N=!0,G||(G=!0,ea());else{var $=i(p);$!==null&&ca(z,$.startTime-R)}}var G=!1,V=-1,X=5,I=-1;function la(){return C?!0:!(n.unstable_now()-I<X)}function O(){if(C=!1,G){var R=n.unstable_now();I=R;var $=!0;try{a:{N=!1,E&&(E=!1,L(V),V=-1),M=!0;var ia=j;try{e:{for(F(R),A=i(m);A!==null&&!(A.expirationTime>R&&la());){var ha=A.callback;if(typeof ha=="function"){A.callback=null,j=A.priorityLevel;var fa=ha(A.expirationTime<=R);if(R=n.unstable_now(),typeof fa=="function"){A.callback=fa,F(R),$=!0;break e}A===i(m)&&s(m),F(R)}else s(m);A=i(m)}if(A!==null)$=!0;else{var x=i(p);x!==null&&ca(z,x.startTime-R),$=!1}}break a}finally{A=null,j=ia,M=!1}$=void 0}}finally{$?ea():G=!1}}}var ea;if(typeof k=="function")ea=function(){k(O)};else if(typeof MessageChannel<"u"){var ba=new MessageChannel,ja=ba.port2;ba.port1.onmessage=O,ea=function(){ja.postMessage(null)}}else ea=function(){S(O,0)};function ca(R,$){V=S(function(){R(n.unstable_now())},$)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(R){R.callback=null},n.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<R?Math.floor(1e3/R):5},n.unstable_getCurrentPriorityLevel=function(){return j},n.unstable_next=function(R){switch(j){case 1:case 2:case 3:var $=3;break;default:$=j}var ia=j;j=$;try{return R()}finally{j=ia}},n.unstable_requestPaint=function(){C=!0},n.unstable_runWithPriority=function(R,$){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var ia=j;j=R;try{return $()}finally{j=ia}},n.unstable_scheduleCallback=function(R,$,ia){var ha=n.unstable_now();switch(typeof ia=="object"&&ia!==null?(ia=ia.delay,ia=typeof ia=="number"&&0<ia?ha+ia:ha):ia=ha,R){case 1:var fa=-1;break;case 2:fa=250;break;case 5:fa=1073741823;break;case 4:fa=1e4;break;default:fa=5e3}return fa=ia+fa,R={id:v++,callback:$,priorityLevel:R,startTime:ia,expirationTime:fa,sortIndex:-1},ia>ha?(R.sortIndex=ia,r(p,R),i(m)===null&&R===i(p)&&(E?(L(V),V=-1):E=!0,ca(z,ia-ha))):(R.sortIndex=fa,r(m,R),N||M||(N=!0,G||(G=!0,ea()))),R},n.unstable_shouldYield=la,n.unstable_wrapCallback=function(R){var $=j;return function(){var ia=j;j=$;try{return R.apply(this,arguments)}finally{j=ia}}}})(Qc)),Qc}var Y2;function r3(){return Y2||(Y2=1,Lc.exports=i3()),Lc.exports}var Yc={exports:{}},ke={};var J2;function s3(){if(J2)return ke;J2=1;var n=Nh();function r(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(r(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},h=Symbol.for("react.portal");function d(m,p,v){var A=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:h,key:A==null?null:""+A,children:m,containerInfo:p,implementation:v}}var f=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return ke.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,ke.createPortal=function(m,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(r(299));return d(m,p,null,v)},ke.flushSync=function(m){var p=f.T,v=s.p;try{if(f.T=null,s.p=2,m)return m()}finally{f.T=p,s.p=v,s.d.f()}},ke.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(m,p))},ke.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},ke.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var v=p.as,A=g(v,p.crossOrigin),j=typeof p.integrity=="string"?p.integrity:void 0,M=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?s.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:A,integrity:j,fetchPriority:M}):v==="script"&&s.d.X(m,{crossOrigin:A,integrity:j,fetchPriority:M,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},ke.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=g(p.as,p.crossOrigin);s.d.M(m,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&s.d.M(m)},ke.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,A=g(v,p.crossOrigin);s.d.L(m,v,{crossOrigin:A,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},ke.preloadModule=function(m,p){if(typeof m=="string")if(p){var v=g(p.as,p.crossOrigin);s.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else s.d.m(m)},ke.requestFormReset=function(m){s.d.r(m)},ke.unstable_batchedUpdates=function(m,p){return m(p)},ke.useFormState=function(m,p,v){return f.H.useFormState(m,p,v)},ke.useFormStatus=function(){return f.H.useHostTransitionStatus()},ke.version="19.2.3",ke}var q2;function u3(){if(q2)return Yc.exports;q2=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(r){console.error(r)}}return n(),Yc.exports=s3(),Yc.exports}var V2;function o3(){if(V2)return dr;V2=1;var n=r3(),r=Nh(),i=u3();function s(a){var e="https://react.dev/errors/"+a;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+a+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(a){return!(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)}function d(a){var e=a,t=a;if(a.alternate)for(;e.return;)e=e.return;else{a=e;do e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;while(a)}return e.tag===3?t:null}function f(a){if(a.tag===13){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function g(a){if(a.tag===31){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function m(a){if(d(a)!==a)throw Error(s(188))}function p(a){var e=a.alternate;if(!e){if(e=d(a),e===null)throw Error(s(188));return e!==a?null:a}for(var t=a,l=e;;){var u=t.return;if(u===null)break;var c=u.alternate;if(c===null){if(l=u.return,l!==null){t=l;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===t)return m(u),a;if(c===l)return m(u),e;c=c.sibling}throw Error(s(188))}if(t.return!==l.return)t=u,l=c;else{for(var y=!1,b=u.child;b;){if(b===t){y=!0,t=u,l=c;break}if(b===l){y=!0,l=u,t=c;break}b=b.sibling}if(!y){for(b=c.child;b;){if(b===t){y=!0,t=c,l=u;break}if(b===l){y=!0,l=c,t=u;break}b=b.sibling}if(!y)throw Error(s(189))}}if(t.alternate!==l)throw Error(s(190))}if(t.tag!==3)throw Error(s(188));return t.stateNode.current===t?a:e}function v(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a;for(a=a.child;a!==null;){if(e=v(a),e!==null)return e;a=a.sibling}return null}var A=Object.assign,j=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),N=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),C=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),L=Symbol.for("react.consumer"),k=Symbol.for("react.context"),F=Symbol.for("react.forward_ref"),z=Symbol.for("react.suspense"),G=Symbol.for("react.suspense_list"),V=Symbol.for("react.memo"),X=Symbol.for("react.lazy"),I=Symbol.for("react.activity"),la=Symbol.for("react.memo_cache_sentinel"),O=Symbol.iterator;function ea(a){return a===null||typeof a!="object"?null:(a=O&&a[O]||a["@@iterator"],typeof a=="function"?a:null)}var ba=Symbol.for("react.client.reference");function ja(a){if(a==null)return null;if(typeof a=="function")return a.$$typeof===ba?null:a.displayName||a.name||null;if(typeof a=="string")return a;switch(a){case E:return"Fragment";case S:return"Profiler";case C:return"StrictMode";case z:return"Suspense";case G:return"SuspenseList";case I:return"Activity"}if(typeof a=="object")switch(a.$$typeof){case N:return"Portal";case k:return a.displayName||"Context";case L:return(a._context.displayName||"Context")+".Consumer";case F:var e=a.render;return a=a.displayName,a||(a=e.displayName||e.name||"",a=a!==""?"ForwardRef("+a+")":"ForwardRef"),a;case V:return e=a.displayName||null,e!==null?e:ja(a.type)||"Memo";case X:e=a._payload,a=a._init;try{return ja(a(e))}catch{}}return null}var ca=Array.isArray,R=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ia={pending:!1,data:null,method:null,action:null},ha=[],fa=-1;function x(a){return{current:a}}function Q(a){0>fa||(a.current=ha[fa],ha[fa]=null,fa--)}function aa(a,e){fa++,ha[fa]=a.current,a.current=e}var ta=x(null),ma=x(null),ua=x(null),xa=x(null);function ya(a,e){switch(aa(ua,e),aa(ma,a),aa(ta,null),e.nodeType){case 9:case 11:a=(a=e.documentElement)&&(a=a.namespaceURI)?s2(a):0;break;default:if(a=e.tagName,e=e.namespaceURI)e=s2(e),a=u2(e,a);else switch(a){case"svg":a=1;break;case"math":a=2;break;default:a=0}}Q(ta),aa(ta,a)}function Ma(){Q(ta),Q(ma),Q(ua)}function ne(a){a.memoizedState!==null&&aa(xa,a);var e=ta.current,t=u2(e,a.type);e!==t&&(aa(ma,a),aa(ta,t))}function Ge(a){ma.current===a&&(Q(ta),Q(ma)),xa.current===a&&(Q(xa),sr._currentValue=ia)}var He,Z;function oa(a){if(He===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);He=e&&e[1]||"",Z=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+He+a+Z}var La=!1;function W(a,e){if(!a||La)return"";La=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var q=function(){throw Error()};if(Object.defineProperty(q.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(q,[])}catch(H){var U=H}Reflect.construct(a,[],q)}else{try{q.call()}catch(H){U=H}a.call(q.prototype)}}else{try{throw Error()}catch(H){U=H}(q=a())&&typeof q.catch=="function"&&q.catch(function(){})}}catch(H){if(H&&U&&typeof H.stack=="string")return[H.stack,U.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=l.DetermineComponentFrameRoot(),y=c[0],b=c[1];if(y&&b){var w=y.split(`
`),P=b.split(`
`);for(u=l=0;l<w.length&&!w[l].includes("DetermineComponentFrameRoot");)l++;for(;u<P.length&&!P[u].includes("DetermineComponentFrameRoot");)u++;if(l===w.length||u===P.length)for(l=w.length-1,u=P.length-1;1<=l&&0<=u&&w[l]!==P[u];)u--;for(;1<=l&&0<=u;l--,u--)if(w[l]!==P[u]){if(l!==1||u!==1)do if(l--,u--,0>u||w[l]!==P[u]){var Y=`
`+w[l].replace(" at new "," at ");return a.displayName&&Y.includes("<anonymous>")&&(Y=Y.replace("<anonymous>",a.displayName)),Y}while(1<=l&&0<=u);break}}}finally{La=!1,Error.prepareStackTrace=t}return(t=a?a.displayName||a.name:"")?oa(t):""}function va(a,e){switch(a.tag){case 26:case 27:case 5:return oa(a.type);case 16:return oa("Lazy");case 13:return a.child!==e&&e!==null?oa("Suspense Fallback"):oa("Suspense");case 19:return oa("SuspenseList");case 0:case 15:return W(a.type,!1);case 11:return W(a.type.render,!1);case 1:return W(a.type,!0);case 31:return oa("Activity");default:return""}}function Ca(a){try{var e="",t=null;do e+=va(a,t),t=a,a=a.return;while(a);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Ta=Object.prototype.hasOwnProperty,Ka=n.unstable_scheduleCallback,Wa=n.unstable_cancelCallback,Kt=n.unstable_shouldYield,Te=n.unstable_requestPaint,le=n.unstable_now,Yn=n.unstable_getCurrentPriorityLevel,vi=n.unstable_ImmediatePriority,yl=n.unstable_UserBlockingPriority,vl=n.unstable_NormalPriority,Br=n.unstable_LowPriority,Al=n.unstable_IdlePriority,wu=n.log,_=n.unstable_setDisableYieldValue,ga=null,ka=null;function ie(a){if(typeof wu=="function"&&_(a),ka&&typeof ka.setStrictMode=="function")try{ka.setStrictMode(ga,a)}catch{}}var Be=Math.clz32?Math.clz32:L0,Ai=Math.log,Jn=Math.LN2;function L0(a){return a>>>=0,a===0?32:31-(Ai(a)/Jn|0)|0}var zr=256,Dr=262144,Er=4194304;function qn(a){var e=a&42;if(e!==0)return e;switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return a&261888;case 262144:case 524288:case 1048576:case 2097152:return a&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return a&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return a}}function Kr(a,e,t){var l=a.pendingLanes;if(l===0)return 0;var u=0,c=a.suspendedLanes,y=a.pingedLanes;a=a.warmLanes;var b=l&134217727;return b!==0?(l=b&~c,l!==0?u=qn(l):(y&=b,y!==0?u=qn(y):t||(t=b&~a,t!==0&&(u=qn(t))))):(b=l&~c,b!==0?u=qn(b):y!==0?u=qn(y):t||(t=l&~a,t!==0&&(u=qn(t)))),u===0?0:e!==0&&e!==u&&(e&c)===0&&(c=u&-u,t=e&-e,c>=t||c===32&&(t&4194048)!==0)?e:u}function bi(a,e){return(a.pendingLanes&~(a.suspendedLanes&~a.pingedLanes)&e)===0}function Q0(a,e){switch(a){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Qh(){var a=Er;return Er<<=1,(Er&62914560)===0&&(Er=4194304),a}function xu(a){for(var e=[],t=0;31>t;t++)e.push(a);return e}function ji(a,e){a.pendingLanes|=e,e!==268435456&&(a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0)}function Y0(a,e,t,l,u,c){var y=a.pendingLanes;a.pendingLanes=t,a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0,a.expiredLanes&=t,a.entangledLanes&=t,a.errorRecoveryDisabledLanes&=t,a.shellSuspendCounter=0;var b=a.entanglements,w=a.expirationTimes,P=a.hiddenUpdates;for(t=y&~t;0<t;){var Y=31-Be(t),q=1<<Y;b[Y]=0,w[Y]=-1;var U=P[Y];if(U!==null)for(P[Y]=null,Y=0;Y<U.length;Y++){var H=U[Y];H!==null&&(H.lane&=-536870913)}t&=~q}l!==0&&Yh(a,l,0),c!==0&&u===0&&a.tag!==0&&(a.suspendedLanes|=c&~(y&~e))}function Yh(a,e,t){a.pendingLanes|=e,a.suspendedLanes&=~e;var l=31-Be(e);a.entangledLanes|=e,a.entanglements[l]=a.entanglements[l]|1073741824|t&261930}function Jh(a,e){var t=a.entangledLanes|=e;for(a=a.entanglements;t;){var l=31-Be(t),u=1<<l;u&e|a[l]&e&&(a[l]|=e),t&=~u}}function qh(a,e){var t=e&-e;return t=(t&42)!==0?1:ku(t),(t&(a.suspendedLanes|e))!==0?0:t}function ku(a){switch(a){case 2:a=1;break;case 8:a=4;break;case 32:a=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:a=128;break;case 268435456:a=134217728;break;default:a=0}return a}function Nu(a){return a&=-a,2<a?8<a?(a&134217727)!==0?32:268435456:8:2}function Vh(){var a=$.p;return a!==0?a:(a=window.event,a===void 0?32:z2(a.type))}function _h(a,e){var t=$.p;try{return $.p=a,e()}finally{$.p=t}}var sn=Math.random().toString(36).slice(2),je="__reactFiber$"+sn,De="__reactProps$"+sn,bl="__reactContainer$"+sn,Cu="__reactEvents$"+sn,J0="__reactListeners$"+sn,q0="__reactHandles$"+sn,Wh="__reactResources$"+sn,Mi="__reactMarker$"+sn;function Tu(a){delete a[je],delete a[De],delete a[Cu],delete a[J0],delete a[q0]}function jl(a){var e=a[je];if(e)return e;for(var t=a.parentNode;t;){if(e=t[bl]||t[je]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(a=g2(a);a!==null;){if(t=a[je])return t;a=g2(a)}return e}a=t,t=a.parentNode}return null}function Ml(a){if(a=a[je]||a[bl]){var e=a.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return a}return null}function Si(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a.stateNode;throw Error(s(33))}function Sl(a){var e=a[Wh];return e||(e=a[Wh]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function ye(a){a[Mi]=!0}var Zh=new Set,Xh={};function Vn(a,e){wl(a,e),wl(a+"Capture",e)}function wl(a,e){for(Xh[a]=e,a=0;a<e.length;a++)Zh.add(e[a])}var V0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Fh={},Ih={};function _0(a){return Ta.call(Ih,a)?!0:Ta.call(Fh,a)?!1:V0.test(a)?Ih[a]=!0:(Fh[a]=!0,!1)}function Pr(a,e,t){if(_0(e))if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":a.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){a.removeAttribute(e);return}}a.setAttribute(e,""+t)}}function Ur(a,e,t){if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(e);return}a.setAttribute(e,""+t)}}function Pt(a,e,t,l){if(l===null)a.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(t);return}a.setAttributeNS(e,t,""+l)}}function Ie(a){switch(typeof a){case"bigint":case"boolean":case"number":case"string":case"undefined":return a;case"object":return a;default:return""}}function $h(a){var e=a.type;return(a=a.nodeName)&&a.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function W0(a,e,t){var l=Object.getOwnPropertyDescriptor(a.constructor.prototype,e);if(!a.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var u=l.get,c=l.set;return Object.defineProperty(a,e,{configurable:!0,get:function(){return u.call(this)},set:function(y){t=""+y,c.call(this,y)}}),Object.defineProperty(a,e,{enumerable:l.enumerable}),{getValue:function(){return t},setValue:function(y){t=""+y},stopTracking:function(){a._valueTracker=null,delete a[e]}}}}function Bu(a){if(!a._valueTracker){var e=$h(a)?"checked":"value";a._valueTracker=W0(a,e,""+a[e])}}function ad(a){if(!a)return!1;var e=a._valueTracker;if(!e)return!0;var t=e.getValue(),l="";return a&&(l=$h(a)?a.checked?"true":"false":a.value),a=l,a!==t?(e.setValue(a),!0):!1}function Rr(a){if(a=a||(typeof document<"u"?document:void 0),typeof a>"u")return null;try{return a.activeElement||a.body}catch{return a.body}}var Z0=/[\n"\\]/g;function $e(a){return a.replace(Z0,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function zu(a,e,t,l,u,c,y,b){a.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?a.type=y:a.removeAttribute("type"),e!=null?y==="number"?(e===0&&a.value===""||a.value!=e)&&(a.value=""+Ie(e)):a.value!==""+Ie(e)&&(a.value=""+Ie(e)):y!=="submit"&&y!=="reset"||a.removeAttribute("value"),e!=null?Du(a,y,Ie(e)):t!=null?Du(a,y,Ie(t)):l!=null&&a.removeAttribute("value"),u==null&&c!=null&&(a.defaultChecked=!!c),u!=null&&(a.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?a.name=""+Ie(b):a.removeAttribute("name")}function ed(a,e,t,l,u,c,y,b){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(a.type=c),e!=null||t!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){Bu(a);return}t=t!=null?""+Ie(t):"",e=e!=null?""+Ie(e):t,b||e===a.value||(a.value=e),a.defaultValue=e}l=l??u,l=typeof l!="function"&&typeof l!="symbol"&&!!l,a.checked=b?a.checked:!!l,a.defaultChecked=!!l,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(a.name=y),Bu(a)}function Du(a,e,t){e==="number"&&Rr(a.ownerDocument)===a||a.defaultValue===""+t||(a.defaultValue=""+t)}function xl(a,e,t,l){if(a=a.options,e){e={};for(var u=0;u<t.length;u++)e["$"+t[u]]=!0;for(t=0;t<a.length;t++)u=e.hasOwnProperty("$"+a[t].value),a[t].selected!==u&&(a[t].selected=u),u&&l&&(a[t].defaultSelected=!0)}else{for(t=""+Ie(t),e=null,u=0;u<a.length;u++){if(a[u].value===t){a[u].selected=!0,l&&(a[u].defaultSelected=!0);return}e!==null||a[u].disabled||(e=a[u])}e!==null&&(e.selected=!0)}}function td(a,e,t){if(e!=null&&(e=""+Ie(e),e!==a.value&&(a.value=e),t==null)){a.defaultValue!==e&&(a.defaultValue=e);return}a.defaultValue=t!=null?""+Ie(t):""}function nd(a,e,t,l){if(e==null){if(l!=null){if(t!=null)throw Error(s(92));if(ca(l)){if(1<l.length)throw Error(s(93));l=l[0]}t=l}t==null&&(t=""),e=t}t=Ie(e),a.defaultValue=t,l=a.textContent,l===t&&l!==""&&l!==null&&(a.value=l),Bu(a)}function kl(a,e){if(e){var t=a.firstChild;if(t&&t===a.lastChild&&t.nodeType===3){t.nodeValue=e;return}}a.textContent=e}var X0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ld(a,e,t){var l=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?l?a.setProperty(e,""):e==="float"?a.cssFloat="":a[e]="":l?a.setProperty(e,t):typeof t!="number"||t===0||X0.has(e)?e==="float"?a.cssFloat=t:a[e]=(""+t).trim():a[e]=t+"px"}function id(a,e,t){if(e!=null&&typeof e!="object")throw Error(s(62));if(a=a.style,t!=null){for(var l in t)!t.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?a.setProperty(l,""):l==="float"?a.cssFloat="":a[l]="");for(var u in e)l=e[u],e.hasOwnProperty(u)&&t[u]!==l&&ld(a,u,l)}else for(var c in e)e.hasOwnProperty(c)&&ld(a,c,e[c])}function Eu(a){if(a.indexOf("-")===-1)return!1;switch(a){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var F0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),I0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Or(a){return I0.test(""+a)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":a}function Ut(){}var Ku=null;function Pu(a){return a=a.target||a.srcElement||window,a.correspondingUseElement&&(a=a.correspondingUseElement),a.nodeType===3?a.parentNode:a}var Nl=null,Cl=null;function rd(a){var e=Ml(a);if(e&&(a=e.stateNode)){var t=a[De]||null;a:switch(a=e.stateNode,e.type){case"input":if(zu(a,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=a;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+$e(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var l=t[e];if(l!==a&&l.form===a.form){var u=l[De]||null;if(!u)throw Error(s(90));zu(l,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(e=0;e<t.length;e++)l=t[e],l.form===a.form&&ad(l)}break a;case"textarea":td(a,t.value,t.defaultValue);break a;case"select":e=t.value,e!=null&&xl(a,!!t.multiple,e,!1)}}}var Uu=!1;function sd(a,e,t){if(Uu)return a(e,t);Uu=!0;try{var l=a(e);return l}finally{if(Uu=!1,(Nl!==null||Cl!==null)&&(xs(),Nl&&(e=Nl,a=Cl,Cl=Nl=null,rd(e),a)))for(e=0;e<a.length;e++)rd(a[e])}}function wi(a,e){var t=a.stateNode;if(t===null)return null;var l=t[De]||null;if(l===null)return null;t=l[e];a:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(a=a.type,l=!(a==="button"||a==="input"||a==="select"||a==="textarea")),a=!l;break a;default:a=!1}if(a)return null;if(t&&typeof t!="function")throw Error(s(231,e,typeof t));return t}var Rt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ru=!1;if(Rt)try{var xi={};Object.defineProperty(xi,"passive",{get:function(){Ru=!0}}),window.addEventListener("test",xi,xi),window.removeEventListener("test",xi,xi)}catch{Ru=!1}var un=null,Ou=null,Gr=null;function ud(){if(Gr)return Gr;var a,e=Ou,t=e.length,l,u="value"in un?un.value:un.textContent,c=u.length;for(a=0;a<t&&e[a]===u[a];a++);var y=t-a;for(l=1;l<=y&&e[t-l]===u[c-l];l++);return Gr=u.slice(a,1<l?1-l:void 0)}function Hr(a){var e=a.keyCode;return"charCode"in a?(a=a.charCode,a===0&&e===13&&(a=13)):a=e,a===10&&(a=13),32<=a||a===13?a:0}function Lr(){return!0}function od(){return!1}function Ee(a){function e(t,l,u,c,y){this._reactName=t,this._targetInst=u,this.type=l,this.nativeEvent=c,this.target=y,this.currentTarget=null;for(var b in a)a.hasOwnProperty(b)&&(t=a[b],this[b]=t?t(c):c[b]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Lr:od,this.isPropagationStopped=od,this}return A(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Lr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Lr)},persist:function(){},isPersistent:Lr}),e}var _n={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Qr=Ee(_n),ki=A({},_n,{view:0,detail:0}),$0=Ee(ki),Gu,Hu,Ni,Yr=A({},ki,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qu,button:0,buttons:0,relatedTarget:function(a){return a.relatedTarget===void 0?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){return"movementX"in a?a.movementX:(a!==Ni&&(Ni&&a.type==="mousemove"?(Gu=a.screenX-Ni.screenX,Hu=a.screenY-Ni.screenY):Hu=Gu=0,Ni=a),Gu)},movementY:function(a){return"movementY"in a?a.movementY:Hu}}),cd=Ee(Yr),am=A({},Yr,{dataTransfer:0}),em=Ee(am),tm=A({},ki,{relatedTarget:0}),Lu=Ee(tm),nm=A({},_n,{animationName:0,elapsedTime:0,pseudoElement:0}),lm=Ee(nm),im=A({},_n,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),rm=Ee(im),sm=A({},_n,{data:0}),hd=Ee(sm),um={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},om={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},cm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hm(a){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(a):(a=cm[a])?!!e[a]:!1}function Qu(){return hm}var dm=A({},ki,{key:function(a){if(a.key){var e=um[a.key]||a.key;if(e!=="Unidentified")return e}return a.type==="keypress"?(a=Hr(a),a===13?"Enter":String.fromCharCode(a)):a.type==="keydown"||a.type==="keyup"?om[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qu,charCode:function(a){return a.type==="keypress"?Hr(a):0},keyCode:function(a){return a.type==="keydown"||a.type==="keyup"?a.keyCode:0},which:function(a){return a.type==="keypress"?Hr(a):a.type==="keydown"||a.type==="keyup"?a.keyCode:0}}),fm=Ee(dm),mm=A({},Yr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),dd=Ee(mm),gm=A({},ki,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qu}),pm=Ee(gm),ym=A({},_n,{propertyName:0,elapsedTime:0,pseudoElement:0}),vm=Ee(ym),Am=A({},Yr,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),bm=Ee(Am),jm=A({},_n,{newState:0,oldState:0}),Mm=Ee(jm),Sm=[9,13,27,32],Yu=Rt&&"CompositionEvent"in window,Ci=null;Rt&&"documentMode"in document&&(Ci=document.documentMode);var wm=Rt&&"TextEvent"in window&&!Ci,fd=Rt&&(!Yu||Ci&&8<Ci&&11>=Ci),md=" ",gd=!1;function pd(a,e){switch(a){case"keyup":return Sm.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function yd(a){return a=a.detail,typeof a=="object"&&"data"in a?a.data:null}var Tl=!1;function xm(a,e){switch(a){case"compositionend":return yd(e);case"keypress":return e.which!==32?null:(gd=!0,md);case"textInput":return a=e.data,a===md&&gd?null:a;default:return null}}function km(a,e){if(Tl)return a==="compositionend"||!Yu&&pd(a,e)?(a=ud(),Gr=Ou=un=null,Tl=!1,a):null;switch(a){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return fd&&e.locale!=="ko"?null:e.data;default:return null}}var Nm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vd(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e==="input"?!!Nm[a.type]:e==="textarea"}function Ad(a,e,t,l){Nl?Cl?Cl.push(l):Cl=[l]:Nl=l,e=Ds(e,"onChange"),0<e.length&&(t=new Qr("onChange","change",null,t,l),a.push({event:t,listeners:e}))}var Ti=null,Bi=null;function Cm(a){e2(a,0)}function Jr(a){var e=Si(a);if(ad(e))return a}function bd(a,e){if(a==="change")return e}var jd=!1;if(Rt){var Ju;if(Rt){var qu="oninput"in document;if(!qu){var Md=document.createElement("div");Md.setAttribute("oninput","return;"),qu=typeof Md.oninput=="function"}Ju=qu}else Ju=!1;jd=Ju&&(!document.documentMode||9<document.documentMode)}function Sd(){Ti&&(Ti.detachEvent("onpropertychange",wd),Bi=Ti=null)}function wd(a){if(a.propertyName==="value"&&Jr(Bi)){var e=[];Ad(e,Bi,a,Pu(a)),sd(Cm,e)}}function Tm(a,e,t){a==="focusin"?(Sd(),Ti=e,Bi=t,Ti.attachEvent("onpropertychange",wd)):a==="focusout"&&Sd()}function Bm(a){if(a==="selectionchange"||a==="keyup"||a==="keydown")return Jr(Bi)}function zm(a,e){if(a==="click")return Jr(e)}function Dm(a,e){if(a==="input"||a==="change")return Jr(e)}function Em(a,e){return a===e&&(a!==0||1/a===1/e)||a!==a&&e!==e}var Le=typeof Object.is=="function"?Object.is:Em;function zi(a,e){if(Le(a,e))return!0;if(typeof a!="object"||a===null||typeof e!="object"||e===null)return!1;var t=Object.keys(a),l=Object.keys(e);if(t.length!==l.length)return!1;for(l=0;l<t.length;l++){var u=t[l];if(!Ta.call(e,u)||!Le(a[u],e[u]))return!1}return!0}function xd(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function kd(a,e){var t=xd(a);a=0;for(var l;t;){if(t.nodeType===3){if(l=a+t.textContent.length,a<=e&&l>=e)return{node:t,offset:e-a};a=l}a:{for(;t;){if(t.nextSibling){t=t.nextSibling;break a}t=t.parentNode}t=void 0}t=xd(t)}}function Nd(a,e){return a&&e?a===e?!0:a&&a.nodeType===3?!1:e&&e.nodeType===3?Nd(a,e.parentNode):"contains"in a?a.contains(e):a.compareDocumentPosition?!!(a.compareDocumentPosition(e)&16):!1:!1}function Cd(a){a=a!=null&&a.ownerDocument!=null&&a.ownerDocument.defaultView!=null?a.ownerDocument.defaultView:window;for(var e=Rr(a.document);e instanceof a.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)a=e.contentWindow;else break;e=Rr(a.document)}return e}function Vu(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e&&(e==="input"&&(a.type==="text"||a.type==="search"||a.type==="tel"||a.type==="url"||a.type==="password")||e==="textarea"||a.contentEditable==="true")}var Km=Rt&&"documentMode"in document&&11>=document.documentMode,Bl=null,_u=null,Di=null,Wu=!1;function Td(a,e,t){var l=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Wu||Bl==null||Bl!==Rr(l)||(l=Bl,"selectionStart"in l&&Vu(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Di&&zi(Di,l)||(Di=l,l=Ds(_u,"onSelect"),0<l.length&&(e=new Qr("onSelect","select",null,e,t),a.push({event:e,listeners:l}),e.target=Bl)))}function Wn(a,e){var t={};return t[a.toLowerCase()]=e.toLowerCase(),t["Webkit"+a]="webkit"+e,t["Moz"+a]="moz"+e,t}var zl={animationend:Wn("Animation","AnimationEnd"),animationiteration:Wn("Animation","AnimationIteration"),animationstart:Wn("Animation","AnimationStart"),transitionrun:Wn("Transition","TransitionRun"),transitionstart:Wn("Transition","TransitionStart"),transitioncancel:Wn("Transition","TransitionCancel"),transitionend:Wn("Transition","TransitionEnd")},Zu={},Bd={};Rt&&(Bd=document.createElement("div").style,"AnimationEvent"in window||(delete zl.animationend.animation,delete zl.animationiteration.animation,delete zl.animationstart.animation),"TransitionEvent"in window||delete zl.transitionend.transition);function Zn(a){if(Zu[a])return Zu[a];if(!zl[a])return a;var e=zl[a],t;for(t in e)if(e.hasOwnProperty(t)&&t in Bd)return Zu[a]=e[t];return a}var zd=Zn("animationend"),Dd=Zn("animationiteration"),Ed=Zn("animationstart"),Pm=Zn("transitionrun"),Um=Zn("transitionstart"),Rm=Zn("transitioncancel"),Kd=Zn("transitionend"),Pd=new Map,Xu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Xu.push("scrollEnd");function ft(a,e){Pd.set(a,e),Vn(e,[a])}var qr=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)},at=[],Dl=0,Fu=0;function Vr(){for(var a=Dl,e=Fu=Dl=0;e<a;){var t=at[e];at[e++]=null;var l=at[e];at[e++]=null;var u=at[e];at[e++]=null;var c=at[e];if(at[e++]=null,l!==null&&u!==null){var y=l.pending;y===null?u.next=u:(u.next=y.next,y.next=u),l.pending=u}c!==0&&Ud(t,u,c)}}function _r(a,e,t,l){at[Dl++]=a,at[Dl++]=e,at[Dl++]=t,at[Dl++]=l,Fu|=l,a.lanes|=l,a=a.alternate,a!==null&&(a.lanes|=l)}function Iu(a,e,t,l){return _r(a,e,t,l),Wr(a)}function Xn(a,e){return _r(a,null,null,e),Wr(a)}function Ud(a,e,t){a.lanes|=t;var l=a.alternate;l!==null&&(l.lanes|=t);for(var u=!1,c=a.return;c!==null;)c.childLanes|=t,l=c.alternate,l!==null&&(l.childLanes|=t),c.tag===22&&(a=c.stateNode,a===null||a._visibility&1||(u=!0)),a=c,c=c.return;return a.tag===3?(c=a.stateNode,u&&e!==null&&(u=31-Be(t),a=c.hiddenUpdates,l=a[u],l===null?a[u]=[e]:l.push(e),e.lane=t|536870912),c):null}function Wr(a){if(50<ar)throw ar=0,uc=null,Error(s(185));for(var e=a.return;e!==null;)a=e,e=a.return;return a.tag===3?a.stateNode:null}var El={};function Om(a,e,t,l){this.tag=a,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qe(a,e,t,l){return new Om(a,e,t,l)}function $u(a){return a=a.prototype,!(!a||!a.isReactComponent)}function Ot(a,e){var t=a.alternate;return t===null?(t=Qe(a.tag,e,a.key,a.mode),t.elementType=a.elementType,t.type=a.type,t.stateNode=a.stateNode,t.alternate=a,a.alternate=t):(t.pendingProps=e,t.type=a.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=a.flags&65011712,t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=a.sibling,t.index=a.index,t.ref=a.ref,t.refCleanup=a.refCleanup,t}function Rd(a,e){a.flags&=65011714;var t=a.alternate;return t===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,a.type=t.type,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a}function Zr(a,e,t,l,u,c){var y=0;if(l=a,typeof a=="function")$u(a)&&(y=1);else if(typeof a=="string")y=Y8(a,t,ta.current)?26:a==="html"||a==="head"||a==="body"?27:5;else a:switch(a){case I:return a=Qe(31,t,e,u),a.elementType=I,a.lanes=c,a;case E:return Fn(t.children,u,c,e);case C:y=8,u|=24;break;case S:return a=Qe(12,t,e,u|2),a.elementType=S,a.lanes=c,a;case z:return a=Qe(13,t,e,u),a.elementType=z,a.lanes=c,a;case G:return a=Qe(19,t,e,u),a.elementType=G,a.lanes=c,a;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case k:y=10;break a;case L:y=9;break a;case F:y=11;break a;case V:y=14;break a;case X:y=16,l=null;break a}y=29,t=Error(s(130,a===null?"null":typeof a,"")),l=null}return e=Qe(y,t,e,u),e.elementType=a,e.type=l,e.lanes=c,e}function Fn(a,e,t,l){return a=Qe(7,a,l,e),a.lanes=t,a}function ao(a,e,t){return a=Qe(6,a,null,e),a.lanes=t,a}function Od(a){var e=Qe(18,null,null,0);return e.stateNode=a,e}function eo(a,e,t){return e=Qe(4,a.children!==null?a.children:[],a.key,e),e.lanes=t,e.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation},e}var Gd=new WeakMap;function et(a,e){if(typeof a=="object"&&a!==null){var t=Gd.get(a);return t!==void 0?t:(e={value:a,source:e,stack:Ca(e)},Gd.set(a,e),e)}return{value:a,source:e,stack:Ca(e)}}var Kl=[],Pl=0,Xr=null,Ei=0,tt=[],nt=0,on=null,jt=1,Mt="";function Gt(a,e){Kl[Pl++]=Ei,Kl[Pl++]=Xr,Xr=a,Ei=e}function Hd(a,e,t){tt[nt++]=jt,tt[nt++]=Mt,tt[nt++]=on,on=a;var l=jt;a=Mt;var u=32-Be(l)-1;l&=~(1<<u),t+=1;var c=32-Be(e)+u;if(30<c){var y=u-u%5;c=(l&(1<<y)-1).toString(32),l>>=y,u-=y,jt=1<<32-Be(e)+u|t<<u|l,Mt=c+a}else jt=1<<c|t<<u|l,Mt=a}function to(a){a.return!==null&&(Gt(a,1),Hd(a,1,0))}function no(a){for(;a===Xr;)Xr=Kl[--Pl],Kl[Pl]=null,Ei=Kl[--Pl],Kl[Pl]=null;for(;a===on;)on=tt[--nt],tt[nt]=null,Mt=tt[--nt],tt[nt]=null,jt=tt[--nt],tt[nt]=null}function Ld(a,e){tt[nt++]=jt,tt[nt++]=Mt,tt[nt++]=on,jt=e.id,Mt=e.overflow,on=a}var Me=null,Za=null,Pa=!1,cn=null,lt=!1,lo=Error(s(519));function hn(a){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ki(et(e,a)),lo}function Qd(a){var e=a.stateNode,t=a.type,l=a.memoizedProps;switch(e[je]=a,e[De]=l,t){case"dialog":za("cancel",e),za("close",e);break;case"iframe":case"object":case"embed":za("load",e);break;case"video":case"audio":for(t=0;t<tr.length;t++)za(tr[t],e);break;case"source":za("error",e);break;case"img":case"image":case"link":za("error",e),za("load",e);break;case"details":za("toggle",e);break;case"input":za("invalid",e),ed(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":za("invalid",e);break;case"textarea":za("invalid",e),nd(e,l.value,l.defaultValue,l.children)}t=l.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||l.suppressHydrationWarning===!0||i2(e.textContent,t)?(l.popover!=null&&(za("beforetoggle",e),za("toggle",e)),l.onScroll!=null&&za("scroll",e),l.onScrollEnd!=null&&za("scrollend",e),l.onClick!=null&&(e.onclick=Ut),e=!0):e=!1,e||hn(a,!0)}function Yd(a){for(Me=a.return;Me;)switch(Me.tag){case 5:case 31:case 13:lt=!1;return;case 27:case 3:lt=!0;return;default:Me=Me.return}}function Ul(a){if(a!==Me)return!1;if(!Pa)return Yd(a),Pa=!0,!1;var e=a.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=a.type,t=!(t!=="form"&&t!=="button")||Sc(a.type,a.memoizedProps)),t=!t),t&&Za&&hn(a),Yd(a),e===13){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(317));Za=m2(a)}else if(e===31){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(317));Za=m2(a)}else e===27?(e=Za,xn(a.type)?(a=Cc,Cc=null,Za=a):Za=e):Za=Me?rt(a.stateNode.nextSibling):null;return!0}function In(){Za=Me=null,Pa=!1}function io(){var a=cn;return a!==null&&(Re===null?Re=a:Re.push.apply(Re,a),cn=null),a}function Ki(a){cn===null?cn=[a]:cn.push(a)}var ro=x(null),$n=null,Ht=null;function dn(a,e,t){aa(ro,e._currentValue),e._currentValue=t}function Lt(a){a._currentValue=ro.current,Q(ro)}function so(a,e,t){for(;a!==null;){var l=a.alternate;if((a.childLanes&e)!==e?(a.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),a===t)break;a=a.return}}function uo(a,e,t,l){var u=a.child;for(u!==null&&(u.return=a);u!==null;){var c=u.dependencies;if(c!==null){var y=u.child;c=c.firstContext;a:for(;c!==null;){var b=c;c=u;for(var w=0;w<e.length;w++)if(b.context===e[w]){c.lanes|=t,b=c.alternate,b!==null&&(b.lanes|=t),so(c.return,t,a),l||(y=null);break a}c=b.next}}else if(u.tag===18){if(y=u.return,y===null)throw Error(s(341));y.lanes|=t,c=y.alternate,c!==null&&(c.lanes|=t),so(y,t,a),y=null}else y=u.child;if(y!==null)y.return=u;else for(y=u;y!==null;){if(y===a){y=null;break}if(u=y.sibling,u!==null){u.return=y.return,y=u;break}y=y.return}u=y}}function Rl(a,e,t,l){a=null;for(var u=e,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var y=u.alternate;if(y===null)throw Error(s(387));if(y=y.memoizedProps,y!==null){var b=u.type;Le(u.pendingProps.value,y.value)||(a!==null?a.push(b):a=[b])}}else if(u===xa.current){if(y=u.alternate,y===null)throw Error(s(387));y.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(a!==null?a.push(sr):a=[sr])}u=u.return}a!==null&&uo(e,a,t,l),e.flags|=262144}function Fr(a){for(a=a.firstContext;a!==null;){if(!Le(a.context._currentValue,a.memoizedValue))return!0;a=a.next}return!1}function al(a){$n=a,Ht=null,a=a.dependencies,a!==null&&(a.firstContext=null)}function Se(a){return Jd($n,a)}function Ir(a,e){return $n===null&&al(a),Jd(a,e)}function Jd(a,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},Ht===null){if(a===null)throw Error(s(308));Ht=e,a.dependencies={lanes:0,firstContext:e},a.flags|=524288}else Ht=Ht.next=e;return t}var Gm=typeof AbortController<"u"?AbortController:function(){var a=[],e=this.signal={aborted:!1,addEventListener:function(t,l){a.push(l)}};this.abort=function(){e.aborted=!0,a.forEach(function(t){return t()})}},Hm=n.unstable_scheduleCallback,Lm=n.unstable_NormalPriority,oe={$$typeof:k,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function oo(){return{controller:new Gm,data:new Map,refCount:0}}function Pi(a){a.refCount--,a.refCount===0&&Hm(Lm,function(){a.controller.abort()})}var Ui=null,co=0,Ol=0,Gl=null;function Qm(a,e){if(Ui===null){var t=Ui=[];co=0,Ol=mc(),Gl={status:"pending",value:void 0,then:function(l){t.push(l)}}}return co++,e.then(qd,qd),e}function qd(){if(--co===0&&Ui!==null){Gl!==null&&(Gl.status="fulfilled");var a=Ui;Ui=null,Ol=0,Gl=null;for(var e=0;e<a.length;e++)(0,a[e])()}}function Ym(a,e){var t=[],l={status:"pending",value:null,reason:null,then:function(u){t.push(u)}};return a.then(function(){l.status="fulfilled",l.value=e;for(var u=0;u<t.length;u++)(0,t[u])(e)},function(u){for(l.status="rejected",l.reason=u,u=0;u<t.length;u++)(0,t[u])(void 0)}),l}var Vd=R.S;R.S=function(a,e){T7=le(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Qm(a,e),Vd!==null&&Vd(a,e)};var el=x(null);function ho(){var a=el.current;return a!==null?a:_a.pooledCache}function $r(a,e){e===null?aa(el,el.current):aa(el,e.pool)}function _d(){var a=ho();return a===null?null:{parent:oe._currentValue,pool:a}}var Hl=Error(s(460)),fo=Error(s(474)),as=Error(s(542)),es={then:function(){}};function Wd(a){return a=a.status,a==="fulfilled"||a==="rejected"}function Zd(a,e,t){switch(t=a[t],t===void 0?a.push(e):t!==e&&(e.then(Ut,Ut),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,Fd(a),a;default:if(typeof e.status=="string")e.then(Ut,Ut);else{if(a=_a,a!==null&&100<a.shellSuspendCounter)throw Error(s(482));a=e,a.status="pending",a.then(function(l){if(e.status==="pending"){var u=e;u.status="fulfilled",u.value=l}},function(l){if(e.status==="pending"){var u=e;u.status="rejected",u.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,Fd(a),a}throw nl=e,Hl}}function tl(a){try{var e=a._init;return e(a._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(nl=t,Hl):t}}var nl=null;function Xd(){if(nl===null)throw Error(s(459));var a=nl;return nl=null,a}function Fd(a){if(a===Hl||a===as)throw Error(s(483))}var Ll=null,Ri=0;function ts(a){var e=Ri;return Ri+=1,Ll===null&&(Ll=[]),Zd(Ll,a,e)}function Oi(a,e){e=e.props.ref,a.ref=e!==void 0?e:null}function ns(a,e){throw e.$$typeof===j?Error(s(525)):(a=Object.prototype.toString.call(e),Error(s(31,a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)))}function Id(a){function e(D,T){if(a){var K=D.deletions;K===null?(D.deletions=[T],D.flags|=16):K.push(T)}}function t(D,T){if(!a)return null;for(;T!==null;)e(D,T),T=T.sibling;return null}function l(D){for(var T=new Map;D!==null;)D.key!==null?T.set(D.key,D):T.set(D.index,D),D=D.sibling;return T}function u(D,T){return D=Ot(D,T),D.index=0,D.sibling=null,D}function c(D,T,K){return D.index=K,a?(K=D.alternate,K!==null?(K=K.index,K<T?(D.flags|=67108866,T):K):(D.flags|=67108866,T)):(D.flags|=1048576,T)}function y(D){return a&&D.alternate===null&&(D.flags|=67108866),D}function b(D,T,K,J){return T===null||T.tag!==6?(T=ao(K,D.mode,J),T.return=D,T):(T=u(T,K),T.return=D,T)}function w(D,T,K,J){var da=K.type;return da===E?Y(D,T,K.props.children,J,K.key):T!==null&&(T.elementType===da||typeof da=="object"&&da!==null&&da.$$typeof===X&&tl(da)===T.type)?(T=u(T,K.props),Oi(T,K),T.return=D,T):(T=Zr(K.type,K.key,K.props,null,D.mode,J),Oi(T,K),T.return=D,T)}function P(D,T,K,J){return T===null||T.tag!==4||T.stateNode.containerInfo!==K.containerInfo||T.stateNode.implementation!==K.implementation?(T=eo(K,D.mode,J),T.return=D,T):(T=u(T,K.children||[]),T.return=D,T)}function Y(D,T,K,J,da){return T===null||T.tag!==7?(T=Fn(K,D.mode,J,da),T.return=D,T):(T=u(T,K),T.return=D,T)}function q(D,T,K){if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return T=ao(""+T,D.mode,K),T.return=D,T;if(typeof T=="object"&&T!==null){switch(T.$$typeof){case M:return K=Zr(T.type,T.key,T.props,null,D.mode,K),Oi(K,T),K.return=D,K;case N:return T=eo(T,D.mode,K),T.return=D,T;case X:return T=tl(T),q(D,T,K)}if(ca(T)||ea(T))return T=Fn(T,D.mode,K,null),T.return=D,T;if(typeof T.then=="function")return q(D,ts(T),K);if(T.$$typeof===k)return q(D,Ir(D,T),K);ns(D,T)}return null}function U(D,T,K,J){var da=T!==null?T.key:null;if(typeof K=="string"&&K!==""||typeof K=="number"||typeof K=="bigint")return da!==null?null:b(D,T,""+K,J);if(typeof K=="object"&&K!==null){switch(K.$$typeof){case M:return K.key===da?w(D,T,K,J):null;case N:return K.key===da?P(D,T,K,J):null;case X:return K=tl(K),U(D,T,K,J)}if(ca(K)||ea(K))return da!==null?null:Y(D,T,K,J,null);if(typeof K.then=="function")return U(D,T,ts(K),J);if(K.$$typeof===k)return U(D,T,Ir(D,K),J);ns(D,K)}return null}function H(D,T,K,J,da){if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return D=D.get(K)||null,b(T,D,""+J,da);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case M:return D=D.get(J.key===null?K:J.key)||null,w(T,D,J,da);case N:return D=D.get(J.key===null?K:J.key)||null,P(T,D,J,da);case X:return J=tl(J),H(D,T,K,J,da)}if(ca(J)||ea(J))return D=D.get(K)||null,Y(T,D,J,da,null);if(typeof J.then=="function")return H(D,T,K,ts(J),da);if(J.$$typeof===k)return H(D,T,K,Ir(T,J),da);ns(T,J)}return null}function na(D,T,K,J){for(var da=null,Oa=null,sa=T,Na=T=0,Ea=null;sa!==null&&Na<K.length;Na++){sa.index>Na?(Ea=sa,sa=null):Ea=sa.sibling;var Ga=U(D,sa,K[Na],J);if(Ga===null){sa===null&&(sa=Ea);break}a&&sa&&Ga.alternate===null&&e(D,sa),T=c(Ga,T,Na),Oa===null?da=Ga:Oa.sibling=Ga,Oa=Ga,sa=Ea}if(Na===K.length)return t(D,sa),Pa&&Gt(D,Na),da;if(sa===null){for(;Na<K.length;Na++)sa=q(D,K[Na],J),sa!==null&&(T=c(sa,T,Na),Oa===null?da=sa:Oa.sibling=sa,Oa=sa);return Pa&&Gt(D,Na),da}for(sa=l(sa);Na<K.length;Na++)Ea=H(sa,D,Na,K[Na],J),Ea!==null&&(a&&Ea.alternate!==null&&sa.delete(Ea.key===null?Na:Ea.key),T=c(Ea,T,Na),Oa===null?da=Ea:Oa.sibling=Ea,Oa=Ea);return a&&sa.forEach(function(Bn){return e(D,Bn)}),Pa&&Gt(D,Na),da}function pa(D,T,K,J){if(K==null)throw Error(s(151));for(var da=null,Oa=null,sa=T,Na=T=0,Ea=null,Ga=K.next();sa!==null&&!Ga.done;Na++,Ga=K.next()){sa.index>Na?(Ea=sa,sa=null):Ea=sa.sibling;var Bn=U(D,sa,Ga.value,J);if(Bn===null){sa===null&&(sa=Ea);break}a&&sa&&Bn.alternate===null&&e(D,sa),T=c(Bn,T,Na),Oa===null?da=Bn:Oa.sibling=Bn,Oa=Bn,sa=Ea}if(Ga.done)return t(D,sa),Pa&&Gt(D,Na),da;if(sa===null){for(;!Ga.done;Na++,Ga=K.next())Ga=q(D,Ga.value,J),Ga!==null&&(T=c(Ga,T,Na),Oa===null?da=Ga:Oa.sibling=Ga,Oa=Ga);return Pa&&Gt(D,Na),da}for(sa=l(sa);!Ga.done;Na++,Ga=K.next())Ga=H(sa,D,Na,Ga.value,J),Ga!==null&&(a&&Ga.alternate!==null&&sa.delete(Ga.key===null?Na:Ga.key),T=c(Ga,T,Na),Oa===null?da=Ga:Oa.sibling=Ga,Oa=Ga);return a&&sa.forEach(function(a3){return e(D,a3)}),Pa&&Gt(D,Na),da}function Va(D,T,K,J){if(typeof K=="object"&&K!==null&&K.type===E&&K.key===null&&(K=K.props.children),typeof K=="object"&&K!==null){switch(K.$$typeof){case M:a:{for(var da=K.key;T!==null;){if(T.key===da){if(da=K.type,da===E){if(T.tag===7){t(D,T.sibling),J=u(T,K.props.children),J.return=D,D=J;break a}}else if(T.elementType===da||typeof da=="object"&&da!==null&&da.$$typeof===X&&tl(da)===T.type){t(D,T.sibling),J=u(T,K.props),Oi(J,K),J.return=D,D=J;break a}t(D,T);break}else e(D,T);T=T.sibling}K.type===E?(J=Fn(K.props.children,D.mode,J,K.key),J.return=D,D=J):(J=Zr(K.type,K.key,K.props,null,D.mode,J),Oi(J,K),J.return=D,D=J)}return y(D);case N:a:{for(da=K.key;T!==null;){if(T.key===da)if(T.tag===4&&T.stateNode.containerInfo===K.containerInfo&&T.stateNode.implementation===K.implementation){t(D,T.sibling),J=u(T,K.children||[]),J.return=D,D=J;break a}else{t(D,T);break}else e(D,T);T=T.sibling}J=eo(K,D.mode,J),J.return=D,D=J}return y(D);case X:return K=tl(K),Va(D,T,K,J)}if(ca(K))return na(D,T,K,J);if(ea(K)){if(da=ea(K),typeof da!="function")throw Error(s(150));return K=da.call(K),pa(D,T,K,J)}if(typeof K.then=="function")return Va(D,T,ts(K),J);if(K.$$typeof===k)return Va(D,T,Ir(D,K),J);ns(D,K)}return typeof K=="string"&&K!==""||typeof K=="number"||typeof K=="bigint"?(K=""+K,T!==null&&T.tag===6?(t(D,T.sibling),J=u(T,K),J.return=D,D=J):(t(D,T),J=ao(K,D.mode,J),J.return=D,D=J),y(D)):t(D,T)}return function(D,T,K,J){try{Ri=0;var da=Va(D,T,K,J);return Ll=null,da}catch(sa){if(sa===Hl||sa===as)throw sa;var Oa=Qe(29,sa,null,D.mode);return Oa.lanes=J,Oa.return=D,Oa}}}var ll=Id(!0),$d=Id(!1),fn=!1;function mo(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function go(a,e){a=a.updateQueue,e.updateQueue===a&&(e.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,callbacks:null})}function mn(a){return{lane:a,tag:0,payload:null,callback:null,next:null}}function gn(a,e,t){var l=a.updateQueue;if(l===null)return null;if(l=l.shared,(Ha&2)!==0){var u=l.pending;return u===null?e.next=e:(e.next=u.next,u.next=e),l.pending=e,e=Wr(a),Ud(a,null,t),e}return _r(a,l,e,t),Wr(a)}function Gi(a,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var l=e.lanes;l&=a.pendingLanes,t|=l,e.lanes=t,Jh(a,t)}}function po(a,e){var t=a.updateQueue,l=a.alternate;if(l!==null&&(l=l.updateQueue,t===l)){var u=null,c=null;if(t=t.firstBaseUpdate,t!==null){do{var y={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};c===null?u=c=y:c=c.next=y,t=t.next}while(t!==null);c===null?u=c=e:c=c.next=e}else u=c=e;t={baseState:l.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:l.shared,callbacks:l.callbacks},a.updateQueue=t;return}a=t.lastBaseUpdate,a===null?t.firstBaseUpdate=e:a.next=e,t.lastBaseUpdate=e}var yo=!1;function Hi(){if(yo){var a=Gl;if(a!==null)throw a}}function Li(a,e,t,l){yo=!1;var u=a.updateQueue;fn=!1;var c=u.firstBaseUpdate,y=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var w=b,P=w.next;w.next=null,y===null?c=P:y.next=P,y=w;var Y=a.alternate;Y!==null&&(Y=Y.updateQueue,b=Y.lastBaseUpdate,b!==y&&(b===null?Y.firstBaseUpdate=P:b.next=P,Y.lastBaseUpdate=w))}if(c!==null){var q=u.baseState;y=0,Y=P=w=null,b=c;do{var U=b.lane&-536870913,H=U!==b.lane;if(H?(Da&U)===U:(l&U)===U){U!==0&&U===Ol&&(yo=!0),Y!==null&&(Y=Y.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});a:{var na=a,pa=b;U=e;var Va=t;switch(pa.tag){case 1:if(na=pa.payload,typeof na=="function"){q=na.call(Va,q,U);break a}q=na;break a;case 3:na.flags=na.flags&-65537|128;case 0:if(na=pa.payload,U=typeof na=="function"?na.call(Va,q,U):na,U==null)break a;q=A({},q,U);break a;case 2:fn=!0}}U=b.callback,U!==null&&(a.flags|=64,H&&(a.flags|=8192),H=u.callbacks,H===null?u.callbacks=[U]:H.push(U))}else H={lane:U,tag:b.tag,payload:b.payload,callback:b.callback,next:null},Y===null?(P=Y=H,w=q):Y=Y.next=H,y|=U;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;H=b,b=H.next,H.next=null,u.lastBaseUpdate=H,u.shared.pending=null}}while(!0);Y===null&&(w=q),u.baseState=w,u.firstBaseUpdate=P,u.lastBaseUpdate=Y,c===null&&(u.shared.lanes=0),bn|=y,a.lanes=y,a.memoizedState=q}}function a1(a,e){if(typeof a!="function")throw Error(s(191,a));a.call(e)}function e1(a,e){var t=a.callbacks;if(t!==null)for(a.callbacks=null,a=0;a<t.length;a++)a1(t[a],e)}var Ql=x(null),ls=x(0);function t1(a,e){a=Xt,aa(ls,a),aa(Ql,e),Xt=a|e.baseLanes}function vo(){aa(ls,Xt),aa(Ql,Ql.current)}function Ao(){Xt=ls.current,Q(Ql),Q(ls)}var Ye=x(null),it=null;function pn(a){var e=a.alternate;aa(re,re.current&1),aa(Ye,a),it===null&&(e===null||Ql.current!==null||e.memoizedState!==null)&&(it=a)}function bo(a){aa(re,re.current),aa(Ye,a),it===null&&(it=a)}function n1(a){a.tag===22?(aa(re,re.current),aa(Ye,a),it===null&&(it=a)):yn()}function yn(){aa(re,re.current),aa(Ye,Ye.current)}function Je(a){Q(Ye),it===a&&(it=null),Q(re)}var re=x(0);function is(a){for(var e=a;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||kc(t)||Nc(t)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Qt=0,wa=null,Ja=null,ce=null,rs=!1,Yl=!1,il=!1,ss=0,Qi=0,Jl=null,Jm=0;function ee(){throw Error(s(321))}function jo(a,e){if(e===null)return!1;for(var t=0;t<e.length&&t<a.length;t++)if(!Le(a[t],e[t]))return!1;return!0}function Mo(a,e,t,l,u,c){return Qt=c,wa=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,R.H=a===null||a.memoizedState===null?H1:Ro,il=!1,c=t(l,u),il=!1,Yl&&(c=i1(e,t,l,u)),l1(a),c}function l1(a){R.H=qi;var e=Ja!==null&&Ja.next!==null;if(Qt=0,ce=Ja=wa=null,rs=!1,Qi=0,Jl=null,e)throw Error(s(300));a===null||he||(a=a.dependencies,a!==null&&Fr(a)&&(he=!0))}function i1(a,e,t,l){wa=a;var u=0;do{if(Yl&&(Jl=null),Qi=0,Yl=!1,25<=u)throw Error(s(301));if(u+=1,ce=Ja=null,a.updateQueue!=null){var c=a.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}R.H=L1,c=e(t,l)}while(Yl);return c}function qm(){var a=R.H,e=a.useState()[0];return e=typeof e.then=="function"?Yi(e):e,a=a.useState()[0],(Ja!==null?Ja.memoizedState:null)!==a&&(wa.flags|=1024),e}function So(){var a=ss!==0;return ss=0,a}function wo(a,e,t){e.updateQueue=a.updateQueue,e.flags&=-2053,a.lanes&=~t}function xo(a){if(rs){for(a=a.memoizedState;a!==null;){var e=a.queue;e!==null&&(e.pending=null),a=a.next}rs=!1}Qt=0,ce=Ja=wa=null,Yl=!1,Qi=ss=0,Jl=null}function ze(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ce===null?wa.memoizedState=ce=a:ce=ce.next=a,ce}function se(){if(Ja===null){var a=wa.alternate;a=a!==null?a.memoizedState:null}else a=Ja.next;var e=ce===null?wa.memoizedState:ce.next;if(e!==null)ce=e,Ja=a;else{if(a===null)throw wa.alternate===null?Error(s(467)):Error(s(310));Ja=a,a={memoizedState:Ja.memoizedState,baseState:Ja.baseState,baseQueue:Ja.baseQueue,queue:Ja.queue,next:null},ce===null?wa.memoizedState=ce=a:ce=ce.next=a}return ce}function us(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Yi(a){var e=Qi;return Qi+=1,Jl===null&&(Jl=[]),a=Zd(Jl,a,e),e=wa,(ce===null?e.memoizedState:ce.next)===null&&(e=e.alternate,R.H=e===null||e.memoizedState===null?H1:Ro),a}function os(a){if(a!==null&&typeof a=="object"){if(typeof a.then=="function")return Yi(a);if(a.$$typeof===k)return Se(a)}throw Error(s(438,String(a)))}function ko(a){var e=null,t=wa.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var l=wa.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(u){return u.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=us(),wa.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(a),l=0;l<a;l++)t[l]=la;return e.index++,t}function Yt(a,e){return typeof e=="function"?e(a):e}function cs(a){var e=se();return No(e,Ja,a)}function No(a,e,t){var l=a.queue;if(l===null)throw Error(s(311));l.lastRenderedReducer=t;var u=a.baseQueue,c=l.pending;if(c!==null){if(u!==null){var y=u.next;u.next=c.next,c.next=y}e.baseQueue=u=c,l.pending=null}if(c=a.baseState,u===null)a.memoizedState=c;else{e=u.next;var b=y=null,w=null,P=e,Y=!1;do{var q=P.lane&-536870913;if(q!==P.lane?(Da&q)===q:(Qt&q)===q){var U=P.revertLane;if(U===0)w!==null&&(w=w.next={lane:0,revertLane:0,gesture:null,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null}),q===Ol&&(Y=!0);else if((Qt&U)===U){P=P.next,U===Ol&&(Y=!0);continue}else q={lane:0,revertLane:P.revertLane,gesture:null,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null},w===null?(b=w=q,y=c):w=w.next=q,wa.lanes|=U,bn|=U;q=P.action,il&&t(c,q),c=P.hasEagerState?P.eagerState:t(c,q)}else U={lane:q,revertLane:P.revertLane,gesture:P.gesture,action:P.action,hasEagerState:P.hasEagerState,eagerState:P.eagerState,next:null},w===null?(b=w=U,y=c):w=w.next=U,wa.lanes|=q,bn|=q;P=P.next}while(P!==null&&P!==e);if(w===null?y=c:w.next=b,!Le(c,a.memoizedState)&&(he=!0,Y&&(t=Gl,t!==null)))throw t;a.memoizedState=c,a.baseState=y,a.baseQueue=w,l.lastRenderedState=c}return u===null&&(l.lanes=0),[a.memoizedState,l.dispatch]}function Co(a){var e=se(),t=e.queue;if(t===null)throw Error(s(311));t.lastRenderedReducer=a;var l=t.dispatch,u=t.pending,c=e.memoizedState;if(u!==null){t.pending=null;var y=u=u.next;do c=a(c,y.action),y=y.next;while(y!==u);Le(c,e.memoizedState)||(he=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),t.lastRenderedState=c}return[c,l]}function r1(a,e,t){var l=wa,u=se(),c=Pa;if(c){if(t===void 0)throw Error(s(407));t=t()}else t=e();var y=!Le((Ja||u).memoizedState,t);if(y&&(u.memoizedState=t,he=!0),u=u.queue,zo(o1.bind(null,l,u,a),[a]),u.getSnapshot!==e||y||ce!==null&&ce.memoizedState.tag&1){if(l.flags|=2048,ql(9,{destroy:void 0},u1.bind(null,l,u,t,e),null),_a===null)throw Error(s(349));c||(Qt&127)!==0||s1(l,e,t)}return t}function s1(a,e,t){a.flags|=16384,a={getSnapshot:e,value:t},e=wa.updateQueue,e===null?(e=us(),wa.updateQueue=e,e.stores=[a]):(t=e.stores,t===null?e.stores=[a]:t.push(a))}function u1(a,e,t,l){e.value=t,e.getSnapshot=l,c1(e)&&h1(a)}function o1(a,e,t){return t(function(){c1(e)&&h1(a)})}function c1(a){var e=a.getSnapshot;a=a.value;try{var t=e();return!Le(a,t)}catch{return!0}}function h1(a){var e=Xn(a,2);e!==null&&Oe(e,a,2)}function To(a){var e=ze();if(typeof a=="function"){var t=a;if(a=t(),il){ie(!0);try{t()}finally{ie(!1)}}}return e.memoizedState=e.baseState=a,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yt,lastRenderedState:a},e}function d1(a,e,t,l){return a.baseState=t,No(a,Ja,typeof l=="function"?l:Yt)}function Vm(a,e,t,l,u){if(fs(a))throw Error(s(485));if(a=e.action,a!==null){var c={payload:u,action:a,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){c.listeners.push(y)}};R.T!==null?t(!0):c.isTransition=!1,l(c),t=e.pending,t===null?(c.next=e.pending=c,f1(e,c)):(c.next=t.next,e.pending=t.next=c)}}function f1(a,e){var t=e.action,l=e.payload,u=a.state;if(e.isTransition){var c=R.T,y={};R.T=y;try{var b=t(u,l),w=R.S;w!==null&&w(y,b),m1(a,e,b)}catch(P){Bo(a,e,P)}finally{c!==null&&y.types!==null&&(c.types=y.types),R.T=c}}else try{c=t(u,l),m1(a,e,c)}catch(P){Bo(a,e,P)}}function m1(a,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(l){g1(a,e,l)},function(l){return Bo(a,e,l)}):g1(a,e,t)}function g1(a,e,t){e.status="fulfilled",e.value=t,p1(e),a.state=t,e=a.pending,e!==null&&(t=e.next,t===e?a.pending=null:(t=t.next,e.next=t,f1(a,t)))}function Bo(a,e,t){var l=a.pending;if(a.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=t,p1(e),e=e.next;while(e!==l)}a.action=null}function p1(a){a=a.listeners;for(var e=0;e<a.length;e++)(0,a[e])()}function y1(a,e){return e}function v1(a,e){if(Pa){var t=_a.formState;if(t!==null){a:{var l=wa;if(Pa){if(Za){e:{for(var u=Za,c=lt;u.nodeType!==8;){if(!c){u=null;break e}if(u=rt(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){Za=rt(u.nextSibling),l=u.data==="F!";break a}}hn(l)}l=!1}l&&(e=t[0])}}return t=ze(),t.memoizedState=t.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:y1,lastRenderedState:e},t.queue=l,t=R1.bind(null,wa,l),l.dispatch=t,l=To(!1),c=Uo.bind(null,wa,!1,l.queue),l=ze(),u={state:e,dispatch:null,action:a,pending:null},l.queue=u,t=Vm.bind(null,wa,u,c,t),u.dispatch=t,l.memoizedState=a,[e,t,!1]}function A1(a){var e=se();return b1(e,Ja,a)}function b1(a,e,t){if(e=No(a,e,y1)[0],a=cs(Yt)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=Yi(e)}catch(y){throw y===Hl?as:y}else l=e;e=se();var u=e.queue,c=u.dispatch;return t!==e.memoizedState&&(wa.flags|=2048,ql(9,{destroy:void 0},_m.bind(null,u,t),null)),[l,c,a]}function _m(a,e){a.action=e}function j1(a){var e=se(),t=Ja;if(t!==null)return b1(e,t,a);se(),e=e.memoizedState,t=se();var l=t.queue.dispatch;return t.memoizedState=a,[e,l,!1]}function ql(a,e,t,l){return a={tag:a,create:t,deps:l,inst:e,next:null},e=wa.updateQueue,e===null&&(e=us(),wa.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=a.next=a:(l=t.next,t.next=a,a.next=l,e.lastEffect=a),a}function M1(){return se().memoizedState}function hs(a,e,t,l){var u=ze();wa.flags|=a,u.memoizedState=ql(1|e,{destroy:void 0},t,l===void 0?null:l)}function ds(a,e,t,l){var u=se();l=l===void 0?null:l;var c=u.memoizedState.inst;Ja!==null&&l!==null&&jo(l,Ja.memoizedState.deps)?u.memoizedState=ql(e,c,t,l):(wa.flags|=a,u.memoizedState=ql(1|e,c,t,l))}function S1(a,e){hs(8390656,8,a,e)}function zo(a,e){ds(2048,8,a,e)}function Wm(a){wa.flags|=4;var e=wa.updateQueue;if(e===null)e=us(),wa.updateQueue=e,e.events=[a];else{var t=e.events;t===null?e.events=[a]:t.push(a)}}function w1(a){var e=se().memoizedState;return Wm({ref:e,nextImpl:a}),function(){if((Ha&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function x1(a,e){return ds(4,2,a,e)}function k1(a,e){return ds(4,4,a,e)}function N1(a,e){if(typeof e=="function"){a=a();var t=e(a);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return a=a(),e.current=a,function(){e.current=null}}function C1(a,e,t){t=t!=null?t.concat([a]):null,ds(4,4,N1.bind(null,e,a),t)}function Do(){}function T1(a,e){var t=se();e=e===void 0?null:e;var l=t.memoizedState;return e!==null&&jo(e,l[1])?l[0]:(t.memoizedState=[a,e],a)}function B1(a,e){var t=se();e=e===void 0?null:e;var l=t.memoizedState;if(e!==null&&jo(e,l[1]))return l[0];if(l=a(),il){ie(!0);try{a()}finally{ie(!1)}}return t.memoizedState=[l,e],l}function Eo(a,e,t){return t===void 0||(Qt&1073741824)!==0&&(Da&261930)===0?a.memoizedState=e:(a.memoizedState=t,a=z7(),wa.lanes|=a,bn|=a,t)}function z1(a,e,t,l){return Le(t,e)?t:Ql.current!==null?(a=Eo(a,t,l),Le(a,e)||(he=!0),a):(Qt&42)===0||(Qt&1073741824)!==0&&(Da&261930)===0?(he=!0,a.memoizedState=t):(a=z7(),wa.lanes|=a,bn|=a,e)}function D1(a,e,t,l,u){var c=$.p;$.p=c!==0&&8>c?c:8;var y=R.T,b={};R.T=b,Uo(a,!1,e,t);try{var w=u(),P=R.S;if(P!==null&&P(b,w),w!==null&&typeof w=="object"&&typeof w.then=="function"){var Y=Ym(w,l);Ji(a,e,Y,_e(a))}else Ji(a,e,l,_e(a))}catch(q){Ji(a,e,{then:function(){},status:"rejected",reason:q},_e())}finally{$.p=c,y!==null&&b.types!==null&&(y.types=b.types),R.T=y}}function Zm(){}function Ko(a,e,t,l){if(a.tag!==5)throw Error(s(476));var u=E1(a).queue;D1(a,u,e,ia,t===null?Zm:function(){return K1(a),t(l)})}function E1(a){var e=a.memoizedState;if(e!==null)return e;e={memoizedState:ia,baseState:ia,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yt,lastRenderedState:ia},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yt,lastRenderedState:t},next:null},a.memoizedState=e,a=a.alternate,a!==null&&(a.memoizedState=e),e}function K1(a){var e=E1(a);e.next===null&&(e=a.alternate.memoizedState),Ji(a,e.next.queue,{},_e())}function Po(){return Se(sr)}function P1(){return se().memoizedState}function U1(){return se().memoizedState}function Xm(a){for(var e=a.return;e!==null;){switch(e.tag){case 24:case 3:var t=_e();a=mn(t);var l=gn(e,a,t);l!==null&&(Oe(l,e,t),Gi(l,e,t)),e={cache:oo()},a.payload=e;return}e=e.return}}function Fm(a,e,t){var l=_e();t={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},fs(a)?O1(e,t):(t=Iu(a,e,t,l),t!==null&&(Oe(t,a,l),G1(t,e,l)))}function R1(a,e,t){var l=_e();Ji(a,e,t,l)}function Ji(a,e,t,l){var u={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(fs(a))O1(e,u);else{var c=a.alternate;if(a.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var y=e.lastRenderedState,b=c(y,t);if(u.hasEagerState=!0,u.eagerState=b,Le(b,y))return _r(a,e,u,0),_a===null&&Vr(),!1}catch{}if(t=Iu(a,e,u,l),t!==null)return Oe(t,a,l),G1(t,e,l),!0}return!1}function Uo(a,e,t,l){if(l={lane:2,revertLane:mc(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},fs(a)){if(e)throw Error(s(479))}else e=Iu(a,t,l,2),e!==null&&Oe(e,a,2)}function fs(a){var e=a.alternate;return a===wa||e!==null&&e===wa}function O1(a,e){Yl=rs=!0;var t=a.pending;t===null?e.next=e:(e.next=t.next,t.next=e),a.pending=e}function G1(a,e,t){if((t&4194048)!==0){var l=e.lanes;l&=a.pendingLanes,t|=l,e.lanes=t,Jh(a,t)}}var qi={readContext:Se,use:os,useCallback:ee,useContext:ee,useEffect:ee,useImperativeHandle:ee,useLayoutEffect:ee,useInsertionEffect:ee,useMemo:ee,useReducer:ee,useRef:ee,useState:ee,useDebugValue:ee,useDeferredValue:ee,useTransition:ee,useSyncExternalStore:ee,useId:ee,useHostTransitionStatus:ee,useFormState:ee,useActionState:ee,useOptimistic:ee,useMemoCache:ee,useCacheRefresh:ee};qi.useEffectEvent=ee;var H1={readContext:Se,use:os,useCallback:function(a,e){return ze().memoizedState=[a,e===void 0?null:e],a},useContext:Se,useEffect:S1,useImperativeHandle:function(a,e,t){t=t!=null?t.concat([a]):null,hs(4194308,4,N1.bind(null,e,a),t)},useLayoutEffect:function(a,e){return hs(4194308,4,a,e)},useInsertionEffect:function(a,e){hs(4,2,a,e)},useMemo:function(a,e){var t=ze();e=e===void 0?null:e;var l=a();if(il){ie(!0);try{a()}finally{ie(!1)}}return t.memoizedState=[l,e],l},useReducer:function(a,e,t){var l=ze();if(t!==void 0){var u=t(e);if(il){ie(!0);try{t(e)}finally{ie(!1)}}}else u=e;return l.memoizedState=l.baseState=u,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:u},l.queue=a,a=a.dispatch=Fm.bind(null,wa,a),[l.memoizedState,a]},useRef:function(a){var e=ze();return a={current:a},e.memoizedState=a},useState:function(a){a=To(a);var e=a.queue,t=R1.bind(null,wa,e);return e.dispatch=t,[a.memoizedState,t]},useDebugValue:Do,useDeferredValue:function(a,e){var t=ze();return Eo(t,a,e)},useTransition:function(){var a=To(!1);return a=D1.bind(null,wa,a.queue,!0,!1),ze().memoizedState=a,[!1,a]},useSyncExternalStore:function(a,e,t){var l=wa,u=ze();if(Pa){if(t===void 0)throw Error(s(407));t=t()}else{if(t=e(),_a===null)throw Error(s(349));(Da&127)!==0||s1(l,e,t)}u.memoizedState=t;var c={value:t,getSnapshot:e};return u.queue=c,S1(o1.bind(null,l,c,a),[a]),l.flags|=2048,ql(9,{destroy:void 0},u1.bind(null,l,c,t,e),null),t},useId:function(){var a=ze(),e=_a.identifierPrefix;if(Pa){var t=Mt,l=jt;t=(l&~(1<<32-Be(l)-1)).toString(32)+t,e="_"+e+"R_"+t,t=ss++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=Jm++,e="_"+e+"r_"+t.toString(32)+"_";return a.memoizedState=e},useHostTransitionStatus:Po,useFormState:v1,useActionState:v1,useOptimistic:function(a){var e=ze();e.memoizedState=e.baseState=a;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=Uo.bind(null,wa,!0,t),t.dispatch=e,[a,e]},useMemoCache:ko,useCacheRefresh:function(){return ze().memoizedState=Xm.bind(null,wa)},useEffectEvent:function(a){var e=ze(),t={impl:a};return e.memoizedState=t,function(){if((Ha&2)!==0)throw Error(s(440));return t.impl.apply(void 0,arguments)}}},Ro={readContext:Se,use:os,useCallback:T1,useContext:Se,useEffect:zo,useImperativeHandle:C1,useInsertionEffect:x1,useLayoutEffect:k1,useMemo:B1,useReducer:cs,useRef:M1,useState:function(){return cs(Yt)},useDebugValue:Do,useDeferredValue:function(a,e){var t=se();return z1(t,Ja.memoizedState,a,e)},useTransition:function(){var a=cs(Yt)[0],e=se().memoizedState;return[typeof a=="boolean"?a:Yi(a),e]},useSyncExternalStore:r1,useId:P1,useHostTransitionStatus:Po,useFormState:A1,useActionState:A1,useOptimistic:function(a,e){var t=se();return d1(t,Ja,a,e)},useMemoCache:ko,useCacheRefresh:U1};Ro.useEffectEvent=w1;var L1={readContext:Se,use:os,useCallback:T1,useContext:Se,useEffect:zo,useImperativeHandle:C1,useInsertionEffect:x1,useLayoutEffect:k1,useMemo:B1,useReducer:Co,useRef:M1,useState:function(){return Co(Yt)},useDebugValue:Do,useDeferredValue:function(a,e){var t=se();return Ja===null?Eo(t,a,e):z1(t,Ja.memoizedState,a,e)},useTransition:function(){var a=Co(Yt)[0],e=se().memoizedState;return[typeof a=="boolean"?a:Yi(a),e]},useSyncExternalStore:r1,useId:P1,useHostTransitionStatus:Po,useFormState:j1,useActionState:j1,useOptimistic:function(a,e){var t=se();return Ja!==null?d1(t,Ja,a,e):(t.baseState=a,[a,t.queue.dispatch])},useMemoCache:ko,useCacheRefresh:U1};L1.useEffectEvent=w1;function Oo(a,e,t,l){e=a.memoizedState,t=t(l,e),t=t==null?e:A({},e,t),a.memoizedState=t,a.lanes===0&&(a.updateQueue.baseState=t)}var Go={enqueueSetState:function(a,e,t){a=a._reactInternals;var l=_e(),u=mn(l);u.payload=e,t!=null&&(u.callback=t),e=gn(a,u,l),e!==null&&(Oe(e,a,l),Gi(e,a,l))},enqueueReplaceState:function(a,e,t){a=a._reactInternals;var l=_e(),u=mn(l);u.tag=1,u.payload=e,t!=null&&(u.callback=t),e=gn(a,u,l),e!==null&&(Oe(e,a,l),Gi(e,a,l))},enqueueForceUpdate:function(a,e){a=a._reactInternals;var t=_e(),l=mn(t);l.tag=2,e!=null&&(l.callback=e),e=gn(a,l,t),e!==null&&(Oe(e,a,t),Gi(e,a,t))}};function Q1(a,e,t,l,u,c,y){return a=a.stateNode,typeof a.shouldComponentUpdate=="function"?a.shouldComponentUpdate(l,c,y):e.prototype&&e.prototype.isPureReactComponent?!zi(t,l)||!zi(u,c):!0}function Y1(a,e,t,l){a=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,l),e.state!==a&&Go.enqueueReplaceState(e,e.state,null)}function rl(a,e){var t=e;if("ref"in e){t={};for(var l in e)l!=="ref"&&(t[l]=e[l])}if(a=a.defaultProps){t===e&&(t=A({},t));for(var u in a)t[u]===void 0&&(t[u]=a[u])}return t}function J1(a){qr(a)}function q1(a){console.error(a)}function V1(a){qr(a)}function ms(a,e){try{var t=a.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function _1(a,e,t){try{var l=a.onCaughtError;l(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Ho(a,e,t){return t=mn(t),t.tag=3,t.payload={element:null},t.callback=function(){ms(a,e)},t}function W1(a){return a=mn(a),a.tag=3,a}function Z1(a,e,t,l){var u=t.type.getDerivedStateFromError;if(typeof u=="function"){var c=l.value;a.payload=function(){return u(c)},a.callback=function(){_1(e,t,l)}}var y=t.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(a.callback=function(){_1(e,t,l),typeof u!="function"&&(jn===null?jn=new Set([this]):jn.add(this));var b=l.stack;this.componentDidCatch(l.value,{componentStack:b!==null?b:""})})}function Im(a,e,t,l,u){if(t.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=t.alternate,e!==null&&Rl(e,t,u,!0),t=Ye.current,t!==null){switch(t.tag){case 31:case 13:return it===null?ks():t.alternate===null&&te===0&&(te=3),t.flags&=-257,t.flags|=65536,t.lanes=u,l===es?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([l]):e.add(l),hc(a,l,u)),!1;case 22:return t.flags|=65536,l===es?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([l]):t.add(l)),hc(a,l,u)),!1}throw Error(s(435,t.tag))}return hc(a,l,u),ks(),!1}if(Pa)return e=Ye.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=u,l!==lo&&(a=Error(s(422),{cause:l}),Ki(et(a,t)))):(l!==lo&&(e=Error(s(423),{cause:l}),Ki(et(e,t))),a=a.current.alternate,a.flags|=65536,u&=-u,a.lanes|=u,l=et(l,t),u=Ho(a.stateNode,l,u),po(a,u),te!==4&&(te=2)),!1;var c=Error(s(520),{cause:l});if(c=et(c,t),$i===null?$i=[c]:$i.push(c),te!==4&&(te=2),e===null)return!0;l=et(l,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,a=u&-u,t.lanes|=a,a=Ho(t.stateNode,l,a),po(t,a),!1;case 1:if(e=t.type,c=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(jn===null||!jn.has(c))))return t.flags|=65536,u&=-u,t.lanes|=u,u=W1(u),Z1(u,a,t,l),po(t,u),!1}t=t.return}while(t!==null);return!1}var Lo=Error(s(461)),he=!1;function we(a,e,t,l){e.child=a===null?$d(e,null,t,l):ll(e,a.child,t,l)}function X1(a,e,t,l,u){t=t.render;var c=e.ref;if("ref"in l){var y={};for(var b in l)b!=="ref"&&(y[b]=l[b])}else y=l;return al(e),l=Mo(a,e,t,y,c,u),b=So(),a!==null&&!he?(wo(a,e,u),Jt(a,e,u)):(Pa&&b&&to(e),e.flags|=1,we(a,e,l,u),e.child)}function F1(a,e,t,l,u){if(a===null){var c=t.type;return typeof c=="function"&&!$u(c)&&c.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=c,I1(a,e,c,l,u)):(a=Zr(t.type,null,l,e,e.mode,u),a.ref=e.ref,a.return=e,e.child=a)}if(c=a.child,!Zo(a,u)){var y=c.memoizedProps;if(t=t.compare,t=t!==null?t:zi,t(y,l)&&a.ref===e.ref)return Jt(a,e,u)}return e.flags|=1,a=Ot(c,l),a.ref=e.ref,a.return=e,e.child=a}function I1(a,e,t,l,u){if(a!==null){var c=a.memoizedProps;if(zi(c,l)&&a.ref===e.ref)if(he=!1,e.pendingProps=l=c,Zo(a,u))(a.flags&131072)!==0&&(he=!0);else return e.lanes=a.lanes,Jt(a,e,u)}return Qo(a,e,t,l,u)}function $1(a,e,t,l){var u=l.children,c=a!==null?a.memoizedState:null;if(a===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|t:t,a!==null){for(l=e.child=a.child,u=0;l!==null;)u=u|l.lanes|l.childLanes,l=l.sibling;l=u&~c}else l=0,e.child=null;return a7(a,e,c,t,l)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},a!==null&&$r(e,c!==null?c.cachePool:null),c!==null?t1(e,c):vo(),n1(e);else return l=e.lanes=536870912,a7(a,e,c!==null?c.baseLanes|t:t,t,l)}else c!==null?($r(e,c.cachePool),t1(e,c),yn(),e.memoizedState=null):(a!==null&&$r(e,null),vo(),yn());return we(a,e,u,t),e.child}function Vi(a,e){return a!==null&&a.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function a7(a,e,t,l,u){var c=ho();return c=c===null?null:{parent:oe._currentValue,pool:c},e.memoizedState={baseLanes:t,cachePool:c},a!==null&&$r(e,null),vo(),n1(e),a!==null&&Rl(a,e,l,!0),e.childLanes=u,null}function gs(a,e){return e=ys({mode:e.mode,children:e.children},a.mode),e.ref=a.ref,a.child=e,e.return=a,e}function e7(a,e,t){return ll(e,a.child,null,t),a=gs(e,e.pendingProps),a.flags|=2,Je(e),e.memoizedState=null,a}function $m(a,e,t){var l=e.pendingProps,u=(e.flags&128)!==0;if(e.flags&=-129,a===null){if(Pa){if(l.mode==="hidden")return a=gs(e,l),e.lanes=536870912,Vi(null,a);if(bo(e),(a=Za)?(a=f2(a,lt),a=a!==null&&a.data==="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:on!==null?{id:jt,overflow:Mt}:null,retryLane:536870912,hydrationErrors:null},t=Od(a),t.return=e,e.child=t,Me=e,Za=null)):a=null,a===null)throw hn(e);return e.lanes=536870912,null}return gs(e,l)}var c=a.memoizedState;if(c!==null){var y=c.dehydrated;if(bo(e),u)if(e.flags&256)e.flags&=-257,e=e7(a,e,t);else if(e.memoizedState!==null)e.child=a.child,e.flags|=128,e=null;else throw Error(s(558));else if(he||Rl(a,e,t,!1),u=(t&a.childLanes)!==0,he||u){if(l=_a,l!==null&&(y=qh(l,t),y!==0&&y!==c.retryLane))throw c.retryLane=y,Xn(a,y),Oe(l,a,y),Lo;ks(),e=e7(a,e,t)}else a=c.treeContext,Za=rt(y.nextSibling),Me=e,Pa=!0,cn=null,lt=!1,a!==null&&Ld(e,a),e=gs(e,l),e.flags|=4096;return e}return a=Ot(a.child,{mode:l.mode,children:l.children}),a.ref=e.ref,e.child=a,a.return=e,a}function ps(a,e){var t=e.ref;if(t===null)a!==null&&a.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(s(284));(a===null||a.ref!==t)&&(e.flags|=4194816)}}function Qo(a,e,t,l,u){return al(e),t=Mo(a,e,t,l,void 0,u),l=So(),a!==null&&!he?(wo(a,e,u),Jt(a,e,u)):(Pa&&l&&to(e),e.flags|=1,we(a,e,t,u),e.child)}function t7(a,e,t,l,u,c){return al(e),e.updateQueue=null,t=i1(e,l,t,u),l1(a),l=So(),a!==null&&!he?(wo(a,e,c),Jt(a,e,c)):(Pa&&l&&to(e),e.flags|=1,we(a,e,t,c),e.child)}function n7(a,e,t,l,u){if(al(e),e.stateNode===null){var c=El,y=t.contextType;typeof y=="object"&&y!==null&&(c=Se(y)),c=new t(l,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Go,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=l,c.state=e.memoizedState,c.refs={},mo(e),y=t.contextType,c.context=typeof y=="object"&&y!==null?Se(y):El,c.state=e.memoizedState,y=t.getDerivedStateFromProps,typeof y=="function"&&(Oo(e,t,y,l),c.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(y=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),y!==c.state&&Go.enqueueReplaceState(c,c.state,null),Li(e,l,c,u),Hi(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(a===null){c=e.stateNode;var b=e.memoizedProps,w=rl(t,b);c.props=w;var P=c.context,Y=t.contextType;y=El,typeof Y=="object"&&Y!==null&&(y=Se(Y));var q=t.getDerivedStateFromProps;Y=typeof q=="function"||typeof c.getSnapshotBeforeUpdate=="function",b=e.pendingProps!==b,Y||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(b||P!==y)&&Y1(e,c,l,y),fn=!1;var U=e.memoizedState;c.state=U,Li(e,l,c,u),Hi(),P=e.memoizedState,b||U!==P||fn?(typeof q=="function"&&(Oo(e,t,q,l),P=e.memoizedState),(w=fn||Q1(e,t,w,l,U,P,y))?(Y||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=P),c.props=l,c.state=P,c.context=y,l=w):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{c=e.stateNode,go(a,e),y=e.memoizedProps,Y=rl(t,y),c.props=Y,q=e.pendingProps,U=c.context,P=t.contextType,w=El,typeof P=="object"&&P!==null&&(w=Se(P)),b=t.getDerivedStateFromProps,(P=typeof b=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(y!==q||U!==w)&&Y1(e,c,l,w),fn=!1,U=e.memoizedState,c.state=U,Li(e,l,c,u),Hi();var H=e.memoizedState;y!==q||U!==H||fn||a!==null&&a.dependencies!==null&&Fr(a.dependencies)?(typeof b=="function"&&(Oo(e,t,b,l),H=e.memoizedState),(Y=fn||Q1(e,t,Y,l,U,H,w)||a!==null&&a.dependencies!==null&&Fr(a.dependencies))?(P||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(l,H,w),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(l,H,w)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||y===a.memoizedProps&&U===a.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||y===a.memoizedProps&&U===a.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=H),c.props=l,c.state=H,c.context=w,l=Y):(typeof c.componentDidUpdate!="function"||y===a.memoizedProps&&U===a.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||y===a.memoizedProps&&U===a.memoizedState||(e.flags|=1024),l=!1)}return c=l,ps(a,e),l=(e.flags&128)!==0,c||l?(c=e.stateNode,t=l&&typeof t.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,a!==null&&l?(e.child=ll(e,a.child,null,u),e.child=ll(e,null,t,u)):we(a,e,t,u),e.memoizedState=c.state,a=e.child):a=Jt(a,e,u),a}function l7(a,e,t,l){return In(),e.flags|=256,we(a,e,t,l),e.child}var Yo={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Jo(a){return{baseLanes:a,cachePool:_d()}}function qo(a,e,t){return a=a!==null?a.childLanes&~t:0,e&&(a|=Ve),a}function i7(a,e,t){var l=e.pendingProps,u=!1,c=(e.flags&128)!==0,y;if((y=c)||(y=a!==null&&a.memoizedState===null?!1:(re.current&2)!==0),y&&(u=!0,e.flags&=-129),y=(e.flags&32)!==0,e.flags&=-33,a===null){if(Pa){if(u?pn(e):yn(),(a=Za)?(a=f2(a,lt),a=a!==null&&a.data!=="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:on!==null?{id:jt,overflow:Mt}:null,retryLane:536870912,hydrationErrors:null},t=Od(a),t.return=e,e.child=t,Me=e,Za=null)):a=null,a===null)throw hn(e);return Nc(a)?e.lanes=32:e.lanes=536870912,null}var b=l.children;return l=l.fallback,u?(yn(),u=e.mode,b=ys({mode:"hidden",children:b},u),l=Fn(l,u,t,null),b.return=e,l.return=e,b.sibling=l,e.child=b,l=e.child,l.memoizedState=Jo(t),l.childLanes=qo(a,y,t),e.memoizedState=Yo,Vi(null,l)):(pn(e),Vo(e,b))}var w=a.memoizedState;if(w!==null&&(b=w.dehydrated,b!==null)){if(c)e.flags&256?(pn(e),e.flags&=-257,e=_o(a,e,t)):e.memoizedState!==null?(yn(),e.child=a.child,e.flags|=128,e=null):(yn(),b=l.fallback,u=e.mode,l=ys({mode:"visible",children:l.children},u),b=Fn(b,u,t,null),b.flags|=2,l.return=e,b.return=e,l.sibling=b,e.child=l,ll(e,a.child,null,t),l=e.child,l.memoizedState=Jo(t),l.childLanes=qo(a,y,t),e.memoizedState=Yo,e=Vi(null,l));else if(pn(e),Nc(b)){if(y=b.nextSibling&&b.nextSibling.dataset,y)var P=y.dgst;y=P,l=Error(s(419)),l.stack="",l.digest=y,Ki({value:l,source:null,stack:null}),e=_o(a,e,t)}else if(he||Rl(a,e,t,!1),y=(t&a.childLanes)!==0,he||y){if(y=_a,y!==null&&(l=qh(y,t),l!==0&&l!==w.retryLane))throw w.retryLane=l,Xn(a,l),Oe(y,a,l),Lo;kc(b)||ks(),e=_o(a,e,t)}else kc(b)?(e.flags|=192,e.child=a.child,e=null):(a=w.treeContext,Za=rt(b.nextSibling),Me=e,Pa=!0,cn=null,lt=!1,a!==null&&Ld(e,a),e=Vo(e,l.children),e.flags|=4096);return e}return u?(yn(),b=l.fallback,u=e.mode,w=a.child,P=w.sibling,l=Ot(w,{mode:"hidden",children:l.children}),l.subtreeFlags=w.subtreeFlags&65011712,P!==null?b=Ot(P,b):(b=Fn(b,u,t,null),b.flags|=2),b.return=e,l.return=e,l.sibling=b,e.child=l,Vi(null,l),l=e.child,b=a.child.memoizedState,b===null?b=Jo(t):(u=b.cachePool,u!==null?(w=oe._currentValue,u=u.parent!==w?{parent:w,pool:w}:u):u=_d(),b={baseLanes:b.baseLanes|t,cachePool:u}),l.memoizedState=b,l.childLanes=qo(a,y,t),e.memoizedState=Yo,Vi(a.child,l)):(pn(e),t=a.child,a=t.sibling,t=Ot(t,{mode:"visible",children:l.children}),t.return=e,t.sibling=null,a!==null&&(y=e.deletions,y===null?(e.deletions=[a],e.flags|=16):y.push(a)),e.child=t,e.memoizedState=null,t)}function Vo(a,e){return e=ys({mode:"visible",children:e},a.mode),e.return=a,a.child=e}function ys(a,e){return a=Qe(22,a,null,e),a.lanes=0,a}function _o(a,e,t){return ll(e,a.child,null,t),a=Vo(e,e.pendingProps.children),a.flags|=2,e.memoizedState=null,a}function r7(a,e,t){a.lanes|=e;var l=a.alternate;l!==null&&(l.lanes|=e),so(a.return,e,t)}function Wo(a,e,t,l,u,c){var y=a.memoizedState;y===null?a.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:t,tailMode:u,treeForkCount:c}:(y.isBackwards=e,y.rendering=null,y.renderingStartTime=0,y.last=l,y.tail=t,y.tailMode=u,y.treeForkCount=c)}function s7(a,e,t){var l=e.pendingProps,u=l.revealOrder,c=l.tail;l=l.children;var y=re.current,b=(y&2)!==0;if(b?(y=y&1|2,e.flags|=128):y&=1,aa(re,y),we(a,e,l,t),l=Pa?Ei:0,!b&&a!==null&&(a.flags&128)!==0)a:for(a=e.child;a!==null;){if(a.tag===13)a.memoizedState!==null&&r7(a,t,e);else if(a.tag===19)r7(a,t,e);else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break a;for(;a.sibling===null;){if(a.return===null||a.return===e)break a;a=a.return}a.sibling.return=a.return,a=a.sibling}switch(u){case"forwards":for(t=e.child,u=null;t!==null;)a=t.alternate,a!==null&&is(a)===null&&(u=t),t=t.sibling;t=u,t===null?(u=e.child,e.child=null):(u=t.sibling,t.sibling=null),Wo(e,!1,u,t,c,l);break;case"backwards":case"unstable_legacy-backwards":for(t=null,u=e.child,e.child=null;u!==null;){if(a=u.alternate,a!==null&&is(a)===null){e.child=u;break}a=u.sibling,u.sibling=t,t=u,u=a}Wo(e,!0,t,null,c,l);break;case"together":Wo(e,!1,null,null,void 0,l);break;default:e.memoizedState=null}return e.child}function Jt(a,e,t){if(a!==null&&(e.dependencies=a.dependencies),bn|=e.lanes,(t&e.childLanes)===0)if(a!==null){if(Rl(a,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(a!==null&&e.child!==a.child)throw Error(s(153));if(e.child!==null){for(a=e.child,t=Ot(a,a.pendingProps),e.child=t,t.return=e;a.sibling!==null;)a=a.sibling,t=t.sibling=Ot(a,a.pendingProps),t.return=e;t.sibling=null}return e.child}function Zo(a,e){return(a.lanes&e)!==0?!0:(a=a.dependencies,!!(a!==null&&Fr(a)))}function a8(a,e,t){switch(e.tag){case 3:ya(e,e.stateNode.containerInfo),dn(e,oe,a.memoizedState.cache),In();break;case 27:case 5:ne(e);break;case 4:ya(e,e.stateNode.containerInfo);break;case 10:dn(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,bo(e),null;break;case 13:var l=e.memoizedState;if(l!==null)return l.dehydrated!==null?(pn(e),e.flags|=128,null):(t&e.child.childLanes)!==0?i7(a,e,t):(pn(e),a=Jt(a,e,t),a!==null?a.sibling:null);pn(e);break;case 19:var u=(a.flags&128)!==0;if(l=(t&e.childLanes)!==0,l||(Rl(a,e,t,!1),l=(t&e.childLanes)!==0),u){if(l)return s7(a,e,t);e.flags|=128}if(u=e.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),aa(re,re.current),l)break;return null;case 22:return e.lanes=0,$1(a,e,t,e.pendingProps);case 24:dn(e,oe,a.memoizedState.cache)}return Jt(a,e,t)}function u7(a,e,t){if(a!==null)if(a.memoizedProps!==e.pendingProps)he=!0;else{if(!Zo(a,t)&&(e.flags&128)===0)return he=!1,a8(a,e,t);he=(a.flags&131072)!==0}else he=!1,Pa&&(e.flags&1048576)!==0&&Hd(e,Ei,e.index);switch(e.lanes=0,e.tag){case 16:a:{var l=e.pendingProps;if(a=tl(e.elementType),e.type=a,typeof a=="function")$u(a)?(l=rl(a,l),e.tag=1,e=n7(null,e,a,l,t)):(e.tag=0,e=Qo(null,e,a,l,t));else{if(a!=null){var u=a.$$typeof;if(u===F){e.tag=11,e=X1(null,e,a,l,t);break a}else if(u===V){e.tag=14,e=F1(null,e,a,l,t);break a}}throw e=ja(a)||a,Error(s(306,e,""))}}return e;case 0:return Qo(a,e,e.type,e.pendingProps,t);case 1:return l=e.type,u=rl(l,e.pendingProps),n7(a,e,l,u,t);case 3:a:{if(ya(e,e.stateNode.containerInfo),a===null)throw Error(s(387));l=e.pendingProps;var c=e.memoizedState;u=c.element,go(a,e),Li(e,l,null,t);var y=e.memoizedState;if(l=y.cache,dn(e,oe,l),l!==c.cache&&uo(e,[oe],t,!0),Hi(),l=y.element,c.isDehydrated)if(c={element:l,isDehydrated:!1,cache:y.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=l7(a,e,l,t);break a}else if(l!==u){u=et(Error(s(424)),e),Ki(u),e=l7(a,e,l,t);break a}else for(a=e.stateNode.containerInfo,a.nodeType===9?a=a.body:a=a.nodeName==="HTML"?a.ownerDocument.body:a,Za=rt(a.firstChild),Me=e,Pa=!0,cn=null,lt=!0,t=$d(e,null,l,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(In(),l===u){e=Jt(a,e,t);break a}we(a,e,l,t)}e=e.child}return e;case 26:return ps(a,e),a===null?(t=A2(e.type,null,e.pendingProps,null))?e.memoizedState=t:Pa||(t=e.type,a=e.pendingProps,l=Es(ua.current).createElement(t),l[je]=e,l[De]=a,xe(l,t,a),ye(l),e.stateNode=l):e.memoizedState=A2(e.type,a.memoizedProps,e.pendingProps,a.memoizedState),null;case 27:return ne(e),a===null&&Pa&&(l=e.stateNode=p2(e.type,e.pendingProps,ua.current),Me=e,lt=!0,u=Za,xn(e.type)?(Cc=u,Za=rt(l.firstChild)):Za=u),we(a,e,e.pendingProps.children,t),ps(a,e),a===null&&(e.flags|=4194304),e.child;case 5:return a===null&&Pa&&((u=l=Za)&&(l=B8(l,e.type,e.pendingProps,lt),l!==null?(e.stateNode=l,Me=e,Za=rt(l.firstChild),lt=!1,u=!0):u=!1),u||hn(e)),ne(e),u=e.type,c=e.pendingProps,y=a!==null?a.memoizedProps:null,l=c.children,Sc(u,c)?l=null:y!==null&&Sc(u,y)&&(e.flags|=32),e.memoizedState!==null&&(u=Mo(a,e,qm,null,null,t),sr._currentValue=u),ps(a,e),we(a,e,l,t),e.child;case 6:return a===null&&Pa&&((a=t=Za)&&(t=z8(t,e.pendingProps,lt),t!==null?(e.stateNode=t,Me=e,Za=null,a=!0):a=!1),a||hn(e)),null;case 13:return i7(a,e,t);case 4:return ya(e,e.stateNode.containerInfo),l=e.pendingProps,a===null?e.child=ll(e,null,l,t):we(a,e,l,t),e.child;case 11:return X1(a,e,e.type,e.pendingProps,t);case 7:return we(a,e,e.pendingProps,t),e.child;case 8:return we(a,e,e.pendingProps.children,t),e.child;case 12:return we(a,e,e.pendingProps.children,t),e.child;case 10:return l=e.pendingProps,dn(e,e.type,l.value),we(a,e,l.children,t),e.child;case 9:return u=e.type._context,l=e.pendingProps.children,al(e),u=Se(u),l=l(u),e.flags|=1,we(a,e,l,t),e.child;case 14:return F1(a,e,e.type,e.pendingProps,t);case 15:return I1(a,e,e.type,e.pendingProps,t);case 19:return s7(a,e,t);case 31:return $m(a,e,t);case 22:return $1(a,e,t,e.pendingProps);case 24:return al(e),l=Se(oe),a===null?(u=ho(),u===null&&(u=_a,c=oo(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=t),u=c),e.memoizedState={parent:l,cache:u},mo(e),dn(e,oe,u)):((a.lanes&t)!==0&&(go(a,e),Li(e,null,null,t),Hi()),u=a.memoizedState,c=e.memoizedState,u.parent!==l?(u={parent:l,cache:l},e.memoizedState=u,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=u),dn(e,oe,l)):(l=c.cache,dn(e,oe,l),l!==u.cache&&uo(e,[oe],t,!0))),we(a,e,e.pendingProps.children,t),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function qt(a){a.flags|=4}function Xo(a,e,t,l,u){if((e=(a.mode&32)!==0)&&(e=!1),e){if(a.flags|=16777216,(u&335544128)===u)if(a.stateNode.complete)a.flags|=8192;else if(P7())a.flags|=8192;else throw nl=es,fo}else a.flags&=-16777217}function o7(a,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)a.flags&=-16777217;else if(a.flags|=16777216,!w2(e))if(P7())a.flags|=8192;else throw nl=es,fo}function vs(a,e){e!==null&&(a.flags|=4),a.flags&16384&&(e=a.tag!==22?Qh():536870912,a.lanes|=e,Zl|=e)}function _i(a,e){if(!Pa)switch(a.tailMode){case"hidden":e=a.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?a.tail=null:t.sibling=null;break;case"collapsed":t=a.tail;for(var l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?e||a.tail===null?a.tail=null:a.tail.sibling=null:l.sibling=null}}function Xa(a){var e=a.alternate!==null&&a.alternate.child===a.child,t=0,l=0;if(e)for(var u=a.child;u!==null;)t|=u.lanes|u.childLanes,l|=u.subtreeFlags&65011712,l|=u.flags&65011712,u.return=a,u=u.sibling;else for(u=a.child;u!==null;)t|=u.lanes|u.childLanes,l|=u.subtreeFlags,l|=u.flags,u.return=a,u=u.sibling;return a.subtreeFlags|=l,a.childLanes=t,e}function e8(a,e,t){var l=e.pendingProps;switch(no(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Xa(e),null;case 1:return Xa(e),null;case 3:return t=e.stateNode,l=null,a!==null&&(l=a.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),Lt(oe),Ma(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(a===null||a.child===null)&&(Ul(e)?qt(e):a===null||a.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,io())),Xa(e),null;case 26:var u=e.type,c=e.memoizedState;return a===null?(qt(e),c!==null?(Xa(e),o7(e,c)):(Xa(e),Xo(e,u,null,l,t))):c?c!==a.memoizedState?(qt(e),Xa(e),o7(e,c)):(Xa(e),e.flags&=-16777217):(a=a.memoizedProps,a!==l&&qt(e),Xa(e),Xo(e,u,a,l,t)),null;case 27:if(Ge(e),t=ua.current,u=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==l&&qt(e);else{if(!l){if(e.stateNode===null)throw Error(s(166));return Xa(e),null}a=ta.current,Ul(e)?Qd(e):(a=p2(u,l,t),e.stateNode=a,qt(e))}return Xa(e),null;case 5:if(Ge(e),u=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==l&&qt(e);else{if(!l){if(e.stateNode===null)throw Error(s(166));return Xa(e),null}if(c=ta.current,Ul(e))Qd(e);else{var y=Es(ua.current);switch(c){case 1:c=y.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=y.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=y.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof l.is=="string"?y.createElement("select",{is:l.is}):y.createElement("select"),l.multiple?c.multiple=!0:l.size&&(c.size=l.size);break;default:c=typeof l.is=="string"?y.createElement(u,{is:l.is}):y.createElement(u)}}c[je]=e,c[De]=l;a:for(y=e.child;y!==null;){if(y.tag===5||y.tag===6)c.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===e)break a;for(;y.sibling===null;){if(y.return===null||y.return===e)break a;y=y.return}y.sibling.return=y.return,y=y.sibling}e.stateNode=c;a:switch(xe(c,u,l),u){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break a;case"img":l=!0;break a;default:l=!1}l&&qt(e)}}return Xa(e),Xo(e,e.type,a===null?null:a.memoizedProps,e.pendingProps,t),null;case 6:if(a&&e.stateNode!=null)a.memoizedProps!==l&&qt(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(s(166));if(a=ua.current,Ul(e)){if(a=e.stateNode,t=e.memoizedProps,l=null,u=Me,u!==null)switch(u.tag){case 27:case 5:l=u.memoizedProps}a[je]=e,a=!!(a.nodeValue===t||l!==null&&l.suppressHydrationWarning===!0||i2(a.nodeValue,t)),a||hn(e,!0)}else a=Es(a).createTextNode(l),a[je]=e,e.stateNode=a}return Xa(e),null;case 31:if(t=e.memoizedState,a===null||a.memoizedState!==null){if(l=Ul(e),t!==null){if(a===null){if(!l)throw Error(s(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(557));a[je]=e}else In(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Xa(e),a=!1}else t=io(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=t),a=!0;if(!a)return e.flags&256?(Je(e),e):(Je(e),null);if((e.flags&128)!==0)throw Error(s(558))}return Xa(e),null;case 13:if(l=e.memoizedState,a===null||a.memoizedState!==null&&a.memoizedState.dehydrated!==null){if(u=Ul(e),l!==null&&l.dehydrated!==null){if(a===null){if(!u)throw Error(s(318));if(u=e.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[je]=e}else In(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Xa(e),u=!1}else u=io(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=u),u=!0;if(!u)return e.flags&256?(Je(e),e):(Je(e),null)}return Je(e),(e.flags&128)!==0?(e.lanes=t,e):(t=l!==null,a=a!==null&&a.memoizedState!==null,t&&(l=e.child,u=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(u=l.alternate.memoizedState.cachePool.pool),c=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(c=l.memoizedState.cachePool.pool),c!==u&&(l.flags|=2048)),t!==a&&t&&(e.child.flags|=8192),vs(e,e.updateQueue),Xa(e),null);case 4:return Ma(),a===null&&vc(e.stateNode.containerInfo),Xa(e),null;case 10:return Lt(e.type),Xa(e),null;case 19:if(Q(re),l=e.memoizedState,l===null)return Xa(e),null;if(u=(e.flags&128)!==0,c=l.rendering,c===null)if(u)_i(l,!1);else{if(te!==0||a!==null&&(a.flags&128)!==0)for(a=e.child;a!==null;){if(c=is(a),c!==null){for(e.flags|=128,_i(l,!1),a=c.updateQueue,e.updateQueue=a,vs(e,a),e.subtreeFlags=0,a=t,t=e.child;t!==null;)Rd(t,a),t=t.sibling;return aa(re,re.current&1|2),Pa&&Gt(e,l.treeForkCount),e.child}a=a.sibling}l.tail!==null&&le()>Ss&&(e.flags|=128,u=!0,_i(l,!1),e.lanes=4194304)}else{if(!u)if(a=is(c),a!==null){if(e.flags|=128,u=!0,a=a.updateQueue,e.updateQueue=a,vs(e,a),_i(l,!0),l.tail===null&&l.tailMode==="hidden"&&!c.alternate&&!Pa)return Xa(e),null}else 2*le()-l.renderingStartTime>Ss&&t!==536870912&&(e.flags|=128,u=!0,_i(l,!1),e.lanes=4194304);l.isBackwards?(c.sibling=e.child,e.child=c):(a=l.last,a!==null?a.sibling=c:e.child=c,l.last=c)}return l.tail!==null?(a=l.tail,l.rendering=a,l.tail=a.sibling,l.renderingStartTime=le(),a.sibling=null,t=re.current,aa(re,u?t&1|2:t&1),Pa&&Gt(e,l.treeForkCount),a):(Xa(e),null);case 22:case 23:return Je(e),Ao(),l=e.memoizedState!==null,a!==null?a.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(t&536870912)!==0&&(e.flags&128)===0&&(Xa(e),e.subtreeFlags&6&&(e.flags|=8192)):Xa(e),t=e.updateQueue,t!==null&&vs(e,t.retryQueue),t=null,a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==t&&(e.flags|=2048),a!==null&&Q(el),null;case 24:return t=null,a!==null&&(t=a.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),Lt(oe),Xa(e),null;case 25:return null;case 30:return null}throw Error(s(156,e.tag))}function t8(a,e){switch(no(e),e.tag){case 1:return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 3:return Lt(oe),Ma(),a=e.flags,(a&65536)!==0&&(a&128)===0?(e.flags=a&-65537|128,e):null;case 26:case 27:case 5:return Ge(e),null;case 31:if(e.memoizedState!==null){if(Je(e),e.alternate===null)throw Error(s(340));In()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 13:if(Je(e),a=e.memoizedState,a!==null&&a.dehydrated!==null){if(e.alternate===null)throw Error(s(340));In()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 19:return Q(re),null;case 4:return Ma(),null;case 10:return Lt(e.type),null;case 22:case 23:return Je(e),Ao(),a!==null&&Q(el),a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 24:return Lt(oe),null;case 25:return null;default:return null}}function c7(a,e){switch(no(e),e.tag){case 3:Lt(oe),Ma();break;case 26:case 27:case 5:Ge(e);break;case 4:Ma();break;case 31:e.memoizedState!==null&&Je(e);break;case 13:Je(e);break;case 19:Q(re);break;case 10:Lt(e.type);break;case 22:case 23:Je(e),Ao(),a!==null&&Q(el);break;case 24:Lt(oe)}}function Wi(a,e){try{var t=e.updateQueue,l=t!==null?t.lastEffect:null;if(l!==null){var u=l.next;t=u;do{if((t.tag&a)===a){l=void 0;var c=t.create,y=t.inst;l=c(),y.destroy=l}t=t.next}while(t!==u)}}catch(b){Ya(e,e.return,b)}}function vn(a,e,t){try{var l=e.updateQueue,u=l!==null?l.lastEffect:null;if(u!==null){var c=u.next;l=c;do{if((l.tag&a)===a){var y=l.inst,b=y.destroy;if(b!==void 0){y.destroy=void 0,u=e;var w=t,P=b;try{P()}catch(Y){Ya(u,w,Y)}}}l=l.next}while(l!==c)}}catch(Y){Ya(e,e.return,Y)}}function h7(a){var e=a.updateQueue;if(e!==null){var t=a.stateNode;try{e1(e,t)}catch(l){Ya(a,a.return,l)}}}function d7(a,e,t){t.props=rl(a.type,a.memoizedProps),t.state=a.memoizedState;try{t.componentWillUnmount()}catch(l){Ya(a,e,l)}}function Zi(a,e){try{var t=a.ref;if(t!==null){switch(a.tag){case 26:case 27:case 5:var l=a.stateNode;break;case 30:l=a.stateNode;break;default:l=a.stateNode}typeof t=="function"?a.refCleanup=t(l):t.current=l}}catch(u){Ya(a,e,u)}}function St(a,e){var t=a.ref,l=a.refCleanup;if(t!==null)if(typeof l=="function")try{l()}catch(u){Ya(a,e,u)}finally{a.refCleanup=null,a=a.alternate,a!=null&&(a.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(u){Ya(a,e,u)}else t.current=null}function f7(a){var e=a.type,t=a.memoizedProps,l=a.stateNode;try{a:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&l.focus();break a;case"img":t.src?l.src=t.src:t.srcSet&&(l.srcset=t.srcSet)}}catch(u){Ya(a,a.return,u)}}function Fo(a,e,t){try{var l=a.stateNode;w8(l,a.type,t,e),l[De]=e}catch(u){Ya(a,a.return,u)}}function m7(a){return a.tag===5||a.tag===3||a.tag===26||a.tag===27&&xn(a.type)||a.tag===4}function Io(a){a:for(;;){for(;a.sibling===null;){if(a.return===null||m7(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(a.tag===27&&xn(a.type)||a.flags&2||a.child===null||a.tag===4)continue a;a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}function $o(a,e,t){var l=a.tag;if(l===5||l===6)a=a.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(a,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(a),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Ut));else if(l!==4&&(l===27&&xn(a.type)&&(t=a.stateNode,e=null),a=a.child,a!==null))for($o(a,e,t),a=a.sibling;a!==null;)$o(a,e,t),a=a.sibling}function As(a,e,t){var l=a.tag;if(l===5||l===6)a=a.stateNode,e?t.insertBefore(a,e):t.appendChild(a);else if(l!==4&&(l===27&&xn(a.type)&&(t=a.stateNode),a=a.child,a!==null))for(As(a,e,t),a=a.sibling;a!==null;)As(a,e,t),a=a.sibling}function g7(a){var e=a.stateNode,t=a.memoizedProps;try{for(var l=a.type,u=e.attributes;u.length;)e.removeAttributeNode(u[0]);xe(e,l,t),e[je]=a,e[De]=t}catch(c){Ya(a,a.return,c)}}var Vt=!1,de=!1,ac=!1,p7=typeof WeakSet=="function"?WeakSet:Set,ve=null;function n8(a,e){if(a=a.containerInfo,jc=Hs,a=Cd(a),Vu(a)){if("selectionStart"in a)var t={start:a.selectionStart,end:a.selectionEnd};else a:{t=(t=a.ownerDocument)&&t.defaultView||window;var l=t.getSelection&&t.getSelection();if(l&&l.rangeCount!==0){t=l.anchorNode;var u=l.anchorOffset,c=l.focusNode;l=l.focusOffset;try{t.nodeType,c.nodeType}catch{t=null;break a}var y=0,b=-1,w=-1,P=0,Y=0,q=a,U=null;e:for(;;){for(var H;q!==t||u!==0&&q.nodeType!==3||(b=y+u),q!==c||l!==0&&q.nodeType!==3||(w=y+l),q.nodeType===3&&(y+=q.nodeValue.length),(H=q.firstChild)!==null;)U=q,q=H;for(;;){if(q===a)break e;if(U===t&&++P===u&&(b=y),U===c&&++Y===l&&(w=y),(H=q.nextSibling)!==null)break;q=U,U=q.parentNode}q=H}t=b===-1||w===-1?null:{start:b,end:w}}else t=null}t=t||{start:0,end:0}}else t=null;for(Mc={focusedElem:a,selectionRange:t},Hs=!1,ve=e;ve!==null;)if(e=ve,a=e.child,(e.subtreeFlags&1028)!==0&&a!==null)a.return=e,ve=a;else for(;ve!==null;){switch(e=ve,c=e.alternate,a=e.flags,e.tag){case 0:if((a&4)!==0&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(t=0;t<a.length;t++)u=a[t],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((a&1024)!==0&&c!==null){a=void 0,t=e,u=c.memoizedProps,c=c.memoizedState,l=t.stateNode;try{var na=rl(t.type,u);a=l.getSnapshotBeforeUpdate(na,c),l.__reactInternalSnapshotBeforeUpdate=a}catch(pa){Ya(t,t.return,pa)}}break;case 3:if((a&1024)!==0){if(a=e.stateNode.containerInfo,t=a.nodeType,t===9)xc(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":xc(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((a&1024)!==0)throw Error(s(163))}if(a=e.sibling,a!==null){a.return=e.return,ve=a;break}ve=e.return}}function y7(a,e,t){var l=t.flags;switch(t.tag){case 0:case 11:case 15:Wt(a,t),l&4&&Wi(5,t);break;case 1:if(Wt(a,t),l&4)if(a=t.stateNode,e===null)try{a.componentDidMount()}catch(y){Ya(t,t.return,y)}else{var u=rl(t.type,e.memoizedProps);e=e.memoizedState;try{a.componentDidUpdate(u,e,a.__reactInternalSnapshotBeforeUpdate)}catch(y){Ya(t,t.return,y)}}l&64&&h7(t),l&512&&Zi(t,t.return);break;case 3:if(Wt(a,t),l&64&&(a=t.updateQueue,a!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{e1(a,e)}catch(y){Ya(t,t.return,y)}}break;case 27:e===null&&l&4&&g7(t);case 26:case 5:Wt(a,t),e===null&&l&4&&f7(t),l&512&&Zi(t,t.return);break;case 12:Wt(a,t);break;case 31:Wt(a,t),l&4&&b7(a,t);break;case 13:Wt(a,t),l&4&&j7(a,t),l&64&&(a=t.memoizedState,a!==null&&(a=a.dehydrated,a!==null&&(t=d8.bind(null,t),D8(a,t))));break;case 22:if(l=t.memoizedState!==null||Vt,!l){e=e!==null&&e.memoizedState!==null||de,u=Vt;var c=de;Vt=l,(de=e)&&!c?Zt(a,t,(t.subtreeFlags&8772)!==0):Wt(a,t),Vt=u,de=c}break;case 30:break;default:Wt(a,t)}}function v7(a){var e=a.alternate;e!==null&&(a.alternate=null,v7(e)),a.child=null,a.deletions=null,a.sibling=null,a.tag===5&&(e=a.stateNode,e!==null&&Tu(e)),a.stateNode=null,a.return=null,a.dependencies=null,a.memoizedProps=null,a.memoizedState=null,a.pendingProps=null,a.stateNode=null,a.updateQueue=null}var $a=null,Ke=!1;function _t(a,e,t){for(t=t.child;t!==null;)A7(a,e,t),t=t.sibling}function A7(a,e,t){if(ka&&typeof ka.onCommitFiberUnmount=="function")try{ka.onCommitFiberUnmount(ga,t)}catch{}switch(t.tag){case 26:de||St(t,e),_t(a,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:de||St(t,e);var l=$a,u=Ke;xn(t.type)&&($a=t.stateNode,Ke=!1),_t(a,e,t),lr(t.stateNode),$a=l,Ke=u;break;case 5:de||St(t,e);case 6:if(l=$a,u=Ke,$a=null,_t(a,e,t),$a=l,Ke=u,$a!==null)if(Ke)try{($a.nodeType===9?$a.body:$a.nodeName==="HTML"?$a.ownerDocument.body:$a).removeChild(t.stateNode)}catch(c){Ya(t,e,c)}else try{$a.removeChild(t.stateNode)}catch(c){Ya(t,e,c)}break;case 18:$a!==null&&(Ke?(a=$a,h2(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.stateNode),ni(a)):h2($a,t.stateNode));break;case 4:l=$a,u=Ke,$a=t.stateNode.containerInfo,Ke=!0,_t(a,e,t),$a=l,Ke=u;break;case 0:case 11:case 14:case 15:vn(2,t,e),de||vn(4,t,e),_t(a,e,t);break;case 1:de||(St(t,e),l=t.stateNode,typeof l.componentWillUnmount=="function"&&d7(t,e,l)),_t(a,e,t);break;case 21:_t(a,e,t);break;case 22:de=(l=de)||t.memoizedState!==null,_t(a,e,t),de=l;break;default:_t(a,e,t)}}function b7(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null))){a=a.dehydrated;try{ni(a)}catch(t){Ya(e,e.return,t)}}}function j7(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null&&(a=a.dehydrated,a!==null))))try{ni(a)}catch(t){Ya(e,e.return,t)}}function l8(a){switch(a.tag){case 31:case 13:case 19:var e=a.stateNode;return e===null&&(e=a.stateNode=new p7),e;case 22:return a=a.stateNode,e=a._retryCache,e===null&&(e=a._retryCache=new p7),e;default:throw Error(s(435,a.tag))}}function bs(a,e){var t=l8(a);e.forEach(function(l){if(!t.has(l)){t.add(l);var u=f8.bind(null,a,l);l.then(u,u)}})}function Pe(a,e){var t=e.deletions;if(t!==null)for(var l=0;l<t.length;l++){var u=t[l],c=a,y=e,b=y;a:for(;b!==null;){switch(b.tag){case 27:if(xn(b.type)){$a=b.stateNode,Ke=!1;break a}break;case 5:$a=b.stateNode,Ke=!1;break a;case 3:case 4:$a=b.stateNode.containerInfo,Ke=!0;break a}b=b.return}if($a===null)throw Error(s(160));A7(c,y,u),$a=null,Ke=!1,c=u.alternate,c!==null&&(c.return=null),u.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)M7(e,a),e=e.sibling}var mt=null;function M7(a,e){var t=a.alternate,l=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:Pe(e,a),Ue(a),l&4&&(vn(3,a,a.return),Wi(3,a),vn(5,a,a.return));break;case 1:Pe(e,a),Ue(a),l&512&&(de||t===null||St(t,t.return)),l&64&&Vt&&(a=a.updateQueue,a!==null&&(l=a.callbacks,l!==null&&(t=a.shared.hiddenCallbacks,a.shared.hiddenCallbacks=t===null?l:t.concat(l))));break;case 26:var u=mt;if(Pe(e,a),Ue(a),l&512&&(de||t===null||St(t,t.return)),l&4){var c=t!==null?t.memoizedState:null;if(l=a.memoizedState,t===null)if(l===null)if(a.stateNode===null){a:{l=a.type,t=a.memoizedProps,u=u.ownerDocument||u;e:switch(l){case"title":c=u.getElementsByTagName("title")[0],(!c||c[Mi]||c[je]||c.namespaceURI==="http://www.w3.org/2000/svg"||c.hasAttribute("itemprop"))&&(c=u.createElement(l),u.head.insertBefore(c,u.querySelector("head > title"))),xe(c,l,t),c[je]=a,ye(c),l=c;break a;case"link":var y=M2("link","href",u).get(l+(t.href||""));if(y){for(var b=0;b<y.length;b++)if(c=y[b],c.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&c.getAttribute("rel")===(t.rel==null?null:t.rel)&&c.getAttribute("title")===(t.title==null?null:t.title)&&c.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){y.splice(b,1);break e}}c=u.createElement(l),xe(c,l,t),u.head.appendChild(c);break;case"meta":if(y=M2("meta","content",u).get(l+(t.content||""))){for(b=0;b<y.length;b++)if(c=y[b],c.getAttribute("content")===(t.content==null?null:""+t.content)&&c.getAttribute("name")===(t.name==null?null:t.name)&&c.getAttribute("property")===(t.property==null?null:t.property)&&c.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&c.getAttribute("charset")===(t.charSet==null?null:t.charSet)){y.splice(b,1);break e}}c=u.createElement(l),xe(c,l,t),u.head.appendChild(c);break;default:throw Error(s(468,l))}c[je]=a,ye(c),l=c}a.stateNode=l}else S2(u,a.type,a.stateNode);else a.stateNode=j2(u,l,a.memoizedProps);else c!==l?(c===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):c.count--,l===null?S2(u,a.type,a.stateNode):j2(u,l,a.memoizedProps)):l===null&&a.stateNode!==null&&Fo(a,a.memoizedProps,t.memoizedProps)}break;case 27:Pe(e,a),Ue(a),l&512&&(de||t===null||St(t,t.return)),t!==null&&l&4&&Fo(a,a.memoizedProps,t.memoizedProps);break;case 5:if(Pe(e,a),Ue(a),l&512&&(de||t===null||St(t,t.return)),a.flags&32){u=a.stateNode;try{kl(u,"")}catch(na){Ya(a,a.return,na)}}l&4&&a.stateNode!=null&&(u=a.memoizedProps,Fo(a,u,t!==null?t.memoizedProps:u)),l&1024&&(ac=!0);break;case 6:if(Pe(e,a),Ue(a),l&4){if(a.stateNode===null)throw Error(s(162));l=a.memoizedProps,t=a.stateNode;try{t.nodeValue=l}catch(na){Ya(a,a.return,na)}}break;case 3:if(Us=null,u=mt,mt=Ks(e.containerInfo),Pe(e,a),mt=u,Ue(a),l&4&&t!==null&&t.memoizedState.isDehydrated)try{ni(e.containerInfo)}catch(na){Ya(a,a.return,na)}ac&&(ac=!1,S7(a));break;case 4:l=mt,mt=Ks(a.stateNode.containerInfo),Pe(e,a),Ue(a),mt=l;break;case 12:Pe(e,a),Ue(a);break;case 31:Pe(e,a),Ue(a),l&4&&(l=a.updateQueue,l!==null&&(a.updateQueue=null,bs(a,l)));break;case 13:Pe(e,a),Ue(a),a.child.flags&8192&&a.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(Ms=le()),l&4&&(l=a.updateQueue,l!==null&&(a.updateQueue=null,bs(a,l)));break;case 22:u=a.memoizedState!==null;var w=t!==null&&t.memoizedState!==null,P=Vt,Y=de;if(Vt=P||u,de=Y||w,Pe(e,a),de=Y,Vt=P,Ue(a),l&8192)a:for(e=a.stateNode,e._visibility=u?e._visibility&-2:e._visibility|1,u&&(t===null||w||Vt||de||sl(a)),t=null,e=a;;){if(e.tag===5||e.tag===26){if(t===null){w=t=e;try{if(c=w.stateNode,u)y=c.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none";else{b=w.stateNode;var q=w.memoizedProps.style,U=q!=null&&q.hasOwnProperty("display")?q.display:null;b.style.display=U==null||typeof U=="boolean"?"":(""+U).trim()}}catch(na){Ya(w,w.return,na)}}}else if(e.tag===6){if(t===null){w=e;try{w.stateNode.nodeValue=u?"":w.memoizedProps}catch(na){Ya(w,w.return,na)}}}else if(e.tag===18){if(t===null){w=e;try{var H=w.stateNode;u?d2(H,!0):d2(w.stateNode,!1)}catch(na){Ya(w,w.return,na)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===a)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break a;for(;e.sibling===null;){if(e.return===null||e.return===a)break a;t===e&&(t=null),e=e.return}t===e&&(t=null),e.sibling.return=e.return,e=e.sibling}l&4&&(l=a.updateQueue,l!==null&&(t=l.retryQueue,t!==null&&(l.retryQueue=null,bs(a,t))));break;case 19:Pe(e,a),Ue(a),l&4&&(l=a.updateQueue,l!==null&&(a.updateQueue=null,bs(a,l)));break;case 30:break;case 21:break;default:Pe(e,a),Ue(a)}}function Ue(a){var e=a.flags;if(e&2){try{for(var t,l=a.return;l!==null;){if(m7(l)){t=l;break}l=l.return}if(t==null)throw Error(s(160));switch(t.tag){case 27:var u=t.stateNode,c=Io(a);As(a,c,u);break;case 5:var y=t.stateNode;t.flags&32&&(kl(y,""),t.flags&=-33);var b=Io(a);As(a,b,y);break;case 3:case 4:var w=t.stateNode.containerInfo,P=Io(a);$o(a,P,w);break;default:throw Error(s(161))}}catch(Y){Ya(a,a.return,Y)}a.flags&=-3}e&4096&&(a.flags&=-4097)}function S7(a){if(a.subtreeFlags&1024)for(a=a.child;a!==null;){var e=a;S7(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),a=a.sibling}}function Wt(a,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)y7(a,e.alternate,e),e=e.sibling}function sl(a){for(a=a.child;a!==null;){var e=a;switch(e.tag){case 0:case 11:case 14:case 15:vn(4,e,e.return),sl(e);break;case 1:St(e,e.return);var t=e.stateNode;typeof t.componentWillUnmount=="function"&&d7(e,e.return,t),sl(e);break;case 27:lr(e.stateNode);case 26:case 5:St(e,e.return),sl(e);break;case 22:e.memoizedState===null&&sl(e);break;case 30:sl(e);break;default:sl(e)}a=a.sibling}}function Zt(a,e,t){for(t=t&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var l=e.alternate,u=a,c=e,y=c.flags;switch(c.tag){case 0:case 11:case 15:Zt(u,c,t),Wi(4,c);break;case 1:if(Zt(u,c,t),l=c,u=l.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(P){Ya(l,l.return,P)}if(l=c,u=l.updateQueue,u!==null){var b=l.stateNode;try{var w=u.shared.hiddenCallbacks;if(w!==null)for(u.shared.hiddenCallbacks=null,u=0;u<w.length;u++)a1(w[u],b)}catch(P){Ya(l,l.return,P)}}t&&y&64&&h7(c),Zi(c,c.return);break;case 27:g7(c);case 26:case 5:Zt(u,c,t),t&&l===null&&y&4&&f7(c),Zi(c,c.return);break;case 12:Zt(u,c,t);break;case 31:Zt(u,c,t),t&&y&4&&b7(u,c);break;case 13:Zt(u,c,t),t&&y&4&&j7(u,c);break;case 22:c.memoizedState===null&&Zt(u,c,t),Zi(c,c.return);break;case 30:break;default:Zt(u,c,t)}e=e.sibling}}function ec(a,e){var t=null;a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==t&&(a!=null&&a.refCount++,t!=null&&Pi(t))}function tc(a,e){a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&Pi(a))}function gt(a,e,t,l){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)w7(a,e,t,l),e=e.sibling}function w7(a,e,t,l){var u=e.flags;switch(e.tag){case 0:case 11:case 15:gt(a,e,t,l),u&2048&&Wi(9,e);break;case 1:gt(a,e,t,l);break;case 3:gt(a,e,t,l),u&2048&&(a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&Pi(a)));break;case 12:if(u&2048){gt(a,e,t,l),a=e.stateNode;try{var c=e.memoizedProps,y=c.id,b=c.onPostCommit;typeof b=="function"&&b(y,e.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(w){Ya(e,e.return,w)}}else gt(a,e,t,l);break;case 31:gt(a,e,t,l);break;case 13:gt(a,e,t,l);break;case 23:break;case 22:c=e.stateNode,y=e.alternate,e.memoizedState!==null?c._visibility&2?gt(a,e,t,l):Xi(a,e):c._visibility&2?gt(a,e,t,l):(c._visibility|=2,Vl(a,e,t,l,(e.subtreeFlags&10256)!==0||!1)),u&2048&&ec(y,e);break;case 24:gt(a,e,t,l),u&2048&&tc(e.alternate,e);break;default:gt(a,e,t,l)}}function Vl(a,e,t,l,u){for(u=u&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=a,y=e,b=t,w=l,P=y.flags;switch(y.tag){case 0:case 11:case 15:Vl(c,y,b,w,u),Wi(8,y);break;case 23:break;case 22:var Y=y.stateNode;y.memoizedState!==null?Y._visibility&2?Vl(c,y,b,w,u):Xi(c,y):(Y._visibility|=2,Vl(c,y,b,w,u)),u&&P&2048&&ec(y.alternate,y);break;case 24:Vl(c,y,b,w,u),u&&P&2048&&tc(y.alternate,y);break;default:Vl(c,y,b,w,u)}e=e.sibling}}function Xi(a,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=a,l=e,u=l.flags;switch(l.tag){case 22:Xi(t,l),u&2048&&ec(l.alternate,l);break;case 24:Xi(t,l),u&2048&&tc(l.alternate,l);break;default:Xi(t,l)}e=e.sibling}}var Fi=8192;function _l(a,e,t){if(a.subtreeFlags&Fi)for(a=a.child;a!==null;)x7(a,e,t),a=a.sibling}function x7(a,e,t){switch(a.tag){case 26:_l(a,e,t),a.flags&Fi&&a.memoizedState!==null&&J8(t,mt,a.memoizedState,a.memoizedProps);break;case 5:_l(a,e,t);break;case 3:case 4:var l=mt;mt=Ks(a.stateNode.containerInfo),_l(a,e,t),mt=l;break;case 22:a.memoizedState===null&&(l=a.alternate,l!==null&&l.memoizedState!==null?(l=Fi,Fi=16777216,_l(a,e,t),Fi=l):_l(a,e,t));break;default:_l(a,e,t)}}function k7(a){var e=a.alternate;if(e!==null&&(a=e.child,a!==null)){e.child=null;do e=a.sibling,a.sibling=null,a=e;while(a!==null)}}function Ii(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var l=e[t];ve=l,C7(l,a)}k7(a)}if(a.subtreeFlags&10256)for(a=a.child;a!==null;)N7(a),a=a.sibling}function N7(a){switch(a.tag){case 0:case 11:case 15:Ii(a),a.flags&2048&&vn(9,a,a.return);break;case 3:Ii(a);break;case 12:Ii(a);break;case 22:var e=a.stateNode;a.memoizedState!==null&&e._visibility&2&&(a.return===null||a.return.tag!==13)?(e._visibility&=-3,js(a)):Ii(a);break;default:Ii(a)}}function js(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var l=e[t];ve=l,C7(l,a)}k7(a)}for(a=a.child;a!==null;){switch(e=a,e.tag){case 0:case 11:case 15:vn(8,e,e.return),js(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,js(e));break;default:js(e)}a=a.sibling}}function C7(a,e){for(;ve!==null;){var t=ve;switch(t.tag){case 0:case 11:case 15:vn(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var l=t.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Pi(t.memoizedState.cache)}if(l=t.child,l!==null)l.return=t,ve=l;else a:for(t=a;ve!==null;){l=ve;var u=l.sibling,c=l.return;if(v7(l),l===t){ve=null;break a}if(u!==null){u.return=c,ve=u;break a}ve=c}}}var i8={getCacheForType:function(a){var e=Se(oe),t=e.data.get(a);return t===void 0&&(t=a(),e.data.set(a,t)),t},cacheSignal:function(){return Se(oe).controller.signal}},r8=typeof WeakMap=="function"?WeakMap:Map,Ha=0,_a=null,Ba=null,Da=0,Qa=0,qe=null,An=!1,Wl=!1,nc=!1,Xt=0,te=0,bn=0,ul=0,lc=0,Ve=0,Zl=0,$i=null,Re=null,ic=!1,Ms=0,T7=0,Ss=1/0,ws=null,jn=null,me=0,Mn=null,Xl=null,Ft=0,rc=0,sc=null,B7=null,ar=0,uc=null;function _e(){return(Ha&2)!==0&&Da!==0?Da&-Da:R.T!==null?mc():Vh()}function z7(){if(Ve===0)if((Da&536870912)===0||Pa){var a=Dr;Dr<<=1,(Dr&3932160)===0&&(Dr=262144),Ve=a}else Ve=536870912;return a=Ye.current,a!==null&&(a.flags|=32),Ve}function Oe(a,e,t){(a===_a&&(Qa===2||Qa===9)||a.cancelPendingCommit!==null)&&(Fl(a,0),Sn(a,Da,Ve,!1)),ji(a,t),((Ha&2)===0||a!==_a)&&(a===_a&&((Ha&2)===0&&(ul|=t),te===4&&Sn(a,Da,Ve,!1)),wt(a))}function D7(a,e,t){if((Ha&6)!==0)throw Error(s(327));var l=!t&&(e&127)===0&&(e&a.expiredLanes)===0||bi(a,e),u=l?o8(a,e):cc(a,e,!0),c=l;do{if(u===0){Wl&&!l&&Sn(a,e,0,!1);break}else{if(t=a.current.alternate,c&&!s8(t)){u=cc(a,e,!1),c=!1;continue}if(u===2){if(c=e,a.errorRecoveryDisabledLanes&c)var y=0;else y=a.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){e=y;a:{var b=a;u=$i;var w=b.current.memoizedState.isDehydrated;if(w&&(Fl(b,y).flags|=256),y=cc(b,y,!1),y!==2){if(nc&&!w){b.errorRecoveryDisabledLanes|=c,ul|=c,u=4;break a}c=Re,Re=u,c!==null&&(Re===null?Re=c:Re.push.apply(Re,c))}u=y}if(c=!1,u!==2)continue}}if(u===1){Fl(a,0),Sn(a,e,0,!0);break}a:{switch(l=a,c=u,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e)break;case 6:Sn(l,e,Ve,!An);break a;case 2:Re=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(u=Ms+300-le(),10<u)){if(Sn(l,e,Ve,!An),Kr(l,0,!0)!==0)break a;Ft=e,l.timeoutHandle=o2(E7.bind(null,l,t,Re,ws,ic,e,Ve,ul,Zl,An,c,"Throttled",-0,0),u);break a}E7(l,t,Re,ws,ic,e,Ve,ul,Zl,An,c,null,-0,0)}}break}while(!0);wt(a)}function E7(a,e,t,l,u,c,y,b,w,P,Y,q,U,H){if(a.timeoutHandle=-1,q=e.subtreeFlags,q&8192||(q&16785408)===16785408){q={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ut},x7(e,c,q);var na=(c&62914560)===c?Ms-le():(c&4194048)===c?T7-le():0;if(na=q8(q,na),na!==null){Ft=c,a.cancelPendingCommit=na(L7.bind(null,a,e,c,t,l,u,y,b,w,Y,q,null,U,H)),Sn(a,c,y,!P);return}}L7(a,e,c,t,l,u,y,b,w)}function s8(a){for(var e=a;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var l=0;l<t.length;l++){var u=t[l],c=u.getSnapshot;u=u.value;try{if(!Le(c(),u))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Sn(a,e,t,l){e&=~lc,e&=~ul,a.suspendedLanes|=e,a.pingedLanes&=~e,l&&(a.warmLanes|=e),l=a.expirationTimes;for(var u=e;0<u;){var c=31-Be(u),y=1<<c;l[c]=-1,u&=~y}t!==0&&Yh(a,t,e)}function xs(){return(Ha&6)===0?(er(0),!1):!0}function oc(){if(Ba!==null){if(Qa===0)var a=Ba.return;else a=Ba,Ht=$n=null,xo(a),Ll=null,Ri=0,a=Ba;for(;a!==null;)c7(a.alternate,a),a=a.return;Ba=null}}function Fl(a,e){var t=a.timeoutHandle;t!==-1&&(a.timeoutHandle=-1,N8(t)),t=a.cancelPendingCommit,t!==null&&(a.cancelPendingCommit=null,t()),Ft=0,oc(),_a=a,Ba=t=Ot(a.current,null),Da=e,Qa=0,qe=null,An=!1,Wl=bi(a,e),nc=!1,Zl=Ve=lc=ul=bn=te=0,Re=$i=null,ic=!1,(e&8)!==0&&(e|=e&32);var l=a.entangledLanes;if(l!==0)for(a=a.entanglements,l&=e;0<l;){var u=31-Be(l),c=1<<u;e|=a[u],l&=~c}return Xt=e,Vr(),t}function K7(a,e){wa=null,R.H=qi,e===Hl||e===as?(e=Xd(),Qa=3):e===fo?(e=Xd(),Qa=4):Qa=e===Lo?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,qe=e,Ba===null&&(te=1,ms(a,et(e,a.current)))}function P7(){var a=Ye.current;return a===null?!0:(Da&4194048)===Da?it===null:(Da&62914560)===Da||(Da&536870912)!==0?a===it:!1}function U7(){var a=R.H;return R.H=qi,a===null?qi:a}function R7(){var a=R.A;return R.A=i8,a}function ks(){te=4,An||(Da&4194048)!==Da&&Ye.current!==null||(Wl=!0),(bn&134217727)===0&&(ul&134217727)===0||_a===null||Sn(_a,Da,Ve,!1)}function cc(a,e,t){var l=Ha;Ha|=2;var u=U7(),c=R7();(_a!==a||Da!==e)&&(ws=null,Fl(a,e)),e=!1;var y=te;a:do try{if(Qa!==0&&Ba!==null){var b=Ba,w=qe;switch(Qa){case 8:oc(),y=6;break a;case 3:case 2:case 9:case 6:Ye.current===null&&(e=!0);var P=Qa;if(Qa=0,qe=null,Il(a,b,w,P),t&&Wl){y=0;break a}break;default:P=Qa,Qa=0,qe=null,Il(a,b,w,P)}}u8(),y=te;break}catch(Y){K7(a,Y)}while(!0);return e&&a.shellSuspendCounter++,Ht=$n=null,Ha=l,R.H=u,R.A=c,Ba===null&&(_a=null,Da=0,Vr()),y}function u8(){for(;Ba!==null;)O7(Ba)}function o8(a,e){var t=Ha;Ha|=2;var l=U7(),u=R7();_a!==a||Da!==e?(ws=null,Ss=le()+500,Fl(a,e)):Wl=bi(a,e);a:do try{if(Qa!==0&&Ba!==null){e=Ba;var c=qe;e:switch(Qa){case 1:Qa=0,qe=null,Il(a,e,c,1);break;case 2:case 9:if(Wd(c)){Qa=0,qe=null,G7(e);break}e=function(){Qa!==2&&Qa!==9||_a!==a||(Qa=7),wt(a)},c.then(e,e);break a;case 3:Qa=7;break a;case 4:Qa=5;break a;case 7:Wd(c)?(Qa=0,qe=null,G7(e)):(Qa=0,qe=null,Il(a,e,c,7));break;case 5:var y=null;switch(Ba.tag){case 26:y=Ba.memoizedState;case 5:case 27:var b=Ba;if(y?w2(y):b.stateNode.complete){Qa=0,qe=null;var w=b.sibling;if(w!==null)Ba=w;else{var P=b.return;P!==null?(Ba=P,Ns(P)):Ba=null}break e}}Qa=0,qe=null,Il(a,e,c,5);break;case 6:Qa=0,qe=null,Il(a,e,c,6);break;case 8:oc(),te=6;break a;default:throw Error(s(462))}}c8();break}catch(Y){K7(a,Y)}while(!0);return Ht=$n=null,R.H=l,R.A=u,Ha=t,Ba!==null?0:(_a=null,Da=0,Vr(),te)}function c8(){for(;Ba!==null&&!Kt();)O7(Ba)}function O7(a){var e=u7(a.alternate,a,Xt);a.memoizedProps=a.pendingProps,e===null?Ns(a):Ba=e}function G7(a){var e=a,t=e.alternate;switch(e.tag){case 15:case 0:e=t7(t,e,e.pendingProps,e.type,void 0,Da);break;case 11:e=t7(t,e,e.pendingProps,e.type.render,e.ref,Da);break;case 5:xo(e);default:c7(t,e),e=Ba=Rd(e,Xt),e=u7(t,e,Xt)}a.memoizedProps=a.pendingProps,e===null?Ns(a):Ba=e}function Il(a,e,t,l){Ht=$n=null,xo(e),Ll=null,Ri=0;var u=e.return;try{if(Im(a,u,e,t,Da)){te=1,ms(a,et(t,a.current)),Ba=null;return}}catch(c){if(u!==null)throw Ba=u,c;te=1,ms(a,et(t,a.current)),Ba=null;return}e.flags&32768?(Pa||l===1?a=!0:Wl||(Da&536870912)!==0?a=!1:(An=a=!0,(l===2||l===9||l===3||l===6)&&(l=Ye.current,l!==null&&l.tag===13&&(l.flags|=16384))),H7(e,a)):Ns(e)}function Ns(a){var e=a;do{if((e.flags&32768)!==0){H7(e,An);return}a=e.return;var t=e8(e.alternate,e,Xt);if(t!==null){Ba=t;return}if(e=e.sibling,e!==null){Ba=e;return}Ba=e=a}while(e!==null);te===0&&(te=5)}function H7(a,e){do{var t=t8(a.alternate,a);if(t!==null){t.flags&=32767,Ba=t;return}if(t=a.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(a=a.sibling,a!==null)){Ba=a;return}Ba=a=t}while(a!==null);te=6,Ba=null}function L7(a,e,t,l,u,c,y,b,w){a.cancelPendingCommit=null;do Cs();while(me!==0);if((Ha&6)!==0)throw Error(s(327));if(e!==null){if(e===a.current)throw Error(s(177));if(c=e.lanes|e.childLanes,c|=Fu,Y0(a,t,c,y,b,w),a===_a&&(Ba=_a=null,Da=0),Xl=e,Mn=a,Ft=t,rc=c,sc=u,B7=l,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(a.callbackNode=null,a.callbackPriority=0,m8(vl,function(){return V7(),null})):(a.callbackNode=null,a.callbackPriority=0),l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=R.T,R.T=null,u=$.p,$.p=2,y=Ha,Ha|=4;try{n8(a,e,t)}finally{Ha=y,$.p=u,R.T=l}}me=1,Q7(),Y7(),J7()}}function Q7(){if(me===1){me=0;var a=Mn,e=Xl,t=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||t){t=R.T,R.T=null;var l=$.p;$.p=2;var u=Ha;Ha|=4;try{M7(e,a);var c=Mc,y=Cd(a.containerInfo),b=c.focusedElem,w=c.selectionRange;if(y!==b&&b&&b.ownerDocument&&Nd(b.ownerDocument.documentElement,b)){if(w!==null&&Vu(b)){var P=w.start,Y=w.end;if(Y===void 0&&(Y=P),"selectionStart"in b)b.selectionStart=P,b.selectionEnd=Math.min(Y,b.value.length);else{var q=b.ownerDocument||document,U=q&&q.defaultView||window;if(U.getSelection){var H=U.getSelection(),na=b.textContent.length,pa=Math.min(w.start,na),Va=w.end===void 0?pa:Math.min(w.end,na);!H.extend&&pa>Va&&(y=Va,Va=pa,pa=y);var D=kd(b,pa),T=kd(b,Va);if(D&&T&&(H.rangeCount!==1||H.anchorNode!==D.node||H.anchorOffset!==D.offset||H.focusNode!==T.node||H.focusOffset!==T.offset)){var K=q.createRange();K.setStart(D.node,D.offset),H.removeAllRanges(),pa>Va?(H.addRange(K),H.extend(T.node,T.offset)):(K.setEnd(T.node,T.offset),H.addRange(K))}}}}for(q=[],H=b;H=H.parentNode;)H.nodeType===1&&q.push({element:H,left:H.scrollLeft,top:H.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<q.length;b++){var J=q[b];J.element.scrollLeft=J.left,J.element.scrollTop=J.top}}Hs=!!jc,Mc=jc=null}finally{Ha=u,$.p=l,R.T=t}}a.current=e,me=2}}function Y7(){if(me===2){me=0;var a=Mn,e=Xl,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=R.T,R.T=null;var l=$.p;$.p=2;var u=Ha;Ha|=4;try{y7(a,e.alternate,e)}finally{Ha=u,$.p=l,R.T=t}}me=3}}function J7(){if(me===4||me===3){me=0,Te();var a=Mn,e=Xl,t=Ft,l=B7;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?me=5:(me=0,Xl=Mn=null,q7(a,a.pendingLanes));var u=a.pendingLanes;if(u===0&&(jn=null),Nu(t),e=e.stateNode,ka&&typeof ka.onCommitFiberRoot=="function")try{ka.onCommitFiberRoot(ga,e,void 0,(e.current.flags&128)===128)}catch{}if(l!==null){e=R.T,u=$.p,$.p=2,R.T=null;try{for(var c=a.onRecoverableError,y=0;y<l.length;y++){var b=l[y];c(b.value,{componentStack:b.stack})}}finally{R.T=e,$.p=u}}(Ft&3)!==0&&Cs(),wt(a),u=a.pendingLanes,(t&261930)!==0&&(u&42)!==0?a===uc?ar++:(ar=0,uc=a):ar=0,er(0)}}function q7(a,e){(a.pooledCacheLanes&=e)===0&&(e=a.pooledCache,e!=null&&(a.pooledCache=null,Pi(e)))}function Cs(){return Q7(),Y7(),J7(),V7()}function V7(){if(me!==5)return!1;var a=Mn,e=rc;rc=0;var t=Nu(Ft),l=R.T,u=$.p;try{$.p=32>t?32:t,R.T=null,t=sc,sc=null;var c=Mn,y=Ft;if(me=0,Xl=Mn=null,Ft=0,(Ha&6)!==0)throw Error(s(331));var b=Ha;if(Ha|=4,N7(c.current),w7(c,c.current,y,t),Ha=b,er(0,!1),ka&&typeof ka.onPostCommitFiberRoot=="function")try{ka.onPostCommitFiberRoot(ga,c)}catch{}return!0}finally{$.p=u,R.T=l,q7(a,e)}}function _7(a,e,t){e=et(t,e),e=Ho(a.stateNode,e,2),a=gn(a,e,2),a!==null&&(ji(a,2),wt(a))}function Ya(a,e,t){if(a.tag===3)_7(a,a,t);else for(;e!==null;){if(e.tag===3){_7(e,a,t);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(jn===null||!jn.has(l))){a=et(t,a),t=W1(2),l=gn(e,t,2),l!==null&&(Z1(t,l,e,a),ji(l,2),wt(l));break}}e=e.return}}function hc(a,e,t){var l=a.pingCache;if(l===null){l=a.pingCache=new r8;var u=new Set;l.set(e,u)}else u=l.get(e),u===void 0&&(u=new Set,l.set(e,u));u.has(t)||(nc=!0,u.add(t),a=h8.bind(null,a,e,t),e.then(a,a))}function h8(a,e,t){var l=a.pingCache;l!==null&&l.delete(e),a.pingedLanes|=a.suspendedLanes&t,a.warmLanes&=~t,_a===a&&(Da&t)===t&&(te===4||te===3&&(Da&62914560)===Da&&300>le()-Ms?(Ha&2)===0&&Fl(a,0):lc|=t,Zl===Da&&(Zl=0)),wt(a)}function W7(a,e){e===0&&(e=Qh()),a=Xn(a,e),a!==null&&(ji(a,e),wt(a))}function d8(a){var e=a.memoizedState,t=0;e!==null&&(t=e.retryLane),W7(a,t)}function f8(a,e){var t=0;switch(a.tag){case 31:case 13:var l=a.stateNode,u=a.memoizedState;u!==null&&(t=u.retryLane);break;case 19:l=a.stateNode;break;case 22:l=a.stateNode._retryCache;break;default:throw Error(s(314))}l!==null&&l.delete(e),W7(a,t)}function m8(a,e){return Ka(a,e)}var Ts=null,$l=null,dc=!1,Bs=!1,fc=!1,wn=0;function wt(a){a!==$l&&a.next===null&&($l===null?Ts=$l=a:$l=$l.next=a),Bs=!0,dc||(dc=!0,p8())}function er(a,e){if(!fc&&Bs){fc=!0;do for(var t=!1,l=Ts;l!==null;){if(a!==0){var u=l.pendingLanes;if(u===0)var c=0;else{var y=l.suspendedLanes,b=l.pingedLanes;c=(1<<31-Be(42|a)+1)-1,c&=u&~(y&~b),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(t=!0,I7(l,c))}else c=Da,c=Kr(l,l===_a?c:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(c&3)===0||bi(l,c)||(t=!0,I7(l,c));l=l.next}while(t);fc=!1}}function g8(){Z7()}function Z7(){Bs=dc=!1;var a=0;wn!==0&&k8()&&(a=wn);for(var e=le(),t=null,l=Ts;l!==null;){var u=l.next,c=X7(l,e);c===0?(l.next=null,t===null?Ts=u:t.next=u,u===null&&($l=t)):(t=l,(a!==0||(c&3)!==0)&&(Bs=!0)),l=u}me!==0&&me!==5||er(a),wn!==0&&(wn=0)}function X7(a,e){for(var t=a.suspendedLanes,l=a.pingedLanes,u=a.expirationTimes,c=a.pendingLanes&-62914561;0<c;){var y=31-Be(c),b=1<<y,w=u[y];w===-1?((b&t)===0||(b&l)!==0)&&(u[y]=Q0(b,e)):w<=e&&(a.expiredLanes|=b),c&=~b}if(e=_a,t=Da,t=Kr(a,a===e?t:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),l=a.callbackNode,t===0||a===e&&(Qa===2||Qa===9)||a.cancelPendingCommit!==null)return l!==null&&l!==null&&Wa(l),a.callbackNode=null,a.callbackPriority=0;if((t&3)===0||bi(a,t)){if(e=t&-t,e===a.callbackPriority)return e;switch(l!==null&&Wa(l),Nu(t)){case 2:case 8:t=yl;break;case 32:t=vl;break;case 268435456:t=Al;break;default:t=vl}return l=F7.bind(null,a),t=Ka(t,l),a.callbackPriority=e,a.callbackNode=t,e}return l!==null&&l!==null&&Wa(l),a.callbackPriority=2,a.callbackNode=null,2}function F7(a,e){if(me!==0&&me!==5)return a.callbackNode=null,a.callbackPriority=0,null;var t=a.callbackNode;if(Cs()&&a.callbackNode!==t)return null;var l=Da;return l=Kr(a,a===_a?l:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),l===0?null:(D7(a,l,e),X7(a,le()),a.callbackNode!=null&&a.callbackNode===t?F7.bind(null,a):null)}function I7(a,e){if(Cs())return null;D7(a,e,!0)}function p8(){C8(function(){(Ha&6)!==0?Ka(vi,g8):Z7()})}function mc(){if(wn===0){var a=Ol;a===0&&(a=zr,zr<<=1,(zr&261888)===0&&(zr=256)),wn=a}return wn}function $7(a){return a==null||typeof a=="symbol"||typeof a=="boolean"?null:typeof a=="function"?a:Or(""+a)}function a2(a,e){var t=e.ownerDocument.createElement("input");return t.name=e.name,t.value=e.value,a.id&&t.setAttribute("form",a.id),e.parentNode.insertBefore(t,e),a=new FormData(a),t.parentNode.removeChild(t),a}function y8(a,e,t,l,u){if(e==="submit"&&t&&t.stateNode===u){var c=$7((u[De]||null).action),y=l.submitter;y&&(e=(e=y[De]||null)?$7(e.formAction):y.getAttribute("formAction"),e!==null&&(c=e,y=null));var b=new Qr("action","action",null,l,u);a.push({event:b,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(wn!==0){var w=y?a2(u,y):new FormData(u);Ko(t,{pending:!0,data:w,method:u.method,action:c},null,w)}}else typeof c=="function"&&(b.preventDefault(),w=y?a2(u,y):new FormData(u),Ko(t,{pending:!0,data:w,method:u.method,action:c},c,w))},currentTarget:u}]})}}for(var gc=0;gc<Xu.length;gc++){var pc=Xu[gc],v8=pc.toLowerCase(),A8=pc[0].toUpperCase()+pc.slice(1);ft(v8,"on"+A8)}ft(zd,"onAnimationEnd"),ft(Dd,"onAnimationIteration"),ft(Ed,"onAnimationStart"),ft("dblclick","onDoubleClick"),ft("focusin","onFocus"),ft("focusout","onBlur"),ft(Pm,"onTransitionRun"),ft(Um,"onTransitionStart"),ft(Rm,"onTransitionCancel"),ft(Kd,"onTransitionEnd"),wl("onMouseEnter",["mouseout","mouseover"]),wl("onMouseLeave",["mouseout","mouseover"]),wl("onPointerEnter",["pointerout","pointerover"]),wl("onPointerLeave",["pointerout","pointerover"]),Vn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Vn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Vn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Vn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Vn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Vn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),b8=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tr));function e2(a,e){e=(e&4)!==0;for(var t=0;t<a.length;t++){var l=a[t],u=l.event;l=l.listeners;a:{var c=void 0;if(e)for(var y=l.length-1;0<=y;y--){var b=l[y],w=b.instance,P=b.currentTarget;if(b=b.listener,w!==c&&u.isPropagationStopped())break a;c=b,u.currentTarget=P;try{c(u)}catch(Y){qr(Y)}u.currentTarget=null,c=w}else for(y=0;y<l.length;y++){if(b=l[y],w=b.instance,P=b.currentTarget,b=b.listener,w!==c&&u.isPropagationStopped())break a;c=b,u.currentTarget=P;try{c(u)}catch(Y){qr(Y)}u.currentTarget=null,c=w}}}}function za(a,e){var t=e[Cu];t===void 0&&(t=e[Cu]=new Set);var l=a+"__bubble";t.has(l)||(t2(e,a,2,!1),t.add(l))}function yc(a,e,t){var l=0;e&&(l|=4),t2(t,a,l,e)}var zs="_reactListening"+Math.random().toString(36).slice(2);function vc(a){if(!a[zs]){a[zs]=!0,Zh.forEach(function(t){t!=="selectionchange"&&(b8.has(t)||yc(t,!1,a),yc(t,!0,a))});var e=a.nodeType===9?a:a.ownerDocument;e===null||e[zs]||(e[zs]=!0,yc("selectionchange",!1,e))}}function t2(a,e,t,l){switch(z2(e)){case 2:var u=W8;break;case 8:u=Z8;break;default:u=Ec}t=u.bind(null,e,t,a),u=void 0,!Ru||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(u=!0),l?u!==void 0?a.addEventListener(e,t,{capture:!0,passive:u}):a.addEventListener(e,t,!0):u!==void 0?a.addEventListener(e,t,{passive:u}):a.addEventListener(e,t,!1)}function Ac(a,e,t,l,u){var c=l;if((e&1)===0&&(e&2)===0&&l!==null)a:for(;;){if(l===null)return;var y=l.tag;if(y===3||y===4){var b=l.stateNode.containerInfo;if(b===u)break;if(y===4)for(y=l.return;y!==null;){var w=y.tag;if((w===3||w===4)&&y.stateNode.containerInfo===u)return;y=y.return}for(;b!==null;){if(y=jl(b),y===null)return;if(w=y.tag,w===5||w===6||w===26||w===27){l=c=y;continue a}b=b.parentNode}}l=l.return}sd(function(){var P=c,Y=Pu(t),q=[];a:{var U=Pd.get(a);if(U!==void 0){var H=Qr,na=a;switch(a){case"keypress":if(Hr(t)===0)break a;case"keydown":case"keyup":H=fm;break;case"focusin":na="focus",H=Lu;break;case"focusout":na="blur",H=Lu;break;case"beforeblur":case"afterblur":H=Lu;break;case"click":if(t.button===2)break a;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":H=cd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":H=em;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":H=pm;break;case zd:case Dd:case Ed:H=lm;break;case Kd:H=vm;break;case"scroll":case"scrollend":H=$0;break;case"wheel":H=bm;break;case"copy":case"cut":case"paste":H=rm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":H=dd;break;case"toggle":case"beforetoggle":H=Mm}var pa=(e&4)!==0,Va=!pa&&(a==="scroll"||a==="scrollend"),D=pa?U!==null?U+"Capture":null:U;pa=[];for(var T=P,K;T!==null;){var J=T;if(K=J.stateNode,J=J.tag,J!==5&&J!==26&&J!==27||K===null||D===null||(J=wi(T,D),J!=null&&pa.push(nr(T,J,K))),Va)break;T=T.return}0<pa.length&&(U=new H(U,na,null,t,Y),q.push({event:U,listeners:pa}))}}if((e&7)===0){a:{if(U=a==="mouseover"||a==="pointerover",H=a==="mouseout"||a==="pointerout",U&&t!==Ku&&(na=t.relatedTarget||t.fromElement)&&(jl(na)||na[bl]))break a;if((H||U)&&(U=Y.window===Y?Y:(U=Y.ownerDocument)?U.defaultView||U.parentWindow:window,H?(na=t.relatedTarget||t.toElement,H=P,na=na?jl(na):null,na!==null&&(Va=d(na),pa=na.tag,na!==Va||pa!==5&&pa!==27&&pa!==6)&&(na=null)):(H=null,na=P),H!==na)){if(pa=cd,J="onMouseLeave",D="onMouseEnter",T="mouse",(a==="pointerout"||a==="pointerover")&&(pa=dd,J="onPointerLeave",D="onPointerEnter",T="pointer"),Va=H==null?U:Si(H),K=na==null?U:Si(na),U=new pa(J,T+"leave",H,t,Y),U.target=Va,U.relatedTarget=K,J=null,jl(Y)===P&&(pa=new pa(D,T+"enter",na,t,Y),pa.target=K,pa.relatedTarget=Va,J=pa),Va=J,H&&na)e:{for(pa=j8,D=H,T=na,K=0,J=D;J;J=pa(J))K++;J=0;for(var da=T;da;da=pa(da))J++;for(;0<K-J;)D=pa(D),K--;for(;0<J-K;)T=pa(T),J--;for(;K--;){if(D===T||T!==null&&D===T.alternate){pa=D;break e}D=pa(D),T=pa(T)}pa=null}else pa=null;H!==null&&n2(q,U,H,pa,!1),na!==null&&Va!==null&&n2(q,Va,na,pa,!0)}}a:{if(U=P?Si(P):window,H=U.nodeName&&U.nodeName.toLowerCase(),H==="select"||H==="input"&&U.type==="file")var Oa=bd;else if(vd(U))if(jd)Oa=Dm;else{Oa=Bm;var sa=Tm}else H=U.nodeName,!H||H.toLowerCase()!=="input"||U.type!=="checkbox"&&U.type!=="radio"?P&&Eu(P.elementType)&&(Oa=bd):Oa=zm;if(Oa&&(Oa=Oa(a,P))){Ad(q,Oa,t,Y);break a}sa&&sa(a,U,P),a==="focusout"&&P&&U.type==="number"&&P.memoizedProps.value!=null&&Du(U,"number",U.value)}switch(sa=P?Si(P):window,a){case"focusin":(vd(sa)||sa.contentEditable==="true")&&(Bl=sa,_u=P,Di=null);break;case"focusout":Di=_u=Bl=null;break;case"mousedown":Wu=!0;break;case"contextmenu":case"mouseup":case"dragend":Wu=!1,Td(q,t,Y);break;case"selectionchange":if(Km)break;case"keydown":case"keyup":Td(q,t,Y)}var Na;if(Yu)a:{switch(a){case"compositionstart":var Ea="onCompositionStart";break a;case"compositionend":Ea="onCompositionEnd";break a;case"compositionupdate":Ea="onCompositionUpdate";break a}Ea=void 0}else Tl?pd(a,t)&&(Ea="onCompositionEnd"):a==="keydown"&&t.keyCode===229&&(Ea="onCompositionStart");Ea&&(fd&&t.locale!=="ko"&&(Tl||Ea!=="onCompositionStart"?Ea==="onCompositionEnd"&&Tl&&(Na=ud()):(un=Y,Ou="value"in un?un.value:un.textContent,Tl=!0)),sa=Ds(P,Ea),0<sa.length&&(Ea=new hd(Ea,a,null,t,Y),q.push({event:Ea,listeners:sa}),Na?Ea.data=Na:(Na=yd(t),Na!==null&&(Ea.data=Na)))),(Na=wm?xm(a,t):km(a,t))&&(Ea=Ds(P,"onBeforeInput"),0<Ea.length&&(sa=new hd("onBeforeInput","beforeinput",null,t,Y),q.push({event:sa,listeners:Ea}),sa.data=Na)),y8(q,a,P,t,Y)}e2(q,e)})}function nr(a,e,t){return{instance:a,listener:e,currentTarget:t}}function Ds(a,e){for(var t=e+"Capture",l=[];a!==null;){var u=a,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=wi(a,t),u!=null&&l.unshift(nr(a,u,c)),u=wi(a,e),u!=null&&l.push(nr(a,u,c))),a.tag===3)return l;a=a.return}return[]}function j8(a){if(a===null)return null;do a=a.return;while(a&&a.tag!==5&&a.tag!==27);return a||null}function n2(a,e,t,l,u){for(var c=e._reactName,y=[];t!==null&&t!==l;){var b=t,w=b.alternate,P=b.stateNode;if(b=b.tag,w!==null&&w===l)break;b!==5&&b!==26&&b!==27||P===null||(w=P,u?(P=wi(t,c),P!=null&&y.unshift(nr(t,P,w))):u||(P=wi(t,c),P!=null&&y.push(nr(t,P,w)))),t=t.return}y.length!==0&&a.push({event:e,listeners:y})}var M8=/\r\n?/g,S8=/\u0000|\uFFFD/g;function l2(a){return(typeof a=="string"?a:""+a).replace(M8,`
`).replace(S8,"")}function i2(a,e){return e=l2(e),l2(a)===e}function qa(a,e,t,l,u,c){switch(t){case"children":typeof l=="string"?e==="body"||e==="textarea"&&l===""||kl(a,l):(typeof l=="number"||typeof l=="bigint")&&e!=="body"&&kl(a,""+l);break;case"className":Ur(a,"class",l);break;case"tabIndex":Ur(a,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Ur(a,t,l);break;case"style":id(a,l,c);break;case"data":if(e!=="object"){Ur(a,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||t!=="href")){a.removeAttribute(t);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){a.removeAttribute(t);break}l=Or(""+l),a.setAttribute(t,l);break;case"action":case"formAction":if(typeof l=="function"){a.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(t==="formAction"?(e!=="input"&&qa(a,e,"name",u.name,u,null),qa(a,e,"formEncType",u.formEncType,u,null),qa(a,e,"formMethod",u.formMethod,u,null),qa(a,e,"formTarget",u.formTarget,u,null)):(qa(a,e,"encType",u.encType,u,null),qa(a,e,"method",u.method,u,null),qa(a,e,"target",u.target,u,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){a.removeAttribute(t);break}l=Or(""+l),a.setAttribute(t,l);break;case"onClick":l!=null&&(a.onclick=Ut);break;case"onScroll":l!=null&&za("scroll",a);break;case"onScrollEnd":l!=null&&za("scrollend",a);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(s(61));if(t=l.__html,t!=null){if(u.children!=null)throw Error(s(60));a.innerHTML=t}}break;case"multiple":a.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":a.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){a.removeAttribute("xlink:href");break}t=Or(""+l),a.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?a.setAttribute(t,""+l):a.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?a.setAttribute(t,""):a.removeAttribute(t);break;case"capture":case"download":l===!0?a.setAttribute(t,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?a.setAttribute(t,l):a.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?a.setAttribute(t,l):a.removeAttribute(t);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?a.removeAttribute(t):a.setAttribute(t,l);break;case"popover":za("beforetoggle",a),za("toggle",a),Pr(a,"popover",l);break;case"xlinkActuate":Pt(a,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Pt(a,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Pt(a,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Pt(a,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Pt(a,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Pt(a,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Pt(a,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Pt(a,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Pt(a,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Pr(a,"is",l);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=F0.get(t)||t,Pr(a,t,l))}}function bc(a,e,t,l,u,c){switch(t){case"style":id(a,l,c);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(s(61));if(t=l.__html,t!=null){if(u.children!=null)throw Error(s(60));a.innerHTML=t}}break;case"children":typeof l=="string"?kl(a,l):(typeof l=="number"||typeof l=="bigint")&&kl(a,""+l);break;case"onScroll":l!=null&&za("scroll",a);break;case"onScrollEnd":l!=null&&za("scrollend",a);break;case"onClick":l!=null&&(a.onclick=Ut);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Xh.hasOwnProperty(t))a:{if(t[0]==="o"&&t[1]==="n"&&(u=t.endsWith("Capture"),e=t.slice(2,u?t.length-7:void 0),c=a[De]||null,c=c!=null?c[t]:null,typeof c=="function"&&a.removeEventListener(e,c,u),typeof l=="function")){typeof c!="function"&&c!==null&&(t in a?a[t]=null:a.hasAttribute(t)&&a.removeAttribute(t)),a.addEventListener(e,l,u);break a}t in a?a[t]=l:l===!0?a.setAttribute(t,""):Pr(a,t,l)}}}function xe(a,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":za("error",a),za("load",a);var l=!1,u=!1,c;for(c in t)if(t.hasOwnProperty(c)){var y=t[c];if(y!=null)switch(c){case"src":l=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:qa(a,e,c,y,t,null)}}u&&qa(a,e,"srcSet",t.srcSet,t,null),l&&qa(a,e,"src",t.src,t,null);return;case"input":za("invalid",a);var b=c=y=u=null,w=null,P=null;for(l in t)if(t.hasOwnProperty(l)){var Y=t[l];if(Y!=null)switch(l){case"name":u=Y;break;case"type":y=Y;break;case"checked":w=Y;break;case"defaultChecked":P=Y;break;case"value":c=Y;break;case"defaultValue":b=Y;break;case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(s(137,e));break;default:qa(a,e,l,Y,t,null)}}ed(a,c,b,w,P,y,u,!1);return;case"select":za("invalid",a),l=y=c=null;for(u in t)if(t.hasOwnProperty(u)&&(b=t[u],b!=null))switch(u){case"value":c=b;break;case"defaultValue":y=b;break;case"multiple":l=b;default:qa(a,e,u,b,t,null)}e=c,t=y,a.multiple=!!l,e!=null?xl(a,!!l,e,!1):t!=null&&xl(a,!!l,t,!0);return;case"textarea":za("invalid",a),c=u=l=null;for(y in t)if(t.hasOwnProperty(y)&&(b=t[y],b!=null))switch(y){case"value":l=b;break;case"defaultValue":u=b;break;case"children":c=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:qa(a,e,y,b,t,null)}nd(a,l,u,c);return;case"option":for(w in t)t.hasOwnProperty(w)&&(l=t[w],l!=null)&&(w==="selected"?a.selected=l&&typeof l!="function"&&typeof l!="symbol":qa(a,e,w,l,t,null));return;case"dialog":za("beforetoggle",a),za("toggle",a),za("cancel",a),za("close",a);break;case"iframe":case"object":za("load",a);break;case"video":case"audio":for(l=0;l<tr.length;l++)za(tr[l],a);break;case"image":za("error",a),za("load",a);break;case"details":za("toggle",a);break;case"embed":case"source":case"link":za("error",a),za("load",a);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(P in t)if(t.hasOwnProperty(P)&&(l=t[P],l!=null))switch(P){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:qa(a,e,P,l,t,null)}return;default:if(Eu(e)){for(Y in t)t.hasOwnProperty(Y)&&(l=t[Y],l!==void 0&&bc(a,e,Y,l,t,void 0));return}}for(b in t)t.hasOwnProperty(b)&&(l=t[b],l!=null&&qa(a,e,b,l,t,null))}function w8(a,e,t,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,y=null,b=null,w=null,P=null,Y=null;for(H in t){var q=t[H];if(t.hasOwnProperty(H)&&q!=null)switch(H){case"checked":break;case"value":break;case"defaultValue":w=q;default:l.hasOwnProperty(H)||qa(a,e,H,null,l,q)}}for(var U in l){var H=l[U];if(q=t[U],l.hasOwnProperty(U)&&(H!=null||q!=null))switch(U){case"type":c=H;break;case"name":u=H;break;case"checked":P=H;break;case"defaultChecked":Y=H;break;case"value":y=H;break;case"defaultValue":b=H;break;case"children":case"dangerouslySetInnerHTML":if(H!=null)throw Error(s(137,e));break;default:H!==q&&qa(a,e,U,H,l,q)}}zu(a,y,b,w,P,Y,c,u);return;case"select":H=y=b=U=null;for(c in t)if(w=t[c],t.hasOwnProperty(c)&&w!=null)switch(c){case"value":break;case"multiple":H=w;default:l.hasOwnProperty(c)||qa(a,e,c,null,l,w)}for(u in l)if(c=l[u],w=t[u],l.hasOwnProperty(u)&&(c!=null||w!=null))switch(u){case"value":U=c;break;case"defaultValue":b=c;break;case"multiple":y=c;default:c!==w&&qa(a,e,u,c,l,w)}e=b,t=y,l=H,U!=null?xl(a,!!t,U,!1):!!l!=!!t&&(e!=null?xl(a,!!t,e,!0):xl(a,!!t,t?[]:"",!1));return;case"textarea":H=U=null;for(b in t)if(u=t[b],t.hasOwnProperty(b)&&u!=null&&!l.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:qa(a,e,b,null,l,u)}for(y in l)if(u=l[y],c=t[y],l.hasOwnProperty(y)&&(u!=null||c!=null))switch(y){case"value":U=u;break;case"defaultValue":H=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==c&&qa(a,e,y,u,l,c)}td(a,U,H);return;case"option":for(var na in t)U=t[na],t.hasOwnProperty(na)&&U!=null&&!l.hasOwnProperty(na)&&(na==="selected"?a.selected=!1:qa(a,e,na,null,l,U));for(w in l)U=l[w],H=t[w],l.hasOwnProperty(w)&&U!==H&&(U!=null||H!=null)&&(w==="selected"?a.selected=U&&typeof U!="function"&&typeof U!="symbol":qa(a,e,w,U,l,H));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var pa in t)U=t[pa],t.hasOwnProperty(pa)&&U!=null&&!l.hasOwnProperty(pa)&&qa(a,e,pa,null,l,U);for(P in l)if(U=l[P],H=t[P],l.hasOwnProperty(P)&&U!==H&&(U!=null||H!=null))switch(P){case"children":case"dangerouslySetInnerHTML":if(U!=null)throw Error(s(137,e));break;default:qa(a,e,P,U,l,H)}return;default:if(Eu(e)){for(var Va in t)U=t[Va],t.hasOwnProperty(Va)&&U!==void 0&&!l.hasOwnProperty(Va)&&bc(a,e,Va,void 0,l,U);for(Y in l)U=l[Y],H=t[Y],!l.hasOwnProperty(Y)||U===H||U===void 0&&H===void 0||bc(a,e,Y,U,l,H);return}}for(var D in t)U=t[D],t.hasOwnProperty(D)&&U!=null&&!l.hasOwnProperty(D)&&qa(a,e,D,null,l,U);for(q in l)U=l[q],H=t[q],!l.hasOwnProperty(q)||U===H||U==null&&H==null||qa(a,e,q,U,l,H)}function r2(a){switch(a){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function x8(){if(typeof performance.getEntriesByType=="function"){for(var a=0,e=0,t=performance.getEntriesByType("resource"),l=0;l<t.length;l++){var u=t[l],c=u.transferSize,y=u.initiatorType,b=u.duration;if(c&&b&&r2(y)){for(y=0,b=u.responseEnd,l+=1;l<t.length;l++){var w=t[l],P=w.startTime;if(P>b)break;var Y=w.transferSize,q=w.initiatorType;Y&&r2(q)&&(w=w.responseEnd,y+=Y*(w<b?1:(b-P)/(w-P)))}if(--l,e+=8*(c+y)/(u.duration/1e3),a++,10<a)break}}if(0<a)return e/a/1e6}return navigator.connection&&(a=navigator.connection.downlink,typeof a=="number")?a:5}var jc=null,Mc=null;function Es(a){return a.nodeType===9?a:a.ownerDocument}function s2(a){switch(a){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function u2(a,e){if(a===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return a===1&&e==="foreignObject"?0:a}function Sc(a,e){return a==="textarea"||a==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var wc=null;function k8(){var a=window.event;return a&&a.type==="popstate"?a===wc?!1:(wc=a,!0):(wc=null,!1)}var o2=typeof setTimeout=="function"?setTimeout:void 0,N8=typeof clearTimeout=="function"?clearTimeout:void 0,c2=typeof Promise=="function"?Promise:void 0,C8=typeof queueMicrotask=="function"?queueMicrotask:typeof c2<"u"?function(a){return c2.resolve(null).then(a).catch(T8)}:o2;function T8(a){setTimeout(function(){throw a})}function xn(a){return a==="head"}function h2(a,e){var t=e,l=0;do{var u=t.nextSibling;if(a.removeChild(t),u&&u.nodeType===8)if(t=u.data,t==="/$"||t==="/&"){if(l===0){a.removeChild(u),ni(e);return}l--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")l++;else if(t==="html")lr(a.ownerDocument.documentElement);else if(t==="head"){t=a.ownerDocument.head,lr(t);for(var c=t.firstChild;c;){var y=c.nextSibling,b=c.nodeName;c[Mi]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&c.rel.toLowerCase()==="stylesheet"||t.removeChild(c),c=y}}else t==="body"&&lr(a.ownerDocument.body);t=u}while(t);ni(e)}function d2(a,e){var t=a;a=0;do{var l=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(a===0)break;a--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||a++;t=l}while(t)}function xc(a){var e=a.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":xc(t),Tu(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}a.removeChild(t)}}function B8(a,e,t,l){for(;a.nodeType===1;){var u=t;if(a.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(a.nodeName!=="INPUT"||a.type!=="hidden"))break}else if(l){if(!a[Mi])switch(e){case"meta":if(!a.hasAttribute("itemprop"))break;return a;case"link":if(c=a.getAttribute("rel"),c==="stylesheet"&&a.hasAttribute("data-precedence"))break;if(c!==u.rel||a.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||a.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||a.getAttribute("title")!==(u.title==null?null:u.title))break;return a;case"style":if(a.hasAttribute("data-precedence"))break;return a;case"script":if(c=a.getAttribute("src"),(c!==(u.src==null?null:u.src)||a.getAttribute("type")!==(u.type==null?null:u.type)||a.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&a.hasAttribute("async")&&!a.hasAttribute("itemprop"))break;return a;default:return a}}else if(e==="input"&&a.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&a.getAttribute("name")===c)return a}else return a;if(a=rt(a.nextSibling),a===null)break}return null}function z8(a,e,t){if(e==="")return null;for(;a.nodeType!==3;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!t||(a=rt(a.nextSibling),a===null))return null;return a}function f2(a,e){for(;a.nodeType!==8;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!e||(a=rt(a.nextSibling),a===null))return null;return a}function kc(a){return a.data==="$?"||a.data==="$~"}function Nc(a){return a.data==="$!"||a.data==="$?"&&a.ownerDocument.readyState!=="loading"}function D8(a,e){var t=a.ownerDocument;if(a.data==="$~")a._reactRetry=e;else if(a.data!=="$?"||t.readyState!=="loading")e();else{var l=function(){e(),t.removeEventListener("DOMContentLoaded",l)};t.addEventListener("DOMContentLoaded",l),a._reactRetry=l}}function rt(a){for(;a!=null;a=a.nextSibling){var e=a.nodeType;if(e===1||e===3)break;if(e===8){if(e=a.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return a}var Cc=null;function m2(a){a=a.nextSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="/$"||t==="/&"){if(e===0)return rt(a.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}a=a.nextSibling}return null}function g2(a){a=a.previousSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return a;e--}else t!=="/$"&&t!=="/&"||e++}a=a.previousSibling}return null}function p2(a,e,t){switch(e=Es(t),a){case"html":if(a=e.documentElement,!a)throw Error(s(452));return a;case"head":if(a=e.head,!a)throw Error(s(453));return a;case"body":if(a=e.body,!a)throw Error(s(454));return a;default:throw Error(s(451))}}function lr(a){for(var e=a.attributes;e.length;)a.removeAttributeNode(e[0]);Tu(a)}var st=new Map,y2=new Set;function Ks(a){return typeof a.getRootNode=="function"?a.getRootNode():a.nodeType===9?a:a.ownerDocument}var It=$.d;$.d={f:E8,r:K8,D:P8,C:U8,L:R8,m:O8,X:H8,S:G8,M:L8};function E8(){var a=It.f(),e=xs();return a||e}function K8(a){var e=Ml(a);e!==null&&e.tag===5&&e.type==="form"?K1(e):It.r(a)}var ai=typeof document>"u"?null:document;function v2(a,e,t){var l=ai;if(l&&typeof e=="string"&&e){var u=$e(e);u='link[rel="'+a+'"][href="'+u+'"]',typeof t=="string"&&(u+='[crossorigin="'+t+'"]'),y2.has(u)||(y2.add(u),a={rel:a,crossOrigin:t,href:e},l.querySelector(u)===null&&(e=l.createElement("link"),xe(e,"link",a),ye(e),l.head.appendChild(e)))}}function P8(a){It.D(a),v2("dns-prefetch",a,null)}function U8(a,e){It.C(a,e),v2("preconnect",a,e)}function R8(a,e,t){It.L(a,e,t);var l=ai;if(l&&a&&e){var u='link[rel="preload"][as="'+$e(e)+'"]';e==="image"&&t&&t.imageSrcSet?(u+='[imagesrcset="'+$e(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(u+='[imagesizes="'+$e(t.imageSizes)+'"]')):u+='[href="'+$e(a)+'"]';var c=u;switch(e){case"style":c=ei(a);break;case"script":c=ti(a)}st.has(c)||(a=A({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:a,as:e},t),st.set(c,a),l.querySelector(u)!==null||e==="style"&&l.querySelector(ir(c))||e==="script"&&l.querySelector(rr(c))||(e=l.createElement("link"),xe(e,"link",a),ye(e),l.head.appendChild(e)))}}function O8(a,e){It.m(a,e);var t=ai;if(t&&a){var l=e&&typeof e.as=="string"?e.as:"script",u='link[rel="modulepreload"][as="'+$e(l)+'"][href="'+$e(a)+'"]',c=u;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=ti(a)}if(!st.has(c)&&(a=A({rel:"modulepreload",href:a},e),st.set(c,a),t.querySelector(u)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(rr(c)))return}l=t.createElement("link"),xe(l,"link",a),ye(l),t.head.appendChild(l)}}}function G8(a,e,t){It.S(a,e,t);var l=ai;if(l&&a){var u=Sl(l).hoistableStyles,c=ei(a);e=e||"default";var y=u.get(c);if(!y){var b={loading:0,preload:null};if(y=l.querySelector(ir(c)))b.loading=5;else{a=A({rel:"stylesheet",href:a,"data-precedence":e},t),(t=st.get(c))&&Tc(a,t);var w=y=l.createElement("link");ye(w),xe(w,"link",a),w._p=new Promise(function(P,Y){w.onload=P,w.onerror=Y}),w.addEventListener("load",function(){b.loading|=1}),w.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Ps(y,e,l)}y={type:"stylesheet",instance:y,count:1,state:b},u.set(c,y)}}}function H8(a,e){It.X(a,e);var t=ai;if(t&&a){var l=Sl(t).hoistableScripts,u=ti(a),c=l.get(u);c||(c=t.querySelector(rr(u)),c||(a=A({src:a,async:!0},e),(e=st.get(u))&&Bc(a,e),c=t.createElement("script"),ye(c),xe(c,"link",a),t.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},l.set(u,c))}}function L8(a,e){It.M(a,e);var t=ai;if(t&&a){var l=Sl(t).hoistableScripts,u=ti(a),c=l.get(u);c||(c=t.querySelector(rr(u)),c||(a=A({src:a,async:!0,type:"module"},e),(e=st.get(u))&&Bc(a,e),c=t.createElement("script"),ye(c),xe(c,"link",a),t.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},l.set(u,c))}}function A2(a,e,t,l){var u=(u=ua.current)?Ks(u):null;if(!u)throw Error(s(446));switch(a){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(e=ei(t.href),t=Sl(u).hoistableStyles,l=t.get(e),l||(l={type:"style",instance:null,count:0,state:null},t.set(e,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){a=ei(t.href);var c=Sl(u).hoistableStyles,y=c.get(a);if(y||(u=u.ownerDocument||u,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(a,y),(c=u.querySelector(ir(a)))&&!c._p&&(y.instance=c,y.state.loading=5),st.has(a)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},st.set(a,t),c||Q8(u,a,t,y.state))),e&&l===null)throw Error(s(528,""));return y}if(e&&l!==null)throw Error(s(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=ti(t),t=Sl(u).hoistableScripts,l=t.get(e),l||(l={type:"script",instance:null,count:0,state:null},t.set(e,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,a))}}function ei(a){return'href="'+$e(a)+'"'}function ir(a){return'link[rel="stylesheet"]['+a+"]"}function b2(a){return A({},a,{"data-precedence":a.precedence,precedence:null})}function Q8(a,e,t,l){a.querySelector('link[rel="preload"][as="style"]['+e+"]")?l.loading=1:(e=a.createElement("link"),l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2}),xe(e,"link",t),ye(e),a.head.appendChild(e))}function ti(a){return'[src="'+$e(a)+'"]'}function rr(a){return"script[async]"+a}function j2(a,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var l=a.querySelector('style[data-href~="'+$e(t.href)+'"]');if(l)return e.instance=l,ye(l),l;var u=A({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return l=(a.ownerDocument||a).createElement("style"),ye(l),xe(l,"style",u),Ps(l,t.precedence,a),e.instance=l;case"stylesheet":u=ei(t.href);var c=a.querySelector(ir(u));if(c)return e.state.loading|=4,e.instance=c,ye(c),c;l=b2(t),(u=st.get(u))&&Tc(l,u),c=(a.ownerDocument||a).createElement("link"),ye(c);var y=c;return y._p=new Promise(function(b,w){y.onload=b,y.onerror=w}),xe(c,"link",l),e.state.loading|=4,Ps(c,t.precedence,a),e.instance=c;case"script":return c=ti(t.src),(u=a.querySelector(rr(c)))?(e.instance=u,ye(u),u):(l=t,(u=st.get(c))&&(l=A({},t),Bc(l,u)),a=a.ownerDocument||a,u=a.createElement("script"),ye(u),xe(u,"link",l),a.head.appendChild(u),e.instance=u);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,Ps(l,t.precedence,a));return e.instance}function Ps(a,e,t){for(var l=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=l.length?l[l.length-1]:null,c=u,y=0;y<l.length;y++){var b=l[y];if(b.dataset.precedence===e)c=b;else if(c!==u)break}c?c.parentNode.insertBefore(a,c.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(a,e.firstChild))}function Tc(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.title==null&&(a.title=e.title)}function Bc(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.integrity==null&&(a.integrity=e.integrity)}var Us=null;function M2(a,e,t){if(Us===null){var l=new Map,u=Us=new Map;u.set(t,l)}else u=Us,l=u.get(t),l||(l=new Map,u.set(t,l));if(l.has(a))return l;for(l.set(a,null),t=t.getElementsByTagName(a),u=0;u<t.length;u++){var c=t[u];if(!(c[Mi]||c[je]||a==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var y=c.getAttribute(e)||"";y=a+y;var b=l.get(y);b?b.push(c):l.set(y,[c])}}return l}function S2(a,e,t){a=a.ownerDocument||a,a.head.insertBefore(t,e==="title"?a.querySelector("head > title"):null)}function Y8(a,e,t){if(t===1||e.itemProp!=null)return!1;switch(a){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(a=e.disabled,typeof e.precedence=="string"&&a==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function w2(a){return!(a.type==="stylesheet"&&(a.state.loading&3)===0)}function J8(a,e,t,l){if(t.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var u=ei(l.href),c=e.querySelector(ir(u));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(a.count++,a=Rs.bind(a),e.then(a,a)),t.state.loading|=4,t.instance=c,ye(c);return}c=e.ownerDocument||e,l=b2(l),(u=st.get(u))&&Tc(l,u),c=c.createElement("link"),ye(c);var y=c;y._p=new Promise(function(b,w){y.onload=b,y.onerror=w}),xe(c,"link",l),t.instance=c}a.stylesheets===null&&(a.stylesheets=new Map),a.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(a.count++,t=Rs.bind(a),e.addEventListener("load",t),e.addEventListener("error",t))}}var zc=0;function q8(a,e){return a.stylesheets&&a.count===0&&Gs(a,a.stylesheets),0<a.count||0<a.imgCount?function(t){var l=setTimeout(function(){if(a.stylesheets&&Gs(a,a.stylesheets),a.unsuspend){var c=a.unsuspend;a.unsuspend=null,c()}},6e4+e);0<a.imgBytes&&zc===0&&(zc=62500*x8());var u=setTimeout(function(){if(a.waitingForImages=!1,a.count===0&&(a.stylesheets&&Gs(a,a.stylesheets),a.unsuspend)){var c=a.unsuspend;a.unsuspend=null,c()}},(a.imgBytes>zc?50:800)+e);return a.unsuspend=t,function(){a.unsuspend=null,clearTimeout(l),clearTimeout(u)}}:null}function Rs(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Gs(this,this.stylesheets);else if(this.unsuspend){var a=this.unsuspend;this.unsuspend=null,a()}}}var Os=null;function Gs(a,e){a.stylesheets=null,a.unsuspend!==null&&(a.count++,Os=new Map,e.forEach(V8,a),Os=null,Rs.call(a))}function V8(a,e){if(!(e.state.loading&4)){var t=Os.get(a);if(t)var l=t.get(null);else{t=new Map,Os.set(a,t);for(var u=a.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var y=u[c];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(t.set(y.dataset.precedence,y),l=y)}l&&t.set(null,l)}u=e.instance,y=u.getAttribute("data-precedence"),c=t.get(y)||l,c===l&&t.set(null,u),t.set(y,u),this.count++,l=Rs.bind(this),u.addEventListener("load",l),u.addEventListener("error",l),c?c.parentNode.insertBefore(u,c.nextSibling):(a=a.nodeType===9?a.head:a,a.insertBefore(u,a.firstChild)),e.state.loading|=4}}var sr={$$typeof:k,Provider:null,Consumer:null,_currentValue:ia,_currentValue2:ia,_threadCount:0};function _8(a,e,t,l,u,c,y,b,w){this.tag=1,this.containerInfo=a,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xu(0),this.hiddenUpdates=xu(null),this.identifierPrefix=l,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=w,this.incompleteTransitions=new Map}function x2(a,e,t,l,u,c,y,b,w,P,Y,q){return a=new _8(a,e,t,y,w,P,Y,q,b),e=1,c===!0&&(e|=24),c=Qe(3,null,null,e),a.current=c,c.stateNode=a,e=oo(),e.refCount++,a.pooledCache=e,e.refCount++,c.memoizedState={element:l,isDehydrated:t,cache:e},mo(c),a}function k2(a){return a?(a=El,a):El}function N2(a,e,t,l,u,c){u=k2(u),l.context===null?l.context=u:l.pendingContext=u,l=mn(e),l.payload={element:t},c=c===void 0?null:c,c!==null&&(l.callback=c),t=gn(a,l,e),t!==null&&(Oe(t,a,e),Gi(t,a,e))}function C2(a,e){if(a=a.memoizedState,a!==null&&a.dehydrated!==null){var t=a.retryLane;a.retryLane=t!==0&&t<e?t:e}}function Dc(a,e){C2(a,e),(a=a.alternate)&&C2(a,e)}function T2(a){if(a.tag===13||a.tag===31){var e=Xn(a,67108864);e!==null&&Oe(e,a,67108864),Dc(a,67108864)}}function B2(a){if(a.tag===13||a.tag===31){var e=_e();e=ku(e);var t=Xn(a,e);t!==null&&Oe(t,a,e),Dc(a,e)}}var Hs=!0;function W8(a,e,t,l){var u=R.T;R.T=null;var c=$.p;try{$.p=2,Ec(a,e,t,l)}finally{$.p=c,R.T=u}}function Z8(a,e,t,l){var u=R.T;R.T=null;var c=$.p;try{$.p=8,Ec(a,e,t,l)}finally{$.p=c,R.T=u}}function Ec(a,e,t,l){if(Hs){var u=Kc(l);if(u===null)Ac(a,e,l,Ls,t),D2(a,l);else if(F8(u,a,e,t,l))l.stopPropagation();else if(D2(a,l),e&4&&-1<X8.indexOf(a)){for(;u!==null;){var c=Ml(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var y=qn(c.pendingLanes);if(y!==0){var b=c;for(b.pendingLanes|=2,b.entangledLanes|=2;y;){var w=1<<31-Be(y);b.entanglements[1]|=w,y&=~w}wt(c),(Ha&6)===0&&(Ss=le()+500,er(0))}}break;case 31:case 13:b=Xn(c,2),b!==null&&Oe(b,c,2),xs(),Dc(c,2)}if(c=Kc(l),c===null&&Ac(a,e,l,Ls,t),c===u)break;u=c}u!==null&&l.stopPropagation()}else Ac(a,e,l,null,t)}}function Kc(a){return a=Pu(a),Pc(a)}var Ls=null;function Pc(a){if(Ls=null,a=jl(a),a!==null){var e=d(a);if(e===null)a=null;else{var t=e.tag;if(t===13){if(a=f(e),a!==null)return a;a=null}else if(t===31){if(a=g(e),a!==null)return a;a=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;a=null}else e!==a&&(a=null)}}return Ls=a,null}function z2(a){switch(a){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Yn()){case vi:return 2;case yl:return 8;case vl:case Br:return 32;case Al:return 268435456;default:return 32}default:return 32}}var Uc=!1,kn=null,Nn=null,Cn=null,ur=new Map,or=new Map,Tn=[],X8="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function D2(a,e){switch(a){case"focusin":case"focusout":kn=null;break;case"dragenter":case"dragleave":Nn=null;break;case"mouseover":case"mouseout":Cn=null;break;case"pointerover":case"pointerout":ur.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":or.delete(e.pointerId)}}function cr(a,e,t,l,u,c){return a===null||a.nativeEvent!==c?(a={blockedOn:e,domEventName:t,eventSystemFlags:l,nativeEvent:c,targetContainers:[u]},e!==null&&(e=Ml(e),e!==null&&T2(e)),a):(a.eventSystemFlags|=l,e=a.targetContainers,u!==null&&e.indexOf(u)===-1&&e.push(u),a)}function F8(a,e,t,l,u){switch(e){case"focusin":return kn=cr(kn,a,e,t,l,u),!0;case"dragenter":return Nn=cr(Nn,a,e,t,l,u),!0;case"mouseover":return Cn=cr(Cn,a,e,t,l,u),!0;case"pointerover":var c=u.pointerId;return ur.set(c,cr(ur.get(c)||null,a,e,t,l,u)),!0;case"gotpointercapture":return c=u.pointerId,or.set(c,cr(or.get(c)||null,a,e,t,l,u)),!0}return!1}function E2(a){var e=jl(a.target);if(e!==null){var t=d(e);if(t!==null){if(e=t.tag,e===13){if(e=f(t),e!==null){a.blockedOn=e,_h(a.priority,function(){B2(t)});return}}else if(e===31){if(e=g(t),e!==null){a.blockedOn=e,_h(a.priority,function(){B2(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){a.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}a.blockedOn=null}function Qs(a){if(a.blockedOn!==null)return!1;for(var e=a.targetContainers;0<e.length;){var t=Kc(a.nativeEvent);if(t===null){t=a.nativeEvent;var l=new t.constructor(t.type,t);Ku=l,t.target.dispatchEvent(l),Ku=null}else return e=Ml(t),e!==null&&T2(e),a.blockedOn=t,!1;e.shift()}return!0}function K2(a,e,t){Qs(a)&&t.delete(e)}function I8(){Uc=!1,kn!==null&&Qs(kn)&&(kn=null),Nn!==null&&Qs(Nn)&&(Nn=null),Cn!==null&&Qs(Cn)&&(Cn=null),ur.forEach(K2),or.forEach(K2)}function Ys(a,e){a.blockedOn===e&&(a.blockedOn=null,Uc||(Uc=!0,n.unstable_scheduleCallback(n.unstable_NormalPriority,I8)))}var Js=null;function P2(a){Js!==a&&(Js=a,n.unstable_scheduleCallback(n.unstable_NormalPriority,function(){Js===a&&(Js=null);for(var e=0;e<a.length;e+=3){var t=a[e],l=a[e+1],u=a[e+2];if(typeof l!="function"){if(Pc(l||t)===null)continue;break}var c=Ml(t);c!==null&&(a.splice(e,3),e-=3,Ko(c,{pending:!0,data:u,method:t.method,action:l},l,u))}}))}function ni(a){function e(w){return Ys(w,a)}kn!==null&&Ys(kn,a),Nn!==null&&Ys(Nn,a),Cn!==null&&Ys(Cn,a),ur.forEach(e),or.forEach(e);for(var t=0;t<Tn.length;t++){var l=Tn[t];l.blockedOn===a&&(l.blockedOn=null)}for(;0<Tn.length&&(t=Tn[0],t.blockedOn===null);)E2(t),t.blockedOn===null&&Tn.shift();if(t=(a.ownerDocument||a).$$reactFormReplay,t!=null)for(l=0;l<t.length;l+=3){var u=t[l],c=t[l+1],y=u[De]||null;if(typeof c=="function")y||P2(t);else if(y){var b=null;if(c&&c.hasAttribute("formAction")){if(u=c,y=c[De]||null)b=y.formAction;else if(Pc(u)!==null)continue}else b=y.action;typeof b=="function"?t[l+1]=b:(t.splice(l,3),l-=3),P2(t)}}}function U2(){function a(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(y){return u=y})},focusReset:"manual",scroll:"manual"})}function e(){u!==null&&(u(),u=null),l||setTimeout(t,20)}function t(){if(!l&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,u=null;return navigation.addEventListener("navigate",a),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){l=!0,navigation.removeEventListener("navigate",a),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),u!==null&&(u(),u=null)}}}function Rc(a){this._internalRoot=a}qs.prototype.render=Rc.prototype.render=function(a){var e=this._internalRoot;if(e===null)throw Error(s(409));var t=e.current,l=_e();N2(t,l,a,e,null,null)},qs.prototype.unmount=Rc.prototype.unmount=function(){var a=this._internalRoot;if(a!==null){this._internalRoot=null;var e=a.containerInfo;N2(a.current,2,null,a,null,null),xs(),e[bl]=null}};function qs(a){this._internalRoot=a}qs.prototype.unstable_scheduleHydration=function(a){if(a){var e=Vh();a={blockedOn:null,target:a,priority:e};for(var t=0;t<Tn.length&&e!==0&&e<Tn[t].priority;t++);Tn.splice(t,0,a),t===0&&E2(a)}};var R2=r.version;if(R2!=="19.2.3")throw Error(s(527,R2,"19.2.3"));$.findDOMNode=function(a){var e=a._reactInternals;if(e===void 0)throw typeof a.render=="function"?Error(s(188)):(a=Object.keys(a).join(","),Error(s(268,a)));return a=p(e),a=a!==null?v(a):null,a=a===null?null:a.stateNode,a};var $8={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:R,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vs=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vs.isDisabled&&Vs.supportsFiber)try{ga=Vs.inject($8),ka=Vs}catch{}}return dr.createRoot=function(a,e){if(!h(a))throw Error(s(299));var t=!1,l="",u=J1,c=q1,y=V1;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(u=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(y=e.onRecoverableError)),e=x2(a,1,!1,null,null,t,l,null,u,c,y,U2),a[bl]=e.current,vc(a),new Rc(e)},dr.hydrateRoot=function(a,e,t){if(!h(a))throw Error(s(299));var l=!1,u="",c=J1,y=q1,b=V1,w=null;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(u=t.identifierPrefix),t.onUncaughtError!==void 0&&(c=t.onUncaughtError),t.onCaughtError!==void 0&&(y=t.onCaughtError),t.onRecoverableError!==void 0&&(b=t.onRecoverableError),t.formState!==void 0&&(w=t.formState)),e=x2(a,1,!0,e,t??null,l,u,w,c,y,b,U2),e.context=k2(null),t=e.current,l=_e(),l=ku(l),u=mn(l),u.callback=null,gn(t,u,l),t=l,e.current.lanes=t,ji(e,t),wt(e),a[bl]=e.current,vc(a),new qs(e)},dr.version="19.2.3",dr}var _2;function c3(){if(_2)return Hc.exports;_2=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(r){console.error(r)}}return n(),Hc.exports=o3(),Hc.exports}var h3=c3();function W2(n,r){try{const i=window.localStorage.getItem(n);return i?JSON.parse(i):r}catch(i){return console.warn(`Could not read "${n}":`,i),r}}function su(n,r){const[i,s]=B.useState(()=>W2(n,r)),h=B.useRef(i),d=B.useRef(r),f=B.useCallback(g=>{const m=g instanceof Function?g(h.current):g;h.current=m,s(m);try{window.localStorage.setItem(n,JSON.stringify(m))}catch(p){console.warn(`Could not save "${n}":`,p)}},[n]);return B.useEffect(()=>{const g=m=>{m.key!==n&&m.key!==null||(h.current=W2(n,d.current),s(h.current))};return window.addEventListener("storage",g),()=>window.removeEventListener("storage",g)},[n]),[i,f]}const d3=`Mumbai|Maharashtra|19.073|72.883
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
Chiknayakanhalli|Karnataka|13.416|76.621`,f3=`Andorra|Andorra|42.5|1.517|Europe/Andorra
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
Harare|Zimbabwe|-17.833|31.05|Africa/Harare`,di={name:"New Delhi",latitude:28.6139,longitude:77.209,timezone:"Asia/Kolkata",timezoneOffset:5.5},m3=[{id:"new-delhi",name:"New Delhi",country:"India",latitude:28.6139,longitude:77.209,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"mumbai",name:"Mumbai",country:"India",latitude:19.076,longitude:72.8777,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"kolkata",name:"Kolkata",country:"India",latitude:22.5726,longitude:88.3639,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"chennai",name:"Chennai",country:"India",latitude:13.0827,longitude:80.2707,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"bangalore",name:"Bangalore",country:"India",latitude:12.9716,longitude:77.5946,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"hyderabad",name:"Hyderabad",country:"India",latitude:17.385,longitude:78.4867,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"ahmedabad",name:"Ahmedabad",country:"India",latitude:23.0225,longitude:72.5714,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"pune",name:"Pune",country:"India",latitude:18.5204,longitude:73.8567,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"jaipur",name:"Jaipur",country:"India",latitude:26.9124,longitude:75.7873,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"lucknow",name:"Lucknow",country:"India",latitude:26.8467,longitude:80.9462,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"varanasi",name:"Varanasi",country:"India",latitude:25.3176,longitude:82.9739,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"ujjain",name:"Ujjain",country:"India",latitude:23.1765,longitude:75.7885,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"patna",name:"Patna",country:"India",latitude:25.5941,longitude:85.1376,timezone:"Asia/Kolkata",timezoneOffset:5.5},{id:"karachi",name:"Karachi",country:"Pakistan",latitude:24.8607,longitude:67.0011,timezone:"Asia/Karachi",timezoneOffset:5},{id:"lahore",name:"Lahore",country:"Pakistan",latitude:31.5497,longitude:74.3436,timezone:"Asia/Karachi",timezoneOffset:5},{id:"islamabad",name:"Islamabad",country:"Pakistan",latitude:33.6844,longitude:73.0479,timezone:"Asia/Karachi",timezoneOffset:5},{id:"dhaka",name:"Dhaka",country:"Bangladesh",latitude:23.8103,longitude:90.4125,timezone:"Asia/Dhaka",timezoneOffset:6},{id:"kathmandu",name:"Kathmandu",country:"Nepal",latitude:27.7172,longitude:85.324,timezone:"Asia/Kathmandu",timezoneOffset:5.75},{id:"colombo",name:"Colombo",country:"Sri Lanka",latitude:6.9271,longitude:79.8612,timezone:"Asia/Colombo",timezoneOffset:5.5},{id:"dubai",name:"Dubai",country:"UAE",latitude:25.2048,longitude:55.2708,timezone:"Asia/Dubai",timezoneOffset:4},{id:"riyadh",name:"Riyadh",country:"Saudi Arabia",latitude:24.7136,longitude:46.6753,timezone:"Asia/Riyadh",timezoneOffset:3},{id:"mecca",name:"Mecca",country:"Saudi Arabia",latitude:21.4225,longitude:39.8262,timezone:"Asia/Riyadh",timezoneOffset:3},{id:"singapore",name:"Singapore",country:"Singapore",latitude:1.3521,longitude:103.8198,timezone:"Asia/Singapore",timezoneOffset:8},{id:"kuala-lumpur",name:"Kuala Lumpur",country:"Malaysia",latitude:3.139,longitude:101.6869,timezone:"Asia/Kuala_Lumpur",timezoneOffset:8},{id:"jakarta",name:"Jakarta",country:"Indonesia",latitude:-6.2088,longitude:106.8456,timezone:"Asia/Jakarta",timezoneOffset:7},{id:"london",name:"London",country:"UK",latitude:51.5074,longitude:-.1278,timezone:"Europe/London",timezoneOffset:0},{id:"new-york",name:"New York",country:"USA",latitude:40.7128,longitude:-74.006,timezone:"America/New_York",timezoneOffset:-5},{id:"los-angeles",name:"Los Angeles",country:"USA",latitude:34.0522,longitude:-118.2437,timezone:"America/Los_Angeles",timezoneOffset:-8},{id:"toronto",name:"Toronto",country:"Canada",latitude:43.6532,longitude:-79.3832,timezone:"America/Toronto",timezoneOffset:-5},{id:"sydney",name:"Sydney",country:"Australia",latitude:-33.8688,longitude:151.2093,timezone:"Australia/Sydney",timezoneOffset:11},{id:"melbourne",name:"Melbourne",country:"Australia",latitude:-37.8136,longitude:144.9631,timezone:"Australia/Melbourne",timezoneOffset:11},{id:"johannesburg",name:"Johannesburg",country:"South Africa",latitude:-26.2041,longitude:28.0473,timezone:"Africa/Johannesburg",timezoneOffset:2},{id:"nairobi",name:"Nairobi",country:"Kenya",latitude:-1.2921,longitude:36.8219,timezone:"Africa/Nairobi",timezoneOffset:3}],Z2={bengaluru:"bangalore",bangalore:"bengaluru",bombay:"mumbai",calcutta:"kolkata",madras:"chennai",gurgaon:"gurugram",gurugram:"gurgaon",allahabad:"prayagraj",prayagraj:"allahabad",baroda:"vadodara",mysore:"mysuru",mysuru:"mysore",panjim:"panaji",madgaon:"margao",trivandrum:"thiruvananthapuram",poona:"pune",benares:"varanasi",banaras:"varanasi",kashi:"varanasi",cochin:"kochi",kochi:"cochin",calicut:"kozhikode",mangalore:"mangaluru",mangaluru:"mangalore",pondicherry:"puducherry",simla:"shimla",vizag:"visakhapatnam",makkah:"mecca",madinah:"medina"},g3=`Panaji|Goa|15.499|73.828
Margao|Goa|15.273|73.958
Ponda|Goa|15.403|74.015
Bicholim|Goa|15.589|73.947
Canacona|Goa|15.01|74.05
Curchorem|Goa|15.263|74.109`,p3=`Medina|Saudi Arabia|24.469|39.611|Asia/Riyadh
Jeddah|Saudi Arabia|21.543|39.173|Asia/Riyadh
Abu Dhabi|United Arab Emirates|24.454|54.377|Asia/Dubai
Sharjah|United Arab Emirates|25.346|55.421|Asia/Dubai
Birmingham|Britain (UK)|52.486|-1.89|Europe/London
Manchester|Britain (UK)|53.481|-2.242|Europe/London
San Francisco|United States|37.775|-122.419|America/Los_Angeles
Houston|United States|29.76|-95.37|America/Chicago
Washington|United States|38.907|-77.037|America/New_York`,lu=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function Ff(n,r=new Date){try{const i=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:n,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"}).formatToParts(r).map(s=>[s.type,Number(s.value)]));return Math.round((Date.UTC(i.year,i.month-1,i.day,i.hour,i.minute)-r.getTime())/9e5)/4}catch{return 0}}let Jc=null;function y3(){if(Jc)return Jc;const n=new Set,r=[],i=h=>{const d=`${lu(h.name)}|${Math.round(h.latitude)}|${Math.round(h.longitude)}`;n.has(d)||(n.add(d),r.push({place:h,name:lu(h.name),region:lu(h.country)}))};m3.forEach(i);const s=(h,d)=>h.split(`
`).forEach(f=>{const[g,m,p,v,A=d??"UTC"]=f.split("|");i({id:`${g}-${p}-${v}`,name:g,country:d?`${m}, India`:m,latitude:Number(p),longitude:Number(v),timezone:A,timezoneOffset:d?5.5:NaN})});return s(g3,"Asia/Kolkata"),s(d3,"Asia/Kolkata"),s(p3),s(f3),Jc=r}function v3(n,r=12){const i=lu(n);if(!i)return[];const s=[i,...Z2[i]?[Z2[i]]:[]],h=d=>Math.min(...s.map(f=>d.name===f?0:d.name.startsWith(f)?1:` ${d.name}`.includes(` ${f}`)?2:d.region.startsWith(f)?3:d.name.includes(f)?4:` ${d.region}`.includes(` ${f}`)?5:9));return y3().map((d,f)=>({f:d,i:f,s:h(d)})).filter(d=>d.s<9).sort((d,f)=>d.s-f.s||d.i-f.i).slice(0,r).map(({f:{place:d}})=>Number.isNaN(d.timezoneOffset)?{...d,timezoneOffset:Ff(d.timezone)}:d)}function A3(n){const r=n.match(/^\s*(-?\d{1,2}(?:\.\d+)?)\s*[, ]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/);if(!r||!b3(Number(r[1]),Number(r[2])))return null;const i=Intl.DateTimeFormat().resolvedOptions().timeZone;return{id:"typed",name:`${r[1]}, ${r[2]}`,country:"These coordinates",latitude:Number(r[1]),longitude:Number(r[2]),timezone:i,timezoneOffset:Ff(i)}}function b3(n,r){return n>=-90&&n<=90&&r>=-180&&r<=180}function j3(n,r){const i=n>=0?"N":"S",s=r>=0?"E":"W";return`${Math.abs(n).toFixed(4)}°${i}, ${Math.abs(r).toFixed(4)}°${s}`}const qc=n=>({fontSize:34,fontWeight:"semibold",textColor:"",language:"english",headerFormat:"full",...n}),oi={theme:"light",layout:"horizontal",cellShape:"square",monthView:"month",primaryCalendar:"gregorian",enabledCalendars:["gregorian","hijri"],quickCalendars:["gregorian","hijri","panchang"],firstDayOfWeek:1,showSunTimes:!0,weekdayColors:{default:"",friday:"",saturday:"",sunday:""},weekdayColorMode:"text",weekdayHeader:{fontSize:12,fontWeight:"semibold",format:"short-cap"},headerTypography:{fontSize:32,fontWeight:"normal"},pictureHeader:{enabled:!1,imageData:"",height:"medium",fit:"cover",position:"center",borderRadius:"medium",showCaption:!1,caption:"",captionPosition:"below"},gregorianSettings:qc({}),hijriSettings:qc({language:"urdu"}),panchangSettings:qc({language:"hindi"}),hijriAdjustment:0,hijriRule:"local",monthSystem:"purnimanta",panchangAdjustment:0,moonIconStyle:"realistic",userLocation:di,englishOnly:!1,glance:"day"};function M3(n){if(!n.englishOnly)return n;const r=i=>({...i,language:"english"});return{...n,gregorianSettings:r(n.gregorianSettings),hijriSettings:r(n.hijriSettings),panchangSettings:r(n.panchangSettings)}}const xr=["gregorian","hijri","panchang"];function S3(n,r){const i=n.enabledCalendars.includes(r)?n.enabledCalendars:n.enabledCalendars.map(s=>s===n.primaryCalendar?r:s);return{primaryCalendar:r,enabledCalendars:xr.filter(s=>i.includes(s))}}function w3(n,r,i){return{enabledCalendars:xr.filter(s=>s===n.primaryCalendar||(s===r?i:n.enabledCalendars.includes(s)))}}const _s=n=>typeof n=="object"&&n!==null&&!Array.isArray(n),x3=new Set(["#000000","#1f2937","#059669","#7c3aed","#dc2626","#374151"]);function X2(n){if(!_s(n))return oi;const r=!("hijriRule"in n),i=Object.keys(n).length>0?{cellShape:"tall",theme:"dark"}:{},s={...oi,...i};for(const[g,m]of Object.entries(oi)){const p=n[g];if(p!=null)if(_s(m)){if(!_s(p))continue;const v=Object.fromEntries(Object.entries(p).filter(([A,j])=>A in m&&j!==void 0));if(r&&g!=="pictureHeader"&&g!=="userLocation")for(const[A,j]of Object.entries(v))(typeof j=="string"&&x3.has(j)||A==="fontSize"&&(j===70||j===24)||g==="weekdayHeader"&&A==="format")&&delete v[A];s[g]={...m,...v}}else typeof p==typeof m&&Array.isArray(p)===Array.isArray(m)&&(s[g]=p)}_s(n.calendars)&&(s.enabledCalendars=Object.keys(n.calendars).filter(g=>n.calendars[g]));const h=s,d=xr,f=d.filter(g=>h.enabledCalendars.includes(g));return d.includes(h.primaryCalendar)||(h.primaryCalendar="gregorian"),n.displayMode==="single"?h.enabledCalendars=[h.primaryCalendar]:h.enabledCalendars=f.includes(h.primaryCalendar)?f:[h.primaryCalendar,...f],h}const k3=n=>n?{...oi,theme:"dark",cellShape:"tall"}:oi,F2="calendar-settings-v4",I2=()=>window.AndroidBridge,If=B.createContext(void 0);function N3({children:n}){const[r,i]=su(F2,k3(I2()?.wasUpdated?.()??!1));B.useEffect(()=>{window.localStorage.getItem(F2)===null&&i(g=>g)},[i]);const s=B.useMemo(()=>M3(X2(r)),[r]),h=B.useCallback(g=>{i(m=>{const p=X2(m);return{...p,...g(p)}})},[i]),d=B.useMemo(()=>({updateSettings:g=>h(()=>g),updateWeekdayColors:g=>h(m=>({weekdayColors:{...m.weekdayColors,...g}})),updatePictureHeader:g=>h(m=>({pictureHeader:{...m.pictureHeader,...g}})),updateCalendarSettings:(g,m)=>h(p=>{const v=`${g}Settings`;return{[v]:{...p[v],...m}}}),updateHeaderTypography:g=>h(m=>({headerTypography:{...m.headerTypography,...g}})),updateWeekdayHeader:g=>h(m=>({weekdayHeader:{...m.weekdayHeader,...g}})),updateLocation:g=>h(()=>({userLocation:g})),setMain:g=>h(m=>S3(m,g)),setBeside:(g,m)=>h(p=>w3(p,g,m)),toggleTheme:()=>h(g=>({theme:g.theme==="dark"?"light":"dark"})),resetSettings:()=>i(oi)}),[h,i]);B.useEffect(()=>{document.documentElement.setAttribute("data-theme",s.theme),I2()?.setTheme?.(s.theme==="light")},[s.theme]);const f=B.useMemo(()=>({settings:s,...d}),[s,d]);return o.jsx(If.Provider,{value:f,children:n})}function pe(){const n=B.useContext(If);if(!n)throw new Error("useSettings must be used within a SettingsProvider");return n}const C3=[{id:"1",title:"New Year",date:"2026-01-01",emoji:"🎉",recurring:"yearly",calendarType:"gregorian"}],Vc=()=>`${Date.now()}-${Math.random().toString(36).slice(2,11)}`,$f=B.createContext(void 0);function T3({children:n}){const[r,i]=su("calendar-events",C3),[s,h]=su("calendar-trackers",[]),d=B.useCallback(j=>{const M={...j,id:Vc()};i(N=>[...N,M])},[i]),f=B.useCallback((j,M)=>{i(N=>N.map(E=>E.id===j?{...E,...M}:E))},[i]),g=B.useCallback(j=>{i(M=>M.filter(N=>N.id!==j))},[i]),m=B.useCallback(j=>{i(M=>[...M,...j.map(N=>({...N,id:Vc()}))])},[i]),p=B.useCallback(j=>{h(M=>j.id?M.map(N=>N.id===j.id?{...j,id:N.id}:N):[...M,{...j,id:Vc()}])},[h]),v=B.useCallback(j=>h(M=>M.filter(N=>N.id!==j)),[h]),A=B.useMemo(()=>({events:r,addEvent:d,addEvents:m,updateEvent:f,deleteEvent:g,trackers:s,saveTracker:p,deleteTracker:v}),[r,d,m,f,g,s,p,v]);return o.jsx($f.Provider,{value:A,children:n})}function Fe(){const n=B.useContext($f);if(n===void 0)throw new Error("useEvents must be used within an EventsProvider");return n}const gu={light:300,normal:400,semibold:600,bold:700},B3={small:"80px",medium:"120px",large:"160px",xlarge:"200px"},z3={none:"0",small:"0.375rem",medium:"0.5rem",large:"0.75rem"},D3={western:["0","1","2","3","4","5","6","7","8","9"],arabic:["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"],urdu:["۰","۱","۲","۳","۴","۵","۶","۷","۸","۹"],hindi:["०","१","२","३","४","५","६","७","८","९"]};function Ct(n,r){const i=D3[r];return String(n).split("").map(s=>{if(s==="-")return"-";if(s===".")return".";const h=parseInt(s,10);return isNaN(h)?s:i[h]}).join("")}const pu={english:{full:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],short:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],letter:["S","M","T","W","T","F","S"]},arabic:{full:["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"],short:["أحد","إثن","ثلا","أرب","خمي","جمع","سبت"],letter:["ح","ن","ث","ر","خ","ج","س"]},urdu:{full:["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"],short:["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"],letter:["ا","پ","م","ب","ج","ج","ہ"]},hindi:{full:["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"],short:["रवि","सोम","मंगल","बुध","गुरु","शुक्र","शनि"],letter:["र","सो","मं","बु","गु","शु","श"]}},E3={english:["January","February","March","April","May","June","July","August","September","October","November","December"],urdu:["جنوری","فروری","مارچ","اپریل","مئی","جون","جولائی","اگست","ستمبر","اکتوبر","نومبر","دسمبر"],hindi:["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"]},sh={english:["Muharram","Safar","Rabi al-Awwal","Rabi al-Thani","Jumada al-Awwal","Jumada al-Thani","Rajab","Shaban","Ramadan","Shawwal","Dhul Qadah","Dhul Hijjah"],arabic:["محرم","صفر","ربيع الأول","ربيع الثاني","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"],urdu:["محرم","صفر","ربیع الاول","ربیع الثانی","جمادی الاول","جمادی الثانی","رجب","شعبان","رمضان","شوال","ذوالقعدہ","ذوالحجہ"]},K3={english:["Chaitra","Vaishakha","Jyeshtha","Ashadha","Shravana","Bhadrapada","Ashwin","Kartik","Margashirsha","Pausha","Magha","Phalguna"],hindi:["चैत्र","वैशाख","ज्येष्ठ","आषाढ़","श्रावण","भाद्रपद","आश्विन","कार्तिक","मार्गशीर्ष","पौष","माघ","फाल्गुन"]};function pr(n,r,i){const s=n==="hijri"?sh:n==="panchang"?K3:E3;return(s[i]??s.english)[r-1]}const Rn=n=>n==="english"?"western":n,P3=[[175347046,0,0],[3341656,4.6692568,6283.07585],[34894,4.6261,12566.1517],[3497,2.7441,5753.3849],[3418,2.8289,3.5231],[3136,3.6277,77713.7715],[2676,4.4181,7860.4194],[2343,6.1352,3930.2097],[1324,.7425,11506.7698],[1273,2.0371,529.691],[1199,1.1096,1577.3435],[990,5.233,5884.927],[902,2.045,26.298],[857,3.508,398.149],[780,1.179,5223.694],[753,2.533,5507.553],[505,4.583,18849.228],[492,4.205,775.523],[357,2.92,.067],[317,5.849,11790.629],[284,1.899,796.298],[271,.315,10977.079],[243,.345,5486.778],[206,4.806,2544.314],[205,1.869,5573.143],[202,2.458,6069.777],[156,.833,213.299],[132,3.411,2942.463],[126,1.083,20.775],[115,.645,.98],[103,.636,4694.003],[102,.976,15720.839],[102,4.267,7.114],[99,6.21,2146.17],[98,.68,155.42],[86,5.98,161000.69],[85,1.3,6275.96],[85,3.67,71430.7],[80,1.81,17260.15],[79,3.04,12036.46],[75,1.76,5088.63],[74,3.5,3154.69],[74,4.68,801.82],[70,.83,9437.76],[62,3.98,8827.39],[61,1.82,7084.9],[57,2.78,6286.6],[56,4.39,14143.5],[56,3.47,6279.55],[52,.19,12139.55],[52,1.33,1748.02],[51,.28,5856.48],[49,.49,1194.45],[41,5.37,8429.24],[41,2.4,19651.05],[39,6.17,10447.39],[37,6.04,10213.29],[37,2.57,1059.38],[36,1.71,2352.87],[36,1.78,6812.77],[33,.59,17789.85],[30,.44,83996.85],[30,2.74,1349.87],[25,3.16,4690.48]],U3=[[628331966747,0,0],[206059,2.678235,6283.07585],[4303,2.6351,12566.1517],[425,1.59,3.523],[119,5.796,26.298],[109,2.966,1577.344],[93,2.59,18849.23],[72,1.14,529.69],[68,1.87,398.15],[67,4.41,5507.55],[59,2.89,5223.69],[56,2.17,155.42],[45,.4,796.3],[36,.47,775.52],[29,2.65,7.11],[21,5.34,.98],[19,1.85,5486.78],[19,4.97,213.3],[17,2.99,6275.96],[16,.03,2544.31],[16,1.43,2146.17],[15,1.21,10977.08],[12,2.83,1748.02],[12,3.26,5088.63],[12,5.27,1194.45],[12,2.08,4694],[11,.77,553.57],[10,1.3,6286.6],[10,4.24,1349.87],[9,2.7,242.73],[9,5.64,951.72],[8,5.3,2352.87],[6,2.65,9437.76],[6,4.67,4690.48]],R3=[[52919,0,0],[8720,1.0721,6283.0758],[309,.867,12566.152],[27,.05,3.52],[16,5.19,26.3],[16,3.68,155.42],[10,.76,18849.23],[9,2.06,77713.77],[7,.83,775.52],[5,4.66,1577.34],[4,1.03,7.11],[4,3.44,5573.14],[3,5.14,796.3],[3,6.05,5507.55],[3,1.19,242.73],[3,6.12,529.69],[3,.31,398.15],[3,2.28,553.57],[2,4.38,5223.69],[2,3.75,.98]],O3=[[289,5.844,6283.076],[35,0,0],[17,5.49,12566.15],[3,5.2,155.42],[1,4.72,3.52],[1,5.3,18849.23],[1,5.97,242.73]],G3=[[114,3.142,0],[8,4.13,6283.08],[1,3.84,12566.15]],H3=[[1,3.14,0]],L3=[[280,3.199,84334.662],[102,5.422,5507.553],[80,3.88,5223.69],[44,3.7,2352.87],[32,4,1577.34]],Q3=[[9,3.9,5507.55],[6,1.73,5223.69]],Y3=[[100013989,0,0],[1670700,3.0984635,6283.07585],[13956,3.05525,12566.1517],[3084,5.1985,77713.7715],[1628,1.1739,5753.3849],[1576,2.8469,7860.4194],[925,5.453,11506.77],[542,4.564,3930.21],[472,3.661,5884.927],[346,.964,5507.553],[329,5.9,5223.694],[307,.299,5573.143],[243,4.273,11790.629],[212,5.847,1577.344],[186,5.022,10977.079],[175,3.012,18849.228],[110,5.055,5486.778],[98,.89,6069.78],[86,5.69,15720.84],[86,1.27,161000.69],[65,.27,17260.15],[63,.92,529.69],[57,2.01,83996.85],[56,5.24,71430.7],[49,3.25,2544.31],[47,2.58,775.52],[45,5.54,9437.76],[43,6.01,6275.96],[39,5.36,4694],[38,2.39,8827.39],[37,.83,19651.05],[37,4.9,12139.55],[36,1.67,12036.46],[35,1.84,2942.46],[33,.24,7084.9],[32,.18,5088.63],[32,1.78,398.15],[28,1.21,6286.6],[28,1.9,6279.55],[26,4.59,10447.39]],J3=[[103019,1.10749,6283.07585],[1721,1.0644,12566.1517],[702,3.142,0],[32,1.02,18849.23],[31,2.84,5507.55],[25,1.32,5223.69],[18,1.42,1577.34],[10,5.91,10977.08],[9,1.42,6275.96],[9,.27,5486.78]],q3=[[4359,5.7846,6283.0758],[124,5.579,12566.152],[12,3.14,0],[9,3.63,77713.77],[6,1.87,5573.14],[3,5.47,18849.23]],V3=[[145,4.273,6283.076],[7,3.92,12566.15]],_3=[[4,2.56,6283.08]];function We(n,r){let i=0;for(const[s,h,d]of n)i+=s*Math.cos(h+d*r);return i}function W3(n){const r=(n-2451545)/365250,i=We(P3,r),s=We(U3,r),h=We(R3,r),d=We(O3,r),f=We(G3,r),g=We(H3,r);let m=(i+s*r+h*r*r+d*r*r*r+f*r*r*r*r+g*r*r*r*r*r)/1e8;return m=m%(2*Math.PI),m<0&&(m+=2*Math.PI),m}function Z3(n){const r=(n-2451545)/365250,i=We(L3,r),s=We(Q3,r);return(i+s*r)/1e8}function X3(n){const r=(n-2451545)/365250,i=We(Y3,r),s=We(J3,r),h=We(q3,r),d=We(V3,r),f=We(_3,r);return(i+s*r+h*r*r+d*r*r*r+f*r*r*r*r)/1e8}function F3(n,r){let i=n+Math.PI;i>=2*Math.PI&&(i-=2*Math.PI);const s=-r;return{longitude:i,latitude:s}}function I3(n,r,i){const s=(i-2451545)/36525,h=n-(1.397+31e-5*s)*Math.PI/180*s,d=-.09033/3600*Math.PI/180,f=.03916/3600*Math.PI/180*(Math.cos(h)-Math.sin(h));return{longitude:n+d,latitude:r+f}}function yu(n){const r=(n-2451545)/36525,i=(297.85036+445267.11148*r-.0019142*r*r)*Math.PI/180,s=(93.27191+483202.017538*r-.0036825*r*r)*Math.PI/180,h=(125.04452-1934.136261*r+.0020708*r*r)*Math.PI/180,d=(-17.2*Math.sin(h)-1.32*Math.sin(2*(s-i+h))-.23*Math.sin(2*(s+h))+.21*Math.sin(2*h))/3600*Math.PI/180,f=(9.2*Math.cos(h)+.57*Math.cos(2*(s-i+h))+.1*Math.cos(2*(s+h))-.09*Math.cos(2*h))/3600*Math.PI/180,m=(23.439291-.0130042*r-16e-8*r*r+f*180/Math.PI)*Math.PI/180;return{deltaPsi:d,deltaEpsilon:f,epsilon:m}}function $3(n){const r=W3(n),i=Z3(n);let{longitude:s,latitude:h}=F3(r,i);({longitude:s,latitude:h}=I3(s,h,n));const{deltaPsi:d}=yu(n);s+=d;let f=s*180/Math.PI;return f=f%360,f<0&&(f+=360),f}function a0(n){return X3(n)}function e0(n){const{epsilon:r}=yu(n);return r*180/Math.PI}function Ch(n){const r=n*n,i=r*n,s=i*n,h=218.3164477+481267.88123421*n-.0015786*r+i/538841-s/65194e3,d=297.8501921+445267.1114034*n-.0018819*r+i/545868-s/113065e3,f=357.5291092+35999.0502909*n-1536e-7*r+i/2449e4,g=134.9633964+477198.8675055*n+.0087414*r+i/69699-s/14712e3,m=93.272095+483202.0175233*n-.0036539*r-i/3526e3+s/86331e4,p=119.75+131.849*n,v=53.09+479264.29*n,A=313.45+481266.484*n,j=1-.002516*n-74e-7*r;return{Lp:h,D:d,M:f,Mp:g,F:m,A1:p,A2:v,A3:A,E:j}}function Ne(n){return n*Math.PI/180}function t0(n){let r=n%360;return r<0&&(r+=360),r}const ag=[[0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],[2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],[1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048],[2,0,1,-2,-1773],[2,0,0,2,-1595],[4,-1,-1,0,1215],[0,0,2,2,-1110],[3,0,-1,0,-892],[2,1,1,0,-810],[4,-1,-2,0,759],[0,2,-1,0,-713],[2,2,-1,0,-700],[2,1,-2,0,691],[2,-1,0,-2,596],[4,0,1,0,549],[0,0,4,0,537],[4,-1,0,0,520],[1,0,-2,0,-487],[2,1,0,-2,-399],[0,0,2,-2,-381],[1,1,1,0,351],[3,0,-2,0,-340],[4,0,-3,0,330],[2,-1,2,0,327],[0,2,1,0,-323],[1,1,-1,0,299],[2,0,3,0,294]],eg=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833]],tg=[[0,0,1,0,-20905355],[2,0,-1,0,-3699111],[2,0,0,0,-2955968],[0,0,2,0,-569925],[0,1,0,0,48888],[0,0,0,2,-3149],[2,0,-2,0,246158],[2,-1,-1,0,-152138],[2,0,1,0,-170733],[2,-1,0,0,-204586],[0,1,-1,0,-129620],[1,0,0,0,108743],[0,1,1,0,104755],[2,0,0,-2,10321],[0,0,1,2,0],[0,0,1,-2,79661],[4,0,-1,0,-34782],[0,0,3,0,-23210],[4,0,-2,0,-21636],[2,1,-1,0,24208],[2,1,0,0,30824],[1,0,-1,0,-8379],[1,1,0,0,-16675],[2,-1,1,0,-12831],[2,0,2,0,-10445],[4,0,0,0,-11650],[2,0,-3,0,14403],[0,1,-2,0,-7003],[2,0,-1,2,0],[2,-1,-2,0,10056],[1,0,1,0,6322],[2,-2,0,0,-9884],[0,1,2,0,5751]];function ng(n){const r=(n-2451545)/36525,i=Ch(r);let s=i.Lp;for(const[h,d,f,g,m]of ag){const p=h*i.D+d*i.M+f*i.Mp+g*i.F;let v=m*Math.sin(Ne(p));Math.abs(d)===1?v*=i.E:Math.abs(d)===2&&(v*=i.E*i.E),s+=v/1e6}return s+=3958*Math.sin(Ne(i.A1))/1e6,s+=1962*Math.sin(Ne(i.Lp-i.F))/1e6,s+=318*Math.sin(Ne(i.A2))/1e6,t0(s)}function lg(n){const r=(n-2451545)/36525,i=Ch(r);let s=0;for(const[h,d,f,g,m]of eg){const p=h*i.D+d*i.M+f*i.Mp+g*i.F;let v=m*Math.sin(Ne(p));Math.abs(d)===1?v*=i.E:Math.abs(d)===2&&(v*=i.E*i.E),s+=v/1e6}return s-=2235*Math.sin(Ne(i.Lp))/1e6,s+=382*Math.sin(Ne(i.A3))/1e6,s+=175*Math.sin(Ne(i.A1-i.F))/1e6,s+=175*Math.sin(Ne(i.A1+i.F))/1e6,s+=127*Math.sin(Ne(i.Lp-i.Mp))/1e6,s-=115*Math.sin(Ne(i.Lp+i.Mp))/1e6,s}function ig(n){const r=(n-2451545)/36525,i=Ch(r);let s=385000.56;for(const[h,d,f,g,m]of tg){const p=h*i.D+d*i.M+f*i.Mp+g*i.F;let v=m*Math.cos(Ne(p));Math.abs(d)===1?v*=i.E:Math.abs(d)===2&&(v*=i.E*i.E),s+=v/1e3}return s}function rg(n){const r=(n-2451545)/36525;let i=ng(n);const s=297.85036+445267.11148*r,h=93.27191+483202.017538*r,d=125.04452-1934.136261*r,f=(-17.2*Math.sin(Ne(d))-1.32*Math.sin(Ne(2*(h-s+d)))-.23*Math.sin(Ne(2*(h+d)))+.21*Math.sin(Ne(2*d)))/3600;return i+=f,t0(i)}const Tt=864e5,Ce=Math.PI/180,ue=n=>Math.sin(n*Ce),ae=n=>Math.cos(n*Ce),Bt=n=>(n%360+360)%360,br=n=>Bt(n+180)-180,ht=n=>n/Tt+24405875e-1,sg=n=>(n-24405875e-1)*Tt;function Th(n){const r=2e3+(n-2451545)/365.25,i=r-2e3,s=(r-1820)/100;let h;if(r>=2005&&r<2050)h=62.92+.32217*i+.005589*i*i;else if(r>=1986&&r<2005)h=63.86+.3345*i-.060374*i*i+.0017275*i**3;else if(r>=1950&&r<1986){const d=r-1975;h=45.45+1.067*d-d*d/260-d**3/718}else h=-20+32*s*s-(r>=2050&&r<2150?.5628*(2150-r):0);return h/86400}function fi(n){const r=ht(n)+Th(ht(n));return Bt($3(r)-20.4898/3600/a0(r))}function Bh(n){return rg(ht(n)+Th(ht(n)))}const en=n=>Bt(Bh(n)-fi(n));function n0(n){const r=ht(n),i=(r-2451545)/36525;return 23.857092+1.396971*i+3086e-7*i*i+yu(r).deltaPsi/Ce}const $2=new Map;function mi(n,r){let i=$2.get(n.timezone);if(i===void 0){try{i=new Intl.DateTimeFormat("en-US",{timeZone:n.timezone,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"})}catch{i=null}$2.set(n.timezone,i)}if(!i)return n.timezoneOffset;const s={};for(const{type:d,value:f}of i.formatToParts(r))s[d]=Number(f);const h=Date.UTC(s.year,s.month-1,s.day,s.hour,s.minute);return Math.round((h-Math.floor(r/6e4)*6e4)/6e4)/60}function uu(n,r){const i=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()),s=i-mi(r,i)*36e5;return i-mi(r,s)*36e5}function Fa(n,r,i=!1){if(n===null)return"—";const s=new Date(Math.round(n/6e4)*6e4+mi(r,n)*36e5),h=s.getUTCHours(),d=String(s.getUTCMinutes()).padStart(2,"0");return`${h%12||12}:${d}${i?"":h<12?" AM":" PM"}`}function l0(n,r,i,s){const h=Math.asin(ue(r)*ae(i)+ae(r)*ue(i)*ue(n))/Ce;return{ra:Bt(Math.atan2(ue(n)*ae(i)-ue(r)/ae(r)*ue(i),ae(n))/Ce),dec:h,km:s}}function kr(n){const r=ht(n);return l0(fi(n),0,e0(r),a0(r)*1495978707e-1)}function zh(n){const r=ht(n)+Th(ht(n));return l0(Bh(n),lg(r),e0(r),ig(r))}function Dh(n,r){const i=ht(n)-2451545,{deltaPsi:s,epsilon:h}=yu(ht(n));return Bt(280.46061837+360.98564736629*i+s/Ce*Math.cos(h)+r)}function dl(n,r,i){const s=Dh(r,i.longitude),h=Math.atan(.99664719*Math.tan(i.latitude*Ce)),d=6378.14,f=d*Math.cos(h)*ae(s),g=d*Math.cos(h)*ue(s),m=d*.99664719*Math.sin(h),p=n.km*ae(n.dec)*ae(n.ra)-f,v=n.km*ae(n.dec)*ue(n.ra)-g,A=n.km*ue(n.dec)-m,j=Math.hypot(p,v,A),M=Bt(Math.atan2(v,p)/Ce),N=Math.asin(A/j)/Ce,E=s-M,C=Math.asin(ue(i.latitude)*ue(N)+ae(i.latitude)*ae(N)*ae(E))/Ce,S=Bt(Math.atan2(-ae(N)*ue(E),ue(N)*ae(i.latitude)-ae(N)*ae(E)*ue(i.latitude))/Ce);return{alt:C,az:S,ra:M,dec:N,km:j}}function ou(n,r,i,s){let h=n+Tt/2;for(let d=0;d<5;d++){const{ra:f,dec:g}=kr(h),m=(ue(i)-ue(r.latitude)*ue(g))/(ae(r.latitude)*ae(g));if(Math.abs(m)>1)return null;const p=s*Math.acos(m)/Ce,v=br(Dh(h,r.longitude)-f);h+=br(p-v)/360.985647*Tt}return h}function gl(n){const r=new Map;return(i,s)=>{const h=r.get(i);if(h!==void 0)return h;r.size>=n&&r.clear();const d=s();return r.set(i,d),d}}const Nr=n=>`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`,pl=n=>`${n.latitude},${n.longitude},${n.timezone},${n.timezoneOffset}`,ug=gl(1500);function dt(n,r){return ug(`${Nr(n)}|${pl(r)}`,()=>{const i=uu(n,r);return{start:i,sunrise:ou(i,r,-.833,-1),sunset:ou(i,r,-.833,1)}})}function pi(n,r){const{start:i,sunrise:s,sunset:h}=dt(n,r);let d=i+Tt/2;for(let g=0;g<3;g++)d-=br(Dh(d,r.longitude)-kr(d).ra)/360.985647*Tt;const f=g=>[ou(i,r,g,-1),ou(i,r,g,1)];return{start:i,sunrise:s,sunset:h,noon:d,civil:f(-6),nautical:f(-12),astronomical:f(-18),golden:f(6)}}const vu=29.530588861;function i0(n,r){let i=n;for(let s=0;s<12;s++){const h=br(r-en(i))/12.1907*Tt;if(i+=h,Math.abs(h)<1e3)break}return i}const af=new Map;function On(n){let r=af.get(n);return r===void 0&&(r=i0(sg(245155009766e-5+vu*n),0),af.set(n,r)),r}function Eh(n){let r=Math.round((ht(n)-245155009766e-5)/vu);for(;On(r)>n;)r--;for(;On(r+1)<=n;)r++;return r}function tn(n,r){const i=Bt(r-en(n));return i0(n+i/360*vu*Tt,r)}const Un=(n,r)=>dl(zh(n),n,r).alt;function Cr(n,r,i=24){let h=null,d=null,f=n,g=Un(f,r)- -.833;for(let m=1;m<=i&&(h===null||d===null);m++){const p=n+m*36e5,v=Un(p,r)- -.833;if(g<0!=v<0){let A=f,j=p;for(let M=0;M<12;M++){const N=(A+j)/2;Un(N,r)- -.833<0==g<0?A=N:j=N}g<0?h??=(A+j)/2:d??=(A+j)/2}f=p,g=v}return{rise:h,set:d}}const og=gl(600);function uh(n,r){return og(`${Nr(n)}|${pl(r)}`,()=>{const{sunset:i}=dt(n,r);if(i===null)return null;const s=On(Math.round((ht(i)-245155009766e-5)/vu)),h=Un(i,r)>-.833,d=h?Cr(i,r,14).set:null,f=d===null?0:(d-i)/6e4,g=i+f*6e4*4/9,m=dl(kr(g),g,r),p=dl(zh(g),g,r),v=Math.acos(Math.min(1,ue(m.dec)*ue(p.dec)+ae(m.dec)*ae(p.dec)*ae(m.ra-p.ra)))/Ce,A=Math.asin(1737.4/p.km)/Ce*60*(1-ae(v)),j=p.alt-m.alt-(-.1018*A**3+.7319*A**2-6.3226*A+7.1651);return{band:!h||s>i||j<-.96?"none":j<2?"optical":j<5.65?"likely":"eye",v:j,sunset:i,bestTime:g,ageHours:(i-s)/36e5,altitude:Un(i,r),elongation:v,lagMinutes:f}})}const jr=(n,r)=>dl(kr(n),n,r).alt;function cg(n,r){let i=n+Bt(r-fi(n))/.98565*Tt;for(let s=0;s<6;s++)i+=br(r-fi(i))/.98565*Tt;return i}function r0(n,r){const i=new Date(n+mi(r,n)*36e5);return new Date(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate())}const Ws=696e3,Zs=1737.4,Xs=6378.14,ut=(n,r)=>Math.asin(n/r)/Ce,Fs=(n,r)=>2*Math.asin(Math.sqrt(ue((n.dec-r.dec)/2)**2+ae(n.dec)*ae(r.dec)*ue((n.ra-r.ra)/2)**2))/Ce;function hg(n,r,i){let s=1/0,h=n,d=!1,f=!1;for(let g=n-3.5*36e5;g<=n+3.5*36e5;g+=3e5){const m=kr(g),p=zh(g);if(r==="moon"){const v={ra:Bt(m.ra+180),dec:-m.dec},A=1.02*(.99834*ut(Xs,p.km)+ut(Xs,m.km)-ut(Ws,m.km)),j=Fs(v,p),M=ut(Zs,p.km);j-A-M<s&&(s=j-A-M,h=g,f=j+M<A),j<A+M&&dl(p,g,i).alt>0&&(d=!0)}else{const v=Fs(m,p)-ut(Xs,p.km)+ut(Xs,m.km)-ut(Ws,m.km)-ut(Zs,p.km);v<s&&(s=v,h=g);const A=dl(m,g,i),j=dl(p,g,i),M=ut(Ws,A.km)+ut(Zs,j.km);A.alt>0&&Fs(A,j)<M&&(d=!0,Fs(A,j)<ut(Zs,j.km)-ut(Ws,A.km)&&(f=!0))}}return s<0?{at:h,body:r,total:f,seen:d}:null}const Aa=(n,r)=>new Date(n.getFullYear(),n.getMonth(),n.getDate()+r),ra=n=>Math.round(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5),s0=n=>{const r=new Date(n*864e5);return new Date(r.getUTCFullYear(),r.getUTCMonth(),r.getUTCDate())},dg=(n,r)=>Math.ceil(29.5*(r-1))+(n-1)*354+Math.floor((3+11*n)/30)-492148,oh=(n,r,i)=>{const s=n*12+(r-1)+i;return{year:Math.floor(s/12),month:s%12+1}};let fr;function fg(n){if(fr===void 0)try{const i=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{timeZone:"UTC",year:"numeric",month:"numeric",day:"numeric"});fr=i.resolvedOptions().calendar==="islamic-umalqura"?i:null}catch{fr=null}if(!fr)return null;const r={};for(const{type:i,value:s}of fr.formatToParts(n*864e5))r[i]=parseInt(s,10);return{year:r.year,month:r.month,day:r.day}}const mg=gl(2e3);function ch(n,r,i,s){return mg(`${n}/${r}/${i==="local"?pl(s):""}`,()=>{const h=dg(n,r);if(i==="umalqura"){for(let m=h-4;m<=h+4;m++){const p=fg(m);if(p&&p.year===n&&p.month===r&&p.day===1)return m}return h}const d=Math.round(((h-1.5)*864e5-On(0))/(29.530588861*864e5)),f=On(d),g=Math.floor((f+s.longitude/15*36e5)/864e5);for(let m=g;m<g+4;m++){const p=uh(s0(m),s);if(p&&(p.band==="eye"||p.band==="likely"))return m+1}return g+2})}function hh(n,r,i,s={}){return s0(ch(n,r,s.rule??"local",s.place??di)+i-1-(s.adjustment??0))}const gg=gl(3e3);function pg(n,r={}){const i=r.rule??"local",s=r.place??di,h=r.adjustment??0;return gg(`${Nr(n)}/${h}/${i}/${pl(s)}`,()=>{const d=ra(n)+h,f=Math.floor((d+492148)/29.530588861);let g=oh(1,1,f+1);for(;ch(g.year,g.month,i,s)>d;)g=oh(g.year,g.month,-1);return{...g,day:d-ch(g.year,g.month,i,s)+1,monthName:sh.english[g.month-1],monthNameArabic:sh.arabic[g.month-1]}})}function u0(n,r,i={}){const s=oh(n,r,1);return ra(hh(s.year,s.month,1,i))-ra(hh(n,r,1,i))}const yg={"1-1":"Islamic new year","1-10":"Ashura","3-12":"Mawlid","7-27":"Shab-e-Miraj (traditional date)","8-15":"Shab-e-Barat (mid-Shaban)","9-1":"Ramadan begins","9-20":"Last ten nights begin at sunset","10-1":"Eid al-Fitr","12-1":"First ten days of Dhul Hijjah","12-8":"Hajj begins","12-9":"Day of Arafah","12-10":"Eid al-Adha","12-11":"Days of Tashriq begin"},vg=n=>yg[`${n.month}-${n.day}`]??null,ui={english:["Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Purnima","Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Amavasya"],hindi:["प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","पूर्णिमा","प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","अमावस्या"]},ef={english:["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"],hindi:["अश्विनी","भरणी","कृत्तिका","रोहिणी","मृगशिरा","आर्द्रा","पुनर्वसु","पुष्य","आश्लेषा","मघा","पूर्वाफाल्गुनी","उत्तराफाल्गुनी","हस्त","चित्रा","स्वाति","विशाखा","अनुराधा","ज्येष्ठा","मूल","पूर्वाषाढ़ा","उत्तराषाढ़ा","श्रवण","धनिष्ठा","शतभिषा","पूर्वाभाद्रपद","उत्तराभाद्रपद","रेवती"]},tf={english:["Vishkumbha","Priti","Ayushman","Saubhagya","Shobhana","Atiganda","Sukarma","Dhriti","Shula","Ganda","Vriddhi","Dhruva","Vyaghata","Harshana","Vajra","Siddhi","Vyatipata","Variyan","Parigha","Shiva","Siddha","Sadhya","Shubha","Shukla","Brahma","Indra","Vaidhriti"],hindi:["विष्कुम्भ","प्रीति","आयुष्मान","सौभाग्य","शोभन","अतिगण्ड","सुकर्मा","धृति","शूल","गण्ड","वृद्धि","ध्रुव","व्याघात","हर्षण","वज्र","सिद्धि","व्यतीपात","वरीयान","परिघ","शिव","सिद्ध","साध्य","शुभ","शुक्ल","ब्रह्म","इन्द्र","वैधृति"]},nf={english:["Bava","Balava","Kaulava","Taitila","Garija","Vanija","Vishti","Shakuni","Chatushpada","Naga","Kimstughna"],hindi:["बव","बालव","कौलव","तैतिल","गरज","वणिज","विष्टि","शकुनि","चतुष्पद","नाग","किंस्तुघ्न"]},lf={english:["Ravivara","Somavara","Mangalavara","Budhavara","Guruvara","Shukravara","Shanivara"],hindi:["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"]},rf={english:["Chaitra","Vaishakha","Jyeshtha","Ashadha","Shravana","Bhadrapada","Ashwin","Kartik","Margashirsha","Pausha","Magha","Phalguna"],hindi:["चैत्र","वैशाख","ज्येष्ठ","आषाढ़","श्रावण","भाद्रपद","आश्विन","कार्तिक","मार्गशीर्ष","पौष","माघ","फाल्गुन"]},sf=360/27,dh=n=>(n%360+360)%360;function Ag(n){const r=Math.floor(n/6);return r===0?10:r>=57?r-50:(r-1)%7}const cu=n=>Math.floor(dh(fi(n)-n0(n))/30),uf=new Map;function Kh(n){let r=uf.get(n);if(!r){const i=On(n),s=cu(i),h=(s+1)%12,d=new Date(i),f=d.getUTCFullYear()-(h>=8&&d.getUTCMonth()<6?1:0);r={index:h,isAdhik:cu(On(n+1))===s,samvat:f+57},uf.set(n,r)}return r}function of(n,r){const{start:i,sunrise:s}=dt(n,r);return Math.floor(en(s??i+6*36e5)/12)}const bg=gl(3e3);function o0(n,r="purnimanta",i=di,s=0){return bg(`${Nr(n)}/${r}/${s}/${pl(i)}`,()=>{const h=Aa(n,s),{start:d,sunrise:f}=dt(h,i),g=f??d+6*36e5,m=en(g),p=n0(g),v=Math.floor(m/12),A=dh(Bh(g)-p),j=Math.floor(A/sf),M=Math.floor(dh(A+fi(g)-p)/sf),N=Ag(m),E=v>=15,C=Kh(Eh(g)),S=r==="purnimanta"&&E&&!C.isAdhik?(C.index+1)%12:C.index,L=n.getDay(),k=(of(Aa(h,1),i)-v+30)%30===2?(v+1)%30:-1;return{tithi:{name:ui.english[v],nameHindi:ui.hindi[v],number:v%15+1,paksha:E?"krishna":"shukla"},nakshatra:{name:ef.english[j],nameHindi:ef.hindi[j],number:j+1},yoga:{name:tf.english[M],nameHindi:tf.hindi[M],number:M+1},karana:{name:nf.english[N],nameHindi:nf.hindi[N],number:N+1},vara:{name:lf.english[L],nameHindi:lf.hindi[L]},masa:{name:rf.english[S],nameHindi:rf.hindi[S],isAdhik:C.isAdhik,month:S+1},samvat:C.samvat,skipped:k<0?null:{name:ui.english[k],nameHindi:ui.hindi[k],number:k%15+1,paksha:k>=15?"krishna":"shukla"},repeated:of(Aa(h,-1),i)===v}})}function Au(n,r){const i=[];let s=Math.floor(en(n)/12),h=tn(n-1.3*864e5,s*12);for(;h<r;){const d=tn(h+432e5,(s+1)%30*12);i.push({index:s,from:h,to:d,number:s%15+1,paksha:s>=15?"krishna":"shukla",name:ui.english[s],nameHindi:ui.hindi[s]}),s=(s+1)%30,h=d}return i}const cf=(n,r)=>{const{sunset:i}=dt(n,r);return i!==null&&Math.floor(en(i)/12)===29?i:null};function jg(n,r,i,s="purnimanta"){const h=cf(r,i);if(h!==null&&cf(Aa(r,-1),i)===null){const f=Kh(Eh(h));if(f.index===6&&!f.isAdhik)return"Diwali"}if([n.repeated?null:n.tithi,n.skipped].some(f=>f?.paksha==="shukla"&&f.number===1)){const f=o0(Aa(r,1),s,i);if(f.masa.month===1&&!f.masa.isAdhik&&f.tithi.paksha==="shukla")return"Hindu new year"}for(const f of[n.tithi,n.skipped]){if(f?.number===11)return"Ekadashi";if(f?.number===15)return f.paksha==="shukla"?"Purnima":"Amavasya"}return null}const Mg=[["Ram Navami",0,8,"midday"],["Hanuman Jayanti",0,14,"sunrise"],["Buddha Purnima",1,14,"sunrise"],["Guru Purnima",3,14,"sunrise"],["Raksha Bandhan",4,14,"sunrise"],["Janmashtami",4,22,"midnight"],["Ganesh Chaturthi",5,3,"midday"],["Navratri begins",6,0,"sunrise"],["Dussehra",6,9,"afternoon"],["Karwa Chauth",6,18,"dusk"],["Dhanteras",6,27,"dusk"],["Govardhan Puja",7,0,"sunrise"],["Bhai Dooj",7,1,"midday"],["Chhath Puja",7,5,"sunrise"],["Guru Nanak Jayanti",7,14,"sunrise"],["Vasant Panchami",10,4,"morning"],["Maha Shivaratri",10,28,"midnight"]];function Ph(n,r,i){const{start:s,sunrise:h,sunset:d}=dt(n,i),f=h??s+6*36e5,g=d??s+18*36e5,m={sunrise:0,morning:.25,midday:.5,afternoon:.66,dusk:1,midnight:0}[r];return r==="midnight"?g+(864e5-(g-f))/2:f+(g-f)*m}function hf(n,r,i,s){const h=r0(n,s);for(let d=-1;d<3;d++){const f=Aa(h,d),g=Ph(f,i,s);if(g>=n&&g<r)return f}return h}const Sg=gl(200);function wg(n,r){return Sg(`${n}|${pl(r)}`,()=>{const i=new Map,s=Kh(n),h=On(n),d=(g,m)=>i.set(ra(g),[...i.get(ra(g))??[],m]);if(s.isAdhik)return i;const f=g=>{const m=g===0?h:tn(h+(g-1.5)*.984*864e5,g*12);return[m,tn(m+432e5,(g+1)*12%360)]};for(const[g,m,p,v]of Mg)m===s.index&&d(hf(...f(p),v,r),g);if(s.index===11){const[g,m]=f(14),p=hf(g,m,"dusk",r),v=dt(Aa(p,1),r),A=tn(g+36e5,174)>Ph(p,"midnight",r)&&v.sunrise!==null&&v.sunset!==null&&m>v.sunrise+(v.sunset-v.sunrise)*7/8,j=Aa(p,A?1:0);d(j,"Holika Dahan"),d(Aa(j,1),"Holi")}return i})}function xg(n,r){const i=dt(n,r).start,s=Eh(i+432e5),h=[];for(const d of[s-1,s,s+1])h.push(...wg(d,r).get(ra(n))??[]);if(n.getMonth()===0&&n.getDate()>10&&n.getDate()<20){const d=f=>Ph(f,"dusk",r);cu(d(n))===9&&cu(d(Aa(n,-1)))===8&&h.push("Makar Sankranti")}return h}function kg(n,r,i){const s=[8,2,7,5,6,4,3][n],h=(i-r)/8;return[r+(s-1)*h,r+s*h]}const df={"1-1":"New Year's Day","3-8":"Women's Day","4-22":"Earth Day","5-1":"Labour Day","12-25":"Christmas"},ff={"1-26":"Republic Day","4-14":"Ambedkar Jayanti","8-15":"Independence Day","9-5":"Teachers' Day","10-2":"Gandhi Jayanti","11-14":"Children's Day"};function Ng(n){const r=n%19,i=Math.floor(n/100),s=n%100,h=(19*r+i-Math.floor(i/4)-Math.floor((i-Math.floor((i+8)/25)+1)/3)+15)%30,d=(32+2*(i%4)+2*Math.floor(s/4)-h-s%4)%7,f=h+d-7*Math.floor((r+11*h+22*d)/451)+114;return new Date(n,Math.floor(f/31)-1,f%31+1)}function Cg(n,r){const i=`${n.getMonth()+1}-${n.getDate()}`,s=[];if(df[i]&&s.push(df[i]),ff[i]&&/^Asia\/(Kolkata|Calcutta)$/.test(r.timezone)&&s.push(ff[i]),n.getMonth()===2||n.getMonth()===3){const h=Ng(n.getFullYear()),d=Math.round((h.getTime()-n.getTime())/864e5);d===2&&s.push("Good Friday"),d===0&&s.push("Easter")}return s}const mf={"2-14":"Valentine's Day","3-20":"Day of Happiness","3-22":"Water Day","4-7":"World Health Day","4-23":"Book Day","5-31":"No Tobacco Day","6-5":"Environment Day","6-21":"Yoga Day","7-11":"Population Day","8-19":"Photography Day","9-21":"Day of Peace","10-5":"World Teachers' Day","10-10":"Mental Health Day","10-31":"Halloween","11-19":"Men's Day","12-1":"AIDS Day","12-3":"Day of Persons with Disabilities","12-10":"Human Rights Day","12-24":"Christmas Eve","12-31":"New Year's Eve"},gf={"1-12":"National Youth Day","1-15":"Army Day","1-23":"Netaji Jayanti","1-25":"Voters' Day","1-30":"Martyrs' Day","2-28":"Science Day","4-24":"Panchayati Raj Day","5-11":"Technology Day","7-1":"Doctors' Day","7-26":"Kargil Victory Day","8-7":"Handloom Day","8-29":"Sports Day","9-14":"Hindi Diwas","9-15":"Engineers' Day","10-8":"Air Force Day","10-31":"National Unity Day","11-26":"Constitution Day","12-4":"Navy Day","12-16":"Victory Day","12-23":"Farmers' Day"};function Tg(n,r){const i=n.getMonth()+1,s=n.getDate(),h=`${i}-${s}`,d=[];if(mf[h]&&d.push(mf[h]),gf[h]&&/^Asia\/(Kolkata|Calcutta)$/.test(r.timezone)&&d.push(gf[h]),n.getDay()===0){const f=Math.ceil(s/7);i===5&&f===2&&d.push("Mother's Day"),i===6&&f===3&&d.push("Father's Day"),i===8&&f===1&&d.push("Friendship Day")}return d}const bu=n=>({adjustment:n.hijriAdjustment,rule:n.hijriRule,place:n.userLocation}),zt=(n,r)=>pg(n,bu(r)),ln=(n,r)=>o0(n,r.monthSystem,r.userLocation,r.panchangAdjustment),be=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;function Gn(n){const[r,i,s]=n.split("-").map(Number);return new Date(r,i-1,s)}const c0=(n,r)=>ra(n)===ra(r);function Uh(n,r,i){const s=Gn(n.date);if(c0(s,r))return!0;if(n.recurring==="none"||ra(r)<ra(s))return!1;if(n.recurring==="weekly")return s.getDay()===r.getDay();const h=n.recurring==="yearly";if(n.calendarType==="hijri"){const f=zt(s,i),g=zt(r,i);return h&&f.month!==g.month?!1:g.day===f.day||f.day===30&&g.day===29&&u0(g.year,g.month,bu(i))===29}if(n.calendarType==="panchang"){const f=ln(s,i),g=ln(r,i);return h&&(f.masa.month!==g.masa.month||g.masa.isAdhik)?!1:[g.repeated?null:g.tithi,g.skipped].some(p=>p?.number===f.tithi.number&&p.paksha===f.tithi.paksha)}if(h&&s.getMonth()!==r.getMonth())return!1;const d=new Date(r.getFullYear(),r.getMonth()+1,0).getDate();return r.getDate()===Math.min(s.getDate(),d)}function Ze(n,r,i,s=!0){return{date:n,gregorian:{day:n.getDate(),month:n.getMonth(),year:n.getFullYear()},hijri:zt(n,i),panchang:ln(n,i),events:r.filter(h=>Uh(h,n,i)).sort((h,d)=>(h.time??"").localeCompare(d.time??"")),isToday:c0(n,new Date),isCurrentMonth:s,dayOfWeek:n.getDay()}}function Dt(n,r,i){const s=[];if(r.includes("gregorian"))for(const d of Cg(n.date,i.userLocation))s.push({calendar:"gregorian",name:d});const h=r.includes("hijri")&&vg(n.hijri);if(h&&s.push({calendar:"hijri",name:h}),r.includes("panchang")){const d=xg(n.date,i.userLocation),f=jg(n.panchang,n.date,i.userLocation,i.monthSystem);f&&(!d.length||!Mr.has(f))&&d.push(f);for(const g of d)s.push({calendar:"panchang",name:g})}return s}const Mr=new Set(["Ekadashi","Purnima","Amavasya"]);function Rh(n,r){if(n.hijri.day>3&&n.hijri.day<27)return null;const i=uh(n.date,r.userLocation);if(!i||i.ageHours<-12||i.ageHours>72)return null;const s=uh(Aa(n.date,-1),r.userLocation);return s&&s.ageHours>0&&(s.band==="eye"||s.band==="likely")?null:i}const hu={none:{short:"No moon",long:"The new crescent cannot be seen this evening, even with a telescope."},optical:{short:"Telescope",long:"The new crescent may be found with binoculars or a telescope, not by eye."},likely:{short:"Faint moon",long:"The new crescent may be seen by eye if the sky is very clear."},eye:{short:"Crescent",long:"The new crescent should be easy to see by eye in a clear sky."}},fl=(n,r,i)=>{if(r==="gregorian")return`${n.getFullYear()}-${n.getMonth()}`;if(r==="hijri"){const h=zt(n,i);return`${h.year}-${h.month}`}const s=ln(n,i);return`${s.masa.month}-${s.masa.isAdhik}`};function Hn(n,r,i){if(r==="gregorian")return{first:new Date(n.getFullYear(),n.getMonth(),1),last:new Date(n.getFullYear(),n.getMonth()+1,0)};if(r==="hijri"){const f=zt(n,i),g=Aa(n,1-f.day);return{first:g,last:Aa(g,u0(f.year,f.month,bu(i))-1)}}const s=fl(n,r,i);let h=Aa(n,0),d=h;for(;fl(Aa(h,-1),r,i)===s;)h=Aa(h,-1);for(;fl(Aa(d,1),r,i)===s;)d=Aa(d,1);return{first:h,last:d}}function h0(n,r,i,s){const{first:h,last:d}=Hn(n,r,s);return i>0?Aa(d,1):Hn(Aa(h,-1),r,s).first}function Sr(n,r,i){return r==="gregorian"?n.getFullYear():r==="hijri"?zt(n,i).year:ln(n,i).samvat}function d0(n,r,i,s){if(n==="gregorian")return new Date(r,i-1,1);if(n==="hijri")return hh(r,i,1,bu(s));let h=new Date(r-57,2+i-1,1);for(let d=0;d<80;d++,h=Aa(h,1)){const f=ln(h,s);if(f.masa.month===i&&!f.masa.isAdhik&&f.samvat===r)return Hn(h,n,s).first}return new Date(r-57,2+i-1,15)}function f0(n,r,i,s,h){const{first:d,last:f}=Hn(n,r,h),g=(d.getDay()-i+7)%7,m=ra(f)-ra(d)+1,p=Math.ceil((g+m)/7)*7,v=Array.from({length:p},(A,j)=>Ze(Aa(d,j-g),s,h,j>=g&&j<g+m));return{first:d,last:f,days:v}}function Xe(n,r,i){const s=r==="gregorian"?n.gregorian.day:r==="hijri"?n.hijri.day:n.panchang.tithi.number;return Ct(s,Rn(i))}const nn=(n,r)=>r==="hindi"?n==="shukla"?"शुक्ल":"कृष्ण":n==="shukla"?"Shukla":"Krishna";function At(n,r,i){if(r==="gregorian")return pr(r,n.gregorian.month+1,i);if(r==="hijri")return pr(r,n.hijri.month,i);const{month:s,isAdhik:h}=n.panchang.masa;return`${h?i==="hindi"?"अधिक ":"Adhik ":""}${pr(r,s,i)}`}const yi=(n,r,i)=>fl(n.date,r,i)!==fl(Aa(n.date,-1),r,i);function Ln(n,r,i,s,h){const d=[];for(let A=n.first;ra(A)<=ra(n.last);A=Aa(A,1))(!d.length||fl(A,r,h)!==fl(d[d.length-1].date,r,h))&&d.push(Ze(A,[],h));const f=Rn(i),g=A=>{if(s==="numeric"){const M=r==="gregorian"?A.gregorian.month+1:r==="hijri"?A.hijri.month:A.panchang.masa.month;return Ct(M,f).padStart(2,Ct(0,f))}const j=At(A,r,i);return r==="gregorian"&&i==="english"&&(s.startsWith("short")||d.length>1)?j.slice(0,3):j},m=A=>{const j=Sr(A,r,h);return Ct(s==="short-year"?j%100:j,f)},p=m(n.first),v=m(n.last);return{months:[...new Set(d.map(g))].join(" – "),year:s==="month-only"?"":p===v?v:`${p} – ${v}`}}const Bg=(n,r)=>dt(n.date,r.userLocation),yr=4,pf=3;function zg(n){const r=n.length;return{above:r*yr,below:n.some(i=>i>0)?r*yr+1:0}}function Dg(n,r,i,s,h,d,f){const g=(s-(h-1)/2)*yr,m=i.tops[n]+(f?-pf-(h-1-s)*yr:g),p=i.bottoms[n]+(f?pf+s*yr:g),v=r*i.width/7+d;return r===0?[[0,m],[i.width,m]]:[[0,p],[v,p],[v,m],[i.width,m]]}function Eg(n,r,i){const s=n.flatMap((h,d)=>h.map(f=>({calendar:d,start:f})));return s.map(({calendar:h,start:d})=>{const f=Math.floor(d/7),g=s.filter(A=>Math.floor(A.start/7)===f).sort((A,j)=>A.start-j.start||A.calendar-j.calendar),m=g.findIndex(A=>A.calendar===h&&A.start===d),p=g.filter(A=>A.start===d),v=p.length>1?(p.findIndex(A=>A.calendar===h)-(p.length-1)/2)*3:0;return{calendar:h,start:d,points:Dg(f,d%7,r,m,g.length,v,i)}})}function fh(n,r,i=!1){const s=n.filter((g,m)=>m===0||Math.hypot(g[0]-n[m-1][0],g[1]-n[m-1][1])>.01),h=g=>String(Math.round(g*100)/100);let d=`M${h(s[0][0])} ${h(s[0][1])}`;for(let g=1;g<s.length-1;g++){const[m,p,v]=[s[g-1],s[g],s[g+1]],A=Math.hypot(p[0]-m[0],p[1]-m[1]),j=Math.hypot(v[0]-p[0],v[1]-p[1]),M=Math.min(r,A/2,j/2);d+=`L${h(p[0]+(m[0]-p[0])/A*M)} ${h(p[1]+(m[1]-p[1])/A*M)}Q${h(p[0])} ${h(p[1])} ${h(p[0]+(v[0]-p[0])/j*M)} ${h(p[1]+(v[1]-p[1])/j*M)}`}const f=s[s.length-1];return`${d}L${h(f[0])} ${h(f[1])}${i?"Z":""}`}function Kg(n,r,i){let s="";for(let h=0;h<n.length;h+=2){const d=n[h+1],f=d===void 0?[[r.width,r.height],[0,r.height]]:[...d].reverse(),g=fh(n[h],i),m=fh(f,i);s+=`${g}${m.replace("M","L")}Z`}return s}const yf=10;function m0({days:n,others:r,basis:i,firsts:s,vertical:h=!1,roomy:d=!1}){const f=B.useRef(null),g=B.useRef(s),[m,p]=B.useState(null);B.useLayoutEffect(()=>{const j=f.current?.parentElement;if(!j)return;const M=g.current(j),N=()=>{const C=j.getBoundingClientRect(),[S,L]=h?[C.height,C.width]:[C.width,C.height],k=[],F=[];for(const z of M){const G=z.getBoundingClientRect(),V=getComputedStyle(z),X=z.tagName!=="BUTTON",I=X?parseFloat(V.paddingTop):0,la=X?parseFloat(V.paddingBottom):0;k.push(h?G.left-C.left:G.top-C.top+I),F.push(h?G.right-C.left:G.bottom-C.top-la)}p(z=>z&&z.width===S&&z.height===L&&z.tops.every((G,V)=>G===k[V])&&z.bottoms.every((G,V)=>G===F[V])?z:{width:S,height:L,tops:k,bottoms:F})};N();const E=new ResizeObserver(N);return E.observe(j),M.forEach(C=>E.observe(C)),()=>E.disconnect()},[n,h]);const v=B.useMemo(()=>r.map(j=>({calendar:j,at:n.flatMap((M,N)=>N>0&&yi(M,j,i)?[N]:[])})),[n,r,i]),A=m&&m.tops.length*7===n.length?Eg(v.map(j=>j.at),m,d):[];return o.jsx("svg",{ref:f,className:"month-lines","aria-hidden":!0,viewBox:m?h?`0 0 ${m.height} ${m.width}`:`0 0 ${m.width} ${m.height}`:void 0,preserveAspectRatio:"none",children:m&&m.tops.length*7===n.length&&o.jsx("g",{transform:h?"matrix(0 1 1 0 0 0)":void 0,children:v.map(({calendar:j},M)=>{const N=A.filter(E=>E.calendar===M);return o.jsxs("g",{className:j,children:[M===0&&o.jsx("path",{className:"shade",d:Kg(N.map(E=>E.points),m,yf)}),N.filter(E=>m.bottoms[Math.floor(E.start/7)]-m.tops[Math.floor(E.start/7)]>8).map(E=>o.jsx("path",{className:"line",d:fh(E.points,yf)},E.start))]},j)})})})}const ml={gregorian:"Gregorian",hijri:"Hijri",panchang:"Panchang"};function ge({options:n,value:r,onChange:i,labels:s,off:h=[],label:d}){return o.jsx("div",{className:"choices",role:"radiogroup","aria-label":d,children:n.map(f=>o.jsx("button",{type:"button",role:"radio","aria-checked":r===f,disabled:h.includes(f),onClick:()=>i(f),children:s?.[f]??f},f))})}function Ia({label:n,hint:r,children:i}){return o.jsxs("div",{className:"form-row",children:[o.jsx("p",{className:"form-label",children:n}),r&&o.jsx("p",{className:"form-hint",children:r}),i]})}function vf({options:n,value:r,onChange:i,label:s}){return o.jsx("div",{className:"pictured",role:"radiogroup","aria-label":s,children:n.map(h=>o.jsxs("button",{type:"button",role:"radio","aria-checked":r===h.value,onClick:()=>i(h.value),children:[o.jsx("span",{"aria-hidden":!0,children:h.picture}),h.name]},h.value))})}function Af({value:n,onChange:r,min:i,max:s,label:h,text:d}){return o.jsxs("div",{className:"stepped",role:"group","aria-label":h,children:[o.jsx("button",{type:"button",disabled:n<=i,onClick:()=>r(n-1),"aria-label":"One day earlier",children:"−"}),o.jsx("output",{"aria-live":"polite",children:d}),o.jsx("button",{type:"button",disabled:n>=s,onClick:()=>r(n+1),"aria-label":"One day later",children:"+"})]})}function ct({checked:n,onChange:r,label:i,description:s}){return o.jsxs("label",{className:"toggle",children:[o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsx("span",{className:"form-label",children:i}),s&&o.jsx("span",{className:"form-hint",children:s})]}),o.jsx("input",{type:"checkbox",role:"switch",checked:n,onChange:h=>r(h.target.checked)}),o.jsx("i",{"aria-hidden":!0})]})}function mh({value:n,onChange:r,min:i,max:s,label:h}){const[d,f]=B.useState(null);return o.jsxs("span",{className:"flex items-center gap-2",children:[o.jsx("input",{className:"field !w-24",type:"number","aria-label":h,min:i,max:s,value:d??n,onChange:g=>f(g.target.value),onBlur:()=>{d!==null&&r(Math.max(i,Math.min(s,parseInt(d)||n))),f(null)},onKeyDown:g=>g.key==="Enter"&&g.currentTarget.blur()}),o.jsxs("span",{className:"form-hint",children:["pixels, ",i," to ",s]})]})}const g0=n=>/^#[0-9a-f]{6}$/i.test(n);function gh(n){const[r,i,s]=[1,3,5].map(g=>parseInt(n.slice(g,g+2),16)/255),h=Math.max(r,i,s),d=h-Math.min(r,i,s);return{h:(d===0?0:h===r?((i-s)/d+6)%6:h===i?(s-r)/d+2:(r-i)/d+4)*60,s:h===0?0:d/h,v:h}}function du({h:n,s:r,v:i}){const s=h=>{const d=(h+n/60)%6;return Math.round((i-i*r*Math.max(0,Math.min(d,4-d,1)))*255).toString(16).padStart(2,"0")};return`#${s(5)}${s(3)}${s(1)}`}const Pg={month:"M8 3v4m8-4v4M4 10h16M6 5h12a2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2z",day:"M12 3v2m0 14v2m9-9h-2M5 12H3m15.4-6.4L17 7M7 17l-1.4 1.4m12.8 0L17 17M7 7L5.6 5.6M16 12a4 4 0 11-8 0 4 4 0 018 0z",events:"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01",settings:"M4 7h9m5 0h2M4 17h2m5 0h9M15.5 9.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM8.5 19.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",calendars:"M8 4h10a2 2 0 012 2v10M6 8h8a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8a2 2 0 012-2z",look:"M12 3a9 9 0 100 18c1.4 0 2-.9 2-1.8 0-1.300-1-1.500-1-2.700 0-.9.8-1.500 1.800-1.500H17a4 4 0 004-4c0-4.400-4-8-9-8zM7.500 11h.01M10 7.500h.01M14.500 7.500h.01",week:"M4 5h16v14H4zM9.300 5v14M14.700 5v14",title:"M5 6h14M12 6v13M9 19h6",picture:"M4 5h16v14H4zM4 16l4.500-4.500 4 4L15 13l5 5M15.500 9h.01",place:"M12 21s7-6.100 7-11.500a7 7 0 10-14 0C5 14.900 12 21 12 21zM12 12a2.500 2.500 0 100-5 2.500 2.500 0 000 5z",save:"M12 4v11m0 0l-4-4m4 4l4-4M5 19h14",back:"M15 19l-7-7 7-7",next:"M9 5l7 7-7 7",open:"M6 9l6 6 6-6",add:"M12 5v14M5 12h14",close:"M6 18L18 6M6 6l12 12",light:"M12 3v2m0 14v2m9-9h-2M5 12H3m15.4-6.4L17 7M7 17l-1.4 1.4m12.8 0L17 17M7 7L5.6 5.6M16 12a4 4 0 11-8 0 4 4 0 018 0z",dark:"M20.400 15.400A9 9 0 018.600 3.600 9 9 0 1020.400 15.400z",bell:"M6 16.500V11a6 6 0 1112 0v5.500l1.500 2h-15zM10 21h4M12 5V3.500",tick:"M5 12.500l4.500 4.500L19 7.500",all:"M5 5h5.500v5.500H5zM13.500 5H19v5.500h-5.500zM5 13.500h5.500V19H5zM13.500 13.500H19V19h-5.500z",star:"M12 3.800l2.500 5.200 5.700.800-4.100 4 1 5.700-5.100-2.700-5.100 2.700 1-5.700-4.100-4 5.700-.800z",crescent:"M17.500 16.800A8 8 0 1114 4.300a6.600 6.600 0 103.500 12.500z",lamp:"M3.500 13h17c-.600 4-3.900 6-8.500 6s-7.900-2-8.500-6zM12 10.500c-1.600 0-2.600-1-2.600-2.400C9.400 6.300 12 3.500 12 3.500s2.600 2.800 2.600 4.600c0 1.400-1 2.400-2.600 2.400z",moon:"M12 20.500a8.500 8.500 0 100-17 8.500 8.500 0 000 17zM9.500 10a1.800 1.800 0 100-3.600 1.800 1.800 0 000 3.600zM14.800 15.600a2.200 2.200 0 100-4.400 2.200 2.200 0 000 4.400zM9 15.500h.01"};function Ra({name:n,size:r=22}){return o.jsx("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.9,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,className:"shrink-0",children:o.jsx("path",{d:Pg[n]})})}const bf={"#c0262d":"Red","#d9541e":"Orange","#b7791f":"Amber","#3f7d20":"Green","#0f766e":"Teal","#0e7490":"Sea blue","#1d4ed8":"Blue","#5b3cc4":"Indigo","#9333a8":"Purple","#be185d":"Pink","#7a5238":"Brown","#64748b":"Slate"},Is=n=>Math.min(1,Math.max(0,n));function Oh({value:n,onChange:r,label:i,plain:s,shown:h=d=>d}){const d=n!==""&&!(n.toLowerCase()in bf),[f,g]=B.useState(!1);return o.jsxs("div",{className:"picker",children:[o.jsxs("div",{className:"swatches",role:"radiogroup","aria-label":i,children:[s&&o.jsx("button",{type:"button",role:"radio","aria-checked":n==="","aria-label":s,title:s,className:"plain",onClick:()=>{r(""),g(!1)},children:n===""?o.jsx(Ra,{name:"tick",size:18}):"A"}),Object.entries(bf).map(([m,p])=>o.jsx("button",{type:"button",role:"radio","aria-checked":n.toLowerCase()===m,"aria-label":p,title:p,style:{background:h(m)},onClick:()=>{r(m),g(!1)},children:n.toLowerCase()===m&&o.jsx(Ra,{name:"tick",size:18})},m)),o.jsx("button",{type:"button","aria-expanded":f,"aria-label":"Mix a colour",title:"Mix a colour",className:`mix ${d?"own":""}`,style:d?{background:h(n)}:void 0,onClick:()=>g(!f),children:o.jsx(Ra,{name:d&&!f?"tick":f?"close":"add",size:18})})]}),f&&o.jsx(Ug,{value:g0(n)?n:"#1d4ed8",onChange:r})]})}function Ug({value:n,onChange:r}){const[i,s]=B.useState(()=>gh(n)),[h,d]=B.useState(null),f=v=>{s(v),d(null),r(du(v))},g=v=>{const A=v.currentTarget.getBoundingClientRect();f({...i,s:Is((v.clientX-A.left)/A.width),v:1-Is((v.clientY-A.top)/A.height)})},m=v=>{const A={ArrowLeft:[-.05,0],ArrowRight:[.05,0],ArrowUp:[0,.05],ArrowDown:[0,-.05]}[v.key];A&&(v.preventDefault(),f({...i,s:Is(i.s+A[0]),v:Is(i.v+A[1])}))},p=du(i);return o.jsxs("div",{className:"mixer",style:{"--hue":`hsl(${i.h} 100% 50%)`,"--now":p},onTouchStart:v=>v.stopPropagation(),children:[o.jsx("div",{className:"mixer-field",role:"slider",tabIndex:0,"aria-label":"Strength and light","aria-valuenow":Math.round(i.s*100),"aria-valuetext":`Strength ${Math.round(i.s*100)}, light ${Math.round(i.v*100)}`,onKeyDown:m,onPointerDown:v=>{v.currentTarget.setPointerCapture(v.pointerId),g(v)},onPointerMove:v=>{v.buttons&&g(v)},children:o.jsx("i",{style:{left:`${i.s*100}%`,top:`${(1-i.v)*100}%`}})}),o.jsx("input",{className:"mixer-hue",type:"range",min:0,max:359,value:Math.round(i.h),"aria-label":"Hue",onChange:v=>f({...i,h:Number(v.target.value)})}),o.jsxs("label",{className:"mixer-code",children:[o.jsx("i",{}),o.jsx("span",{children:"Colour code"}),o.jsx("input",{className:"field",value:h??p,maxLength:7,spellCheck:!1,onBlur:()=>d(null),onChange:v=>{const A=v.target.value.trim(),j=A.startsWith("#")?A:`#${A}`;d(A),g0(j)&&(s(gh(j)),r(j.toLowerCase()))}})]})]})}function wr(){const{settings:n,toggleTheme:r}=pe(),i=n.theme==="dark";return o.jsx("button",{type:"button",className:"round theme-button",onClick:r,"aria-label":i?"Use the light theme":"Use the dark theme",children:o.jsx(Ra,{name:i?"light":"dark",size:20})})}const Rg={gregorian:"CE",hijri:"AH",panchang:"Vikram Samvat"};function p0({settings:n,basis:r,span:i,onPick:s,onClose:h}){const d=n.primaryCalendar,f=n[`${d}Settings`].language,g=C=>d==="gregorian"?C.getMonth()+1:d==="hijri"?zt(C,r).month:ln(C,r).masa.month,m={year:Sr(i.last,d,r),month:g(i.last)},p=new Date,v={year:Sr(p,d,r),month:g(p)},[A,j]=B.useState(m.year),M=Number.isInteger(A)&&A>=1&&A<=9999,N=B.useMemo(()=>M?Array.from({length:12},(C,S)=>d0(d,A,S+1,r)):[],[M,d,A,r]),E=C=>{s(C),h()};return o.jsx("div",{className:"modal-overlay",onClick:h,onKeyDown:C=>C.key==="Escape"&&h(),children:o.jsxs("div",{className:"month-picker",role:"dialog","aria-label":"Choose a month",onClick:C=>C.stopPropagation(),children:[o.jsxs("div",{className:"picker-head",children:[o.jsx("h3",{children:"Choose a month"}),o.jsx("button",{type:"button",className:"round",onClick:h,"aria-label":"Close",children:o.jsx(Ra,{name:"close",size:20})})]}),o.jsxs("div",{className:"picker-year",children:[o.jsx("button",{type:"button",className:"round",onClick:()=>j(A-1),"aria-label":"Previous year",children:o.jsx(Ra,{name:"back"})}),o.jsxs("label",{children:[o.jsx("input",{type:"number",inputMode:"numeric",value:A,"aria-label":"Year",onChange:C=>j(Number(C.target.value)),className:"year-input"}),o.jsxs("small",{children:[ml[d],", ",Rg[d]]})]}),o.jsx("button",{type:"button",className:"round",onClick:()=>j(A+1),"aria-label":"Next year",children:o.jsx(Ra,{name:"next"})})]}),o.jsx("div",{className:"picker-grid",children:Array.from({length:12},(C,S)=>S+1).map(C=>{const S=A===m.year&&C===m.month,L=A===v.year&&C===v.month;return o.jsxs("button",{type:"button",disabled:!M,"aria-pressed":S,className:`month-choice ${S?"on":""} ${L?"now":""}`,onClick:()=>E(N[C-1]),children:[o.jsxs("small",{children:[Ct(C,Rn(f)),L&&o.jsx("em",{children:"Now"})]}),o.jsx("span",{className:f,children:pr(d,C,f)}),d!=="gregorian"&&o.jsx("small",{children:N[C-1]?.toLocaleDateString("en-US",{day:"numeric",month:"short",year:"2-digit"})})]},C)})}),o.jsx("button",{type:"button",className:"main-button w-full mt-3",onClick:()=>E(p),children:"Go to this month"})]})})}function jf({back:n=!1}){return o.jsx("svg",{className:"w-5 h-5",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,"aria-hidden":!0,children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:n?"M15 19l-7-7 7-7":"M9 5l7 7-7 7"})})}function Og({settings:n,basis:r,span:i,hasToday:s,onGo:h,onJump:d,onToday:f,onLead:g,onCalendars:m}){const[p,v]=B.useState(!1),A=n.primaryCalendar,j=n[`${A}Settings`],M=Ln(i,A,j.language,j.headerFormat,r),N=n.enabledCalendars.filter(E=>E!==A);return o.jsxs("div",{className:"month-header",children:[o.jsx("button",{onClick:()=>h(-1),className:"nav-button","aria-label":"Previous month",children:o.jsx(jf,{back:!0})}),o.jsxs("div",{className:"min-w-0 flex-1 text-center",children:[o.jsxs("button",{className:`month-title ${j.language}`,onClick:()=>v(!0),title:"Choose a month",style:{fontSize:n.headerTypography.fontSize,fontWeight:gu[n.headerTypography.fontWeight]},children:[M.months," ",o.jsx("span",{className:"month-year",children:M.year})]}),o.jsxs("div",{className:"flex flex-wrap justify-center gap-2 mt-2",children:[N.map(E=>{const C=n[`${E}Settings`],S=Ln(i,E,C.language,C.headerFormat,r);return o.jsxs("button",{onClick:()=>g(E),className:`calendar-tag ${E}`,title:`Make ${ml[E]} the main calendar`,children:[o.jsxs("span",{className:C.language,children:[S.months," ",S.year]}),o.jsx("svg",{className:"w-3 h-3 opacity-60",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,"aria-hidden":!0,children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M7 16V5m0 0L3.5 8.5M7 5l3.5 3.5M17 8v11m0 0l3.5-3.5M17 19l-3.5-3.5"})})]},E)}),o.jsxs("button",{type:"button",onClick:m,className:"calendars-button no-print",children:[o.jsx(Ra,{name:"calendars",size:16}),"Calendars"]})]})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("button",{onClick:f,className:`today-button ${s?"here":""}`,children:"Today"}),o.jsx("button",{onClick:()=>h(1),className:"nav-button","aria-label":"Next month",children:o.jsx(jf,{})})]}),p&&o.jsx(p0,{settings:n,basis:r,span:i,onPick:d,onClose:()=>v(!1)})]})}function Gh(n,r){return n===5&&r.friday||n===6&&r.saturday||n===0&&r.sunday||r.default}const y0=n=>Array.from({length:7},(r,i)=>(n+i)%7);function Gg(n,r,i){const s=i.startsWith("full")?r:n;return i.endsWith("upper")?s.toUpperCase():s}function Hg({firstDayOfWeek:n,vertical:r,weekdayHeader:i,language:s}){const h=pu[s];return o.jsx("div",{className:r?"weekday-header vertical":"weekday-header",children:y0(n).map(d=>o.jsx("div",{className:`weekday-cell ${s}`,style:{fontSize:i.fontSize,fontWeight:gu[i.fontWeight]},children:Gg(h.short[d],h.full[d],i.format)},d))})}const Lg={new:"New Moon","waxing-crescent":"Waxing Crescent","first-quarter":"First Quarter","waxing-gibbous":"Waxing Gibbous",full:"Full Moon","waning-gibbous":"Waning Gibbous","last-quarter":"Last Quarter","waning-crescent":"Waning Crescent"};function Tr(n){const r=en(n),i=en(n-432e5),s=(en(n+432e5)-i+360)%360,h=f=>(f-i+360)%360<s,d=h(0)?"new":h(90)?"first-quarter":h(180)?"full":h(270)?"last-quarter":r<90?"waxing-crescent":r<180?"waxing-gibbous":r<270?"waning-gibbous":"waning-crescent";return{phase:d,name:Lg[d],angle:r,waxing:r<180,illumination:Math.round((1-Math.cos(r*Math.PI/180))*50)}}const Qg=gl(1500);function Qn(n,r){return Qg(`${Nr(n)}|${pl(r)}`,()=>{const{start:i,sunset:s}=dt(n,r);return Tr(s??i+18*36e5)})}const Mf=.145,Yg=n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4;function rn(n,r){if(!/^#[0-9a-f]{6}$/i.test(n))return n;const[i,s,h]=[1,3,5].map(N=>Yg(parseInt(n.slice(N,N+2),16)/255)),d=Math.cbrt(.4122214708*i+.5363325363*s+.0514459929*h),f=Math.cbrt(.2119034982*i+.6806995451*s+.1073969566*h),g=Math.cbrt(.0883024619*i+.2817188376*s+.6299787005*h),m=.2104542553*d+.793617785*f-.0040720468*g,p=1.9779984951*d-2.428592205*f+.4505937099*g,v=.0259040371*d+.7827717662*f-.808675766*g;if(Math.hypot(p,v)<=Mf)return n;const[A,j]=r==="dark"?[.72,.82]:[.46,.54],M=(Math.atan2(v,p)*180/Math.PI+360)%360;return`oklch(${Math.min(j,Math.max(A,m)).toFixed(3)} ${Mf} ${M.toFixed(1)})`}const Jg="data:image/webp;base64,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",qg="data:image/webp;base64,UklGRvoEAABXRUJQVlA4WAoAAAAQAAAANwAANwAAQUxQSH0BAAABgFxbe9rol+VdmNdDJaSHpIHhXoJdDBQQaIRqGGbexrK+hSGJvikgIhi4baRoOrPMdL0vyDooX0TyreFo9gdr8TcbDVt5EfGVpGOjUO58fIM1uBmf57YMaJFG9xGANSa0AGBDYyyAx25DRG+c6km9+wpEI1wDawzw2q2Lt1miJ3L8BAQWG8EGwNOxiLdRsfxFMrR54CIvegM7mCVCWwVmB2tVS/MLAbZGgK+m6HX2DQMHMPhOV092YuZId1IaUzozj8yVzjNaJdOuEcAZAlyLTtghVnCIFQ5jqrzKWxi6lDB8q3gq8rvxNJdJXdGiVPXTWrdi7WdVKV96MHAMg574KvMe+a6994yS08h3752KTBG4lwBTKd7DuheL+2I7Moa2OzAMMeiMWTJeImRIiOUfK/kPNFia8QQ08IrwGuKdN9755t0n3v3lvRe894n2HhLfX957T/u+8L5ntO8n7XvN4wc0PkLjPzS+ReN3ND5J4680vszi5//jf4D2/yEAVlA4IFYDAABwEACdASo4ADgAPmkskUWkIqGYDAZ8QAaEs4BmNP/7Jcn0fQGFAWJP4XQyurvR1Bv1f3xT9ay2889OSvnZfnTMRg9SrMhf9f2QbCU3ufuqO/dsjQit6mbzH/sRL0wq20aSVks8AkqaQovdu/y+MmHN6EZA6HZFbsnlwxCxoH5ZtSJSvko8YDiaGZhQAAD+6ntuewKilFSd+7fBk4L2mVm/6Z3lWgAkm6KT8lRI1cx24d2Ur0kx2wwc1PhTbD8jnWUQRJboEQ5h9GOGtb9+lD6lzrl3XiLVAGp9guHK5w0wQY8QO4moBdhRqIBsfV3yXNUUkHXsXSnULbnAeBzeLXzRvXEzFpogyd6PLQIczeqDyVMNDLsbuJXdpRPXfh6fd+hUnexGmSbVCci4dzmP1FSp/wDvD+fD0Hm2bb+YBIXbhk+78HJbwss25hCU5Q87HJeWJJbdh/7dKuP0eLzW91YxsgU3e0Vwm6P4Tre0aon65gaA/r7yWc5jprquyOLEJwHZxB6laPNVu1EX2v0OB55oExRJslobd31hEg8iJnnDWN28n828auG/Ly72e6wccVmR/ziNNP3lgpqI0oYgitGHOembC29z9eJajBtaKPorIvXaAxlZO7CIuRTsHuUGVKnWXbVpa9bsgAa5SFs8KjRqkUei9DwveFrV28+iOD01aWarKM0VdZD+0n0lc3JJxAGfPUO6cgqVrhFR6vZpmKrytYWXm4gEIw51HjtYNIgk4G/NER4qJYuf/lDcSd4dd4BOfwcP50TsLGuz7JYz9P6ZDNBrbMVLeQlvccFVgeZMmg4Wd2XlpJ0qDhS87GbR0/g28nIxCbug7VTyuKld4uOHDqxLxW3jvR8RIB/VPfAIipxhA76AXdYkPWuu8JTtq6x5MHf9Le/EYryv/uEkxTfgy5CEzs8aHAZopSnA+oiReI8z2d5RCVDXhyOfLcKAcyNHn43sQk4/whT4enlqa4mCFVWnHdrDmp4Vku01uILzUUi7bmH4JmVCTd/M26BkeiVW/EGh0VIZmgD8n2h7d4RcmeIK/2bntYJ2EkR86KyeH7dIBTewY1CyAmxUAhyZAALAu8TOB7aA0Q9TIBZiPxLgMtWWtv8IDsgWsDo9/N29CaRyXrgAAA==",Vg={new:"🌑","waxing-crescent":"🌒","first-quarter":"🌓","waxing-gibbous":"🌔",full:"🌕","waning-gibbous":"🌖","last-quarter":"🌗","waning-crescent":"🌘"},bt=B.memo(function({phase:r,angle:i,style:s,size:h=16,south:d=!1}){if(s==="emoji")return o.jsx("span",{"aria-hidden":!0,style:{fontSize:h*.9,lineHeight:1},children:Vg[r]});const f=s==="realistic"?48:46,g=(i%360+360)%360,m=g<180,p=Math.abs(Math.cos(g*Math.PI/180))*f,v=g<90||g>270,A=`M50 ${50-f}A${f} ${f} 0 0 1 50 ${50+f}A${p} ${f} 0 0 ${v?0:1} 50 ${50-f}Z`,j=d?{transform:"rotate(180deg)"}:void 0,M=m?void 0:"matrix(-1 0 0 1 100 0)";if(s!=="realistic")return o.jsxs("svg",{width:h,height:h,viewBox:"0 0 100 100","aria-hidden":!0,className:"shrink-0 block",style:j,children:[o.jsx("circle",{cx:"50",cy:"50",r:f,fill:"var(--moon-dark)"}),o.jsx("path",{d:A,transform:M,fill:"var(--moon-lit)"}),o.jsx("circle",{cx:"50",cy:"50",r:f,fill:"none",stroke:"var(--moon-dark)",strokeWidth:6})]});const N=h>=24,E=`moon-${Math.round(g*10)}-${N?"l":"s"}`,C=N?Jg:qg;return o.jsxs("svg",{width:h,height:h,viewBox:"0 0 100 100","aria-hidden":!0,className:"shrink-0 block",style:j,children:[o.jsxs("defs",{children:[o.jsx("clipPath",{id:`${E}-disc`,children:o.jsx("circle",{cx:"50",cy:"50",r:f})}),N&&o.jsx("filter",{id:`${E}-soft`,x:"-20%",y:"-20%",width:"140%",height:"140%",children:o.jsx("feGaussianBlur",{stdDeviation:v?1.1:2.4})}),o.jsx("mask",{id:`${E}-lit`,children:o.jsx("path",{d:A,transform:M,fill:"#fff",stroke:"#fff",strokeWidth:N?1:3,filter:N?`url(#${E}-soft)`:void 0})})]}),o.jsx("circle",{cx:"50",cy:"50",r:f,fill:"#10151f"}),o.jsxs("g",{clipPath:`url(#${E}-disc)`,children:[o.jsx("image",{href:C,width:"100",height:"100",opacity:N?.2:.3}),o.jsx("image",{href:C,width:"100",height:"100",mask:`url(#${E}-lit)`})]}),o.jsx("circle",{cx:"50",cy:"50",r:f,fill:"none",stroke:"var(--moon-rim)",strokeWidth:N?.8:3})]})}),_g=(n,r)=>({fontWeight:gu[n.fontWeight],color:rn(n.textColor,r)||void 0});function Wg({day:n,calendar:r,settings:i,first:s}){const h=i[`${r}Settings`],d=yi(n,r,i),f=At(n,r,h.language),g=r==="panchang"&&!d&&!s?nn(n.panchang.tithi.paksha,h.language):f;return o.jsxs("div",{className:`other-date ${r} ${d?"opens":""}`,style:{color:rn(h.textColor,i.theme)||void 0},children:[o.jsx("span",{className:`other-day ${h.language}`,style:{fontWeight:gu[h.fontWeight]},children:Xe(n,r,h.language)}),o.jsx("span",{className:`other-word ${h.language}`,children:g})]})}const Zg=B.memo(function({day:r,settings:i,isSelected:s,first:h,tabIndex:d,onSelect:f}){const{primaryCalendar:g,userLocation:m}=i,p=i.enabledCalendars,v=i[`${g}Settings`],A=Qn(r.date,m),j=p.includes("hijri")?Rh(r,i):null,M=Dt(r,p,i),{sunrise:N,sunset:E}=Bg(r,i),C=rn(Gh(r.dayOfWeek,i.weekdayColors),i.theme),S=r.events.some(k=>k.holiday),L=r.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric"});return o.jsxs("button",{type:"button",onClick:()=>f(r),tabIndex:d,"data-day":r.date.getTime(),"aria-label":[L,...r.events.filter(k=>k.holiday).map(k=>k.title),...M.map(k=>k.name)].join(", "),"aria-current":r.isToday?"date":void 0,"aria-pressed":s,className:`day-cell ${r.isToday?"today":""} ${s?"selected":""} ${r.isCurrentMonth?"":"other-month"}`,style:C&&i.weekdayColorMode==="grid"?{background:`color-mix(in srgb, ${C} 16%, var(--bg-surface))`}:void 0,children:[o.jsxs("span",{className:"day-top",children:[o.jsx("span",{className:`day-main ${v.language}`,style:{..._g(v,i.theme),fontSize:Math.min(v.fontSize,64),...C&&i.weekdayColorMode==="text"?{color:C}:null,...S?{color:"var(--holiday)"}:null},children:Xe(r,g,v.language)}),g==="panchang"&&o.jsx("span",{className:"day-half",children:nn(r.panchang.tithi.paksha,v.language)}),o.jsx("span",{className:"day-moon",title:`${A.name}, ${A.illumination}% lit at sunset`,children:o.jsx(bt,{phase:A.phase,angle:A.angle,style:i.moonIconStyle,size:18,south:m.latitude<0})})]}),o.jsxs("span",{className:"day-notes",children:[M.map(k=>o.jsx("span",{className:`key-day ${k.calendar}`,children:k.name},k.name)),j&&o.jsx("span",{className:`sighting ${j.band}`,title:hu[j.band].long,children:hu[j.band].short}),r.events.slice(0,2).map(k=>o.jsxs("span",{className:`event-badge ${k.holiday?"holiday":""}`,style:{"--own":k.color||"var(--gold-primary)"},children:[k.emoji&&o.jsx("span",{children:k.emoji}),k.imageUrl&&o.jsx("img",{src:k.imageUrl,alt:"",className:"w-3 h-3 rounded-full object-cover"}),o.jsx("span",{className:"truncate",children:k.title})]},k.id)),r.events.length>2&&o.jsxs("span",{className:"more",children:["+",r.events.length-2," more"]})]}),o.jsxs("span",{className:"day-others",children:[p.filter(k=>k!==g).map(k=>o.jsx(Wg,{day:r,calendar:k,settings:i,first:h},k)),i.showSunTimes&&o.jsxs("span",{className:"day-sun",title:"Sunrise and sunset",children:[o.jsxs("span",{children:["↑",Fa(N,m,!0)]}),o.jsxs("span",{children:["↓",Fa(E,m,!0)]})]})]})]})});function Xg({pictureHeader:n}){if(!n.enabled||!n.imageData)return null;const r=B3[n.height],i=z3[n.borderRadius],s={width:"100%",height:r,objectFit:n.fit,objectPosition:n.position,borderRadius:n.borderRadius!=="none"?`${i} ${i} 0 0`:void 0},h={position:"relative",overflow:"hidden"},d={textAlign:"center",padding:"0.5rem 1rem",fontSize:"0.875rem",fontWeight:500},f={...d,position:"absolute",bottom:0,left:0,right:0,backgroundColor:"rgba(0, 0, 0, 0.6)",color:"white"},g={...d,backgroundColor:"#f8fafc",color:"#374151",borderBottom:"1px solid #e5e7eb"},m={...d,backgroundColor:"#f8fafc",color:"#374151",borderBottom:"1px solid #e5e7eb"};return o.jsxs("div",{style:h,children:[n.showCaption&&n.caption&&n.captionPosition==="above"&&o.jsx("div",{style:m,children:n.caption}),o.jsxs("div",{style:{position:"relative"},children:[o.jsx("img",{src:n.imageData,alt:n.caption||"Calendar header",style:s}),n.showCaption&&n.caption&&n.captionPosition==="overlay"&&o.jsx("div",{style:f,children:n.caption})]}),n.showCaption&&n.caption&&n.captionPosition==="below"&&o.jsx("div",{style:g,children:n.caption})]})}function v0(){const[n,r]=B.useState(()=>new Date);return B.useEffect(()=>{const i=()=>r(h=>ra(h)===ra(new Date)?h:new Date),s=setInterval(i,3e4);return document.addEventListener("visibilitychange",i),()=>{clearInterval(s),document.removeEventListener("visibilitychange",i)}},[]),n}function A0(){const{settings:n,setMain:r}=pe(),{events:i}=Fe(),s=v0(),[h,d]=B.useState(s),[f,g]=B.useState(1),{primaryCalendar:m,firstDayOfWeek:p,hijriAdjustment:v,hijriRule:A,monthSystem:j,panchangAdjustment:M,userLocation:N}=n,E=B.useMemo(()=>({hijriAdjustment:v,hijriRule:A,monthSystem:j,panchangAdjustment:M,userLocation:N}),[v,A,j,M,N]),C=B.useMemo(()=>f0(h,m,p,i,E),[h,m,p,i,E,s]),S=B.useCallback(z=>{g(z),d(G=>h0(G,m,z,E))},[m,E]),L=B.useCallback(z=>{d(G=>(g(z<G?-1:1),z))},[]),k=ra(s)>=ra(C.first)&&ra(s)<=ra(C.last),F=B.useCallback(z=>{k&&d(new Date),r(z)},[k,r]);return{...C,basis:E,today:s,hasToday:k,direction:f,go:S,jump:L,lead:F,anchor:h}}function Fg({onDaySelect:n,selectedDate:r,onCalendars:i}){const{settings:s}=pe(),h=A0(),{days:d,basis:f,first:g,last:m,go:p,jump:v}=h,A=B.useRef(null),j=B.useRef(null),M=s.layout==="vertical",N=d.length/7,E=B.useCallback(G=>{n(G.date),G.isCurrentMonth||v(G.date)},[n,v]);B.useEffect(()=>{j.current!==null&&(A.current?.querySelector(`[data-day="${j.current}"]`)?.focus(),j.current=null)},[d]);const C=G=>{const V=Number(G.target.dataset.day);if(!V)return;const X=M?{ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1}:{ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7};if(G.key==="PageUp"||G.key==="PageDown"){G.preventDefault(),p(G.key==="PageUp"?-1:1);return}const I=X[G.key];if(!I)return;G.preventDefault();const la=Aa(new Date(V),I),O=A.current?.querySelector(`[data-day="${la.getTime()}"]:not(.other-month)`);O?O.focus():(j.current=la.getTime(),v(la))},S=r?ra(r):null,L=d.filter(G=>G.isCurrentMonth),k=(L.find(G=>ra(G.date)===S)??L.find(G=>G.isToday)??L[0]).date,F=s.enabledCalendars.filter(G=>G!==s.primaryCalendar),z=M?Array.from({length:d.length},(G,V)=>d[V%N*7+Math.floor(V/N)]):d;return o.jsxs("div",{className:"calendar-container",children:[o.jsx(Xg,{pictureHeader:s.pictureHeader}),o.jsx(Og,{settings:s,basis:f,span:{first:g,last:m},hasToday:h.hasToday,onGo:p,onJump:v,onToday:()=>{const G=new Date;n(G),v(G)},onLead:h.lead,onCalendars:i}),o.jsxs("div",{className:`month-well ${M?"flex gap-1":""}`,children:[o.jsx(Hg,{firstDayOfWeek:s.firstDayOfWeek,vertical:M,weekdayHeader:s.weekdayHeader,language:s.enabledCalendars.length===1?s[`${s.primaryCalendar}Settings`].language:"english"}),o.jsxs("div",{ref:A,onKeyDown:C,className:`day-grid ${s.cellShape} ${h.direction>0?"from-right":"from-left"}`,style:{gridTemplateColumns:`repeat(${M?N:7}, minmax(0, 1fr))`},children:[o.jsx(m0,{days:d,others:F,basis:f,vertical:M,firsts:G=>{const V=[...G.querySelectorAll(":scope > button")];return M?V.slice(0,N):V.filter((X,I)=>I%7===0)}}),z.map(G=>o.jsx(Zg,{day:G,settings:s,first:G===d[0],isSelected:ra(G.date)===S,tabIndex:G.date===k?0:-1,onSelect:E},be(G.date)))]},g.getTime())]})]})}const Ig={gregorian:"Always at midnight.",hijri:"The Islamic day starts at sunset, so this time follows the sun.",panchang:"The Hindu date follows the moon. Every hour the moon moves a little further from the sun in the sky. Each time the gap grows by one thirtieth of a circle, a new date starts. That takes 19 to 26 hours, so the time is different every day."};function $g({day:n,settings:r,basis:i,calendars:s}){const h=i.userLocation,d=s.includes(r.primaryCalendar)?r.primaryCalendar:s[0],f=S=>uu(Aa(n.date,S),h),g=S=>dt(Aa(n.date,S),h).sunset??f(S+1),m=S=>dt(Aa(n.date,S),h).sunrise??f(S),[p,v]=d==="hijri"?[g(-1),g(0)]:d==="panchang"?[m(0),m(1)]:[f(0),f(1)],A=S=>Math.min(100,Math.max(0,(S-p)/(v-p)*100)),j=(S,L)=>Ct(L,Rn(r[`${S}Settings`].language)),M=S=>new Date(S+mi(h,S)*36e5).toLocaleDateString("en-US",{timeZone:"UTC",weekday:"short",day:"numeric",month:"short"}),N=[d,...s.filter(S=>S!==d)].map(S=>{const L=S==="panchang"?Au(p,v+1).map(X=>({from:X.from,to:X.to,number:j(S,X.number)})):[-1,0,1,2].map(X=>S==="hijri"?{from:g(X-1),to:g(X),number:j(S,zt(Aa(n.date,X),i).day)}:{from:f(X),to:f(X+1),number:j(S,Aa(n.date,X).getDate())}),k=L.filter(X=>X.to>p+6e4&&X.from<v-6e4),F=k.slice(1).map(X=>X.from),z=k[k.length-1],G=F[0]??z.to,V=L.find(X=>Math.abs(X.from-G)<6e4);return{calendar:S,pieces:k,turns:F,next:G,was:k[0].number,will:V?.number}}),E=N.flatMap(S=>S.turns.map(L=>({ms:L,calendar:S.calendar}))).sort((S,L)=>S.ms-L.ms),C=d==="hijri"?["Sunset","Next sunset"]:d==="panchang"?["Sunrise","Next sunrise"]:["Midnight","Midnight"];return o.jsxs("section",{className:"details-card",children:[o.jsx("h4",{children:"When does the date change?"}),o.jsxs("p",{className:"quiet",children:["The bars show one ",ml[d]," day. Each line marks the moment another calendar moves to its next date."]}),o.jsxs("div",{className:"turns",children:[o.jsxs("div",{className:"turns-scale",children:[o.jsxs("span",{children:[C[0],o.jsx("b",{children:Fa(p,h)}),o.jsx("small",{children:M(p)})]}),o.jsxs("span",{children:[C[1],o.jsx("b",{children:Fa(v,h)}),o.jsx("small",{children:M(v)})]})]}),o.jsxs("div",{className:"turns-stage",style:{paddingTop:E.length*28+4},children:[N.map(S=>{const{language:L}=r[`${S.calendar}Settings`];return o.jsxs(B.Fragment,{children:[o.jsx("span",{className:`turn-name ${S.calendar}`,children:ml[S.calendar]}),o.jsx("div",{className:`turn-bar ${S.calendar}`,children:S.pieces.map((k,F)=>o.jsx("span",{className:F%2?"next":"",style:{left:`${A(k.from)}%`,width:`${A(k.to)-A(k.from)}%`},children:A(k.to)-A(k.from)>7&&o.jsx("b",{className:L,children:k.number})},k.from))})]},S.calendar)}),E.map(({ms:S,calendar:L},k)=>{const F=A(S);return o.jsx("div",{className:`turn-line ${L}`,style:{left:`${F}%`,top:k*28},children:o.jsx("b",{style:{transform:`translateX(-${F<18?8:F>82?92:50}%)`},children:Fa(S,h)})},`${L}${S}`)})]}),o.jsx("ul",{className:"turn-list",children:N.map(S=>{const{language:L}=r[`${S.calendar}Settings`];return o.jsxs("li",{className:S.calendar,children:[o.jsxs("p",{children:[o.jsx("b",{children:ml[S.calendar]})," ",o.jsxs("span",{className:L,children:[At(n,S.calendar,L),S.calendar==="panchang"&&` ${nn(n.panchang.tithi.paksha,L)}`]})]}),o.jsxs("p",{className:"turn-when",children:[o.jsx("span",{className:L,children:S.was}),S.will&&o.jsxs(o.Fragment,{children:[" to ",o.jsx("span",{className:L,children:S.will})]})," at ",Fa(S.next,h),", ",M(S.next)]}),S.turns[1]!==void 0&&o.jsxs("p",{className:"turn-when",children:["and again at ",Fa(S.turns[1],h),", ",M(S.turns[1])]}),o.jsx("small",{children:Ig[S.calendar]})]},S.calendar)})})]})]})}const vr=1440,a6="09:00",b0=[{minutes:0,timed:"At the time",allDay:"On the day"},{minutes:10,timed:"10 min before"},{minutes:60,timed:"1 hour before"},{minutes:vr,timed:"1 day before",allDay:"1 day before"},{minutes:2*vr,timed:"2 days before",allDay:"2 days before"},{minutes:7*vr,timed:"1 week before",allDay:"1 week before"}],Et=n=>{const[r,i]=n.split(":").map(Number);return`${r%12||12}:${String(i).padStart(2,"0")} ${r<12?"AM":"PM"}`},Sf=n=>String(n).padStart(2,"0"),e6=n=>`${be(n)}T${Sf(n.getHours())}:${Sf(n.getMinutes())}`;function t6(n,r,i){const s=ra(r)-ra(i),h=n.time?Et(n.time):"",d=s===0?"Today":s===1?"Tomorrow":r.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"});if(!h)return s>1?`${d}, in ${s} days`:d;const[f,g]=n.time.split(":").map(Number),m=(new Date(r.getFullYear(),r.getMonth(),r.getDate(),f,g).getTime()-i.getTime())/6e4;return m===0?`Now, ${h}`:m<=60?`In ${m===60?"1 hour":`${m} minutes`}, at ${h}`:`${d} at ${h}`}function n6(n,r,i,s=400,h=300){const d=n.filter(g=>g.alerts?.length),f=[];if(!d.length)return f;for(let g=0;g<=s;g++){const m=Aa(new Date(r.getFullYear(),r.getMonth(),r.getDate()),g);for(const p of d){if(p.recurring==="none"?p.date!==be(m):!Uh(p,m,i))continue;const[v,A]=(p.time??a6).split(":").map(Number);for(const j of new Set(p.alerts)){const M=Aa(m,-Math.floor(j/vr)),N=new Date(M.getFullYear(),M.getMonth(),M.getDate(),v,A-j%vr);N<=r||f.push({id:`${p.id}/${be(m)}/${j}`,at:e6(N),title:p.title,text:t6(p,m,N),note:p.description??"",emoji:p.emoji??"",date:be(m),ring:!!p.ring})}}}return f.sort((g,m)=>g.at.localeCompare(m.at)).slice(0,h)}function l6(n,r,i,s=370){if(!n.length)return null;const h=ra(r)+s,d=n.filter(f=>f.recurring!=="none"||Gn(f.date)>=r&&ra(Gn(f.date))<=h);if(!d.length)return null;for(let f=0;f<=s;f++){const g=Aa(r,f),m=d.filter(p=>Uh(p,g,i)).sort(i6)[0];if(m)return{event:m,date:g,days:f}}return null}const i6=(n,r)=>(n.time??"").localeCompare(r.time??""),r6=n=>n===0?"Today":n===1?"Tomorrow":`In ${n} days`;function j0({sun:n,moon:r,moonTimes:i,settings:s}){const h=s.userLocation,d=o.jsx(bt,{phase:r.phase,angle:r.angle,style:s.moonIconStyle,size:34,south:h.latitude<0});return o.jsxs("div",{className:"rise-set",children:[o.jsx($s,{kind:"sun up",name:"Sunrise",at:n.sunrise,none:"No sunrise",settings:s,children:o.jsx("i",{className:"sun-disc"})}),o.jsx($s,{kind:"sun down",name:"Sunset",at:n.sunset,none:"No sunset",settings:s,children:o.jsx("i",{className:"sun-disc"})}),o.jsx($s,{kind:"moon up",name:"Moonrise",at:i.rise,none:"Not on this day",settings:s,children:d}),o.jsx($s,{kind:"moon down",name:"Moonset",at:i.set,none:"Not on this day",settings:s,children:d})]})}function $s({kind:n,name:r,at:i,none:s,settings:h,children:d}){return o.jsxs("div",{className:`rise-scene ${n} ${i===null?"none":""}`,children:[o.jsx("span",{className:"rise-glow","aria-hidden":!0}),o.jsx("span",{className:"rise-disc","aria-hidden":!0,children:d}),o.jsxs("svg",{className:"rise-land",viewBox:"0 0 170 26",preserveAspectRatio:"none","aria-hidden":!0,children:[o.jsx("path",{d:"M0 12C22 4 40 6 62 11S104 17 124 10 156 5 170 9V26H0Z"}),o.jsx("path",{d:"M0 19C30 12 58 20 88 18S140 13 170 18V26H0Z"})]}),o.jsxs("span",{className:"rise-text",children:[o.jsx("small",{children:r}),o.jsx("b",{children:i===null?s:Fa(i,h.userLocation)})]})]})}const li=[[-18,12,19,38],[-12,24,36,76],[-7,53,67,120],[-3,137,99,131],[0,216,138,99],[4,232,184,125],[10,137,182,215],[35,88,150,206]];function wf(n){const r=li.findIndex(d=>d[0]>=n);if(r===0)return`rgb(${li[0].slice(1).join(",")})`;if(r<0)return`rgb(${li[li.length-1].slice(1).join(",")})`;const i=li[r-1],s=li[r],h=(n-i[0])/(s[0]-i[0]);return`rgb(${[1,2,3].map(d=>Math.round(i[d]+(s[d]-i[d])*h)).join(",")})`}const ci={day:{name:"Daylight",looks:"Full, clear light",scene:["#5694ce","#c1def0"],land:"#447153",stars:0,sun:11},golden:{name:"Golden hour",looks:"Low sun, long shadows",scene:["#84afd0","#f7cd8e"],land:"#695a37",stars:0,sun:27},civil:{name:"Civil twilight",looks:"Sun is down, still easy to see",scene:["#5265a0","#e59970"],land:"#34344e",stars:1,sun:null},nautical:{name:"Nautical twilight",looks:"Only outlines are left",scene:["#223063","#86648c"],land:"#161b33",stars:4,sun:null},astronomical:{name:"Astronomical twilight",looks:"A last trace of glow",scene:["#121c3c","#2e3a6a"],land:"#0c1124",stars:6,sun:null},night:{name:"Night",looks:"Fully dark, all stars out",scene:["#080d1c","#131b35"],land:"#05080e",stars:8,sun:null}},ph=n=>n>=6?"day":n>=-.833?"golden":n>=-6?"civil":n>=-12?"nautical":n>=-18?"astronomical":"night",ii=[[-18,[6,11,25],[17,27,54]],[-12,[11,20,46],[38,52,98]],[-6,[27,42,88],[142,96,124]],[-1,[44,70,124],[226,140,92]],[4,[48,90,148],[243,190,128]],[12,[38,98,164],[176,208,228]],[40,[26,92,164],[132,182,222]]];function M0(n){const r=ii[ii.length-1],i=Math.min(r[0],Math.max(ii[0][0],n)),s=Math.max(1,ii.findIndex(m=>m[0]>=i)),h=ii[s-1],d=ii[s],f=(i-h[0])/(d[0]-h[0]),g=(m,p)=>`rgb(${m.map((v,A)=>Math.round(v+(p[A]-v)*f)).join(",")})`;return[g(h[1],d[1]),g(h[2],d[2])]}const pt=360,zn=190,xf=22,kf=24,ri=36e5;function s6({sun:n,place:r,isToday:i}){const s=B.useId().replace(/:/g,""),[h]=B.useState(()=>Date.now()),[d,f]=B.useState(null),g=n.start+24*ri,m=d??(i&&h>=n.start&&h<g?h:n.noon),{path:p,stops:v,ground:A,y:j}=B.useMemo(()=>{const z=Array.from({length:97},(O,ea)=>{const ba=n.start+ea*ri/4;return{t:ba,alt:jr(ba,r)}}),G=O=>Math.sin(O*Math.PI/180),V=Math.max(...z.map(O=>G(O.alt)),.12),X=Math.min(...z.map(O=>G(O.alt)),-.12),I=O=>xf+(V-G(O))/(V-X)*(zn-xf-kf-12),la=O=>(O-n.start)/(24*ri)*pt;return{y:I,ground:I(0),path:z.map((O,ea)=>`${ea?"L":"M"}${la(O.t).toFixed(1)} ${I(O.alt).toFixed(1)}`).join(""),stops:z.filter((O,ea)=>ea%2===0).map(O=>({at:(O.t-n.start)/(24*ri),color:wf(O.alt)}))}},[n,r]),M=z=>(z-n.start)/(24*ri)*pt,N=jr(m,r),E=ph(N),C=z=>{const G=z.currentTarget.getBoundingClientRect();f(n.start+Math.min(.9999,Math.max(0,(z.clientX-G.left)/G.width))*24*ri)},S=[["↑",n.sunrise],["↓",n.sunset]].filter(z=>z[1]!==null),L=(z,G)=>z===null||G===null?"—":`${Fa(z,r,!0)} – ${Fa(G,r,!0)}`,k={night:`until ${Fa(n.astronomical[0],r,!0)}`,astronomical:L(n.astronomical[0],n.nautical[0]),nautical:L(n.nautical[0],n.civil[0]),civil:L(n.civil[0],n.sunrise),golden:L(n.sunrise,n.golden[0]),day:`from ${Fa(n.golden[0],r,!0)}`},F={night:`from ${Fa(n.astronomical[1],r,!0)}`,astronomical:L(n.nautical[1],n.astronomical[1]),nautical:L(n.civil[1],n.nautical[1]),civil:L(n.sunset,n.civil[1]),golden:L(n.golden[1],n.sunset),day:`until ${Fa(n.golden[1],r,!0)}`};return o.jsxs(o.Fragment,{children:[o.jsxs("p",{className:"sun-now","aria-live":"polite",children:[o.jsx("i",{style:{background:wf(N)}}),o.jsxs("span",{children:[o.jsx("b",{children:Fa(m,r)})," ",ci[E].name]}),o.jsxs("small",{children:["Sun ",Math.abs(N).toFixed(0),"° ",N>=0?"up":"below horizon"]})]}),o.jsxs("svg",{className:"sun-chart",viewBox:`0 0 ${pt} ${zn}`,role:"img","aria-label":`The sun from midnight to midnight. Sunrise ${Fa(n.sunrise,r)}, sunset ${Fa(n.sunset,r)}.`,onPointerDown:z=>{z.currentTarget.setPointerCapture(z.pointerId),C(z)},onPointerMove:z=>z.buttons>0&&C(z),children:[o.jsxs("defs",{children:[o.jsx("linearGradient",{id:`${s}s`,children:v.map(z=>o.jsx("stop",{offset:z.at,stopColor:z.color},z.at))}),o.jsxs("radialGradient",{id:`${s}g`,children:[o.jsx("stop",{offset:"0",stopColor:"#f9d791",stopOpacity:"0.75"}),o.jsx("stop",{offset:"1",stopColor:"#f2b053",stopOpacity:"0"})]}),o.jsx("clipPath",{id:`${s}a`,children:o.jsx("rect",{width:pt,height:A})}),o.jsx("clipPath",{id:`${s}b`,children:o.jsx("rect",{y:A,width:pt,height:zn-A})})]}),o.jsx("rect",{width:pt,height:zn,fill:`url(#${s}s)`}),o.jsx("path",{d:`M0 ${A}C50 ${A-9} 90 ${A-2} 140 ${A-6}S230 ${A-11} 280 ${A-4}S340 ${A-8} ${pt} ${A-3}V${zn}H0Z`,fill:"#0c1320",opacity:"0.42"}),o.jsx("rect",{y:A,width:pt,height:zn-A,fill:"#0c1320",opacity:"0.5"}),o.jsx("path",{d:p,clipPath:`url(#${s}b)`,fill:"none",stroke:"#fff",strokeOpacity:"0.45",strokeWidth:"1.5",strokeDasharray:"3 4"}),o.jsx("path",{d:p,clipPath:`url(#${s}a)`,fill:"none",stroke:"#fff",strokeOpacity:"0.95",strokeWidth:"2.2"}),o.jsx("line",{x2:pt,y1:A,y2:A,stroke:"#fff",strokeOpacity:"0.5"}),S.map(([z,G])=>o.jsxs("g",{children:[o.jsx("circle",{cx:M(G),cy:A,r:"3.4",fill:"#fff"}),o.jsxs("text",{x:M(G),y:A+15,textAnchor:"middle",className:"sun-mark",children:[z," ",Fa(G,r)]})]},z)),o.jsx("line",{x1:M(m),x2:M(m),y1:0,y2:zn-kf+6,stroke:"#fff",strokeOpacity:"0.55"}),N>-1&&o.jsx("circle",{cx:M(m),cy:j(N),r:"26",fill:`url(#${s}g)`}),o.jsx("circle",{cx:M(m),cy:j(N),r:"8",fill:N>-1?"#fae1a6":"none",stroke:N>-1?"#fff":"#fae1a6",strokeWidth:"1.6",strokeDasharray:N>-1?void 0:"3 2.4"}),["12 AM","6 AM","12 PM","6 PM","12 AM"].map((z,G)=>o.jsx("text",{x:G===0?8:G===4?pt-8:G*pt/4,y:zn-8,textAnchor:G===0?"start":G===4?"end":"middle",className:"sun-hour",children:z},G))]}),o.jsx("p",{className:"quiet sun-hint",children:"Drag across the picture to see any moment of the day."}),o.jsxs("div",{className:"stages",children:[o.jsxs("div",{className:"stages-head",children:[o.jsx("span",{}),o.jsx("b",{children:"Morning"}),o.jsx("b",{children:"Evening"})]}),["day","golden","civil","nautical","astronomical","night"].map(z=>o.jsxs("div",{className:`stage ${z===E?"on":""}`,children:[o.jsx(u6,{stage:z}),o.jsxs("p",{children:[o.jsx("b",{children:ci[z].name}),o.jsx("small",{children:ci[z].looks})]}),o.jsx("span",{children:k[z]}),o.jsx("span",{children:F[z]})]},z))]})]})}function u6({stage:n}){const{scene:[r,i],land:s,stars:h,sun:d}=ci[n],f=`scene-${n}`;return o.jsxs("svg",{viewBox:"0 0 56 44",className:"scene","aria-hidden":!0,children:[o.jsx("defs",{children:o.jsxs("linearGradient",{id:f,x2:"0",y2:"1",children:[o.jsx("stop",{stopColor:r}),o.jsx("stop",{offset:"0.85",stopColor:i})]})}),o.jsx("rect",{width:"56",height:"44",fill:`url(#${f})`}),[[9,7],[31,5],[46,12],[20,14],[39,19],[5,20],[27,23],[50,25]].slice(0,h).map(([g,m])=>o.jsx("circle",{cx:g,cy:m,r:"0.9",fill:"#fff"},g)),d!==null&&o.jsx("circle",{cx:"38",cy:d,r:"5",fill:"#fcf1d1"}),o.jsx("path",{d:"M0 35Q14 29 28 34T56 32V44H0Z",fill:s}),o.jsx("path",{d:"M12 36V27M12 28c-5 0-5-7 0-8 5 1 5 8 0 8Z",fill:s,stroke:s,strokeWidth:"1.6"})]})}function Dn({label:n,children:r}){return o.jsxs("div",{className:"details-row",children:[o.jsx("span",{children:n}),o.jsx("span",{children:r})]})}function S0({date:n,onAddEvent:r,onEditEvent:i}){const{settings:s}=pe(),{events:h}=Fe(),d=s.userLocation,f=s.enabledCalendars,g=s.panchangSettings.language==="hindi",m=B.useMemo(()=>Ze(n,h,s),[n,h,s]),p=B.useMemo(()=>{const z=pi(n,d),G=z.sunset??z.start+18*36e5;return{sun:z,moon:Tr(G),rise:Cr(z.start,d),nextNew:tn(G,0),nextFull:tn(G,180),tithi:Au(z.sunrise??G,(z.sunrise??G)+1)[0]}},[n,d]),{sun:v,moon:A}=p,{hijri:j,panchang:M}=m,N=z=>Fa(z,d),E=z=>new Date(z+mi(d,z)*36e5).toLocaleDateString("en-US",{timeZone:"UTC",day:"numeric",month:"short"}),C=z=>g?z.nameHindi:z.name,S=f.includes("hijri")?Rh(m,s):null,L=Dt(m,f,s),k=v.sunrise&&v.sunset?Math.round((v.sunset-v.sunrise)/6e4):null,F=v.sunrise&&v.sunset?kg(n.getDay(),v.sunrise,v.sunset):null;return o.jsxs("div",{className:"day-details",children:[o.jsxs("header",{children:[o.jsxs("div",{className:"min-w-0 flex-1",children:[o.jsxs("p",{children:[n.toLocaleDateString("en-US",{weekday:"long"}),m.isToday&&o.jsx("span",{className:"today-pill",children:"Today"})]}),o.jsx("h3",{children:n.toLocaleDateString("en-US",{day:"numeric",month:"long",year:"numeric"})}),f.includes("hijri")&&o.jsxs("div",{className:"also hijri",children:[j.day," ",j.monthName," ",j.year," ",!s.englishOnly&&o.jsx("span",{dir:"rtl",className:"arabic",children:j.monthNameArabic})]}),f.includes("panchang")&&o.jsxs("div",{className:"also panchang",children:[M.masa.isAdhik&&"Adhik ",M.masa.name," ",M.tithi.paksha==="shukla"?"Shukla":"Krishna"," ",M.tithi.name,", ",M.samvat," ",!s.englishOnly&&o.jsx("span",{className:"hindi",children:M.masa.nameHindi})]}),L.length>0&&o.jsx("div",{className:"flex flex-wrap gap-1.5 mt-3",children:L.map(z=>o.jsx("span",{className:`key-day big ${z.calendar}`,children:z.name},z.name))})]}),o.jsxs("figure",{children:[o.jsx(bt,{phase:A.phase,angle:A.angle,style:s.moonIconStyle,size:72,south:d.latitude<0}),o.jsxs("figcaption",{children:[A.illumination,"% lit"]})]})]}),o.jsxs("section",{className:"details-card",children:[o.jsxs("div",{className:"card-head",children:[o.jsx("h4",{children:"Events"}),o.jsx("button",{onClick:r,className:"add-event",children:"+ Add"})]}),m.events.length===0?o.jsx("p",{className:"quiet",children:"Nothing planned"}):m.events.map(z=>o.jsxs("button",{onClick:()=>i(z),className:`event-row ${z.holiday?"holiday":""}`,style:{"--own":z.color||"var(--gold-primary)"},children:[z.emoji&&o.jsx("span",{className:"text-lg",children:z.emoji}),z.imageUrl&&o.jsx("img",{src:z.imageUrl,alt:"",className:"w-7 h-7 rounded-full object-cover"}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsx("span",{className:"block truncate",children:z.title}),(z.time||z.alerts||z.holiday||z.recurring!=="none"||z.description)&&o.jsx("small",{className:"block truncate",children:[z.time&&Et(z.time),z.alerts&&(z.ring?"Alarm set":"Alert set"),z.holiday&&"Holiday",z.recurring!=="none"&&`Repeats ${z.recurring}`,z.description].filter(Boolean).join(", ")})]})]},z.id))]}),o.jsxs("section",{className:"details-card",children:[o.jsx("h4",{children:"Rise and set"}),o.jsx(j0,{sun:v,moon:A,moonTimes:p.rise,settings:s})]}),f.length>1&&o.jsx($g,{day:m,settings:s,basis:s,calendars:f}),o.jsxs("section",{className:"details-card",children:[o.jsxs("div",{className:"card-head",children:[o.jsx("h4",{children:A.name}),o.jsx("span",{className:"quiet",children:A.waxing?"Growing":"Shrinking"})]}),S&&o.jsxs("div",{className:`sighting-box ${S.band}`,children:[o.jsx("strong",{children:hu[S.band].long}),S.band!=="none"&&o.jsxs("span",{children:["Best at ",N(S.bestTime),", ",S.altitude.toFixed(1),"° up at sunset, ",Math.round(S.ageHours)," hours old."]}),o.jsxs("span",{children:["Calculated for ",d.name,". The local announcement decides the month."]})]}),o.jsxs("div",{className:"tiles",children:[o.jsxs("span",{children:[o.jsx("small",{children:"Next full moon"}),E(p.nextFull),o.jsx("em",{children:N(p.nextFull)})]}),o.jsxs("span",{children:[o.jsx("small",{children:"Next new moon"}),E(p.nextNew),o.jsx("em",{children:N(p.nextNew)})]})]})]}),o.jsxs("section",{className:"details-card",children:[o.jsxs("div",{className:"card-head",children:[o.jsxs("h4",{children:["Sun in ",d.name]}),k!==null&&o.jsxs("span",{className:"quiet",children:[Math.floor(k/60)," h ",k%60," min of daylight"]})]}),o.jsx(s6,{sun:v,place:d,isToday:m.isToday},v.start)]}),f.includes("panchang")&&o.jsxs("section",{className:"details-card",children:[o.jsx("h4",{children:"Panchang at sunrise"}),o.jsx(Dn,{label:"Tithi",children:C(M.tithi)}),s.panchangAdjustment===0&&o.jsxs(Dn,{label:"Tithi ends",children:[E(p.tithi.to),", ",N(p.tithi.to)]}),M.skipped&&o.jsx(Dn,{label:"Skipped today",children:C(M.skipped)}),o.jsx(Dn,{label:"Nakshatra",children:C(M.nakshatra)}),o.jsx(Dn,{label:"Yoga",children:C(M.yoga)}),o.jsx(Dn,{label:"Karana",children:C(M.karana)}),F&&o.jsxs(Dn,{label:"Rahu Kaal",children:[N(F[0])," – ",N(F[1])]}),o.jsxs(Dn,{label:"Samvat",children:["Vikram ",M.samvat,", Shaka ",M.samvat-135]})]})]})}var yh=function(n,r){return yh=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(i,s){i.__proto__=s}||function(i,s){for(var h in s)Object.prototype.hasOwnProperty.call(s,h)&&(i[h]=s[h])},yh(n,r)};function o6(n,r){if(typeof r!="function"&&r!==null)throw new TypeError("Class extends value "+String(r)+" is not a constructor or null");yh(n,r);function i(){this.constructor=n}n.prototype=r===null?Object.create(r):(i.prototype=r.prototype,new i)}var Ae=function(){return Ae=Object.assign||function(r){for(var i,s=1,h=arguments.length;s<h;s++){i=arguments[s];for(var d in i)Object.prototype.hasOwnProperty.call(i,d)&&(r[d]=i[d])}return r},Ae.apply(this,arguments)};var _c,Nf;function c6(){if(Nf)return _c;Nf=1;var n=!1,r,i,s,h,d,f,g,m,p,v,A,j,M,N,E;function C(){if(!n){n=!0;var L=navigator.userAgent,k=/(?:MSIE.(\d+\.\d+))|(?:(?:Firefox|GranParadiso|Iceweasel).(\d+\.\d+))|(?:Opera(?:.+Version.|.)(\d+\.\d+))|(?:AppleWebKit.(\d+(?:\.\d+)?))|(?:Trident\/\d+\.\d+.*rv:(\d+\.\d+))/.exec(L),F=/(Mac OS X)|(Windows)|(Linux)/.exec(L);if(j=/\b(iPhone|iP[ao]d)/.exec(L),M=/\b(iP[ao]d)/.exec(L),v=/Android/i.exec(L),N=/FBAN\/\w+;/i.exec(L),E=/Mobile/i.exec(L),A=!!/Win64/.exec(L),k){r=k[1]?parseFloat(k[1]):k[5]?parseFloat(k[5]):NaN,r&&document&&document.documentMode&&(r=document.documentMode);var z=/(?:Trident\/(\d+.\d+))/.exec(L);f=z?parseFloat(z[1])+4:r,i=k[2]?parseFloat(k[2]):NaN,s=k[3]?parseFloat(k[3]):NaN,h=k[4]?parseFloat(k[4]):NaN,h?(k=/(?:Chrome\/(\d+\.\d+))/.exec(L),d=k&&k[1]?parseFloat(k[1]):NaN):d=NaN}else r=i=s=d=h=NaN;if(F){if(F[1]){var G=/(?:Mac OS X (\d+(?:[._]\d+)?))/.exec(L);g=G?parseFloat(G[1].replace("_",".")):!0}else g=!1;m=!!F[2],p=!!F[3]}else g=m=p=!1}}var S={ie:function(){return C()||r},ieCompatibilityMode:function(){return C()||f>r},ie64:function(){return S.ie()&&A},firefox:function(){return C()||i},opera:function(){return C()||s},webkit:function(){return C()||h},safari:function(){return S.webkit()},chrome:function(){return C()||d},windows:function(){return C()||m},osx:function(){return C()||g},linux:function(){return C()||p},iphone:function(){return C()||j},mobile:function(){return C()||j||M||v||E},nativeApp:function(){return C()||N},android:function(){return C()||v},ipad:function(){return C()||M}};return _c=S,_c}var Wc,Cf;function h6(){if(Cf)return Wc;Cf=1;var n=!!(typeof window<"u"&&window.document&&window.document.createElement),r={canUseDOM:n,canUseWorkers:typeof Worker<"u",canUseEventListeners:n&&!!(window.addEventListener||window.attachEvent),canUseViewport:n&&!!window.screen,isInWorker:!n};return Wc=r,Wc}var Zc,Tf;function d6(){if(Tf)return Zc;Tf=1;var n=h6(),r;n.canUseDOM&&(r=document.implementation&&document.implementation.hasFeature&&document.implementation.hasFeature("","")!==!0);function i(s,h){if(!n.canUseDOM||h&&!("addEventListener"in document))return!1;var d="on"+s,f=d in document;if(!f){var g=document.createElement("div");g.setAttribute(d,"return;"),f=typeof g[d]=="function"}return!f&&r&&s==="wheel"&&(f=document.implementation.hasFeature("Events.wheel","3.0")),f}return Zc=i,Zc}var Xc,Bf;function f6(){if(Bf)return Xc;Bf=1;var n=c6(),r=d6(),i=10,s=40,h=800;function d(f){var g=0,m=0,p=0,v=0;return"detail"in f&&(m=f.detail),"wheelDelta"in f&&(m=-f.wheelDelta/120),"wheelDeltaY"in f&&(m=-f.wheelDeltaY/120),"wheelDeltaX"in f&&(g=-f.wheelDeltaX/120),"axis"in f&&f.axis===f.HORIZONTAL_AXIS&&(g=m,m=0),p=g*i,v=m*i,"deltaY"in f&&(v=f.deltaY),"deltaX"in f&&(p=f.deltaX),(p||v)&&f.deltaMode&&(f.deltaMode==1?(p*=s,v*=s):(p*=h,v*=h)),p&&!g&&(g=p<1?-1:1),v&&!m&&(m=v<1?-1:1),{spinX:g,spinY:m,pixelX:p,pixelY:v}}return d.getEventType=function(){return n.firefox()?"DOMMouseScroll":r("wheel")?"wheel":"mousewheel"},Xc=d,Xc}var Fc,zf;function m6(){return zf||(zf=1,Fc=f6()),Fc}var g6=m6();const p6=e3(g6);function y6(n,r,i,s,h,d){d===void 0&&(d=0);var f=gi(n,r,d),g=f.width,m=f.height,p=Math.min(g,i),v=Math.min(m,s);return p>v*h?{width:v*h,height:v}:{width:p,height:p/h}}function v6(n){return n.width>n.height?n.width/n.naturalWidth:n.height/n.naturalHeight}function mr(n,r,i,s,h){h===void 0&&(h=0);var d=gi(r.width,r.height,h),f=d.width,g=d.height;return{x:Df(n.x,f,i.width,s),y:Df(n.y,g,i.height,s)}}function Df(n,r,i,s){var h=r*s/2-i/2;return ju(n,-h,h)}function Ef(n,r){return Math.sqrt(Math.pow(n.y-r.y,2)+Math.pow(n.x-r.x,2))}function Kf(n,r){return Math.atan2(r.y-n.y,r.x-n.x)*180/Math.PI}function A6(n,r,i,s,h,d,f){d===void 0&&(d=0),f===void 0&&(f=!0);var g=f?b6:j6,m=gi(r.width,r.height,d),p=gi(r.naturalWidth,r.naturalHeight,d),v={x:g(100,((m.width-i.width/h)/2-n.x/h)/m.width*100),y:g(100,((m.height-i.height/h)/2-n.y/h)/m.height*100),width:g(100,i.width/m.width*100/h),height:g(100,i.height/m.height*100/h)},A=Math.round(g(p.width,v.width*p.width/100)),j=Math.round(g(p.height,v.height*p.height/100)),M=p.width>=p.height*s,N=M?{width:Math.round(j*s),height:j}:{width:A,height:Math.round(A/s)},E=Ae(Ae({},N),{x:Math.round(g(p.width-N.width,v.x*p.width/100)),y:Math.round(g(p.height-N.height,v.y*p.height/100))});return{croppedAreaPercentages:v,croppedAreaPixels:E}}function b6(n,r){return Math.min(n,Math.max(0,r))}function j6(n,r){return r}function M6(n,r,i,s,h,d){var f=gi(r.width,r.height,i),g=ju(s.width/f.width*(100/n.width),h,d),m={x:g*f.width/2-s.width/2-f.width*g*(n.x/100),y:g*f.height/2-s.height/2-f.height*g*(n.y/100)};return{crop:m,zoom:g}}function S6(n,r,i){var s=v6(r);return i.height>i.width?i.height/(n.height*s):i.width/(n.width*s)}function w6(n,r,i,s,h,d){i===void 0&&(i=0);var f=gi(r.naturalWidth,r.naturalHeight,i),g=ju(S6(n,r,s),h,d),m=s.height>s.width?s.height/n.height:s.width/n.width,p={x:((f.width-n.width)/2-n.x)*m,y:((f.height-n.height)/2-n.y)*m};return{crop:p,zoom:g}}function Pf(n,r){return{x:(r.x+n.x)/2,y:(r.y+n.y)/2}}function x6(n){return n*Math.PI/180}function gi(n,r,i){var s=x6(i);return{width:Math.abs(Math.cos(s)*n)+Math.abs(Math.sin(s)*r),height:Math.abs(Math.sin(s)*n)+Math.abs(Math.cos(s)*r)}}function ju(n,r,i){return Math.min(Math.max(n,r),i)}function au(){for(var n=[],r=0;r<arguments.length;r++)n[r]=arguments[r];return n.filter(function(i){return typeof i=="string"&&i.length>0}).join(" ").trim()}var k6=`.reactEasyCrop_Container {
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
`,N6=1,C6=3,T6=1,B6=(function(n){o6(r,n);function r(){var i=n!==null&&n.apply(this,arguments)||this;return i.cropperRef=B.createRef(),i.imageRef=B.createRef(),i.videoRef=B.createRef(),i.containerPosition={x:0,y:0},i.containerRef=null,i.styleRef=null,i.containerRect=null,i.mediaSize={width:0,height:0,naturalWidth:0,naturalHeight:0},i.dragStartPosition={x:0,y:0},i.dragStartCrop={x:0,y:0},i.gestureZoomStart=0,i.gestureRotationStart=0,i.isTouching=!1,i.lastPinchDistance=0,i.lastPinchRotation=0,i.rafDragTimeout=null,i.rafPinchTimeout=null,i.wheelTimer=null,i.currentDoc=typeof document<"u"?document:null,i.currentWindow=typeof window<"u"?window:null,i.resizeObserver=null,i.previousCropSize=null,i.isInitialized=!1,i.state={cropSize:null,hasWheelJustStarted:!1,mediaObjectFit:void 0},i.initResizeObserver=function(){if(!(typeof window.ResizeObserver>"u"||!i.containerRef)){var s=!0;i.resizeObserver=new window.ResizeObserver(function(h){if(s){s=!1;return}i.computeSizes()}),i.resizeObserver.observe(i.containerRef)}},i.preventZoomSafari=function(s){return s.preventDefault()},i.cleanEvents=function(){i.currentDoc&&(i.currentDoc.removeEventListener("mousemove",i.onMouseMove),i.currentDoc.removeEventListener("mouseup",i.onDragStopped),i.currentDoc.removeEventListener("touchmove",i.onTouchMove),i.currentDoc.removeEventListener("touchend",i.onDragStopped),i.currentDoc.removeEventListener("gesturechange",i.onGestureChange),i.currentDoc.removeEventListener("gestureend",i.onGestureEnd),i.currentDoc.removeEventListener("scroll",i.onScroll))},i.clearScrollEvent=function(){i.containerRef&&i.containerRef.removeEventListener("wheel",i.onWheel),i.wheelTimer&&clearTimeout(i.wheelTimer)},i.onMediaLoad=function(){var s=i.computeSizes();s&&(i.previousCropSize=s,i.emitCropData(),i.setInitialCrop(s),i.isInitialized=!0),i.props.onMediaLoaded&&i.props.onMediaLoaded(i.mediaSize)},i.setInitialCrop=function(s){if(i.props.initialCroppedAreaPercentages){var h=M6(i.props.initialCroppedAreaPercentages,i.mediaSize,i.props.rotation,s,i.props.minZoom,i.props.maxZoom),d=h.crop,f=h.zoom;i.props.onCropChange(d),i.props.onZoomChange&&i.props.onZoomChange(f)}else if(i.props.initialCroppedAreaPixels){var g=w6(i.props.initialCroppedAreaPixels,i.mediaSize,i.props.rotation,s,i.props.minZoom,i.props.maxZoom),d=g.crop,f=g.zoom;i.props.onCropChange(d),i.props.onZoomChange&&i.props.onZoomChange(f)}},i.computeSizes=function(){var s,h,d,f,g,m,p=i.imageRef.current||i.videoRef.current;if(p&&i.containerRef){i.containerRect=i.containerRef.getBoundingClientRect(),i.saveContainerPosition();var v=i.containerRect.width/i.containerRect.height,A=((s=i.imageRef.current)===null||s===void 0?void 0:s.naturalWidth)||((h=i.videoRef.current)===null||h===void 0?void 0:h.videoWidth)||0,j=((d=i.imageRef.current)===null||d===void 0?void 0:d.naturalHeight)||((f=i.videoRef.current)===null||f===void 0?void 0:f.videoHeight)||0,M=p.offsetWidth<A||p.offsetHeight<j,N=A/j,E=void 0;if(M)switch(i.state.mediaObjectFit){default:case"contain":E=v>N?{width:i.containerRect.height*N,height:i.containerRect.height}:{width:i.containerRect.width,height:i.containerRect.width/N};break;case"horizontal-cover":E={width:i.containerRect.width,height:i.containerRect.width/N};break;case"vertical-cover":E={width:i.containerRect.height*N,height:i.containerRect.height};break}else E={width:p.offsetWidth,height:p.offsetHeight};i.mediaSize=Ae(Ae({},E),{naturalWidth:A,naturalHeight:j}),i.props.setMediaSize&&i.props.setMediaSize(i.mediaSize);var C=i.props.cropSize?i.props.cropSize:y6(i.mediaSize.width,i.mediaSize.height,i.containerRect.width,i.containerRect.height,i.props.aspect,i.props.rotation);return(((g=i.state.cropSize)===null||g===void 0?void 0:g.height)!==C.height||((m=i.state.cropSize)===null||m===void 0?void 0:m.width)!==C.width)&&i.props.onCropSizeChange&&i.props.onCropSizeChange(C),i.setState({cropSize:C},i.recomputeCropPosition),i.props.setCropSize&&i.props.setCropSize(C),C}},i.saveContainerPosition=function(){if(i.containerRef){var s=i.containerRef.getBoundingClientRect();i.containerPosition={x:s.left,y:s.top}}},i.onMouseDown=function(s){i.currentDoc&&(s.preventDefault(),i.currentDoc.addEventListener("mousemove",i.onMouseMove),i.currentDoc.addEventListener("mouseup",i.onDragStopped),i.saveContainerPosition(),i.onDragStart(r.getMousePoint(s)))},i.onMouseMove=function(s){return i.onDrag(r.getMousePoint(s))},i.onScroll=function(s){i.currentDoc&&(s.preventDefault(),i.saveContainerPosition())},i.onTouchStart=function(s){i.currentDoc&&(i.isTouching=!0,!(i.props.onTouchRequest&&!i.props.onTouchRequest(s))&&(i.currentDoc.addEventListener("touchmove",i.onTouchMove,{passive:!1}),i.currentDoc.addEventListener("touchend",i.onDragStopped),i.saveContainerPosition(),s.touches.length===2?i.onPinchStart(s):s.touches.length===1&&i.onDragStart(r.getTouchPoint(s.touches[0]))))},i.onTouchMove=function(s){s.preventDefault(),s.touches.length===2?i.onPinchMove(s):s.touches.length===1&&i.onDrag(r.getTouchPoint(s.touches[0]))},i.onGestureStart=function(s){i.currentDoc&&(s.preventDefault(),i.currentDoc.addEventListener("gesturechange",i.onGestureChange),i.currentDoc.addEventListener("gestureend",i.onGestureEnd),i.gestureZoomStart=i.props.zoom,i.gestureRotationStart=i.props.rotation)},i.onGestureChange=function(s){if(s.preventDefault(),!i.isTouching){var h=r.getMousePoint(s),d=i.gestureZoomStart-1+s.scale;if(i.setNewZoom(d,h,{shouldUpdatePosition:!0}),i.props.onRotationChange){var f=i.gestureRotationStart+s.rotation;i.props.onRotationChange(f)}}},i.onGestureEnd=function(s){i.cleanEvents()},i.onDragStart=function(s){var h,d,f=s.x,g=s.y;i.dragStartPosition={x:f,y:g},i.dragStartCrop=Ae({},i.props.crop),(d=(h=i.props).onInteractionStart)===null||d===void 0||d.call(h)},i.onDrag=function(s){var h=s.x,d=s.y;i.currentWindow&&(i.rafDragTimeout&&i.currentWindow.cancelAnimationFrame(i.rafDragTimeout),i.rafDragTimeout=i.currentWindow.requestAnimationFrame(function(){if(i.state.cropSize&&!(h===void 0||d===void 0)){var f=h-i.dragStartPosition.x,g=d-i.dragStartPosition.y,m={x:i.dragStartCrop.x+f,y:i.dragStartCrop.y+g},p=i.props.restrictPosition?mr(m,i.mediaSize,i.state.cropSize,i.props.zoom,i.props.rotation):m;i.props.onCropChange(p)}}))},i.onDragStopped=function(){var s,h;i.isTouching=!1,i.cleanEvents(),i.emitCropData(),(h=(s=i.props).onInteractionEnd)===null||h===void 0||h.call(s)},i.onWheel=function(s){if(i.currentWindow&&!(i.props.onWheelRequest&&!i.props.onWheelRequest(s))){s.preventDefault();var h=r.getMousePoint(s),d=p6(s).pixelY,f=i.props.zoom-d*i.props.zoomSpeed/200;i.setNewZoom(f,h,{shouldUpdatePosition:!0}),i.state.hasWheelJustStarted||i.setState({hasWheelJustStarted:!0},function(){var g,m;return(m=(g=i.props).onInteractionStart)===null||m===void 0?void 0:m.call(g)}),i.wheelTimer&&clearTimeout(i.wheelTimer),i.wheelTimer=i.currentWindow.setTimeout(function(){return i.setState({hasWheelJustStarted:!1},function(){var g,m;return(m=(g=i.props).onInteractionEnd)===null||m===void 0?void 0:m.call(g)})},250)}},i.getPointOnContainer=function(s,h){var d=s.x,f=s.y;if(!i.containerRect)throw new Error("The Cropper is not mounted");return{x:i.containerRect.width/2-(d-h.x),y:i.containerRect.height/2-(f-h.y)}},i.getPointOnMedia=function(s){var h=s.x,d=s.y,f=i.props,g=f.crop,m=f.zoom;return{x:(h+g.x)/m,y:(d+g.y)/m}},i.setNewZoom=function(s,h,d){var f=d===void 0?{}:d,g=f.shouldUpdatePosition,m=g===void 0?!0:g;if(!(!i.state.cropSize||!i.props.onZoomChange)){var p=ju(s,i.props.minZoom,i.props.maxZoom);if(m){var v=i.getPointOnContainer(h,i.containerPosition),A=i.getPointOnMedia(v),j={x:A.x*p-v.x,y:A.y*p-v.y},M=i.props.restrictPosition?mr(j,i.mediaSize,i.state.cropSize,p,i.props.rotation):j;i.props.onCropChange(M)}i.props.onZoomChange(p)}},i.getCropData=function(){if(!i.state.cropSize)return null;var s=i.props.restrictPosition?mr(i.props.crop,i.mediaSize,i.state.cropSize,i.props.zoom,i.props.rotation):i.props.crop;return A6(s,i.mediaSize,i.state.cropSize,i.getAspect(),i.props.zoom,i.props.rotation,i.props.restrictPosition)},i.emitCropData=function(){var s=i.getCropData();if(s){var h=s.croppedAreaPercentages,d=s.croppedAreaPixels;i.props.onCropComplete&&i.props.onCropComplete(h,d),i.props.onCropAreaChange&&i.props.onCropAreaChange(h,d)}},i.emitCropAreaChange=function(){var s=i.getCropData();if(s){var h=s.croppedAreaPercentages,d=s.croppedAreaPixels;i.props.onCropAreaChange&&i.props.onCropAreaChange(h,d)}},i.recomputeCropPosition=function(){var s,h;if(i.state.cropSize){var d=i.props.crop;if(i.isInitialized&&(!((s=i.previousCropSize)===null||s===void 0)&&s.width)&&(!((h=i.previousCropSize)===null||h===void 0)&&h.height)){var f=Math.abs(i.previousCropSize.width-i.state.cropSize.width)>1e-6||Math.abs(i.previousCropSize.height-i.state.cropSize.height)>1e-6;if(f){var g=i.state.cropSize.width/i.previousCropSize.width,m=i.state.cropSize.height/i.previousCropSize.height;d={x:i.props.crop.x*g,y:i.props.crop.y*m}}}var p=i.props.restrictPosition?mr(d,i.mediaSize,i.state.cropSize,i.props.zoom,i.props.rotation):d;i.previousCropSize=i.state.cropSize,i.props.onCropChange(p),i.emitCropData()}},i.onKeyDown=function(s){var h,d,f=i.props,g=f.crop,m=f.onCropChange,p=f.keyboardStep,v=f.zoom,A=f.rotation,j=p;if(i.state.cropSize){s.shiftKey&&(j*=.2);var M=Ae({},g);switch(s.key){case"ArrowUp":M.y-=j,s.preventDefault();break;case"ArrowDown":M.y+=j,s.preventDefault();break;case"ArrowLeft":M.x-=j,s.preventDefault();break;case"ArrowRight":M.x+=j,s.preventDefault();break;default:return}i.props.restrictPosition&&(M=mr(M,i.mediaSize,i.state.cropSize,v,A)),s.repeat||(d=(h=i.props).onInteractionStart)===null||d===void 0||d.call(h),m(M)}},i.onKeyUp=function(s){var h,d;switch(s.key){case"ArrowUp":case"ArrowDown":case"ArrowLeft":case"ArrowRight":s.preventDefault();break;default:return}i.emitCropData(),(d=(h=i.props).onInteractionEnd)===null||d===void 0||d.call(h)},i}return r.prototype.componentDidMount=function(){!this.currentDoc||!this.currentWindow||(this.containerRef&&(this.containerRef.ownerDocument&&(this.currentDoc=this.containerRef.ownerDocument),this.currentDoc.defaultView&&(this.currentWindow=this.currentDoc.defaultView),this.initResizeObserver(),typeof window.ResizeObserver>"u"&&this.currentWindow.addEventListener("resize",this.computeSizes),this.props.zoomWithScroll&&this.containerRef.addEventListener("wheel",this.onWheel,{passive:!1}),this.containerRef.addEventListener("gesturestart",this.onGestureStart)),this.currentDoc.addEventListener("scroll",this.onScroll),this.props.disableAutomaticStylesInjection||(this.styleRef=this.currentDoc.createElement("style"),this.styleRef.setAttribute("type","text/css"),this.props.nonce&&this.styleRef.setAttribute("nonce",this.props.nonce),this.styleRef.innerHTML=k6,this.currentDoc.head.appendChild(this.styleRef)),this.imageRef.current&&this.imageRef.current.complete&&this.onMediaLoad(),this.props.setImageRef&&this.props.setImageRef(this.imageRef),this.props.setVideoRef&&this.props.setVideoRef(this.videoRef),this.props.setCropperRef&&this.props.setCropperRef(this.cropperRef))},r.prototype.componentWillUnmount=function(){var i,s;!this.currentDoc||!this.currentWindow||(typeof window.ResizeObserver>"u"&&this.currentWindow.removeEventListener("resize",this.computeSizes),(i=this.resizeObserver)===null||i===void 0||i.disconnect(),this.containerRef&&this.containerRef.removeEventListener("gesturestart",this.preventZoomSafari),this.styleRef&&((s=this.styleRef.parentNode)===null||s===void 0||s.removeChild(this.styleRef)),this.cleanEvents(),this.props.zoomWithScroll&&this.clearScrollEvent())},r.prototype.componentDidUpdate=function(i){var s,h,d,f,g,m,p,v,A;i.rotation!==this.props.rotation?(this.computeSizes(),this.recomputeCropPosition()):i.aspect!==this.props.aspect?this.computeSizes():i.objectFit!==this.props.objectFit?this.computeSizes():i.zoom!==this.props.zoom?this.recomputeCropPosition():((s=i.cropSize)===null||s===void 0?void 0:s.height)!==((h=this.props.cropSize)===null||h===void 0?void 0:h.height)||((d=i.cropSize)===null||d===void 0?void 0:d.width)!==((f=this.props.cropSize)===null||f===void 0?void 0:f.width)?this.computeSizes():(((g=i.crop)===null||g===void 0?void 0:g.x)!==((m=this.props.crop)===null||m===void 0?void 0:m.x)||((p=i.crop)===null||p===void 0?void 0:p.y)!==((v=this.props.crop)===null||v===void 0?void 0:v.y))&&this.emitCropAreaChange(),i.zoomWithScroll!==this.props.zoomWithScroll&&this.containerRef&&(this.props.zoomWithScroll?this.containerRef.addEventListener("wheel",this.onWheel,{passive:!1}):this.clearScrollEvent()),i.video!==this.props.video&&((A=this.videoRef.current)===null||A===void 0||A.load());var j=this.getObjectFit();j!==this.state.mediaObjectFit&&this.setState({mediaObjectFit:j},this.computeSizes)},r.prototype.getAspect=function(){var i=this.props,s=i.cropSize,h=i.aspect;return s?s.width/s.height:h},r.prototype.getObjectFit=function(){var i,s,h,d;if(this.props.objectFit==="cover"){var f=this.imageRef.current||this.videoRef.current;if(f&&this.containerRef){this.containerRect=this.containerRef.getBoundingClientRect();var g=this.containerRect.width/this.containerRect.height,m=((i=this.imageRef.current)===null||i===void 0?void 0:i.naturalWidth)||((s=this.videoRef.current)===null||s===void 0?void 0:s.videoWidth)||0,p=((h=this.imageRef.current)===null||h===void 0?void 0:h.naturalHeight)||((d=this.videoRef.current)===null||d===void 0?void 0:d.videoHeight)||0,v=m/p;return v<g?"horizontal-cover":"vertical-cover"}return"horizontal-cover"}return this.props.objectFit},r.prototype.onPinchStart=function(i){var s=r.getTouchPoint(i.touches[0]),h=r.getTouchPoint(i.touches[1]);this.lastPinchDistance=Ef(s,h),this.lastPinchRotation=Kf(s,h),this.onDragStart(Pf(s,h))},r.prototype.onPinchMove=function(i){var s=this;if(!(!this.currentDoc||!this.currentWindow)){var h=r.getTouchPoint(i.touches[0]),d=r.getTouchPoint(i.touches[1]),f=Pf(h,d);this.onDrag(f),this.rafPinchTimeout&&this.currentWindow.cancelAnimationFrame(this.rafPinchTimeout),this.rafPinchTimeout=this.currentWindow.requestAnimationFrame(function(){var g=Ef(h,d),m=s.props.zoom*(g/s.lastPinchDistance);s.setNewZoom(m,f,{shouldUpdatePosition:!1}),s.lastPinchDistance=g;var p=Kf(h,d),v=s.props.rotation+(p-s.lastPinchRotation);s.props.onRotationChange&&s.props.onRotationChange(v),s.lastPinchRotation=p})}},r.prototype.render=function(){var i=this,s,h=this.props,d=h.image,f=h.video,g=h.mediaProps,m=h.cropperProps,p=h.transform,v=h.crop,A=v.x,j=v.y,M=h.rotation,N=h.zoom,E=h.cropShape,C=h.showGrid,S=h.roundCropAreaPixels,L=h.style,k=L.containerStyle,F=L.cropAreaStyle,z=L.mediaStyle,G=h.classes,V=G.containerClassName,X=G.cropAreaClassName,I=G.mediaClassName,la=(s=this.state.mediaObjectFit)!==null&&s!==void 0?s:this.getObjectFit();return B.createElement("div",{onMouseDown:this.onMouseDown,onTouchStart:this.onTouchStart,ref:function(ea){return i.containerRef=ea},"data-testid":"container",style:k,className:au("reactEasyCrop_Container",V)},d?B.createElement("img",Ae({alt:"",className:au("reactEasyCrop_Image",la==="contain"&&"reactEasyCrop_Contain",la==="horizontal-cover"&&"reactEasyCrop_Cover_Horizontal",la==="vertical-cover"&&"reactEasyCrop_Cover_Vertical",I)},g,{src:d,ref:this.imageRef,style:Ae(Ae({},z),{transform:p||"translate(".concat(A,"px, ").concat(j,"px) rotate(").concat(M,"deg) scale(").concat(N,")")}),onLoad:this.onMediaLoad})):f&&B.createElement("video",Ae({autoPlay:!0,playsInline:!0,loop:!0,muted:!0,className:au("reactEasyCrop_Video",la==="contain"&&"reactEasyCrop_Contain",la==="horizontal-cover"&&"reactEasyCrop_Cover_Horizontal",la==="vertical-cover"&&"reactEasyCrop_Cover_Vertical",I)},g,{ref:this.videoRef,onLoadedMetadata:this.onMediaLoad,style:Ae(Ae({},z),{transform:p||"translate(".concat(A,"px, ").concat(j,"px) rotate(").concat(M,"deg) scale(").concat(N,")")}),controls:!1}),(Array.isArray(f)?f:[{src:f}]).map(function(O){return B.createElement("source",Ae({key:O.src},O))})),this.state.cropSize&&B.createElement("div",Ae({ref:this.cropperRef,style:Ae(Ae({},F),{width:S?Math.round(this.state.cropSize.width):this.state.cropSize.width,height:S?Math.round(this.state.cropSize.height):this.state.cropSize.height}),tabIndex:0,onKeyDown:this.onKeyDown,onKeyUp:this.onKeyUp,"data-testid":"cropper",className:au("reactEasyCrop_CropArea",E==="round"&&"reactEasyCrop_CropAreaRound",C&&"reactEasyCrop_CropAreaGrid",X)},m)))},r.defaultProps={zoom:1,rotation:0,aspect:4/3,maxZoom:C6,minZoom:N6,cropShape:"rect",objectFit:"contain",showGrid:!0,style:{},classes:{},mediaProps:{},cropperProps:{},zoomSpeed:1,restrictPosition:!0,zoomWithScroll:!0,keyboardStep:T6},r.getMousePoint=function(i){return{x:Number(i.clientX),y:Number(i.clientY)}},r.getTouchPoint=function(i){return{x:Number(i.clientX),y:Number(i.clientY)}},r})(B.Component);async function z6(n,r,i=0){const s=await D6(n),h=document.createElement("canvas"),d=h.getContext("2d");if(!d)throw new Error("Could not get canvas context");const f=w0(i),{width:g,height:m}=E6(s.width,s.height,i);h.width=g,h.height=m,d.translate(g/2,m/2),d.rotate(f),d.translate(-s.width/2,-s.height/2),d.drawImage(s,0,0);const p=document.createElement("canvas"),v=p.getContext("2d");if(!v)throw new Error("Could not get cropped canvas context");return p.width=r.width,p.height=r.height,v.drawImage(h,r.x,r.y,r.width,r.height,0,0,r.width,r.height),p.toDataURL("image/jpeg",.9)}function D6(n){return new Promise((r,i)=>{const s=new Image;s.addEventListener("load",()=>r(s)),s.addEventListener("error",h=>i(h)),s.setAttribute("crossOrigin","anonymous"),s.src=n})}function w0(n){return n*Math.PI/180}function E6(n,r,i){const s=w0(i);return{width:Math.abs(Math.cos(s)*n)+Math.abs(Math.sin(s)*r),height:Math.abs(Math.sin(s)*n)+Math.abs(Math.cos(s)*r)}}function x0({isOpen:n,imageSource:r,onComplete:i,onCancel:s,aspectRatio:h}){const[d,f]=B.useState({x:0,y:0}),[g,m]=B.useState(1),[p,v]=B.useState(0),[A,j]=B.useState(null),[M,N]=B.useState(!1),E=B.useCallback((k,F)=>{j(F)},[]),C=async()=>{if(A){N(!0);try{const k=await z6(r,A,p);i(k)}catch(k){console.error("Error cropping image:",k)}finally{N(!1)}}},S=()=>{f({x:0,y:0}),m(1),v(0)},L=k=>{switch(k){case"top":f({x:0,y:-50});break;case"center":f({x:0,y:0});break;case"bottom":f({x:0,y:50});break}};return n?o.jsx("div",{className:"fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4",children:o.jsxs("div",{className:"bg-[var(--bg-surface)] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col",children:[o.jsxs("div",{className:"flex items-center justify-between p-4 border-b",children:[o.jsx("h2",{className:"text-lg font-semibold text-[var(--text-primary)]",children:"Edit Image"}),o.jsx("button",{onClick:s,className:"p-2 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:o.jsx("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),o.jsx("div",{className:"relative h-80 bg-gray-900",children:o.jsx(B6,{image:r,crop:d,zoom:g,rotation:p,aspect:h,onCropChange:f,onCropComplete:E,onZoomChange:m,onRotationChange:v})}),o.jsxs("div",{className:"p-4 space-y-4 overflow-y-auto",children:[o.jsxs("div",{className:"space-y-2",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Zoom"}),o.jsxs("span",{className:"text-sm text-[var(--text-muted)]",children:[g.toFixed(1),"x"]})]}),o.jsx("input",{type:"range",min:1,max:3,step:.1,value:g,onChange:k=>m(Number(k.target.value)),className:"w-full h-2 bg-[var(--bg-elevated)] rounded-lg appearance-none cursor-pointer accent-[var(--gold-primary)]"})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Rotation"}),o.jsxs("span",{className:"text-sm text-[var(--text-muted)]",children:[p,"°"]})]}),o.jsx("input",{type:"range",min:0,max:360,step:1,value:p,onChange:k=>v(Number(k.target.value)),className:"w-full h-2 bg-[var(--bg-elevated)] rounded-lg appearance-none cursor-pointer accent-[var(--gold-primary)]"})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Position Presets"}),o.jsxs("div",{className:"flex gap-2",children:[o.jsx("button",{onClick:()=>L("top"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Top"}),o.jsx("button",{onClick:()=>L("center"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Center"}),o.jsx("button",{onClick:()=>L("bottom"),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Bottom"})]})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("label",{className:"text-sm font-medium text-[var(--text-secondary)]",children:"Quick Rotate"}),o.jsxs("div",{className:"flex gap-2",children:[o.jsxs("button",{onClick:()=>v(k=>(k-90+360)%360),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors flex items-center justify-center gap-1",children:[o.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"})}),"-90°"]}),o.jsxs("button",{onClick:()=>v(k=>(k+90)%360),className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors flex items-center justify-center gap-1",children:[o.jsx("svg",{className:"w-4 h-4 transform scale-x-[-1]",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"})}),"+90°"]}),o.jsx("button",{onClick:S,className:"flex-1 px-3 py-2 text-sm bg-gray-100 hover:bg-[var(--bg-elevated)] rounded-lg transition-colors",children:"Reset"})]})]})]}),o.jsxs("div",{className:"flex gap-3 p-4 border-t bg-gray-50",children:[o.jsx("button",{onClick:s,className:"flex-1 px-4 py-2 text-[var(--text-secondary)] bg-[var(--bg-surface)] border border-[var(--border-accent)] rounded-lg hover:bg-[var(--bg-elevated)] transition-colors",children:"Cancel"}),o.jsx("button",{onClick:C,disabled:M,className:"flex-1 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-[var(--gold-light)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed",children:M?"Processing...":"Apply"})]})]})}):null}function vh(){return typeof window<"u"&&!!window.AndroidBridge}const k0=n=>window.AndroidBridge?.setStatusIcons?.(n),K6=()=>window.AndroidBridge?.holdFeedback?.(),P6=()=>window.AndroidBridge?.tick?.(),U6=n=>window.AndroidBridge?.setWidgets?.(n),R6=n=>window.AndroidBridge?.setAlerts?.(n),O6=()=>window.AndroidBridge?.alertStatus?.(),fu=n=>window.AndroidBridge?.allowAlerts?.(n),G6=n=>window.AndroidBridge?.tryAlert?.(n),H6=()=>window.AndroidBridge?.startDate?.()||null;function L6(n){let r="";for(let i=0;i<n.length;i+=32768)r+=String.fromCharCode(...n.subarray(i,i+32768));return btoa(r)}function N0(n,r){const i=window.AndroidBridge;if(i?.beginFile){const h=d=>{if(!d)throw new Error("there may not be enough space on the phone")};return h(i.beginFile(n,r)),{write:d=>{for(let f=0;f<d.length;f+=786432)h(i.addToFile(L6(d.subarray(f,f+786432))))},finish:()=>(h(i.finishFile()),"Downloads"),drop:()=>i.dropFile()}}const s=[];return{write:h=>{s.push(new Uint8Array(h))},finish:()=>{const h=URL.createObjectURL(new Blob(s,{type:r})),d=document.createElement("a");return d.href=h,d.download=n,document.body.append(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(h),6e4),"your downloads folder"},drop:()=>{s.length=0}}}const Q6=n=>`#${(n.match(/\d+/g)??[]).slice(0,3).map(r=>Number(r).toString(16).padStart(2,"0")).join("")}`,C0=36e5,Y6=24*C0,J6=200,Hh=n=>r=>r==null?-1:Math.round((r-n.start)/6e4);function T0(n,r,i,s,h){const{language:d}=h[`${s}Settings`],f=Hh(i),g=(p,v)=>({from:v,number:Xe(p,s,d),month:At(p,s,d)});if(s==="hijri")return[g(n,0),g(r,i.sunset===null?1440:f(i.sunset))];if(s!=="panchang")return[g(n,0)];const m=p=>`${nn(p.panchang.tithi.paksha,d)} ${At(p,s,d)}`;return h.panchangAdjustment!==0?[{...g(n,0),month:m(n)}]:Au(i.start,i.start+Y6).map(p=>{const v=p.name===r.panchang.tithi.name&&p.paksha===r.panchang.tithi.paksha?r:n;return{from:Math.max(0,f(p.from)),number:Ct(p.number,Rn(d)),month:`${nn(p.paksha,d)} ${At(v,s,d)}`}})}function q6(n,r,i){const s=pi(n,i.userLocation),h=Hh(s)(n.getTime()),d=T0(Ze(n,[],i),Ze(Aa(n,1),[],i),s,r,i);return d.filter(f=>f.from<=h).at(-1)??d[0]}function V6(n,r,i,s=J6){const h=i.primaryCalendar,d=i.userLocation,f=[h,...i.enabledCalendars.filter(M=>M!==h)],g=Aa(Hn(n,h,i).first,-6),m=i.theme==="light",p=Array.from({length:s+8},(M,N)=>Ze(Aa(g,N),r,i));let v={months:"",year:""};const A=p.slice(0,-1).map((M,N)=>{const E=p[N+1],C=pi(M.date,d),S=Cr(C.start,d),L=Hh(C),k=yi(M,h,i);(k||!N)&&(v=Ln(Hn(M.date,h,i),h,i[`${h}Settings`].language,"full",i));const F=f.map(I=>({calendar:I,language:i[`${I}Settings`].language,day:Xe(M,I,i[`${I}Settings`].language),at:T0(M,E,C,I,i)})),z=M.events.map(I=>({title:I.title,at:I.time?Number(I.time.slice(0,2))*60+Number(I.time.slice(3,5)):-1,color:I.color?rn(I.color,i.theme):"",holiday:!!I.holiday,mine:!0,icon:I.emoji??""})),G=Dt(M,f,i).filter(I=>!Mr.has(I.name)).map(I=>({title:I.name,at:-1,color:"",holiday:!1,mine:!1,icon:""})),V=i.weekdayColorMode==="text"?rn(Gh(M.dayOfWeek,i.weekdayColors),i.theme):"",X=I=>Array.from({length:25},(la,O)=>Math.round(I(C.start+O*C0)*10)/10);return{date:be(M.date),weekday:M.dayOfWeek,reads:F,first:k,title:v.months,year:v.year,sunrise:L(C.sunrise),sunset:L(C.sunset),moonrise:L(S.rise),moonset:L(S.set),sun:X(I=>jr(I,d)),moon:X(I=>Un(I,d)),angle:Math.round(Qn(M.date,d).angle),color:V??"",events:[...z,...G]}}),j=Array.from({length:46},(M,N)=>M0(-20+N*2).map(Q6));return{light:m,south:d.latitude<0,place:d.name,week:i.firstDayOfWeek,sky:j,days:A}}function _6(){const{events:n}=Fe(),{settings:r}=pe(),[i,s]=B.useState(0);B.useEffect(()=>{const h=()=>s(d=>d+1);return window.addEventListener("app-shown",h),()=>window.removeEventListener("app-shown",h)},[]),B.useEffect(()=>{if(!vh())return;const h=setTimeout(()=>R6(JSON.stringify(n6(n,new Date,r))),250);return()=>clearTimeout(h)},[n,r,i]),B.useEffect(()=>{if(!vh())return;const h=setTimeout(()=>U6(JSON.stringify(V6(new Date,n,r))),1500);return()=>clearTimeout(h)},[n,r,i])}const W6=n=>(window.addEventListener("app-shown",n),()=>window.removeEventListener("app-shown",n)),Z6='{"notify":true,"exact":true,"full":true}';function B0(){const n=B.useSyncExternalStore(W6,()=>O6()??Z6);return vh()?JSON.parse(n):null}function z0(n){const r=B.useRef(n);B.useEffect(()=>{r.current=n}),B.useEffect(()=>{const i=()=>{const s=H6();s&&r.current(Gn(s))};return i(),window.addEventListener("app-shown",i),()=>window.removeEventListener("app-shown",i)},[])}function X6({time:n,alerts:r,ring:i,onTime:s,onAlerts:h,onRing:d}){const f=B0(),g=b0.filter(v=>n||v.allDay),m=r.filter(v=>g.some(A=>A.minutes===v)),p=v=>{h(m.includes(v)?m.filter(A=>A!==v):[...m,v]),!m.includes(v)&&f&&!f.notify&&fu("notify")};return o.jsxs("div",{className:"alert-fields",children:[o.jsxs("div",{children:[o.jsx("label",{className:"form-label",htmlFor:"event-time",children:"Time"}),o.jsxs("div",{className:"time-row",children:[o.jsx("input",{id:"event-time",type:"time",className:"field",value:n,onChange:v=>s(v.target.value)}),n?o.jsx("button",{type:"button",className:"soft-button",onClick:()=>s(""),children:"All day"}):o.jsx("span",{children:"All day"})]})]}),o.jsxs("div",{role:"group","aria-label":"Alert me",children:[o.jsx("p",{className:"form-label",children:"Alert me"}),o.jsx("div",{className:"lead-choices",children:g.map(v=>o.jsxs("button",{type:"button","aria-pressed":m.includes(v.minutes),onClick:()=>p(v.minutes),children:[m.includes(v.minutes)&&o.jsx(Ra,{name:"tick",size:14}),n?v.timed:v.allDay]},v.minutes))})]}),m.length>0&&o.jsxs(o.Fragment,{children:[o.jsx(ge,{options:["notice","alarm"],value:i?"alarm":"notice",onChange:v=>d(v==="alarm"),labels:{notice:"Notification",alarm:"Alarm"}}),o.jsxs("p",{className:"form-hint",children:[i?"Rings with a full screen until you stop it.":"One sound and a notification.",!n&&` Comes at ${Et("09:00")}.`]}),f&&(!f.notify||!f.exact||i&&!f.full)&&o.jsx("button",{type:"button",className:"allow-note",onClick:()=>fu(f.notify?f.exact?"full":"exact":"notify"),children:f.notify?f.exact?"Tap to let alarms fill the locked screen.":"Alerts can come late. Tap to allow exact times.":"Notifications are off for this app. Tap to allow them."})]})]})}const F6=["🎂","🎉","🎊","🎁","💝","❤️","💕","🌹","🌸","🌺","⭐","🌟","✨","🔔","📅","📌","🏠","🏢","✈️","🚗","🎓","📚","💼","💰","🏆","🎖️","🎯","🎪","🎭","🎬","🍰","🎂","🥂","🍾","🎈","🪅","🎇","🎆","🕯️","💐","👶","👧","👦","👨","👩","👴","👵","👪","💑","💏","🌙","☀️","🕌","🕉️","☪️","✝️","☸️","🛕","⛪","🕍","🤲","📿","🪔","🎑","🏮","🧧","🎋","🎍","🎎","🎏"];function D0(n){return n.isOpen?o.jsx(I6,{...n},n.editEvent?.id??"new"):null}function I6({onClose:n,selectedDate:r,editEvent:i}){const{settings:s}=pe(),{addEvent:h,updateEvent:d,deleteEvent:f}=Fe(),g=B.useRef(null),[m,p]=B.useState(i?.title??""),[v,A]=B.useState(i?.date??be(r??new Date)),[j,M]=B.useState(i?.holiday??!1),[N,E]=B.useState(i?.time??""),[C,S]=B.useState(i?.alerts??[]),[L,k]=B.useState(i?.ring??!1),[F,z]=B.useState(i?.emoji),[G,V]=B.useState(i?.imageUrl),[X,I]=B.useState(i?.color||"#dcae58"),[la,O]=B.useState(i?.recurring??"none"),[ea,ba]=B.useState(i?.calendarType??s.primaryCalendar),[ja,ca]=B.useState(i?.description??""),[R,$]=B.useState(!1),[ia,ha]=B.useState(!1),[fa,x]=B.useState(""),Q=ya=>{if(ya.preventDefault(),!m.trim()||!v)return;const Ma=C.filter(Ge=>N||b0.find(He=>He.minutes===Ge)?.allDay),ne={time:N||void 0,alerts:Ma.length?Ma:void 0,ring:Ma.length>0&&L||void 0,title:m.trim(),date:v,holiday:j||void 0,emoji:F,imageUrl:G,color:X,recurring:la,calendarType:ea,description:ja.trim()||void 0};i?d(i.id,ne):h(ne),n()},aa=()=>{i&&window.confirm("Delete this event?")&&(f(i.id),n())},ta=ya=>{const Ma=ya.target.files?.[0];if(Ma){const ne=new FileReader;ne.onloadend=()=>{x(ne.result),ha(!0)},ne.readAsDataURL(Ma)}ya.target.value=""},ma=ya=>{V(ya),z(void 0),ha(!1),x("")},ua=()=>{G&&(x(G),ha(!0))},xa=ya=>{z(ya),V(void 0),$(!1)};return o.jsxs("div",{className:"fixed inset-0 bg-black/60 z-[90] flex items-center justify-center p-4",children:[o.jsxs("div",{className:"event-form bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto",children:[o.jsxs("div",{className:"sticky top-0 z-10 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] p-4 flex items-center justify-between",children:[o.jsx("h2",{className:"text-lg font-bold text-[var(--text-primary)]",children:i?"Edit Event":"Add Event"}),o.jsx("button",{onClick:n,className:"p-2 hover:bg-[var(--bg-elevated)] rounded-full transition-colors","aria-label":"Close",children:o.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-5 w-5",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:o.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),o.jsxs("form",{onSubmit:Q,className:"p-4 space-y-4",children:[o.jsxs("label",{className:"block",children:[o.jsx("span",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:i&&i.recurring!=="none"?"First date":"Date"}),o.jsx("input",{type:"date",className:"field",value:v,onChange:ya=>A(ya.target.value),required:!0})]}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Event Title *"}),o.jsx("input",{type:"text",value:m,onChange:ya=>p(ya.target.value),className:"field",placeholder:"Enter event title",required:!0})]}),o.jsx(X6,{time:N,alerts:C,ring:L,onTime:E,onAlerts:S,onRing:k}),o.jsx(ct,{checked:j,onChange:M,label:"Holiday",description:"Shows the date in red"}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Icon (Emoji or Image)"}),o.jsxs("div",{className:"flex gap-2 items-center",children:[o.jsxs("div",{className:"icon-well",children:[F&&o.jsx("span",{className:"text-2xl",children:F}),G&&o.jsx("img",{src:G,alt:"Event icon",className:"w-10 h-10 object-cover rounded"}),!F&&!G&&o.jsx("span",{className:"text-[var(--text-muted)] text-xs",children:"No icon"})]}),o.jsx("button",{type:"button",onClick:()=>$(!R),className:"soft-button",children:"Pick Emoji"}),o.jsx("button",{type:"button",onClick:()=>g.current?.click(),className:"soft-button",children:"Upload Image"}),o.jsx("input",{ref:g,type:"file",accept:"image/*",onChange:ta,className:"hidden"}),G&&o.jsx("button",{type:"button",onClick:ua,className:"soft-button",children:"Edit"}),(F||G)&&o.jsx("button",{type:"button",onClick:()=>{z(void 0),V(void 0)},className:"text-red-500 text-sm hover:underline",children:"Clear"})]}),R&&o.jsx("div",{className:"mt-2 p-2 border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-surface)] shadow-lg max-h-48 overflow-y-auto",children:o.jsx("div",{className:"grid grid-cols-10 gap-1",children:F6.map(ya=>o.jsx("button",{type:"button",onClick:()=>xa(ya),className:"text-xl p-1 hover:bg-[var(--bg-elevated)] rounded transition-colors",children:ya},ya))})})]}),o.jsxs("div",{children:[o.jsx("p",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-2",children:"Colour"}),o.jsx(Oh,{label:"Colour of the event",value:X,onChange:I}),o.jsxs("div",{className:"event-preview mt-2",style:{"--own":X},children:[F," ",m||"Event title"]})]}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Repeat"}),o.jsxs("select",{value:la,onChange:ya=>O(ya.target.value),className:"field",children:[o.jsx("option",{value:"none",children:"Does not repeat"}),o.jsx("option",{value:"weekly",children:"Every week"}),o.jsx("option",{value:"monthly",children:"Every month"}),o.jsx("option",{value:"yearly",children:"Every year"})]})]}),la!=="none"&&o.jsxs("div",{children:[o.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Repeats by"}),o.jsxs("select",{value:ea,onChange:ya=>ba(ya.target.value),className:"field",children:[o.jsx("option",{value:"gregorian",children:"Gregorian"}),o.jsx("option",{value:"hijri",children:"Hijri (Islamic)"}),o.jsx("option",{value:"panchang",children:"Panchang (Hindu)"})]})]}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-sm font-medium text-[var(--text-secondary)] mb-1",children:"Description (Optional)"}),o.jsx("textarea",{value:ja,onChange:ya=>ca(ya.target.value),className:"field",rows:3,placeholder:"Add notes or details..."})]}),o.jsxs("div",{className:"flex gap-2 pt-2",children:[i&&o.jsx("button",{type:"button",onClick:aa,className:"px-4 py-2 text-red-400 border border-red-400/40 rounded-lg hover:bg-red-500/10 transition-colors",children:"Delete"}),o.jsx("button",{type:"button",onClick:n,className:"soft-button flex-1",children:"Cancel"}),o.jsx("button",{type:"submit",className:"save-button flex-1",children:i?"Update":"Add Event"})]})]})]}),o.jsx(x0,{isOpen:ia,imageSource:fa,onComplete:ma,onCancel:()=>{ha(!1),x("")},aspectRatio:1})]})}const Ah=(n,r)=>new Date(r,n.getMonth(),Math.min(n.getDate(),new Date(r,n.getMonth()+1,0).getDate()));function $6(n,r){const i=Ah(n,r.getFullYear());return ra(i)>=ra(r)?i:Ah(n,r.getFullYear()+1)}function a5(n,r){let i=(r.getFullYear()-n.getFullYear())*12+r.getMonth()-n.getMonth();const s=h=>{const d=n.getFullYear(),f=n.getMonth()+h;return new Date(d,f,Math.min(n.getDate(),new Date(d,f+1,0).getDate()))};return ra(s(i))>ra(r)&&i--,{years:Math.floor(i/12),months:i%12,days:ra(r)-ra(s(i))}}const cl=(n,r)=>`${n.toLocaleString("en-IN")} ${r}${n===1?"":"s"}`,e5=n=>n===0?"today":n===1?"tomorrow":`in ${cl(n,"day")}`;function t5(n,r){const i=Gn(n.date),s=ra(i)-ra(r),h=$6(i,r),d=ra(h)-ra(r),f=Ah(i,h.getFullYear()-1),g=1-d/Math.max(1,ra(h)-ra(f));if(n.kind==="up"&&s<=0){const{years:M,months:N,days:E}=a5(i,r),C=[M&&cl(M,"year"),N&&cl(N,"month"),(E||!M&&!N)&&cl(E,"day")].filter(Boolean).join(", "),[S,L]=M?[M,"year"]:N?[N,"month"]:[E,"day"];return{value:String(S),unit:S===1?L:`${L}s`,line:C,note:`${cl(-s,"day")} in all. Next anniversary ${e5(d)}`,part:g}}const m=n.yearly?d:s,v=(n.yearly?h:i).toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric"});if(m===0)return{value:"Today",unit:"",line:v,note:"",part:1};const A=Math.floor(Math.abs(m)/7),j=Math.abs(m)%7;return{value:Math.abs(m).toLocaleString("en-IN"),unit:`${Math.abs(m)===1?"day":"days"} ${m>0?"left":"ago"}`,line:v,note:A?`${cl(A,"week")}${j?` and ${cl(j,"day")}`:""}`:"",part:n.yearly?g:null}}const n5=["🎂","💍","🎓","💼","🏠","✈️","👶","🕌","🛕","⭐"];function E0({today:n}){const{trackers:r}=Fe(),[i,s]=B.useState(null);return i?o.jsx(l5,{tracker:i==="new"?null:i,today:n,onClose:()=>s(null)},i==="new"?"new":i.id):o.jsxs("div",{className:"trackers",children:[r.length===0&&o.jsx("p",{className:"quiet",children:"Keep the dates that matter to you here: your age, an anniversary, or the days left until a trip."}),r.map(h=>{const d=t5(h,n);return o.jsxs("button",{type:"button",className:"tracker",onClick:()=>s(h),children:[o.jsxs("span",{className:"tracker-count",children:[o.jsx("b",{children:d.value}),o.jsx("small",{children:d.unit})]}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsxs("strong",{children:[h.emoji," ",h.title]}),o.jsx("span",{children:d.line}),d.note&&o.jsx("small",{children:d.note}),d.part!==null&&o.jsx("i",{className:"tracker-bar","aria-hidden":!0,children:o.jsx("i",{style:{width:`${Math.round(d.part*100)}%`}})})]})]},h.id)}),o.jsx("button",{type:"button",className:"main-button w-full",onClick:()=>s("new"),children:"Add a tracker"})]})}function l5({tracker:n,today:r,onClose:i}){const{saveTracker:s,deleteTracker:h}=Fe(),[d,f]=B.useState(n?.title??""),[g,m]=B.useState(n?.date??be(r)),[p,v]=B.useState(n?.kind??"up"),[A,j]=B.useState(n?.yearly??!1),[M,N]=B.useState(n?.emoji??""),E=p==="up"&&g>be(r),C=S=>{S.preventDefault(),!(!d.trim()||!g||E)&&(s({id:n?.id,title:d.trim(),date:g,kind:p,yearly:p==="down"&&A,emoji:M||void 0}),i())};return o.jsxs("form",{className:"tracker-form",onSubmit:C,children:[o.jsxs("div",{className:"card-head",children:[o.jsx("h4",{children:n?"Change tracker":"New tracker"}),o.jsx("button",{type:"button",className:"round",onClick:i,"aria-label":"Close","data-back":!0,children:o.jsx(Ra,{name:"close",size:20})})]}),o.jsx(ge,{options:["up","down"],value:p,onChange:v,labels:{up:"Time since",down:"Days until"}}),o.jsxs("label",{children:[o.jsx("span",{className:"form-label",children:"Name"}),o.jsx("input",{className:"field",value:d,onChange:S=>f(S.target.value),placeholder:p==="up"?"My age":"Trip to Goa",required:!0,maxLength:60})]}),o.jsxs("label",{children:[o.jsx("span",{className:"form-label",children:p==="up"?"Date it began":"Date"}),o.jsx("input",{className:"field",type:"date",value:g,onChange:S=>m(S.target.value),required:!0})]}),E&&o.jsx("p",{className:"form-hint",children:"That date has not come yet. Choose “Days until” to count down to it."}),p==="down"&&o.jsx(ct,{checked:A,onChange:j,label:"Comes round every year",description:"Starts again after each one"}),o.jsx("div",{className:"emoji-row",role:"group","aria-label":"Icon",children:n5.map(S=>o.jsx("button",{type:"button","aria-pressed":M===S,onClick:()=>N(M===S?"":S),children:S},S))}),o.jsxs("div",{className:"flex gap-2",children:[n&&o.jsx("button",{type:"button",className:"plain-button",onClick:()=>{window.confirm(`Delete “${n.title}”?`)&&(h(n.id),i())},children:"Delete"}),o.jsx("button",{type:"submit",className:"main-button flex-1",disabled:E,children:"Save"})]})]})}const i5=[[0,"March equinox","Day and night are about equal"],[90,"June solstice","Longest day in the north"],[180,"September equinox","Day and night are about equal"],[270,"December solstice","Shortest day in the north"]];function r5(n,r,i){const s=i.userLocation,h=uu(n,s),d=uu(r,s),f=[],g=(m,p,v,A)=>f.push({date:r0(m,s),name:p,family:"sky",regular:v,note:A??Fa(m,s)});for(const[m,p]of[[0,"sun"],[180,"moon"]])for(let v=tn(h,m);v<d;v=tn(v+20*864e5,m)){if(v<h)continue;g(v,p==="sun"?"New moon":"Full moon",!0);const A=hg(v,p,s);A&&g(A.at,`${p==="sun"?"Solar":"Lunar"} eclipse`,!1,A.seen?`${A.total?"Total":"Partial"}, visible from ${s.name}`:`Not visible from ${s.name}`)}for(const[m,p,v]of i5){const A=cg(h,m);A<d&&g(A,p,!1,`${v}, ${Fa(A,s)}`)}return f}function s5(n,r,i,s){const h=r5(n,r,s),d=s.enabledCalendars,f=["gregorian",...d.filter(g=>g!=="gregorian")];for(let g=n;ra(g)<ra(r);g=Aa(g,1)){const m=Ze(g,i,s);for(const p of m.events)h.push({date:g,name:p.title,family:"yours",color:p.color,event:p,regular:p.recurring==="weekly",note:[p.time&&Et(p.time),p.description].filter(Boolean).join(", ")||void 0});for(const p of Dt(m,f,s))p.name==="New Year's Day"&&m.events.some(v=>v.title.startsWith("New Year"))||Mr.has(p.name)&&m.panchang.repeated||h.push({date:g,name:p.name,family:p.calendar,regular:Mr.has(p.name)});for(const p of Tg(g,s.userLocation))h.push({date:g,name:p,family:"gregorian",regular:!0});d.includes("hijri")&&(yi(m,"hijri",s)&&![1,9,10,12].includes(m.hijri.month)&&h.push({date:g,name:`${m.hijri.monthName} begins`,family:"hijri",regular:!0}),m.hijri.day===13&&m.hijri.month!==9&&m.hijri.month!==12&&h.push({date:g,name:"White days (13–15)",family:"hijri",regular:!0}))}return h.sort((g,m)=>ra(g.date)-ra(m.date)||Number(g.regular)-Number(m.regular))}const Ic=12,u5={none:"Once",weekly:"Every week",monthly:"Every month",yearly:"Every year"},Uf={all:"All",yours:"Yours",hijri:"Islamic",panchang:"Hindu",gregorian:"General",sky:"Moon"},o5={all:"all",yours:"star",hijri:"crescent",panchang:"lamp",gregorian:"month",sky:"moon"},$c=n=>n.color||(n.family==="yours"?"var(--gold-primary)":`var(--${n.family})`);function K0(n){const{settings:r}=pe();return o.jsx(c5,{...n},r.primaryCalendar)}function c5({today:n,onDay:r,onAdd:i,onEdit:s,onHolidays:h,phone:d=!1}){const{settings:f}=pe(),{events:g}=Fe(),m=f.primaryCalendar,{language:p}=f[`${m}Settings`],[v,A]=B.useState("main"),[j,M]=B.useState(2);B.useEffect(()=>{if(j>=Ic)return;const O=setTimeout(()=>M(j+1),30);return()=>clearTimeout(O)},[j]);const N=B.useMemo(()=>{const O=[Hn(n,m,f)];for(;O.length<Ic;)O.push(Hn(Aa(O[O.length-1].last,1),m,f));return O},[n,m,f]),E=B.useCallback(O=>s5(N[O].first,Aa(N[O].last,1),g,f),[N,g,f]),C=O=>{const ea=ra(O)-ra(n);return ea<0?ea===-1?"Yesterday":`${-ea} days ago`:ea===0?"Today":ea===1?"Tomorrow":ea<60?`In ${ea} days`:`In ${Math.round(ea/30.4)} months`},S=O=>Ct(O,Rn(p)),L=O=>m==="gregorian"?o.jsxs(o.Fragment,{children:[o.jsx("b",{className:p,children:S(O.getDate())}),O.toLocaleDateString("en-US",{weekday:"short"})]}):o.jsxs(o.Fragment,{children:[o.jsx("b",{className:p,children:S(m==="hijri"?zt(O,f).day:ln(O,f).tithi.number)}),O.toLocaleDateString("en-US",{day:"numeric",month:"short"})]}),k=O=>{if(O.family===m)return m==="gregorian"?null:O.date.toLocaleDateString("en-US",{weekday:"long"});if(O.family==="hijri"){const ba=zt(O.date,f);return`${ba.day} ${ba.monthName} ${ba.year}`}if(O.family!=="panchang")return null;const ea=ln(O.date,f);return`${ea.masa.name} ${ea.tithi.paksha==="shukla"?"Shukla":"Krishna"} ${ea.tithi.name}`},F=["yours",...f.enabledCalendars.filter(O=>O!==m),...f.enabledCalendars.includes("gregorian")?[]:["gregorian"],"sky"],z=v==="all"||v==="main"||F.includes(v)?v:"main",G=["main","all",...F],V=O=>z==="all"?O.name!=="Purnima"&&O.name!=="Amavasya":z==="main"?O.family===m||O.family==="yours"||m==="gregorian"&&O.family==="sky"&&!O.regular:O.family===z,I=B.useMemo(()=>Array.from({length:j},(O,ea)=>ea).map(E),[j,E]).map((O,ea)=>({span:N[ea],list:O.filter(V)})),la=I.flatMap(O=>O.list).find(O=>!O.regular&&ra(O.date)>=ra(n));return o.jsxs("div",{className:"events",children:[o.jsxs("div",{className:"page-head",children:[o.jsx("h2",{children:"Events"}),o.jsx("button",{type:"button",className:"main-button",onClick:i,children:"Add event"}),d&&o.jsx(wr,{})]}),o.jsx("div",{className:"family-picker",role:"radiogroup","aria-label":"Show",style:{"--of":G.length,"--at":G.indexOf(z)},children:G.map(O=>{const ea=O==="main"?m:O;return o.jsxs("button",{type:"button",role:"radio","aria-checked":z===O,"aria-label":O==="all"?"All events":ea==="sky"?"Moon and sky":Uf[ea],className:ea,onClick:()=>A(O),children:[o.jsx(Ra,{name:o5[ea],size:22}),o.jsx("span",{children:Uf[ea]})]},O)})}),la&&o.jsxs("button",{type:"button",className:"next-up",style:{"--own":$c(la)},onClick:()=>r(la.date),children:[o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsx("small",{children:"Next up"}),o.jsxs("strong",{children:[la.event?.emoji," ",la.name]}),o.jsxs("span",{children:[la.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"}),la.event?.time&&` at ${Et(la.event.time)}`]})]}),o.jsxs("span",{className:"next-moon",children:[o.jsx(Rf,{date:la.date,settings:f,size:60}),o.jsx("b",{children:C(la.date)})]})]}),I.map(({span:O,list:ea})=>{const ba=ea.filter(ca=>!ca.regular),ja=ea.filter(ca=>ca.regular);return ea.length?o.jsxs("section",{children:[o.jsx(h5,{span:O,settings:f}),ba.length>0&&o.jsx("div",{className:"settings-list",children:ba.map(ca=>{const R=[ca.note,k(ca)].filter(Boolean).join(" · ");return o.jsxs("button",{type:"button",className:`occasion ${ra(ca.date)<ra(n)?"past":""}`,style:{"--own":$c(ca)},onClick:()=>r(ca.date),children:[o.jsx("span",{className:"date-block",children:L(ca.date)}),o.jsx(Rf,{date:ca.date,settings:f,size:26}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsxs("span",{children:[ca.event?.emoji," ",ca.name]}),R&&o.jsx("small",{children:R})]}),o.jsx("small",{className:"away",children:C(ca.date)})]},`${be(ca.date)}${ca.family}${ca.event?.id??ca.name}`)})}),ja.length>0&&o.jsxs("div",{className:"lesser-days",children:[ba.length>0&&o.jsx("h4",{children:"Also this month"}),o.jsx("ul",{children:ja.map(ca=>{const R=ra(ca.date)-ra(n);return o.jsx("li",{children:o.jsxs("button",{type:"button",className:R<0?"past":"",style:{"--own":$c(ca)},onClick:()=>r(ca.date),children:[o.jsx("b",{children:ca.date.toLocaleDateString("en-US",{day:"numeric",month:m==="gregorian"?void 0:"short"})}),o.jsxs("span",{children:[ca.name.replace("–","⁠–⁠"),R===0&&o.jsx("em",{children:"Today"})]})]})},`${be(ca.date)}${ca.event?.id??ca.name}`)})})]})]},O.first.getTime()):null}),z==="yours"&&j>=Ic&&!la&&o.jsx("p",{className:"quiet p-1",children:"Nothing of yours in the next 12 months."}),o.jsxs("p",{className:"quiet px-1 mt-4",children:["Islamic dates are calculated for ",f.userLocation.name,"; your local announcement decides. Festival dates can differ by a day between regions."]}),o.jsxs("section",{children:[o.jsx("h3",{children:"My trackers"}),o.jsx("div",{className:"settings-card",children:o.jsx(E0,{today:n})})]}),o.jsxs("section",{children:[o.jsxs("div",{className:"card-head",children:[o.jsx("h3",{children:"All your events"}),o.jsx("button",{type:"button",className:"add-event",onClick:h,children:"My holidays"})]}),g.length===0?o.jsx("p",{className:"quiet px-1",children:"You have not added any yet"}):o.jsx("div",{className:"settings-list",children:[...g].sort((O,ea)=>O.date.localeCompare(ea.date)).map(O=>o.jsxs("button",{type:"button",onClick:()=>s(O),children:[o.jsx("i",{className:"mark",style:{background:O.color||"var(--gold-primary)"}}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsxs("span",{children:[O.emoji," ",O.title]}),o.jsxs("small",{children:[O.holiday&&"Holiday. ",u5[O.recurring],", from ",Gn(O.date).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})]})]}),o.jsx("small",{children:"Edit"})]},O.id))})]})]})}const Rf=B.memo(function({date:r,settings:i,size:s}){const h=Qn(r,i.userLocation);return o.jsx("span",{title:`${h.name}, ${h.illumination}% lit`,children:o.jsx(bt,{phase:h.phase,angle:h.angle,style:i.moonIconStyle,size:s,south:i.userLocation.latitude<0})})});function h5({span:n,settings:r}){const i=r.primaryCalendar,{language:s}=r[`${i}Settings`],h=Ln(n,i,s,"full",r),d=f=>f.toLocaleDateString("en-US",{day:"numeric",month:"short"});return o.jsxs("h3",{children:[o.jsx("b",{className:s,children:h.months})," ",o.jsx("span",{className:s,children:h.year}),i!=="gregorian"&&o.jsxs("small",{children:[d(n.first)," to ",d(n.last)]})]})}const iu=36e5,gr=24*iu,ah=n=>Math.sin(n*Math.PI/180),d5=Array.from({length:46},(n,r)=>({x:(r*61.8+7)%100,y:(r*37.7+11)%83,r:r%7===0?2:r%3===0?1.5:1})),f5=()=>{const n=new Date;return n.getHours()+n.getMinutes()/60};function bh({date:n,settings:r,short:i=!1,arc:s,legend:h=!0,corner:d}){const f=s??(i?60:108),g=f<70?26:40,m=r.userLocation,p=r.primaryCalendar,[v,A]=B.useState(null),j=B.useRef(null),{sun:M,moonUp:N,sunPath:E,moonPath:C,top:S}=B.useMemo(()=>{const Z=pi(n,m),oa=Array.from({length:97},(Ta,Ka)=>Z.start+Ka*gr/96),La=oa.map(Ta=>ah(jr(Ta,m))),W=oa.map(Ta=>ah(Un(Ta,m))),va=Math.max(.2,...La,...W),Ca=Ta=>Ta.map((Ka,Wa)=>`${Wa?"L":"M"}${(Wa/96*100).toFixed(2)} ${((1-Ka/va)*f).toFixed(1)}`).join("");return{sun:Z,moonUp:Cr(Z.start,m),sunPath:Ca(La),moonPath:Ca(W),top:va}},[n,m,f]),L=Ze(n,[],r),k=B.useMemo(()=>Ze(Aa(n,1),[],r),[n,r]),F=B.useMemo(()=>Au(M.start,M.start+gr),[M]),z=M.sunset??M.start+gr,G=v??f5(),V=M.start+G*iu,X=G/24*100,I=jr(V,m),la=Un(V,m),O=Z=>(1-ah(Z)/S)*f,[ea,ba]=M0(I),ja=Math.min(1,Math.max(0,(-I-3)/11)),ca=Tr(V),R=Z=>{const{language:oa}=r[`${Z}Settings`];if(Z==="panchang"&&r.panchangAdjustment===0){const W=F.find(Ca=>V>=Ca.from&&V<Ca.to)??F[0],va=W.name===k.panchang.tithi.name&&W.paksha===k.panchang.tithi.paksha?k:L;return{number:Ct(W.number,Rn(oa)),month:`${nn(W.paksha,oa)} ${At(va,Z,oa)}`}}const La=Z==="hijri"&&V>=z?k:L;return{number:Xe(La,Z,oa),month:`${Z==="panchang"?`${nn(La.panchang.tithi.paksha,oa)} `:""}${At(La,Z,oa)}`}},$=[p,...r.enabledCalendars.filter(Z=>Z!==p)],ia=r[`${p}Settings`].language,ha=[{name:"Sunrise",kind:"sun up",ms:M.sunrise},{name:"Sunset",kind:"sun down",ms:M.sunset},{name:"Moonrise",kind:"moon up",ms:N.rise},{name:"Moonset",kind:"moon down",ms:N.set}].sort((Z,oa)=>(Z.ms??1/0)-(oa.ms??1/0)),fa=[...M.sunset&&r.enabledCalendars.includes("hijri")?[{ms:M.sunset,calendar:"hijri",text:`${Xe(k,"hijri",r.hijriSettings.language)} ${At(k,"hijri",r.hijriSettings.language)}`,language:r.hijriSettings.language}]:[],...r.enabledCalendars.includes("panchang")&&r.panchangAdjustment===0?F.slice(1).filter(Z=>Z.from<M.start+gr).map(Z=>({ms:Z.from,calendar:"panchang",language:r.panchangSettings.language,text:`${nn(Z.paksha,r.panchangSettings.language)} ${Ct(Z.number,Rn(r.panchangSettings.language))}`})):[]].sort((Z,oa)=>Z.ms-oa.ms),x=[...ha.flatMap(Z=>Z.ms===null?[]:[Z.ms]),...fa.map(Z=>Z.ms)],Q=Z=>(Z-M.start)/gr*100,aa=B.useRef(null),[ta,ma]=B.useState(!1),ua=Z=>{const oa=Math.min(23.916666666666668,Math.max(0,Math.round(Z*12)/12));x.some(La=>{const W=(La-M.start)/iu;return W>G!=W>oa})&&P6(),A(oa)},xa=()=>j.current.getBoundingClientRect(),ya=Z=>{aa.current=Z.target.closest("button")||Z.button?null:{x:Z.clientX,y:Z.clientY,hour:G,moved:!1}},Ma=Z=>{const oa=aa.current;if(oa){if(!oa.moved){if(Math.abs(Z.clientX-oa.x)<5)return;oa.moved=!0,ma(!0),Z.currentTarget.setPointerCapture(Z.pointerId)}ua(oa.hour+(Z.clientX-oa.x)/xa().width*24)}},ne=Z=>{const oa=aa.current,La=xa();oa&&!oa.moved&&Z.type==="pointerup"&&Z.clientY>La.top-12&&Math.abs(Z.clientY-oa.y)<8&&ua((Z.clientX-La.left)/La.width*24),aa.current=null,ma(!1)},Ge=Z=>{const oa={ArrowLeft:-.25,ArrowRight:.25,PageDown:-1,PageUp:1}[Z.key];oa&&(Z.preventDefault(),ua(G+oa))},He=ra(n)===ra(new Date);return o.jsxs("div",{className:`sky ${s===void 0?"":"trim"} ${ta?"dragging":""}`,onTouchStart:Z=>Z.stopPropagation(),onTouchEnd:Z=>Z.stopPropagation(),onPointerDown:ya,onPointerMove:Ma,onPointerUp:ne,onPointerCancel:ne,children:[o.jsxs("div",{className:"sky-air",style:{"--high":ea,"--low":ba},children:[o.jsx("div",{className:"sky-stars","aria-hidden":!0,style:{opacity:ja},children:d5.map((Z,oa)=>o.jsx("i",{style:{left:`${Z.x}%`,top:`${Z.y}%`,width:Z.r,height:Z.r}},oa))}),o.jsxs("div",{className:"sky-date","aria-live":"polite",children:[o.jsx("span",{className:`sky-day ${ia}`,children:R(p).number}),o.jsxs("div",{className:"sky-reads",children:[o.jsx("strong",{children:n.toLocaleDateString("en-US",{weekday:"long"})}),$.map((Z,oa)=>{const La=R(Z),{language:W}=r[`${Z}Settings`];return o.jsxs("span",{className:W,children:[oa>0&&`${La.number} `,La.month,oa===0&&` ${Z==="gregorian"?n.getFullYear():""}`]},Z)})]}),o.jsxs("div",{className:"sky-when",children:[o.jsx("b",{children:Fa(V,m)}),o.jsx("span",{children:ci[ph(I)].name}),o.jsx("span",{children:la>-.6?"Moon is up":"Moon is down"}),v!==null?o.jsx("button",{type:"button",onClick:()=>A(null),children:He?"Back to now":"Reset"}):o.jsx("small",{children:"Drag to change"})]}),d]}),o.jsxs("div",{ref:j,className:"sky-arc",style:{height:f},role:"slider",tabIndex:0,"aria-label":"Time of day","aria-valuemin":0,"aria-valuemax":24,"aria-valuenow":Math.round(G*4)/4,"aria-valuetext":`${Fa(V,m)}, ${ci[ph(I)].name}. ${$.map(Z=>`${ml[Z]} ${R(Z).number} ${R(Z).month}`).join(", ")}`,onKeyDown:Ge,children:[o.jsxs("svg",{viewBox:`0 0 100 ${f}`,preserveAspectRatio:"none","aria-hidden":!0,children:[o.jsx("path",{d:C,className:"moon-path"}),o.jsx("path",{d:E})]}),ha.map(Z=>Z.ms!==null&&o.jsx("i",{className:`sky-cross ${Z.kind}`,style:{left:`${Q(Z.ms)}%`}},Z.name)),o.jsx("i",{className:"sky-now",style:{left:`${X}%`}}),o.jsx("span",{className:"sky-moon",style:{left:`${X}%`,top:O(la),opacity:.55+ja*.45},children:o.jsx(bt,{phase:ca.phase,angle:ca.angle,style:r.moonIconStyle==="emoji"?"emoji":"realistic",size:g,south:m.latitude<0})}),o.jsx("span",{className:"sky-sun",style:{width:g*.85,height:g*.85,left:`${X}%`,top:O(I),background:I<7?"#ffd08a":"#fff6da"}})]})]}),o.jsxs("i",{className:"sky-grip","aria-hidden":!0,style:{left:`clamp(20px, ${X}%, calc(100% - 20px))`},children:[o.jsx(Ra,{name:"back",size:12}),o.jsx(Ra,{name:"next",size:12})]}),h?o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"sky-times",children:ha.map(Z=>o.jsxs("button",{type:"button",className:Z.kind,disabled:Z.ms===null,"aria-pressed":Z.ms!==null&&Math.abs(V-Z.ms)<9e4,onClick:()=>Z.ms!==null&&A((Z.ms-M.start)/iu),children:[o.jsx(m5,{kind:Z.kind}),o.jsx("small",{children:Z.name}),o.jsx("b",{children:Z.ms===null?"None today":Fa(Z.ms,m)})]},Z.name))}),fa.length>0&&o.jsx("p",{className:"sky-turns",children:fa.map(Z=>o.jsxs("span",{className:Z.calendar,children:[o.jsx("b",{className:Z.language,children:Z.text})," from ",Fa(Z.ms,m)]},Z.ms))})]}):o.jsx("div",{className:"sky-foot"})]})}function m5({kind:n}){return o.jsxs("svg",{width:"22",height:"16",viewBox:"0 0 22 16","aria-hidden":!0,children:[o.jsx("path",{className:"body",d:n.startsWith("sun")?"M3 13.500a5.500 5.500 0 0111 0z":"M10.500 3.700a6.300 6.300 0 00.900 9.800H4.200A6 6 0 0110.500 3.700z"}),o.jsx("path",{className:"edge",d:`M1 14.500h20M18 ${n.endsWith("up")?"10V3m-2.500 2.500L18 3l2.500 2.500":"3v7m-2.500-2.500L18 10l2.500-2.500"}`})]})}function g5(){const n=B0(),[r,i]=B.useState("none");if(!n)return o.jsx("div",{className:"settings-card",children:o.jsx("p",{className:"form-hint",children:"Alerts work in the Android app. Here you can still set them, and they stay with your events."})});const s=[{key:"notify",ok:n.notify,name:"Notifications",off:"Off, so no event can alert you"},{key:"exact",ok:n.exact,name:"On the exact minute",off:"Off, so alerts can come some minutes late"},{key:"full",ok:n.full,name:"Alarms fill the locked screen",off:"Off, so an alarm rings with a small banner only"}],h=d=>{if(!n.notify){fu("notify");return}G6(JSON.stringify({id:d?"try-alarm":"try-notice",at:"",title:d?"This is an alarm":"This is a notification",text:"Your events will look like this",note:"",emoji:"",date:"",ring:d})),i(d?"alarm":"notice")};return o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"settings-card",children:[o.jsx("p",{className:"form-hint",children:"Set alerts on each event, when you add or edit it. An event without a time alerts you at 9:00 AM."}),o.jsx("ul",{className:"allow-list",children:s.map(d=>o.jsxs("li",{children:[o.jsxs("span",{children:[o.jsx("b",{children:d.name}),o.jsx("small",{children:d.ok?"Allowed":d.off})]}),!d.ok&&o.jsx("button",{type:"button",className:"soft-button",onClick:()=>fu(d.key),children:"Allow"})]},d.key))})]}),o.jsxs("div",{className:"settings-card",children:[o.jsx("p",{className:"form-label",children:"Try one"}),o.jsxs("div",{className:"try-alerts",children:[o.jsx("button",{type:"button",className:"soft-button",onClick:()=>h(!1),children:"Notification"}),o.jsx("button",{type:"button",className:"soft-button",onClick:()=>h(!0),children:"Alarm"})]}),r!=="none"&&o.jsx("p",{className:"form-hint",role:"status",children:r==="alarm"?"Lock your phone now. It rings in 5 seconds.":"It arrives in 5 seconds."})]})]})}const Of=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],Gf="(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?",p5=[[/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/,n=>[+n[1],+n[2],+n[3]]],[/\b(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d{2})\b/,n=>[n[3].length===2?2e3+ +n[3]:+n[3],+n[2],+n[1]]],[new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?[\\s,-]+${Gf}(?:[\\s,-]+(\\d{4}))?`,"i"),n=>[n[3]?+n[3]:null,Of.indexOf(n[2].toLowerCase())+1,+n[1]]],[new RegExp(`\\b${Gf}[\\s-]+(\\d{1,2})(?:st|nd|rd|th)?\\b(?:[\\s,-]+(\\d{4}))?`,"i"),n=>[n[3]?+n[3]:null,Of.indexOf(n[1].toLowerCase())+1,+n[2]]]],y5=/\(?\b(?:mon|tues?|wed(?:nes)?|thu(?:rs)?|fri|sat(?:ur)?|sun)(?:day)?\b\.?\)?/gi;function v5(n,r){const i=[],s=[];for(const h of n.split(`
`)){const d=h.replace(/^\s*\d{1,3}(?:[.)]\s+|\t+)/,"").trim();if(!d)continue;const f=p5.map(([j,M])=>{const N=d.match(j);return N&&{text:N[0],date:M(N)}}).find(Boolean),g=f?d.replace(f.text," ").replace(y5," ").replace(/[\s,:;|–—-]+/g,j=>/[-–—]/.test(j)&&!/\s/.test(j)?j:" ").trim().replace(/^[-–—*•\s]+|[-–—\s]+$/g,""):"",[m,p,v]=f?f.date:[null,0,0],A=new Date(m??r,p-1,v);if(!g||A.getMonth()!==p-1||A.getDate()!==v){s.push(h.trim());continue}i.push({title:g,date:`${A.getFullYear()}-${String(p).padStart(2,"0")}-${String(v).padStart(2,"0")}`})}return{found:i,missed:s}}function A5(){const{events:n,addEvents:r,deleteEvent:i}=Fe(),s=new Date,[h,d]=B.useState(""),[f,g]=B.useState(be(s)),[m,p]=B.useState(!1),[v,A]=B.useState(""),[j,M]=B.useState(s.getMonth()>9?s.getFullYear()+1:s.getFullYear()),[N,E]=B.useState(""),C=n.filter(z=>z.holiday).sort((z,G)=>z.date.localeCompare(G.date)),{found:S,missed:L}=v5(v,j),k=z=>{const G=new Set(C.map(X=>`${X.date}|${X.title.toLowerCase()}`)),V=z.filter(X=>{const I=`${X.date}|${X.title.toLowerCase()}`;return!G.has(I)&&!!G.add(I)});r(V.map(X=>({...X,holiday:!0,color:"#d9545c",recurring:m?"yearly":"none",calendarType:"gregorian"}))),E(`${V.length} added${V.length<z.length?`, ${z.length-V.length} already there`:""}`)},F=z=>{z.preventDefault(),!(!h.trim()||!f)&&(k([{title:h.trim(),date:f}]),d(""))};return o.jsxs(o.Fragment,{children:[o.jsxs("form",{className:"settings-card holiday-form",onSubmit:F,children:[o.jsx("p",{className:"form-label",children:"Add one holiday"}),o.jsx("input",{className:"field",value:h,onChange:z=>d(z.target.value),placeholder:"Goa Liberation Day","aria-label":"Name of the holiday",maxLength:80}),o.jsx("input",{className:"field",type:"date",value:f,onChange:z=>g(z.target.value),"aria-label":"Date of the holiday"}),o.jsx(ct,{checked:m,onChange:p,label:"Same date every year",description:"Leave off for Eid, Diwali and others that move"}),o.jsx("button",{type:"submit",className:"main-button",disabled:!h.trim()||!f,children:"Add holiday"})]}),o.jsxs("div",{className:"settings-card holiday-form",children:[o.jsx("p",{className:"form-label",children:"Paste a whole list"}),o.jsx("p",{className:"form-hint",children:"One holiday to a line, with its date, such as “26 Jan Republic Day” or “19/12/2027 Goa Liberation Day”."}),o.jsx("textarea",{className:"field",rows:5,value:v,onChange:z=>{A(z.target.value),E("")},"aria-label":"List of holidays",placeholder:`26 Jan Republic Day
19 Dec Goa Liberation Day`}),o.jsxs("label",{className:"flex items-center gap-3",children:[o.jsx("span",{className:"form-hint flex-1",children:"Year, for lines that leave it out"}),o.jsx("input",{className:"field !w-24",type:"number",value:j,min:1900,max:2200,onChange:z=>M(Number(z.target.value))})]}),S.length>0&&o.jsx("ul",{className:"holiday-found",children:S.map((z,G)=>o.jsxs("li",{children:[o.jsx("b",{children:Gn(z.date).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})})," ",z.title]},G))}),L.length>0&&o.jsxs("p",{className:"form-hint",children:["No date and name found in: ",L.join("; ")]}),o.jsx("button",{type:"button",className:"main-button",disabled:!S.length,onClick:()=>{k(S),A("")},children:S.length?`Add ${S.length} holiday${S.length===1?"":"s"}`:"Add holidays"}),N&&o.jsx("p",{className:"form-hint",role:"status",children:N})]}),C.length>0&&o.jsx("div",{className:"settings-list",children:C.map(z=>o.jsxs("div",{className:"holiday-row",children:[o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsx("b",{children:z.title}),o.jsxs("small",{children:[Gn(z.date).toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short",year:"numeric"}),z.recurring==="yearly"&&", every year"]})]}),o.jsx("button",{type:"button",className:"round","aria-label":`Remove ${z.title}`,onClick:()=>{window.confirm(`Remove ${z.title}?`)&&i(z.id)},children:o.jsx(Ra,{name:"close",size:18})})]},z.id))})]})}const eh={gregorian:{title:"Gregorian",icon:"month"},hijri:{title:"Hijri",icon:"month"},panchang:{title:"Panchang",icon:"month"},look:{title:"Look of the month",icon:"look"},picture:{title:"Picture above the month",icon:"picture"},place:{title:"Location",icon:"place"},holidays:{title:"My holidays",icon:"events"},alerts:{title:"Event alerts",icon:"bell"},save:{title:"Print or save",icon:"save"}};function jh(n,r,i){const s=new Path2D;return s.arc(n,r,i,0,Math.PI*2),s}function b5(n,r){const i=new Path2D;return i.roundRect(n.x,n.y,n.w,n.h,r),i}const Ua=1200,j5="'Schibsted Grotesk', 'Noto Color Emoji', sans-serif",M5="'Print Serif', Georgia, serif",vt=(n,r,i=600,s=!1)=>n==="urdu"?`${i>=600?700:400} ${r*.86}px 'Noto Nastaliq Urdu', serif`:n==="arabic"?`${i>=600?700:400} ${r}px 'Noto Sans Arabic', sans-serif`:n==="hindi"?`400 ${r}px 'Tiro Devanagari Hindi', 'Noto Serif Devanagari', serif`:s?`400 ${r}px ${M5}`:`${i} ${r}px ${j5}`;function fe(n,r,i,s,{size:h,color:d,language:f="english",weight:g=600,serif:m=!1,align:p="center",max:v=1/0}){n.font=vt(f,h,g,m),n.direction=f==="urdu"||f==="arabic"?"rtl":"ltr",n.textAlign=p,n.fillStyle=d;const A=n.measureText(r).width,j=Math.min(1,v/A);j<1&&(n.font=vt(f,h*j,g,m)),n.textBaseline="alphabetic";const M=n.measureText(f==="urdu"||f==="hindi"?r:"H0");return n.fillText(r,i,s+(M.actualBoundingBoxAscent-M.actualBoundingBoxDescent)/2),A*j}function S5(n,r,i,s){const h=[];for(const f of r.split(/\s+/)){const g=h[h.length-1];g!==void 0&&n.measureText(`${g} ${f}`).width<=i?h[h.length-1]=`${g} ${f}`:h.push(f)}const d=(f,g)=>{let m=f;for(;m.length>1&&n.measureText(m+(g||m!==f?"…":"")).width>i;)m=m.slice(0,-1);return m+(g||m!==f?"…":"")};return h.slice(0,s).map((f,g)=>d(f,g===s-1&&h.length>s))}const w5=(n,r,i,s)=>{const h=Math.max(s.w/r.image.width,s.h/r.image.height)*r.zoom,d=r.image.width*h,f=r.image.height*h;n.imageSmoothingEnabled=!0,n.imageSmoothingQuality="high",n.drawImage(i,s.x-(d-s.w)*r.x,s.y-(f-s.h)*r.y,d,f)};function P0(n,r,i,s,h=r.photo){n.save(),s?n.clip(s):(n.beginPath(),n.rect(i.x,i.y,i.w,i.h),n.clip()),w5(n,h,h.image,i),n.restore()}function Pn(n,r,i,s="rgb(0 0 0 / 0.45)"){const h=n.getTransform().a;n.shadowBlur=r*h,n.shadowOffsetY=i*h,n.shadowColor=s}function x5(n,r,i,s,h,d){const f=(d%360+360)%360,g=f<180,m=Math.abs(Math.cos(f*Math.PI/180))*h,p=f<90||f>270;n.save(),n.translate(i,s),r.month.south&&n.rotate(Math.PI),n.fillStyle="#10151f",n.fill(jh(0,0,h)),n.save(),n.clip(jh(0,0,h)),n.globalAlpha=.25,n.drawImage(r.moonFace,-h*1.04,-h*1.04,h*2.08,h*2.08),n.restore(),g||n.scale(-1,1);const v=new Path2D(`M0 ${-h}A${h} ${h} 0 0 1 0 ${h}A${m} ${h} 0 0 ${p?0:1} 0 ${-h}Z`);n.clip(v),g||n.scale(-1,1),n.drawImage(r.moonFace,-h*1.04,-h*1.04,h*2.08,h*2.08),n.restore()}const k5=(n,r)=>n.holiday?r.holiday:n.weekday===0?r.sunday:n.weekday===6?r.saturday:r.ink;function N5(n,r,i,s){const{month:h}=r,d=54,f=i.w/7,g=(i.h-d)/h.rows;if(s.band&&(n.fillStyle=s.band,s.slant?(n.beginPath(),n.moveTo(i.x-10,i.y-4),n.lineTo(i.x+i.w+2,i.y-4),n.lineTo(i.x+i.w+26,i.y+d-4),n.lineTo(i.x-10,i.y+d-4),n.closePath(),n.fill()):n.fill(b5({x:i.x,y:i.y,w:i.w,h:d-8},8))),h.weekdays.forEach((m,p)=>fe(n,s.upper===!1?m.name:m.name.toUpperCase(),i.x+f*(p+.5),i.y+d/2-4,{size:27,weight:700,color:(m.day===0?s.rest:void 0)??s.names??(m.day===0?s.sunday:m.day===6?s.saturday:s.ink)})),s.rule){n.strokeStyle=s.rule,n.lineWidth=1.5,n.beginPath();for(let m=0;m<=h.rows;m++)n.moveTo(i.x,i.y+d+m*g),n.lineTo(i.x+i.w,i.y+d+m*g);if(s.corner)for(let m=0;m<=7;m++)n.moveTo(i.x+m*f,i.y+d),n.lineTo(i.x+m*f,i.y+i.h);n.stroke()}h.days.forEach((m,p)=>{const v={x:i.x+p%7*f,y:i.y+d+Math.floor(p/7)*g,w:f,h:g};if(n.save(),!m.inside){if(!s.corner&&!r.showMoon){n.restore();return}n.globalAlpha=.3}C5(n,r,m.inside?m:{...m,marks:[],holiday:!1},v,s),n.restore()})}function C5(n,r,i,s,h){const d=k5(i,h),f=i.marks.slice(0,h.corner?3:2),g=i.marks.find(O=>O.icon||O.image),m=f.length>0,p=s.h,v=Math.min(h.corner?58:74,p*(m||i.others.length?.44:.52)),A=s.x+s.w/2,j=s.y+(h.corner?v*.62+10:m?p*.27:i.others.length?p*.36:p*.48);n.font=vt(i.language,v,700,h.serif);const M=s.w-n.measureText(i.number).width-(h.corner?34:14),N=(g?v*.8+8:0)+(r.showMoon?v*.62+8:0),E=Math.min(1,M/Math.max(N,1)),C=v*.8*E,S=v*.31*E,L=N*E,k=h.corner?s.x+16:A-L/2,F=fe(n,i.number,k,j,{size:v,color:d,language:i.language,weight:700,serif:h.serif,align:h.corner?"left":"center"});let z=(h.corner?k+F:k+F/2)+8;if(h.corner&&(z=s.x+s.w-12-L+8),g){const O=g.image&&r.pictures.get(g.image);O?(n.save(),n.clip(jh(z+C/2,j,C/2)),n.drawImage(O,z,j-C/2,C,C),n.restore()):g.icon&&(n.font=`${C*.86}px 'Noto Color Emoji', sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillStyle="#000",n.direction="ltr",n.fillText(g.icon,z+C/2,j+C*.05)),z+=C+8}r.showMoon&&x5(n,r,z+S,j,S,i.angle);let G=j+v*.5+7;if(i.others.length){const O=Math.min(30,p*.19),ea=Math.min(52,s.w*.3),ba=h.corner?s.x+16+O*.5:A-(i.others.length-1)*ea/2;i.others.forEach((ja,ca)=>fe(n,ja.text,ba+ca*ea,G+O*.45,{size:O,color:h[ja.calendar],language:ja.language,weight:700})),G+=O+8}if(!m)return;const V=Math.min(21,p*.135),X=s.y+p-G-3,I=Math.max(1,Math.floor(X/(V*1.12)));n.font=vt("english",V,600);const la=f.length>1?Math.max(1,Math.floor(I/f.length)):Math.min(I,3);f.slice(0,I).forEach(O=>{for(const ea of S5(n,O.name,s.w-(h.corner?24:10),la))fe(n,ea,h.corner?s.x+14:A,G+V*.5,{size:V,color:O.kind==="holiday"?h.holiday:O.kind==="event"?h.event:h.quiet,align:h.corner?"left":"center"}),G+=V*1.12,n.font=vt("english",V,600)})}function T5(n,r,i,s,h,d=27,f="center",g=1/0){if(!r.spans.length)return;const m=40,p=r.spans.map(j=>(n.font=vt(j.language,d),n.measureText(j.text).width)),v=p.reduce((j,M)=>j+M,0)+m*(p.length-1);if(v>g){r.spans.forEach((j,M)=>fe(n,j.text,f==="left"?i+p[M]/2:i-p[M]/2,s+(M-(r.spans.length-1)/2)*d*1.7,{size:d,color:h[j.calendar],language:j.language}));return}let A=f==="center"?i-v/2:f==="left"?i:i-v;r.spans.forEach((j,M)=>{fe(n,j.text,A+p[M]/2,s,{size:d,color:h[j.calendar],language:j.language}),A+=p[M]+m})}const Ar=[{name:"White",paper:"#ffffff",dark:!1},{name:"Cream",paper:"#fbf6ea",dark:!1},{name:"Night",paper:"#12161f",dark:!0}],B5={hijri:"#0b6b4f",panchang:"#7a3a9a",gregorian:"#1b5aa0",event:"#1f3f73",holiday:"#c21f2c",saturday:"#1a1a1a",sunday:"#c21f2c",ink:"#1a1a1a",quiet:"#555555"},z5={hijri:"#7fd8b4",panchang:"#dcb0f2",gregorian:"#a9cdf5",event:"#ffe0a3",holiday:"#ff9c94",saturday:"#ffffff",sunday:"#ff9c94",ink:"#ffffff",quiet:"#c5cede"},Mu=n=>n.dark?z5:B5,xt=(n,r,i)=>`#${[1,3,5].map(s=>Math.round(parseInt(n.slice(s,s+2),16)*(1-i)+parseInt(r.slice(s,s+2),16)*i).toString(16).padStart(2,"0")).join("")}`,D5=(n,r)=>r.dark?xt(n.photo.accent,"#ffffff",.55):n.photo.accent,kt=n=>{const r=Math.sin(n*127.1)*43758.5453;return r-Math.floor(r)},hi=n=>{const r=Math.floor(n),i=n-r,s=i*i*(3-2*i);return kt(r)*(1-s)+kt(r+1)*s},Mh=n=>hi(n)*.55+hi(n*2.7+40)*.28+hi(n*7.1+90)*.17,Nt=Ua+40;function an(n,r,i=12){const s=new Path2D;s.moveTo(-40,r);for(let h=-40;h<=Nt;h+=i)s.lineTo(h,n(h));return s.lineTo(Nt,n(Nt)),s.lineTo(Nt,r),s.closePath(),s}const hl=n=>n.month.title,E5=n=>n.month.title.toUpperCase(),yt=(n,r,i)=>P0(n,r,{x:-40,y:-40,w:Ua+80,h:i+40}),$t=(n,r,i,s=88)=>{n.save(),Pn(n,22,3,"rgb(0 0 0 / 0.55)"),fe(n,r.month.year,Ua-56,i,{size:s,color:"#ffffff",language:r.month.language,weight:700,align:"right",max:340}),n.restore()},Kn=(n,r,i,s,h="center",d=0)=>T5(n,r.month,h==="center"?Ua/2:h==="left"?60:Ua-60,s,Mu(i),28,h,d?Ua-160-d:1/0),ot=(n,r)=>n+Math.round(Math.min(1,Math.max(0,r))*255).toString(16).padStart(2,"0"),th=(n,r,i,s,h)=>(fe(n,hl(r),600,s+98,{size:124,color:xt(h,i.dark?"#ffffff":"#141414",.2),language:r.month.language,serif:!0,max:1e3}),Kn(n,r,i,s+208),s+231),nh=(n,r,i,s,h)=>{const d=fe(n,hl(r),60,s+102,{size:116,color:h,language:r.month.language,weight:700,align:"left",max:760});return Kn(n,r,i,s+112,"right",d),s+176},Hf=(n,r,i,s)=>an(h=>n(h)+(Mh(h/95+r)-.5)*i+(kt(Math.round(h/3)+r*9)-.5)*7,s,3);function lh(n,r,i,s,h,d){const f=r.height+80;n.save(),Pn(n,30,-8,"rgb(0 0 0 / 0.5)"),n.fillStyle=i.dark?"#5b6270":"#ffffff",n.fill(Hf(g=>s(g)-24,d,74,f)),n.restore(),n.save(),Pn(n,5,-2,"rgb(0 0 0 / 0.28)"),n.fillStyle=h,n.fill(Hf(s,d+.35,70,f)),n.restore()}const U0=[{id:"straight",name:"Clean edge",at:.56,draw(n,r,i,s,h){return yt(n,r,s),$t(n,r,s-72,96),fe(n,E5(r),600,s+82,{size:100,color:i.dark?"#fff":xt(h,"#1a1a1a",.55),language:r.month.language,weight:500,max:1e3}),Kn(n,r,i,s+158),s+184}},{id:"mist",name:"Mist",at:.58,draw(n,r,i,s,h){yt(n,r,s+30);const d=n.createLinearGradient(0,s-420,0,s+10);for(let f=0;f<=12;f++){const g=f/12,m=g*g*(3-2*g);d.addColorStop(g,i.paper+Math.round(m*255).toString(16).padStart(2,"0"))}return n.fillStyle=d,n.fillRect(-40,s-420,Ua+80,462),fe(n,hl(r),600,s-62,{size:188,color:i.dark?"#fff":xt(h,"#141414",.35),language:r.month.language,serif:!0,max:1060}),fe(n,r.month.year,600,s+72,{size:56,color:h,language:r.month.language,weight:500}),Kn(n,r,i,s+134),s+158}},{id:"waves",name:"Waves",at:.56,draw(n,r,i,s,h){yt(n,r,s+60);const d=(g,m,p)=>an(v=>s+28-g+m*Math.sin(v/Ua*4.4+p)+m*.3*Math.sin(v/Ua*9+p*2),r.height+80);n.save(),n.beginPath(),n.rect(-40,0,Ua+80,s+70),n.clip(),n.globalAlpha=.5,n.fillStyle=h,n.fill(d(96,52,.4)),n.globalAlpha=.72,n.fill(d(54,46,1.1)),n.restore(),n.save(),Pn(n,18,-5,"rgb(0 0 0 / 0.25)"),n.fillStyle=i.paper,n.fill(d(8,40,1.9)),n.restore(),$t(n,r,s-190,92);const f=fe(n,hl(r),60,s+102,{size:116,color:h,language:r.month.language,weight:700,align:"left",max:760});return Kn(n,r,i,s+112,"right",f),s+176}},{id:"torn",name:"Torn paper",at:.56,draw(n,r,i,s,h){yt(n,r,s+60);const d=(g,m,p)=>an(v=>s+20-m+(Mh(v/95+g)-.5)*p+(kt(Math.round(v/3)+g*9)-.5)*7,r.height+80,3);n.save(),Pn(n,30,-8,"rgb(0 0 0 / 0.5)"),n.fillStyle=i.dark?"#5b6270":"#ffffff",n.fill(d(3,24,74)),n.restore(),n.save(),Pn(n,5,-2,"rgb(0 0 0 / 0.28)");const f=n.createLinearGradient(0,s,0,s+130);return f.addColorStop(0,i.dark?i.paper:xt(i.paper,"#e9e3d6",.6)),f.addColorStop(1,i.paper),n.fillStyle=f,n.fill(d(3.35,2,70)),n.restore(),$t(n,r,s-118,92),fe(n,hl(r),600,s+98,{size:124,color:xt(h,i.dark?"#ffffff":"#141414",.2),language:r.month.language,serif:!0,max:1e3}),Kn(n,r,i,s+208),s+231}},{id:"soft",name:"Soft wave",at:.57,draw(n,r,i,s,h){yt(n,r,s+60);const d=44;for(let f=0;f<d;f++){const g=f/(d-1),m=an(p=>s-236+g*214+(92-44*g)*Math.sin(p/Ua*4.6+.5+g*.5)+14*Math.sin(p/Ua*10+g),r.height+80);n.fillStyle=f===d-1?i.paper:ot(i.paper,.02+g*g*.36),n.fill(m)}return $t(n,r,s-330,92),th(n,r,i,s+2,h)}},{id:"wash",name:"Watercolour",at:.57,draw(n,r,i,s,h){const d=f=>g=>s-112+f*30+(hi(g/210+f*1.3)-.5)*150+(hi(g/74+f*9)-.5)*58+(hi(g/23+f*5)-.5)*13;return[[4,.2],[3,.26],[2,.36],[1,.55],[0,1]].forEach(([f,g])=>{const m=d(f),p=new Path2D;p.moveTo(-40,-40);for(let v=-40;v<=Nt;v+=4)p.lineTo(v,m(v));p.lineTo(Nt,-40),p.closePath(),n.save(),n.globalAlpha=g,P0(n,r,{x:-40,y:-40,w:Ua+80,h:s+150},p),n.globalAlpha=.16,n.strokeStyle=h,n.lineWidth=3,n.lineJoin="round",n.beginPath();for(let v=-40;v<=Nt;v+=6)n.lineTo(v,m(v));n.stroke(),n.restore()}),$t(n,r,s-288,92),th(n,r,i,s+6,h)}},{id:"layers",name:"Paper hills",at:.56,draw(n,r,i,s,h){yt(n,r,s+60);const d=[70,58,52,40,30],f=[.2,2.3,4.2,5.6,1.5];return d.forEach((g,m)=>{const p=m/4,v=an(A=>s-150+m*42+g*Math.sin(A/Ua*(3.6+m*.5)+f[m])+g*.34*Math.sin(A/Ua*7.4+f[m]*1.7),r.height+80);n.save(),Pn(n,20,-6,"rgb(0 0 0 / 0.3)"),n.fillStyle=m===4?i.paper:xt(h,i.paper,.06+p*.88),n.fill(v),n.restore()}),$t(n,r,s-292,92),nh(n,r,i,s+6,h)}},{id:"tide",name:"Tide",at:.56,draw(n,r,i,s,h){yt(n,r,s+60);const d=(g,m)=>p=>s+10-g+34*Math.sin(p/Ua*5+m)+(Mh(p/120+m*3)-.5)*84;n.fillStyle=ot(i.paper,.3),n.fill(an(d(128,.6),r.height+80,6)),n.fillStyle=ot(i.paper,.45),n.fill(an(d(66,1.4),r.height+80,6));const f=new Path2D;return[[128,.6,420],[66,1.4,620],[0,2.1,900]].forEach(([g,m,p],v)=>{const A=d(g,m);for(let j=0;j<p;j++){const M=-20+kt(j*3.1+v*401)*(Ua+40),N=kt(j*7.7+v*211)**2.6*58,E=1.2+kt(j*1.9+v*97)**2*(7-N/12),C=A(M)-N+4;f.moveTo(M+E,C),f.arc(M,C,E,0,7)}}),n.fillStyle=ot(i.paper,.86),n.fill(f),n.fillStyle=i.paper,n.fill(an(d(0,2.1),r.height+80,6)),$t(n,r,s-262,92),nh(n,r,i,s+14,h)}},{id:"sheets",name:"Two torn sheets",at:.565,draw(n,r,i,s,h){return yt(n,r,s+60),lh(n,r,i,d=>s-78+20*Math.sin(d/Ua*3.4+.5),xt(h,i.paper,i.dark?.35:.5),11),lh(n,r,i,d=>s+22+18*Math.sin(d/Ua*2.7+3),i.paper,23),$t(n,r,s-196,92),th(n,r,i,s+8,h)}},{id:"corner",name:"Torn slope",at:.57,draw(n,r,i,s,h){yt(n,r,s+90),lh(n,r,i,f=>s-208+f/Ua*222,i.paper,41);const d=fe(n,hl(r),60,s-22,{size:128,color:h,language:r.month.language,serif:!0,align:"left",max:560});return fe(n,r.month.year,64,s+90,{size:58,color:Mu(i).ink,language:r.month.language,weight:500,align:"left"}),Kn(n,r,i,s+94,"right",d),s+146}},{id:"haze",name:"Drifting mist",at:.58,draw(n,r,i,s,h){yt(n,r,s+40),n.save(),n.beginPath(),n.rect(-40,0,Ua+80,s+60),n.clip();const d=n.createLinearGradient(420,s-520,600-420*.34,s+40);for(let m=0;m<=12;m++){const p=m/12,v=p*p*(3-2*p);d.addColorStop(.16+p*.72,ot(i.paper,v))}n.fillStyle=d,n.fillRect(-40,0,Ua+80,s+60);for(let m=0;m<26;m++){const p=kt(m*9+1)*Ua*1.1-60,v=s-60-kt(m*5+3)*250*(1-p/Ua*.7),A=150+kt(m*3)*190;n.save(),n.translate(p,v),n.scale(1,.3);const j=n.createRadialGradient(0,0,0,0,0,A);j.addColorStop(0,ot(i.paper,.46)),j.addColorStop(.5,ot(i.paper,.2)),j.addColorStop(1,ot(i.paper,0)),n.fillStyle=j,n.fillRect(-A,-A,A*2,A*2),n.restore()}const f=n.createLinearGradient(0,s-110,0,s+26);f.addColorStop(0,ot(i.paper,0)),f.addColorStop(.6,ot(i.paper,.75)),f.addColorStop(1,i.paper),n.fillStyle=f,n.fillRect(-40,s-110,Ua+80,180),n.restore(),fe(n,hl(r),56,s-58,{size:168,color:i.dark?"#fff":xt(h,"#141414",.35),language:r.month.language,serif:!0,align:"left",max:880});const g=fe(n,r.month.year,64,s+66,{size:62,color:h,language:r.month.language,weight:500,align:"left"});return Kn(n,r,i,s+72,"right",g),s+122}},{id:"silk",name:"Silk",at:.56,draw(n,r,i,s,h){yt(n,r,s+60);const d=v=>s-118+74*Math.sin(v/Ua*4.1+.2),f=v=>s+4+46*Math.sin(v/Ua*3.2+2.5),g=an(v=>Math.max(d(v),f(v))-2,r.height+80,6);n.save(),Pn(n,22,-6,"rgb(0 0 0 / 0.28)"),n.fillStyle=i.paper,n.fill(g),n.restore();const m=new Path2D;for(let v=-40;v<=Nt;v+=6)m.lineTo(v,d(v));for(let v=Nt;v>=-40;v-=6)m.lineTo(v,f(v));m.closePath();const p=n.createLinearGradient(0,0,Ua,0);[0,.22,.45,.68,.86,1].forEach((v,A)=>p.addColorStop(v,ot(xt(h,"#ffffff",A%2?.42:.04),.86))),n.fillStyle=p,n.fill(m),n.lineWidth=1.3;for(let v=0;v<=46;v++){const A=v/46;n.strokeStyle=ot("#ffffff",.12+.3*Math.abs(Math.sin(A*9))),n.beginPath();for(let j=-40;j<=Nt;j+=10)n.lineTo(j,d(j)*(1-A)+f(j)*A);n.stroke()}return $t(n,r,s-262,92),nh(n,r,i,s+22,h)}}],R0=n=>[n.owner.phone,n.owner.address,n.owner.web].filter(Boolean),K5=n=>!!(n.owner.name||n.owner.logo||R0(n).length);function P5(n,r,i,s,h,d){const{logo:f}=r.owner;if(!f)return 0;const g=Math.min(h/f.height,d/f.width);return n.drawImage(f,i,s-f.height*g/2,f.width*g,f.height*g),f.width*g}function U5(n,r,i,s){if(!K5(r))return 0;const h=r.height-46,d=Mu(i);n.fillStyle=s,n.fillRect(48,h-34,Ua-96,2);const f=P5(n,r,48,h,50,160);return r.owner.name&&fe(n,r.owner.name,48+(f?f+16:0),h,{size:30,color:d.ink,weight:700,align:"left",max:420}),fe(n,R0(r).join("   "),Ua-48,h,{size:23,color:d.quiet,weight:500,align:"right",max:600}),64}const O0=(n,r,i,s)=>{r.fillStyle=s.paper,r.fillRect(-40,-40,Ua+80,i.height+80);const h=D5(i,s),d=n.draw(r,i,s,i.height*n.at,h),f=U5(r,i,s,h);N5(r,i,{x:48,y:d,w:Ua-96,h:i.height-d-34-f},Mu(s))},R5=["mist","layers","haze","torn","waves","soft","corner","tide","wash","silk","sheets","straight"],O5={id:"mixed",name:"All twelve",photo:!0,draw:(n,r,i)=>O0(U0.find(s=>s.id===R5[r.month.index%12]),n,r,i)},ru=[O5,...U0.map(n=>({id:n.id,name:n.name,photo:!0,draw:(r,i,s)=>O0(n,r,i,s)}))],eu=17,G5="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348Q348g348w349A349Q349g349w349/34+P34+f34+v4I+14I614I613o+13ZC2358A358Q358g358w359A359Q359g359w359/35+P35+f35+v35+/4J7A4J6/356/3p7A368A368Q368g368w369A369Q369g369w369/36+P36+f36+v36+/36/L4K7K4K7K367K378A378Q378g378w379A379Q379g379w379/37+P37+f37+v37+/37/P37/W4L7V373V388A388Q388g388w389A389Q389g389w389/38+P38+f38+v38+/38/P38/f387h4M3g398A398Q398g398w399A399Q399g399w399/39+P39+f39+v39+/39/P39/f39/t4d7s3t4I3t4U3t4h3t8v3t8+3uBN3uBc3+Fr3+J73+OK3+Wa3+ar3+i73+rM3+zd3+7u4O743t4P3t4Y3t4i3t8v3t883t9K3uBY3uFn3uJ13+OE3+ST3+Wi3+ey3+nC4OvS4O3j4PD05A8G5Q8U5Q4i5g0x5gxB5gtQ5wpg5wlw5wiA5wuB5w6B5xGB5xSC5xyD6CSE6CuG6TKH5RkG5RgU5hgi5hcx5hdB5xZQ5xVg5xVw5xSA5xaC5xiC5xmC5xuD6CKE6CmF6S+H6TWI5iQG5iQU5iQi5yQx5yNB6CNQ6CJg6CJw6CKA6COE6COE6CSE6CWF6CqG6TCH6TWJ6jqK5zIF5zIT6DIi6DEx6DFB6TFQ6TFg6TFw6TGA6TGH6TGH6TGH6TGI6TWI6jmK6j6L60KN6UAE6UAT6UAh6kAx6kBA60BQ60Bg60Bw60CA60CM60CM6j+M6j+M60GN60WO7EmP7EyR61AD61AS61Ah7FAw7FBA7VBQ7VBg7VBw7VCA7VCP7E+S7E+S7E6R7U+S7VGT7VWU7ViW7mAB7mAR7mAg7mAw72BA72BQ72Bg72Bw72B/72CP71+Z716Z7l6Y7l6Y71+Z72Ga7WSc73AA73AQ73Ag73Aw73BA73BQ73Bg73Bw73B/73CP73Cf8G+h8W6g8W2g8W6g8G+h7nGi738A74AQ738g74Aw74BA74BQ739g739w739/73+P74Cf73+q8H6p8n2p8X2p8H6p73+q748A748Q748g748w749A749Q749g749w749/74+P74+f74+v8I+z8Y2y8Y2y8Y2y746z758A758Q758g758w759A759Q759g759w759/75+P75+f75+v75++8Z698Z288Z288J28768A768Q768g768w769A769Q769g769w769/76+P76+f76+v76+/8K/I8a3H8a3H8azG778A778Q778g778w779A779Q779g779w77+A77+P77+f77+v77+/77/P8L7T8b3S8bzR788A788Q788g788w789A789Q789g789w789/78+P78+f78+v78+/78/P78/f8M7e8c3d798A798Q798g798w799A799Q799g799w799/79+P79+f79+v79+/79/P79/f8N/q8d3p7uQF7uUT7uUh7uUv7uU/7uZO7udd7uht7+l97+qN7+ue7+2u7++/7+/P7+/f7+/v8O717eQN7eQW7eQi7eUv7eU97eZL7eZa7edo7uh37umH7uqW7uym7u627/DG7/LX7/Tn7/b55RwP5hwZ5hsm5ho05xlD5xhS5xdh6BVx5xSA6BaC6BiC6BmD6BuD6B6D6CSF6SqG6TCH5iIP5iIZ5iEm5yE05yBD5x9S6B5h6B1x6ByA6B2D6B6D6B+E6CCE6COE6SiF6S6H6jOI5ysP5yoZ5yom5yo06ClD6ChS6Chh6Sdx6SaA6SaF6SeF6SiF6SmG6SqG6S+H6jSI6jmK6DYP6DYZ6DUm6DU06TVC6TRS6jRh6jNx6jOA6TOI6jOI6jOI6jOI6jSJ6jiK6jyL60CM6UIP6UIZ6kIl6kI06kJC60FS60Fh60Fw60CA60CM60CM60CM60CM60CM60ON7EaO7EqQ61AO61AZ7FAl7FAz7FBC7VBR7U9h7U9w7U+A7U+Q7E6R7E6R7E2R7E2R7U+S7VGT7VWU7l8O7l8Y7l8l7l8z715C715R715h715w716A716Q7l2Y7l2Y7lyX7luX7lyX7l6Y72CZ8G4N8G4Y8W4l8W4z8W5C8m5R8m5h8m5w8m2A8W2P8W2f8Gyf8Guf8Gqe8Gqe8Guf8W2g830L830X9H0k9H4y9H1B9H1R9H1g9H1w9H2A9H2P832f83yo8nun8nqm8nmm8nqm8nun9o4J9o4W944j944y945B945R945g945w942A942P9o2f9Y2v9Yyx9Yqw9Imv9Imv9Imv+Z4H+Z4U+p4i+p4x+p5B+p5Q+p5g+p5w+p6A+p6P+Z6f+J2v952795u695m59pi49pi5/K8D/a8S/a8h/a8w/a9A/a9Q/a9g/a9w/a+A/a+P/K6f+66v+q6/+azF+arE+KnD+KjD/78A/78Q/78g/78w/79A/79Q/79g/79w/79//7+P/7+f/r+v/b6/+77P+7zP+rrO+rnN/88A/88Q/88g/88w/89A/89Q/89g/89w/8+A/8+P/8+f/8+v/8+//s/P/M7c/Mva/MrZ/98A/98Q/98g/98w/99A/99Q/99g/99w/9+A/9+P/9+f/9+v/9+//9/P/t/f/d3m/dvl/usC/usR/+sg/+ww/+w//+1P/+5f/+9v/+9//++P/++f/++v/++//+/P/+/f/u/v/Ozw/eoK/eoV/esh/esv/es9/exM/e1b/e5q/e96/vCJ/vGZ/vOp/vW6/vfK//nb//vt////",H5=n=>Uint8Array.from(atob(n),r=>r.charCodeAt(0));let L5;function Q5(n,r,i,s,h){const d=eu-1,f=eu*eu*s,g=eu*s,m=s;let p=-1;for(let v=0,A=0;v<n.length;v+=4,A+=h){const j=n[v]<<16|n[v+1]<<8|n[v+2];if(j===p){for(let ba=0;ba<s;ba++)r[A+ba]=r[A-h+ba];continue}p=j;const M=n[v]*d/255,N=n[v+1]*d/255,E=n[v+2]*d/255,C=Math.min(d-1,M|0),S=Math.min(d-1,N|0),L=Math.min(d-1,E|0),k=M-C,F=N-S,z=E-L,G=C*f+S*g+L*m;let V,X,I,la,O;k>=F?F>=z?(V=f,X=f+g,I=k,la=F,O=z):k>=z?(V=f,X=f+m,I=k,la=z,O=F):(V=m,X=f+m,I=z,la=k,O=F):z>F?(V=m,X=g+m,I=z,la=F,O=k):z>k?(V=g,X=g+m,I=F,la=z,O=k):(V=g,X=f+g,I=F,la=k,O=z);const ea=G+f+g+m;for(let ba=0;ba<s;ba++)r[A+ba]=i[G+ba]*(1-I)+i[G+V+ba]*(I-la)+i[G+X+ba]*(la-O)+i[ea+ba]*O+.5}}function Y5(n){Q5(Uint8Array.from(n),n,L5??=H5(G5),3,4)}const si=72/25.4,En=n=>(Math.round(n*1e3)/1e3).toString();class J5{at=0;places=[];pages=[];sink;size;title;constructor(r,i,s){this.sink=r,this.size=i,this.title=s}async write(r){const i=typeof r=="string"?Uint8Array.from(r,s=>s.charCodeAt(0)&255):r;this.at+=i.length,await this.sink.write(i)}async object(r,i,s=this.places.length+5){if(s>4?this.places.push(this.at):this.fixed[s]=this.at,await this.write(`${s} 0 obj
${r}
`),i){await this.write(`stream
`);for(const h of i)await this.write(h);await this.write(`
endstream
`)}return await this.write(`endobj
`),s}fixed=[];async begin(){await this.write(`%PDF-1.6
%âãÏÓ
`)}async page(r,i,s){const{bleed:h}=this.size,d=(this.size.width+h*2)*si,f=(this.size.height+h*2)*si,g=r.reduce((M,N)=>M+N.length,0),m=await this.object(`<< /Type /XObject /Subtype /Image /Width ${i} /Height ${s} /ColorSpace /DeviceCMYK /BitsPerComponent 8 /Filter /DCTDecode /DecodeParms << /ColorTransform 0 >> /Length ${g} >>`,r),p=Uint8Array.from(`q ${En(d)} 0 0 ${En(f)} 0 0 cm /P Do Q`,M=>M.charCodeAt(0)),v=await this.object(`<< /Length ${p.length} >>`,[p]),A=`[0 0 ${En(d)} ${En(f)}]`,j=`[${En(h*si)} ${En(h*si)} ${En(d-h*si)} ${En(f-h*si)}]`;this.pages.push(await this.object(`<< /Type /Page /Parent 2 0 R /MediaBox ${A} /BleedBox ${A} /TrimBox ${j} /Resources << /XObject << /P ${m} 0 R >> >> /Contents ${v} 0 R >>`))}async end(){await this.object("<< /Type /Catalog /Pages 2 0 R /OutputIntents [3 0 R] >>",void 0,1),await this.object(`<< /Type /Pages /Count ${this.pages.length} /Kids [${this.pages.map(s=>`${s} 0 R`).join(" ")}] >>`,void 0,2),await this.object("<< /Type /OutputIntent /S /GTS_PDFX /OutputConditionIdentifier (FOGRA39) /RegistryName (http://www.color.org) /Info (Offset printing on coated paper, ISO 12647-2) >>",void 0,3),await this.object(`<< /Title (${this.title.replace(/[^\x20-\x7e]|[()\\]/g,"")}) /Producer (Celestial Calendar) /Trapped /False >>`,void 0,4);const r=[...this.fixed.slice(1),...this.places],i=this.at;await this.write(`xref
0 ${r.length+1}
0000000000 65535 f 
${r.map(s=>`${String(s).padStart(10,"0")} 00000 n 
`).join("")}trailer
<< /Size ${r.length+1} /Root 1 0 R /Info 4 0 R >>
startxref
${i}
%%EOF
`)}}const tu=[{id:"a4",name:"A4",note:"21 × 29.7 cm",width:210,height:297},{id:"wall",name:"Wall",note:"12 × 18 inches",width:304.8,height:457.2}],Lf=300,q5=n=>Ua*n.height/n.width;function Su(n,r,i,s,h,d,f=0){const g=Math.max(h/Ua,d/s.height);n.setTransform(g,0,0,g,(h-Ua*g)/2,(d-s.height*g)/2-f),r.draw(n,s,i),n.setTransform(1,0,0,1,0,0)}const Qf=n=>new Promise((r,i)=>{n.onmessage=s=>r(s.data),n.onerror=s=>i(new Error(s.message||"the colours could not be prepared"))});class Lh extends Error{}async function V5(n){const{paper:r,design:i,tone:s}=n,h=n.bleed?3:0,d=Math.round((r.width+h*2)/25.4*Lf),f=Math.round((r.height+h*2)/25.4*Lf),g=512,m=new Worker(new URL("/assets/worker-ZwlIb31G.js",import.meta.url),{type:"module"}),p=N0(n.name,"application/pdf");try{const v=new J5(p,{width:r.width,height:r.height,bleed:h},n.title);await v.begin();for(let A=0;A<n.pages.length;A++){const j=await n.pages[A](),M=document.createElement("canvas");M.width=d,M.height=g;const N=M.getContext("2d",{willReadFrequently:!0});m.postMessage({start:{width:d,height:f,quality:93}});for(let C=0;C<f;C+=g){if(n.stopped())throw new Lh;const S=Math.min(g,f-C);Su(N,i,s,j,d,f,C);const L=N.getImageData(0,0,d,S).data.buffer,k=Qf(m);m.postMessage({band:L,rows:S},[L]),await k,n.step((A+(C+S)/f)/n.pages.length)}const E=Qf(m);m.postMessage({end:!0}),await v.page((await E).parts,d,f),M.width=0}return await v.end(),p.finish()}catch(v){throw p.drop(),v}finally{m.terminate()}}async function _5(n){let r="";const i=Math.round(n.paper.width/25.4*200),s=Math.round(n.paper.height/25.4*200);for(let h=0;h<n.pages.length;h++){if(n.stopped())throw new Lh;const d=await n.pages[h](),f=document.createElement("canvas");f.width=i,f.height=s,Su(f.getContext("2d"),n.design,n.tone,d,i,s);const g=await new Promise((p,v)=>f.toBlob(A=>A?p(A):v(new Error("the picture was too large")),"image/jpeg",.93)),m=N0(`${n.name.replace(/\.pdf$/,"")}-${d.month.key}.jpg`,"image/jpeg");try{m.write(new Uint8Array(await g.arrayBuffer())),r=m.finish()}catch(p){throw m.drop(),p}f.width=0,n.step((h+1)/n.pages.length)}return r}const W5=[[/new year/i,"🎉"],[/republic|independence|liberation|statehood/i,"🇮🇳"],[/diwali|deepavali|dhanteras/i,"🪔"],[/holi\b|holika/i,"🎨"],[/raksha/i,"🎀"],[/janmashtami/i,"🦚"],[/ganesh/i,"🐘"],[/navratri|durga|dussehra|vijaya/i,"🔱"],[/shivaratri/i,"🕉️"],[/ram navami/i,"🏹"],[/sankranti|pongal|lohri/i,"🪁"],[/onam/i,"🌼"],[/christmas/i,"🎄"],[/easter/i,"🐣"],[/good friday/i,"✝️"],[/ramadan|eid al-fitr|eid ul|laylat/i,"🌙"],[/adha/i,"🕋"],[/mawlid|milad|isra|islamic new year|ashura|muharram/i,"🕌"],[/buddha/i,"🪷"],[/guru nanak|gurpurab/i,"🪯"],[/mahavir/i,"🙏"],[/gandhi/i,"🕊️"],[/teachers/i,"📚"],[/children/i,"🎈"],[/valentine/i,"❤️"],[/mother/i,"💐"],[/father/i,"👔"],[/women/i,"🌷"],[/yoga/i,"🧘"],[/environment|earth/i,"🌍"],[/labour/i,"🛠️"],[/eclipse/i,"🌘"],[/karva/i,"🌕"],[/chhath/i,"🌅"],[/ambedkar/i,"📘"]],Yf=n=>W5.find(([r])=>r.test(n))?.[1];function Jf(n,r,i,s,h){const d=i.primaryCalendar,f=i[`${d}Settings`],g=i,m=h.others?i.enabledCalendars.filter(M=>M!==d):[],{first:p,last:v,days:A}=f0(n,d,i.firstDayOfWeek,h.mine?s:[],g),j=Ln({first:p,last:v},d,f.language,"full",g);return{title:j.months,year:j.year,language:f.language,index:r,spans:m.map(M=>{const{language:N}=i[`${M}Settings`],E=Ln({first:p,last:v},M,N,"full",g);return{text:`${E.months} ${E.year}`,calendar:M,language:N}}),weekdays:A.slice(0,7).map(M=>({name:pu.english.short[M.dayOfWeek],day:M.dayOfWeek})),days:A.map(M=>Z5(M,i,m,h)),rows:A.length/7,south:i.userLocation.latitude<0,key:`${p.getFullYear()}-${String(p.getMonth()+1).padStart(2,"0")}`}}function Z5(n,r,i,s){const h=r.primaryCalendar,{language:d}=r[`${h}Settings`],f=n.events.map(p=>({name:p.title,icon:p.emoji??(p.imageUrl?void 0:Yf(p.title)),image:p.imageUrl,kind:p.holiday?"holiday":"event",color:p.color})),g=new Set(f.map(p=>p.name.toLowerCase())),m=s.known?Dt(n,[h,...r.enabledCalendars.filter(p=>p!==h)],r).filter(p=>!Mr.has(p.name)&&!g.has(p.name.toLowerCase())).map(p=>({name:p.name.replace(/ \(.*\)$/,""),icon:Yf(p.name),kind:"known"})):[];return m.sort((p,v)=>+!p.icon-+!v.icon),{inside:n.isCurrentMonth,weekday:n.dayOfWeek,number:Xe(n,h,d),language:d,others:i.map(p=>{const v=r[`${p}Settings`];return{text:Xe(n,p,v.language),calendar:p,language:v.language}}),marks:[...f.sort((p,v)=>+(p.kind==="event")-+(v.kind==="event")),...m],holiday:f.some(p=>p.kind==="holiday"),angle:Qn(n.date,r.userLocation).angle}}function X5(n,r){const i=n.primaryCalendar,s=[d0(i,r,1,n)];for(;s.length<13;){const h=h0(s[s.length-1],i,1,n);if(s.length>=12&&!(i==="panchang"&&Sr(Aa(h,20),i,n)===r))break;s.push(h)}return s}function F5(n,r){return Sr(Aa(r,75),n.primaryCalendar,n)}const I5="/assets/01-DH6kfsD6.webp",$5="/assets/02-BjwUZ8Bc.webp",a4="/assets/03-CqcleIcr.webp",e4="/assets/04-BxNM3eaM.webp",t4="/assets/05-CAYYxG8_.webp",n4="/assets/06-5XAK1Hde.webp",l4="/assets/07-yOmEstYw.webp",i4="/assets/08-Ce1Cvu-q.webp",r4="/assets/09-CXUMx6Hv.webp",s4="/assets/10-C4jmeKfD.webp",u4="/assets/11-kE6VfycC.webp",o4="/assets/12-BPY6KCRD.webp",c4=()=>new Promise((n,r)=>{const i=indexedDB.open("print-photos",1);i.onupgradeneeded=()=>i.result.createObjectStore("photos"),i.onsuccess=()=>n(i.result),i.onerror=()=>r(i.error)});async function mu(n,r){const i=await c4();try{return await new Promise((s,h)=>{const d=i.transaction("photos",n),f=r(d.objectStore("photos"));d.oncomplete=()=>s(f.result),d.onabort=d.onerror=()=>h(d.error)})}finally{i.close()}}const nu=(n,r)=>mu("readwrite",i=>i.put(r,n)),qf=n=>mu("readwrite",r=>r.delete(n));async function h4(){const n=new Map,r=await mu("readonly",s=>s.getAllKeys()),i=await mu("readonly",s=>s.getAll());return r.forEach((s,h)=>n.set(Number(s),i[h])),n}async function d4(n){const r=await createImageBitmap(n,{imageOrientation:"from-image"}),i=Math.min(1,3800/Math.max(r.width,r.height)),s=new OffscreenCanvas(Math.round(r.width*i),Math.round(r.height*i)),h=s.getContext("2d");return h.imageSmoothingQuality="high",h.fillStyle="#fff",h.fillRect(0,0,s.width,s.height),h.drawImage(r,0,0,s.width,s.height),r.close(),s.convertToBlob({type:"image/jpeg",quality:.93})}async function f4(n){const r=await createImageBitmap(n),i=Math.min(1,1e3/Math.max(r.width,r.height)),s=new OffscreenCanvas(Math.round(r.width*i),Math.round(r.height*i));return s.getContext("2d").drawImage(r,0,0,s.width,s.height),r.close(),s.convertToBlob({type:"image/png"})}const m4=Object.assign({"../assets/months/01.webp":I5,"../assets/months/02.webp":$5,"../assets/months/03.webp":a4,"../assets/months/04.webp":e4,"../assets/months/05.webp":t4,"../assets/months/06.webp":n4,"../assets/months/07.webp":l4,"../assets/months/08.webp":i4,"../assets/months/09.webp":r4,"../assets/months/10.webp":s4,"../assets/months/11.webp":u4,"../assets/months/12.webp":o4}),g4=n=>m4[`../assets/months/${String(n).padStart(2,"0")}.webp`],p4=n=>g4(new Date(n.getFullYear(),n.getMonth(),n.getDate()+14).getMonth()+1);async function y4(n){const r=await createImageBitmap(typeof n=="string"?await(await fetch(n)).blob():n);let i=r;for(const s of[256,64,24,48,96,192,384]){const h=document.createElement("canvas");h.width=s,h.height=Math.max(1,Math.round(s*r.height/r.width));const d=h.getContext("2d");d.imageSmoothingQuality="high",d.drawImage(i,0,0,h.width,h.height),i=h}return{image:r,soft:i,accent:v4(i)}}function v4(n){const r=n.getContext("2d").getImageData(0,0,n.width,n.height).data,i=new Float64Array(24),s=new Float64Array(24);for(let p=0;p<r.length;p+=16){const{h:v,s:A,v:j}=gh(A4([r[p],r[p+1],r[p+2]])),M=A*A*Math.min(j,.9),N=Math.floor(v/15)%24;i[N]+=M,s[N]+=M*A}const h=i.map((p,v)=>p+.5*(i[(v+1)%24]+i[(v+23)%24])),d=h.indexOf(Math.max(...h)),f=Math.min(.88,Math.max(.35,s[d]/(i[d]||1)*1.35));let g=.72,m=du({h:d*15+7,s:f,v:g});for(;b4(m)>.15;)m=du({h:d*15+7,s:f,v:g-=.02});return m}const A4=n=>`#${n.map(r=>r.toString(16).padStart(2,"0")).join("")}`,b4=n=>[.2126,.7152,.0722].reduce((r,i,s)=>r+i*(parseInt(n.slice(1+s*2,3+s*2),16)/255)**2.2,0),j4="/assets/moon-large-D9_3NQR8.webp",Vf={paper:"wall",design:"mixed",tone:0,bleed:!1,mine:!0,known:!0,others:!0,moon:!1,name:"",phone:"",address:"",web:""},ol=100,_f=n=>new Promise((r,i)=>{const s=new Image;s.onload=()=>r(s),s.onerror=()=>i(new Error("a picture could not be read")),s.src=n}),M4=()=>Promise.all([...[500,600,700].map(n=>document.fonts.load(vt("english",40,n),"Ag 09")),document.fonts.load(vt("english",40,400,!0),"Ag"),...[400,700].flatMap(n=>[document.fonts.load(vt("urdu",40,n),"رجب ۱"),document.fonts.load(vt("arabic",40,n),"رجب")]),document.fonts.load(vt("hindi",40),"पौष"),document.fonts.load("400 40px 'Noto Serif Devanagari'","१")]);function S4(){const{settings:n}=pe(),{events:r}=Fe(),[i,s]=su("calendar-print-v2",Vf),h=B.useMemo(()=>({...Vf,...i}),[i]),[d,f]=B.useState("all"),[g,m]=B.useState(()=>F5(n,new Date)),[p,v]=B.useState(0),[A,j]=B.useState(new Map),[M,N]=B.useState(null),[E,C]=B.useState(null),[S,L]=B.useState(null),k=B.useRef(!1),F=B.useRef(null),z=B.useRef(null),G=B.useRef(null),V=B.useRef(null),X=W=>{L(null),s({...h,...W})},I=tu.find(W=>W.id===h.paper)??tu[1],la=ru.find(W=>W.id===h.design)??ru[0],O=Ar[h.tone]??Ar[0],{mine:ea,known:ba,others:ja,moon:ca,name:R,phone:$,address:ia,web:ha}=h,fa=B.useMemo(()=>X5(n,g),[n,g]),x=Math.min(p,fa.length-1),Q=B.useMemo(()=>Jf(fa[x],x,n,r,{mine:ea,known:ba,others:ja}),[fa,x,n,r,ea,ba,ja,ca]);B.useEffect(()=>{let W=!0;const va=[...new Set(r.map(Ca=>Ca.imageUrl).filter(Ca=>!!Ca))];return Promise.all([_f(j4),h4().catch(()=>new Map),Promise.allSettled(va.map(_f)),M4()]).then(([Ca,Ta,Ka])=>{W&&(j(Ta),N({moon:Ca,pictures:new Map(va.flatMap((Wa,Kt)=>{const Te=Ka[Kt];return Te.status==="fulfilled"?[[Wa,Te.value]]:[]}))}))}),()=>{W=!1,k.current=!0}},[r]);const[aa]=B.useState(!!(R||$||ia||ha)),ta=B.useRef(null),ma=B.useRef(new Map),ua=B.useCallback(async W=>{const va=A.get(W.index),Ca=va?.blob??p4(fa[W.index]),Ta=ma.current;if(!Ta.has(Ca)){for(;Ta.size>1;)Ta.delete(Ta.keys().next().value);Ta.set(Ca,y4(Ca))}const Ka=A.get(ol)?.blob;Ka&&ta.current?.blob!==Ka&&(ta.current={blob:Ka,image:createImageBitmap(Ka)});const Wa={...await Ta.get(Ca),zoom:va?.zoom??1,x:va?.x??.5,y:va?.y??.5};return{owner:{name:R.trim(),phone:$.trim(),address:ia.trim(),web:ha.trim(),logo:Ka?await ta.current.image:null},month:W,photo:Wa,height:q5(I),moonFace:M.moon,showMoon:ca,pictures:M.pictures}},[A,I,M,ca,fa,R,$,ia,ha]);B.useEffect(()=>{const W=F.current;if(!W||!M||E!==null)return;let va=!0;return ua(Q).then(Ca=>requestAnimationFrame(()=>{if(!va)return;const Ta=Math.round(Math.min(1100,W.clientWidth*Math.max(2,window.devicePixelRatio))),Ka=Math.round(Ta*I.height/I.width);W.width=Ta,W.height=Ka;const Wa=W.getContext("2d",{willReadFrequently:!0});Su(Wa,la,O,Ca,Ta,Ka);const Kt=Wa.getImageData(0,0,Ta,Ka);Y5(Kt.data),Wa.putImageData(Kt,0,0)})),()=>{va=!1}},[Q,ua,la,O,I,M,E]);const xa=(W,va=!0)=>{j(Ca=>new Map(Ca).set(x,W)),va&&nu(x,W).catch(()=>{})},ya=async W=>{const va=[...W??[]];L(null);for(let Ca=0;Ca<va.length;Ca++){const Ta=(x+Ca)%fa.length;try{const Ka={blob:await d4(va[Ca]),zoom:1,x:.5,y:.4};j(Wa=>new Map(Wa).set(Ta,Ka)),await nu(Ta,Ka)}catch{L({ok:!1,text:`${va[Ca].name} could not be used. Try a JPG or PNG picture.`})}if(Ca+1>=fa.length)break}},Ma=A.get(x),ne=W=>{const va=V.current;if(!va)return;const Ca=F.current.clientWidth,Ta=(Ka,Wa)=>Math.min(1,Math.max(0,Ka-Wa/(Ca*.6)));xa({...va.from,x:Ta(va.from.x,W.clientX-va.x),y:Ta(va.from.y,W.clientY-va.y)},!1)},Ge=()=>{V.current&&Ma&&nu(x,Ma).catch(()=>{}),V.current=null},He=async W=>{k.current=!1,L(null),C(0);const va=d==="all"?fa.map((Ka,Wa)=>Wa):[x],Ca=d==="all"?`${g}`:Q.key,Ta=`calendar-${Ca}-${I.id==="a4"?"A4":"12x18"}.pdf`;try{const Ka=await(W==="pdf"?V5:_5)({name:Ta,title:`Calendar ${Ca}`,paper:I,bleed:h.bleed,design:la,tone:O,step:C,stopped:()=>k.current,pages:va.map(Wa=>()=>ua(Jf(fa[Wa],Wa,n,r,{mine:ea,known:ba,others:ja,moon:ca})))});L({ok:!0,text:W==="pdf"?`${Ta} saved to ${Ka}`:`${va.length===1?"The picture was":`${va.length} pictures were`} saved to ${Ka}`})}catch(Ka){Ka instanceof Lh||L({ok:!1,text:`Nothing was saved: ${Ka.message}`})}C(null)},Z=n.primaryCalendar,{language:oa}=n[`${Z}Settings`],La=E!==null;return o.jsxs("div",{className:"settings-card print-page",children:[o.jsx(Ia,{label:"Paper",children:o.jsx(ge,{options:tu.map(W=>W.id),value:I.id,onChange:W=>X({paper:W}),labels:Object.fromEntries(tu.map(W=>[W.id,`${W.name}, ${W.note}`]))})}),o.jsx("div",{className:"design-row",role:"radiogroup","aria-label":"Design",children:ru.map(W=>o.jsxs("button",{type:"button",role:"radio","aria-checked":W.id===la.id,onClick:()=>X({design:W.id}),children:[M&&o.jsx(w4,{design:W.id,tone:h.tone,make:ua,month:Q}),o.jsx("span",{children:W.name})]},W.id))}),o.jsx("div",{className:"tone-row",role:"radiogroup","aria-label":"Paper colour",children:Ar.map((W,va)=>o.jsxs("button",{type:"button",role:"radio","aria-checked":W===O,onClick:()=>X({tone:va}),children:[o.jsx("i",{style:{background:W.paper}}),W.name]},W.name))}),o.jsxs("div",{className:"sheet-head",children:[o.jsx("button",{type:"button",onClick:()=>v((x+fa.length-1)%fa.length),"aria-label":"Page before",children:o.jsx(Ra,{name:"back",size:20})}),o.jsxs("b",{className:oa,children:[Q.title," ",Q.year]}),o.jsx("button",{type:"button",onClick:()=>v((x+1)%fa.length),"aria-label":"Next page",children:o.jsx(Ra,{name:"next",size:20})})]}),o.jsx("canvas",{ref:F,className:`print-sheet ${Ma&&la.photo?"movable":""}`,style:{aspectRatio:`${I.width} / ${I.height}`},"aria-label":`Preview of ${Q.title} ${Q.year}`,onPointerDown:W=>{Ma&&la.photo&&!La&&W.nativeEvent.offsetY<W.currentTarget.clientHeight*.56&&(V.current={x:W.clientX,y:W.clientY,from:Ma},W.currentTarget.setPointerCapture(W.pointerId))},onPointerMove:ne,onPointerUp:Ge,onPointerCancel:Ge}),o.jsx("p",{className:"form-hint",children:"Colours are shown about as they will print."}),la.photo&&o.jsxs("div",{className:"photo-tools",children:[o.jsx("input",{ref:G,type:"file",accept:"image/*",multiple:!0,hidden:!0,onChange:W=>{ya(W.target.files),W.target.value=""}}),o.jsx("button",{type:"button",className:"soft-button",disabled:La,onClick:()=>G.current?.click(),children:Ma?"Change picture":"Add pictures"}),Ma&&o.jsx("button",{type:"button",className:"soft-button",disabled:La,onClick:()=>{j(W=>{const va=new Map(W);return va.delete(x),va}),qf(x).catch(()=>{})},children:"Remove"}),Ma?o.jsxs("label",{className:"zoom",children:[o.jsx("span",{children:"Size"}),o.jsx("input",{type:"range",min:1,max:3,step:.01,value:Ma.zoom,onChange:W=>xa({...Ma,zoom:Number(W.target.value)})})]}):o.jsxs("p",{className:"form-hint",children:["Pick up to ",fa.length," at once. They fill the months from this one on."]}),Ma&&o.jsx("p",{className:"form-hint",children:"Drag the picture on the page to move it."})]}),o.jsx(Ia,{label:"Year",children:o.jsxs("div",{className:"stepped",children:[o.jsx("button",{type:"button","aria-label":"Year before",onClick:()=>m(g-1),children:"−"}),o.jsx("output",{children:g}),o.jsx("button",{type:"button","aria-label":"Next year",onClick:()=>m(g+1),children:"+"})]})}),o.jsx(ct,{label:"My events and holidays",checked:ea,onChange:W=>X({mine:W})}),o.jsx(ct,{label:"Festivals and public days",checked:ba,onChange:W=>X({known:W})}),o.jsx(ct,{label:"Dates of my other calendars",checked:ja,onChange:W=>X({others:W})}),o.jsx(ct,{label:"Moon on every date",checked:ca,onChange:W=>X({moon:W})}),o.jsx(ct,{label:"3 mm extra edge for the print shop",description:"They trim it off, so colour reaches the edge",checked:h.bleed,onChange:W=>X({bleed:W})}),o.jsxs("details",{className:"owner",open:aa,children:[o.jsx("summary",{children:"Name, logo and contact on every page"}),o.jsx("input",{className:"field w-full",placeholder:"Your name or business","aria-label":"Your name or business",value:R,maxLength:60,onChange:W=>X({name:W.target.value})}),o.jsx("input",{className:"field w-full",placeholder:"Phone","aria-label":"Phone",type:"tel",value:$,maxLength:40,onChange:W=>X({phone:W.target.value})}),o.jsx("input",{className:"field w-full",placeholder:"Address","aria-label":"Address",value:ia,maxLength:80,onChange:W=>X({address:W.target.value})}),o.jsx("input",{className:"field w-full",placeholder:"Website","aria-label":"Website",value:ha,maxLength:60,onChange:W=>X({web:W.target.value})}),o.jsx("input",{ref:z,type:"file",accept:"image/*",hidden:!0,onChange:W=>{const va=W.target.files?.[0];W.target.value="",va&&f4(va).then(Ca=>{const Ta={blob:Ca,zoom:1,x:.5,y:.5};return j(Ka=>new Map(Ka).set(ol,Ta)),nu(ol,Ta)}).catch(()=>L({ok:!1,text:"That logo could not be used. Try a JPG or PNG picture."}))}}),o.jsxs("div",{className:"photo-tools",children:[o.jsx("button",{type:"button",className:"soft-button",onClick:()=>z.current?.click(),children:A.has(ol)?"Change logo":"Add a logo"}),A.has(ol)&&o.jsx("button",{type:"button",className:"soft-button",onClick:()=>{j(W=>{const va=new Map(W);return va.delete(ol),va}),qf(ol).catch(()=>{})},children:"Remove logo"})]})]}),o.jsx(Ia,{label:"Print",children:o.jsx(ge,{options:["one","all"],value:d,onChange:f,labels:{one:`Only ${Z==="gregorian"?pr("gregorian",x+1,"english"):"this month"}`,all:`All ${fa.length} months`}})}),La?o.jsxs("div",{className:"print-progress",children:[o.jsx("progress",{max:1,value:E,"aria-label":"Preparing"}),o.jsxs("span",{children:[Math.round(E*100),"%"]}),o.jsx("button",{type:"button",className:"soft-button",onClick:()=>{k.current=!0},children:"Stop"})]}):o.jsxs(o.Fragment,{children:[o.jsx("button",{type:"button",className:"main-button w-full",disabled:!M,onClick:()=>He("pdf"),children:"Save PDF for printing"}),o.jsxs("button",{type:"button",className:"soft-button w-full",disabled:!M,onClick:()=>He("pictures"),children:["Save as ",d==="all"?"pictures":"a picture"]}),o.jsx("p",{className:"form-hint",children:"The PDF is full size at 300 dpi, in CMYK colours for a printing press."})]}),o.jsx("div",{role:"status",children:S&&o.jsx("p",{className:`save-result ${S.ok?"":"failed"}`,children:S.text})})]})}function w4({design:n,tone:r,make:i,month:s}){const h=B.useRef(null);return B.useEffect(()=>{let d=!0;return i(s).then(f=>requestAnimationFrame(()=>{const g=h.current,m=ru.find(p=>p.id===n);!d||!g||(g.width=200,g.height=Math.round(200*f.height/1200),Su(g.getContext("2d"),m,Ar[r]??Ar[0],f,g.width,g.height))})),()=>{d=!1}},[n,r,i,s]),o.jsx("canvas",{ref:h,width:200,height:300})}const Sh=["light","normal","semibold","bold"],wh={light:"Light",normal:"Regular",semibold:"Semi-bold",bold:"Bold"},G0={english:"English",arabic:"العربية",urdu:"اردو",hindi:"हिन्दी"},x4={gregorian:["english","urdu","hindi"],hijri:["english","arabic","urdu"],panchang:["english","hindi"]},k4={gregorian:"Changes at midnight",hijri:"Changes at sunset, months by the moon",panchang:"Changes with the lunar day"},N4=["full","short","short-year","month-only","numeric"],C4={gregorian:{full:"January 2026",short:"Jan 2026","short-year":"Jan 26","month-only":"January",numeric:"01 2026"},hijri:{full:"Muharram 1448",short:"Muharram 1448","short-year":"Muharram 48","month-only":"Muharram",numeric:"01 1448"},panchang:{full:"Pausha 2083",short:"Pausha 2083","short-year":"Pausha 83","month-only":"Pausha",numeric:"10 2083"}},xh=n=>n>0?`+${n}`:String(n);function H0({page:n,onPage:r,phone:i=!1}){const{settings:s,updateSettings:h,resetSettings:d}=pe(),{events:f}=Fe(),g=B.useMemo(()=>Ze(new Date,[],s),[s]);if(n)return o.jsxs("div",{className:"settings",children:[o.jsxs("div",{className:"page-head",children:[o.jsx("button",{type:"button",className:"round",onClick:()=>r(null),"aria-label":"Back to settings",children:o.jsx(Ra,{name:"back"})}),o.jsx("h2",{children:eh[n].title}),i&&o.jsx(wr,{})]}),o.jsx(T4,{page:n,phone:i})]});const m=M=>M===s.primaryCalendar?"Main":s.enabledCalendars.includes(M)?"Alongside":"Hidden",p=M=>s.englishOnly?"":`, ${G0[s[`${M}Settings`].language]}`,v=f.filter(M=>M.holiday).length,A={gregorian:`${m("gregorian")}${p("gregorian")}`,hijri:`${m("hijri")}${p("hijri")}${s.hijriAdjustment?`, ${xh(s.hijriAdjustment)} days`:""}`,panchang:`${m("panchang")}${p("panchang")}${s.panchangAdjustment?`, ${xh(s.panchangAdjustment)} days`:""}`,look:`Colours, moon and ${s.cellShape} days`,place:s.userLocation.name,holidays:v?`${v} added`:"None added yet",alerts:"Notifications and alarms",save:"One month or the whole year"},j=M=>o.jsx("div",{className:"settings-list",children:M.map(N=>o.jsxs("button",{type:"button",onClick:()=>r(N),children:[N==="gregorian"||N==="hijri"||N==="panchang"?o.jsx("i",{className:`calendar-chip ${N} ${m(N)==="Hidden"?"off":""}`,"aria-hidden":!0,children:Xe(g,N,s[`${N}Settings`].language)}):o.jsx(Ra,{name:eh[N].icon,size:20}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsx("span",{children:eh[N].title}),A[N]&&o.jsx("small",{children:A[N]})]}),o.jsx(Ra,{name:"next",size:16})]},N))});return o.jsxs("div",{className:"settings",children:[i&&o.jsxs("div",{className:"page-head",children:[o.jsx("h2",{children:"Settings"}),o.jsx(wr,{})]}),o.jsx(ge,{label:"Theme",options:["light","dark"],value:s.theme,onChange:M=>h({theme:M}),labels:{light:"Light",dark:"Dark"}}),o.jsxs("section",{children:[o.jsx("h3",{children:"Calendars"}),j(["gregorian","hijri","panchang"]),o.jsx(ct,{checked:s.englishOnly,onChange:M=>h({englishOnly:M}),label:"Everything in English",description:"English month names and 0 to 9 in every calendar"})]}),o.jsxs("section",{children:[o.jsx("h3",{children:"Month and place"}),j(i?["look","place"]:["look","picture","place"])]}),o.jsxs("section",{children:[o.jsx("h3",{children:"Events and printing"}),j(["holidays","alerts","save"])]}),o.jsx("button",{type:"button",className:"reset",onClick:()=>{window.confirm("Put every setting back to how it came? Your events stay.")&&d()},children:"Reset all settings"})]})}function T4({page:n,phone:r}){switch(n){case"gregorian":case"hijri":case"panchang":return o.jsx(D4,{calendar:n,phone:r});case"look":return o.jsx(z4,{phone:r});case"place":return o.jsx(E4,{});case"alerts":return o.jsx(g5,{});case"holidays":return o.jsx(A5,{});case"picture":return o.jsx(K4,{});case"save":return o.jsx(S4,{})}}const ih={default:"every day",friday:"Fridays",saturday:"Saturdays",sunday:"Sundays"},B4=n=>n===5?"friday":n===6?"saturday":n===0?"sunday":"default";function z4({phone:n}){const{settings:r,updateSettings:i,updateWeekdayColors:s,updateWeekdayHeader:h,updateHeaderTypography:d}=pe(),[f,g]=B.useState("default"),{weekdayColors:m,theme:p,primaryCalendar:v,userLocation:A}=r,j=r[`${v}Settings`],M=B.useMemo(()=>{const C=new Date,S=Aa(C,-((C.getDay()-r.firstDayOfWeek+7)%7));return Array.from({length:7},(L,k)=>Ze(Aa(S,k),[],r))},[r]),N=Qn(M[3].date,A),E=C=>o.jsx(bt,{phase:N.phase,angle:N.angle,style:C,size:26,south:A.latitude<0});return o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"settings-card",children:o.jsxs(Ia,{label:"Colour of the dates",hint:"Tap a day in this week, then a colour. Your holidays always stay red.",children:[o.jsx("div",{className:"sample-week",children:M.map(C=>{const S=B4(C.dayOfWeek),L=Qn(C.date,A),k=rn(m[S]||m.default||j.textColor,p)||void 0,F=r.weekdayColorMode==="grid"&&!n&&k;return o.jsxs("button",{type:"button","aria-pressed":S===f||f==="default"&&!m[S],"aria-label":`Colour ${ih[S]}`,onClick:()=>g(S),children:[o.jsx("small",{children:pu.english.short[C.dayOfWeek]}),o.jsx(bt,{phase:L.phase,angle:L.angle,style:r.moonIconStyle,size:18,south:A.latitude<0}),o.jsx("b",{className:j.language,style:F?{background:`color-mix(in srgb, ${k} 24%, transparent)`}:{color:k},children:Xe(C,v,j.language)})]},C.dayOfWeek)})}),o.jsxs("p",{className:"now-colouring",children:["Colouring ",o.jsx("b",{children:ih[f]}),f!=="default"&&o.jsx("button",{type:"button",onClick:()=>g("default"),children:"Colour every day"})]}),o.jsx(Oh,{label:`Colour for ${ih[f]}`,value:m[f]??"",onChange:C=>s({[f]:C}),plain:f==="default"?"Follow the theme":"Same as every day",shown:C=>rn(C,p)},f),!n&&o.jsx(ge,{label:"Colour how",options:["text","grid"],value:r.weekdayColorMode,onChange:C=>i({weekdayColorMode:C}),labels:{text:"Colour the numbers",grid:"Colour the background"}})]})}),o.jsxs("div",{className:"settings-card",children:[o.jsx(Ia,{label:"Moon",children:o.jsx(vf,{label:"Moon",value:r.moonIconStyle,onChange:C=>i({moonIconStyle:C}),options:[{value:"realistic",name:"Realistic",picture:E("realistic")},{value:"bw",name:"Outline",picture:E("bw")},{value:"emoji",name:"Emoji",picture:E("emoji")}]})}),o.jsx(Ia,{label:"Shape of each day",hint:n?"Tall days give the other calendars more room.":void 0,children:o.jsx(vf,{label:"Shape of each day",value:r.cellShape,onChange:C=>i({cellShape:C}),options:[{value:"square",name:"Square",picture:o.jsx("i",{className:"shape"})},{value:"tall",name:"Tall",picture:o.jsx("i",{className:"shape tall"})}]})}),o.jsx(Ia,{label:"Week starts on",children:o.jsx(ge,{options:["6","0","1"],value:String(r.firstDayOfWeek),onChange:C=>i({firstDayOfWeek:Number(C)}),labels:{0:"Sunday",1:"Monday",6:"Saturday"}})}),!n&&o.jsxs(o.Fragment,{children:[o.jsx(Ia,{label:"Weeks run",children:o.jsx(ge,{options:["horizontal","vertical"],value:r.layout,onChange:C=>i({layout:C}),labels:{horizontal:"Across",vertical:"Down"}})}),o.jsx(ct,{checked:r.showSunTimes,onChange:C=>i({showSunTimes:C}),label:"Sunrise and sunset in each day"})]})]}),!n&&o.jsxs("div",{className:"settings-card",children:[o.jsx(Ia,{label:"Weekday names",children:o.jsx(ge,{options:["short-cap","short-upper","full-cap","full-upper"],value:r.weekdayHeader.format,onChange:C=>h({format:C}),labels:{"short-cap":"Sun","short-upper":"SUN","full-cap":"Sunday","full-upper":"SUNDAY"}})}),o.jsx(Ia,{label:"Size of the names",children:o.jsx(mh,{label:"Size of the weekday names",value:r.weekdayHeader.fontSize,onChange:C=>h({fontSize:C}),min:10,max:72})}),o.jsx(Ia,{label:"Weight of the names",children:o.jsx(ge,{options:Sh,value:r.weekdayHeader.fontWeight,onChange:C=>h({fontWeight:C}),labels:wh})}),o.jsx(Ia,{label:"Size of the month title",children:o.jsx(mh,{label:"Size of the month title",value:r.headerTypography.fontSize,onChange:C=>d({fontSize:C}),min:14,max:48})}),o.jsx(Ia,{label:"Weight of the month title",children:o.jsx(ge,{options:Sh,value:r.headerTypography.fontWeight,onChange:C=>d({fontWeight:C}),labels:wh})})]})]})}function D4({calendar:n,phone:r}){const{settings:i,updateSettings:s,updateCalendarSettings:h,setMain:d,setBeside:f}=pe(),g=i[`${n}Settings`],m=i.primaryCalendar===n,p=m?"main":i.enabledCalendars.includes(n)?"beside":"hidden",v=B.useMemo(()=>q6(new Date,n,i),[n,i]),A=j=>j===0?"Not moved":`${xh(j)} ${Math.abs(j)===1?"day":"days"}`;return o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:`reads-now ${n}`,children:[o.jsx("small",{children:"Now reads"}),o.jsxs("b",{className:g.language,children:[v.number," ",v.month]}),o.jsx("small",{children:k4[n]})]}),o.jsxs("div",{className:"settings-card",children:[o.jsx(Ia,{label:"On the month",hint:m?"The main calendar makes the grid. To hide this one, make another calendar the main one first.":void 0,children:o.jsx(ge,{label:"On the month",options:["main","beside","hidden"],value:p,off:m?["beside","hidden"]:[],labels:{main:"Main",beside:"Alongside",hidden:"Hidden"},onChange:j=>j==="main"?d(n):f(n,j==="beside")})}),r&&o.jsx(ct,{checked:i.quickCalendars.includes(n),label:"Quick button above the month",description:"With all three off, the row goes away",onChange:j=>s({quickCalendars:xr.filter(M=>M===n?j:i.quickCalendars.includes(M))})})]}),o.jsxs("div",{className:"settings-card",children:[i.englishOnly?o.jsxs("div",{className:"form-row",children:[o.jsx("p",{className:"form-label",children:"Language"}),o.jsx("p",{className:"form-hint",children:"English, because “Everything in English” is on."}),o.jsx("button",{type:"button",className:"plain-button !px-0",onClick:()=>s({englishOnly:!1}),children:"Turn that off"})]}):o.jsx(Ia,{label:"Language",children:o.jsx(ge,{options:x4[n],value:g.language,onChange:j=>h(n,{language:j}),labels:G0})}),n==="hijri"&&o.jsxs(o.Fragment,{children:[o.jsx(Ia,{label:"A month begins",hint:i.hijriRule==="local"?`When the new moon can be seen by eye from ${i.userLocation.name}`:"By the printed Saudi calendar",children:o.jsx(ge,{options:["local","umalqura"],value:i.hijriRule,onChange:j=>s({hijriRule:j}),labels:{local:"Local moon",umalqura:"Umm al-Qura"}})}),o.jsx(Ia,{label:"Move the dates",hint:"If your area announced a different day",children:o.jsx(Af,{label:"Move the dates",value:i.hijriAdjustment,min:-3,max:3,text:A(i.hijriAdjustment),onChange:j=>s({hijriAdjustment:j})})})]}),n==="panchang"&&o.jsxs(o.Fragment,{children:[o.jsx(Ia,{label:"A month ends at",hint:i.monthSystem==="purnimanta"?"Purnimanta, used in the north":"Amanta, used in the south and west",children:o.jsx(ge,{options:["purnimanta","amanta"],value:i.monthSystem,onChange:j=>s({monthSystem:j}),labels:{purnimanta:"Full moon",amanta:"New moon"}})}),o.jsx(Ia,{label:"Move the lunar day",hint:"If your printed panchang differs",children:o.jsx(Af,{label:"Move the lunar day",value:i.panchangAdjustment,min:-2,max:2,text:A(i.panchangAdjustment),onChange:j=>s({panchangAdjustment:j})})})]}),o.jsx(Ia,{label:"Month title",children:o.jsx(ge,{label:"Month title",options:N4.filter(j=>j!=="short"||n==="gregorian"),value:n!=="gregorian"&&g.headerFormat==="short"?"full":g.headerFormat,onChange:j=>h(n,{headerFormat:j}),labels:C4[n]})})]}),o.jsxs("div",{className:"settings-card",children:[o.jsx(Ia,{label:"Colour of its dates",hint:"When this is the main calendar. Colours for weekdays come first.",children:o.jsx(Oh,{label:"Colour of its dates",value:g.textColor,onChange:j=>h(n,{textColor:j}),plain:"Follow the theme",shown:j=>rn(j,i.theme)})}),!r&&o.jsxs(o.Fragment,{children:[o.jsx(Ia,{label:"Size of the dates",hint:"When this is the main calendar",children:o.jsx(mh,{label:"Size of the dates",value:g.fontSize,onChange:j=>h(n,{fontSize:j}),min:16,max:64})}),o.jsx(Ia,{label:"Weight",children:o.jsx(ge,{options:Sh,value:g.fontWeight,onChange:j=>h(n,{fontWeight:j}),labels:wh})})]})]})]})}function E4(){const{settings:n,updateLocation:r}=pe(),[i,s]=B.useState(""),h=i.trim().length>=2?[A3(i)??[],v3(i)].flat():[],{name:d,latitude:f,longitude:g}=n.userLocation;return o.jsxs("div",{className:"settings-card",children:[o.jsx("p",{className:"form-label",children:d}),o.jsxs("p",{className:"form-hint",children:[j3(f,g),". Sun, moon, Hijri and Panchang are all worked out for here."]}),o.jsx("input",{className:"field mt-3",type:"search",value:i,onChange:m=>s(m.target.value),placeholder:"Find your city or town","aria-label":"Find your city or town"}),i.trim().length>=2&&h.length===0&&o.jsx("p",{className:"form-hint mt-3",children:"No place by that name. Try the nearest town, or type its latitude and longitude, such as 15.49, 73.83."}),h.length>0&&o.jsx("div",{className:"settings-list mt-3",children:h.map(m=>o.jsxs("button",{type:"button",onClick:()=>{r({name:m.name,latitude:m.latitude,longitude:m.longitude,timezone:m.timezone,timezoneOffset:m.timezoneOffset}),s("")},children:[o.jsx("span",{className:"flex-1",children:m.name}),o.jsx("small",{children:m.country})]},m.id))}),d!==di.name&&!i&&o.jsx("button",{type:"button",className:"plain-button !px-0",onClick:()=>r(di),children:"Back to New Delhi"}),o.jsx("p",{className:"form-hint mt-3",children:"2,500 Indian towns and the main cities of every country, all kept in the app. Indian places from GeoNames, CC BY 4.0."})]})}function K4(){const{settings:{pictureHeader:n},updatePictureHeader:r}=pe(),i=B.useRef(null),[s,h]=B.useState(""),d=f=>{const g=f.target.files?.[0];if(f.target.value="",!g)return;const m=new FileReader;m.onloadend=()=>h(m.result),m.readAsDataURL(g)};return o.jsxs("div",{className:"settings-card",children:[o.jsx(ct,{checked:n.enabled,onChange:f=>r({enabled:f}),label:"Show a picture"}),n.enabled&&o.jsxs(o.Fragment,{children:[o.jsxs(Ia,{label:"Picture",children:[o.jsxs("div",{className:"flex gap-2",children:[o.jsx("button",{type:"button",className:"main-button",onClick:()=>i.current?.click(),children:n.imageData?"Change":"Choose"}),n.imageData&&o.jsx("button",{type:"button",className:"plain-button",onClick:()=>r({imageData:"",enabled:!1}),children:"Remove"})]}),o.jsx("input",{ref:i,type:"file",accept:"image/*",onChange:d,className:"hidden"})]}),o.jsx(Ia,{label:"Height",children:o.jsx(ge,{options:["small","medium","large","xlarge"],value:n.height,onChange:f=>r({height:f}),labels:{small:"Small",medium:"Medium",large:"Large",xlarge:"Extra large"}})})]}),o.jsx(x0,{isOpen:s!=="",imageSource:s,aspectRatio:16/9,onCancel:()=>h(""),onComplete:f=>{r({imageData:f,enabled:!0}),h("")}})]})}const kh=49,Wf=64,P4=34,U4=108;function R4(n,r,i){const s=i?1/0:Wf+22,h=Math.round(Math.min(U4,Math.max(P4,n-Wf*r)));return{arc:h,week:Math.max(kh,Math.min(s,Math.floor((n-h)/r)))}}function O4(){const{settings:n,setMain:r,setBeside:i}=pe(),s=xr.filter(h=>n.quickCalendars.includes(h));return s.length?o.jsx("div",{style:{"--of":s.length},className:"calendar-switch no-print",role:"group","aria-label":"Calendars",children:s.map(h=>{const d=h===n.primaryCalendar,f=n.enabledCalendars.includes(h),g=ml[h];return o.jsxs("div",{className:`${h} ${d?"main":f?"on":""}`,children:[o.jsxs("button",{type:"button","aria-pressed":d,"aria-label":d?`${g} is the main calendar`:`Make ${g} the main calendar`,onClick:()=>r(h),children:[o.jsx("b",{children:g}),o.jsx("small",{children:d?"Main":f?"Alongside":"Hidden"})]}),!d&&o.jsx("button",{type:"button",role:"checkbox","aria-checked":f,"aria-label":`Show ${g} alongside`,onClick:()=>i(h,!f),children:o.jsx("i",{children:f&&o.jsx(Ra,{name:"tick",size:14})})})]},h)})}):null}function G4({date:n,onClose:r,onOpen:i,onAdd:s,onEdit:h}){const{settings:d}=pe(),{events:f}=Fe(),g=d.userLocation,m=d.primaryCalendar,p=[m,...d.enabledCalendars.filter(S=>S!==m)],v=B.useMemo(()=>Ze(n,f,d),[n,f,d]),{sun:A,moon:j,moonTimes:M}=B.useMemo(()=>{const S=pi(n,g);return{sun:S,moonTimes:Cr(S.start,g),moon:Tr(S.sunset??S.start+18*36e5)}},[n,g]),N=Dt(v,p,d),E=n.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"}),C=B.useRef(null);return B.useEffect(()=>{const S=document.activeElement;C.current?.focus();const L=k=>{k.key==="Escape"&&r()};return window.addEventListener("keydown",L),()=>{window.removeEventListener("keydown",L),S?.focus?.({preventScroll:!0})}},[r]),o.jsx("div",{className:"modal-overlay day-card-overlay",onClick:r,children:o.jsxs("div",{ref:C,className:"day-card",role:"dialog","aria-modal":"true","aria-label":E,tabIndex:-1,onClick:S=>S.stopPropagation(),children:[o.jsxs("header",{className:"day-card-sky",children:[o.jsx("button",{type:"button",onClick:r,"aria-label":"Close",children:o.jsx(Ra,{name:"close",size:20})}),o.jsx("span",{className:"day-card-moon",children:o.jsx(bt,{phase:j.phase,angle:j.angle,style:d.moonIconStyle==="emoji"?"emoji":"realistic",size:76,south:g.latitude<0})}),o.jsx("h3",{children:n.toLocaleDateString("en-US",{weekday:"long"})}),o.jsx("p",{className:"day-card-dates",children:p.map(S=>{const{language:L}=d[`${S}Settings`];return o.jsxs("span",{className:L,children:[Xe(v,S,L)," ",At(v,S,L)]},S)})}),o.jsxs("small",{children:[j.name,", ",j.illumination,"% lit"]})]}),o.jsxs("div",{className:"day-card-body",children:[o.jsx(j0,{sun:A,moon:j,moonTimes:M,settings:d}),(v.events.length>0||N.length>0)&&o.jsxs("ul",{className:"day-card-list",children:[v.events.map(S=>o.jsx("li",{children:o.jsxs("button",{type:"button",onClick:()=>h(S),style:{"--own":S.holiday?"var(--holiday)":S.color||"var(--gold-primary)"},children:[o.jsx("i",{}),o.jsxs("b",{children:[S.emoji&&`${S.emoji} `,S.title]}),S.time&&o.jsx("span",{children:Et(S.time)}),S.alerts&&o.jsx(Ra,{name:"bell",size:16}),S.holiday&&o.jsx("small",{children:"Holiday"}),o.jsx(Ra,{name:"next",size:16})]})},S.id)),N.map(S=>o.jsxs("li",{style:{"--own":`var(--${S.calendar})`},children:[o.jsx("i",{}),o.jsx("b",{children:S.name})]},S.name))]}),o.jsxs("div",{className:"day-card-do",children:[o.jsxs("button",{type:"button",className:"main-button",onClick:s,children:[o.jsx(Ra,{name:"add",size:18}),"Add event"]}),o.jsx("button",{type:"button",className:"day-card-full",onClick:i,children:"Full day"})]})]})]})})}const H4=new Set(["new","first-quarter","full","last-quarter"]);function L4({today:n,date:r,days:i,calendars:s,onOpen:h,onPick:d,onEdit:f}){const{settings:g,updateSettings:m}=pe(),{events:p}=Fe(),v=g.userLocation,A=B.useMemo(()=>Ze(r,p,g),[r,p,g]),j=B.useMemo(()=>{const k=pi(r,v);return Tr(k.sunset??k.start+18*36e5)},[r,v]),{hijri:M,panchang:N}=A,E=s.includes("hijri")?Rh(A,g):null,C=Dt(A,s,g),S=B.useMemo(()=>i.filter(k=>k.isCurrentMonth&&be(k.date)!==be(r)).flatMap(k=>[...Dt(k,[g.primaryCalendar],g).map(F=>({date:k.date,name:F.name,mark:F.calendar,color:void 0})),...k.events.map(F=>({date:k.date,name:F.title,mark:"event",color:F.color||"var(--gold-primary)"}))]),[i,r,g]),L=B.useMemo(()=>i.filter(k=>k.isCurrentMonth).map(k=>({date:k.date,moon:Qn(k.date,v)})).filter(k=>H4.has(k.moon.phase)),[i,v]);return o.jsxs("section",{className:"glance","aria-label":"Chosen day",children:[o.jsx(ge,{options:["day","trackers"],value:g.glance,onChange:k=>m({glance:k}),labels:{day:"Day",trackers:"My trackers"}}),g.glance==="trackers"?o.jsx(E0,{today:n}):o.jsxs(o.Fragment,{children:[o.jsxs("button",{className:"glance-day",onClick:h,children:[o.jsx(bt,{phase:j.phase,angle:j.angle,style:g.moonIconStyle,size:44,south:v.latitude<0}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsxs("strong",{children:[r.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"short"}),A.isToday&&o.jsx("span",{className:"today-pill",children:"Today"})]}),s.includes("hijri")&&o.jsxs("span",{className:"also hijri",children:[M.day," ",M.monthName," ",M.year]}),s.includes("panchang")&&o.jsxs("span",{className:"also panchang",children:[N.masa.isAdhik&&"Adhik ",N.masa.name," ",N.tithi.paksha==="shukla"?"Shukla":"Krishna"," ",N.tithi.name]}),o.jsxs("small",{children:[j.name,", ",j.illumination,"% lit"]})]}),o.jsxs("span",{className:"glance-more",children:["Full day ",o.jsx(Ra,{name:"next",size:16})]})]}),E&&o.jsx("p",{className:`sighting ${E.band}`,children:hu[E.band].long}),C.length+A.events.length>0&&o.jsxs("div",{className:"glance-list",children:[C.map(k=>o.jsx("span",{className:`key-day big ${k.calendar}`,children:k.name},k.name)),A.events.map(k=>o.jsxs("button",{onClick:()=>f(k),className:`glance-event ${k.holiday?"holiday":""}`,style:{"--own":k.color||"var(--gold-primary)"},children:[k.emoji," ",k.title,k.time&&`, ${Et(k.time)}`]},k.id))]}),o.jsx("div",{className:"glance-moons",children:L.map(k=>o.jsxs("button",{onClick:()=>d(k.date),children:[o.jsx(bt,{phase:k.moon.phase,angle:k.moon.angle,style:g.moonIconStyle,size:26,south:v.latitude<0}),o.jsx("span",{children:k.moon.name}),o.jsx("small",{children:k.date.toLocaleDateString("en-US",{day:"numeric",month:"short"})})]},be(k.date)))}),S.length>0&&o.jsxs("div",{className:"glance-ahead",children:[o.jsx("h4",{children:"Also this month"}),S.map(k=>o.jsxs("button",{onClick:()=>d(k.date),children:[o.jsx("i",{className:k.mark,style:{background:k.color}}),o.jsx("span",{className:"flex-1 truncate",children:k.name}),o.jsx("small",{children:k.date.toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short"})})]},`${be(k.date)}-${k.name}`))]})]})]})}const Zf={month:"Month",day:"Day",events:"Events",settings:"Settings"};function Q4(){const{settings:n,updateSettings:r}=pe(),i=A0(),{days:s,basis:h,first:d,last:f,go:g,jump:m,hasToday:p,today:v}=i,[A,j]=B.useState("month"),[M,N]=B.useState(null),[E,C]=B.useState(v),[S,L]=B.useState(!1),[k,F]=B.useState(null),[z,G]=B.useState(0),[V,X]=B.useState(null),I=n.primaryCalendar,la=n[`${I}Settings`],O=n.enabledCalendars.filter(_=>_!==I),ea=Ln({first:d,last:f},I,la.language,la.headerFormat,h),ba=s.filter(_=>_.isCurrentMonth),ja=ba.find(_=>ra(_.date)===ra(E))??ba.find(_=>_.isToday)??ba[0],ca=s.indexOf(ja),R=Math.floor(ca/7),$=ca%7,ia=Array.from({length:s.length/7},(_,ga)=>s.slice(ga*7,ga*7+7)),ha=n.monthView==="week",fa=ia.map(_=>O.flatMap(ga=>_.flatMap((ka,ie)=>yi(ka,ga,n)?[{calendar:ga,column:ie,name:At(ka,ga,n[`${ga}Settings`].language)}]:[]))),x=fa.map(_=>_.length>1&&Math.abs(_[0].column-_[1].column)<3?2:Math.min(1,_.length)),Q=fa.map(_=>zg(_.map(ga=>ga.column))),aa=x.map((_,ga)=>_*17+Q[ga].above),ta=aa.map((_,ga)=>_+Q[ga].below),ma=ta.slice(0,R).reduce((_,ga)=>_+ga,0)+aa[R],ua=!ha&&n.cellShape==="tall",xa=B.useRef(null),[ya,Ma]=B.useState({week:66,arc:60}),[ne,Ge]=B.useState(!1),He=ta.reduce((_,ga)=>_+ga,0);B.useLayoutEffect(()=>{const _=xa.current;if(!_)return;const ga=()=>{const ie=Jn=>_.querySelector(Jn)?.offsetHeight??0,Be=ie("header")-ie(".sky-arc")+ie(".track-names")+(ne&&!ua?0:ie(".planned")+8)+He+10;Ge(_.clientHeight<413+55*ia.length);const Ai=R4(_.clientHeight-Be,ia.length,ua);Ma(Jn=>Jn.week===Ai.week&&Jn.arc===Ai.arc?Jn:Ai)};ga();const ka=new ResizeObserver(ga);return[_,..._.querySelectorAll("header, .planned")].forEach(ie=>ka.observe(ie)),()=>ka.disconnect()},[ua,ne,He,ia.length]);const Z=ua&&ya.week>=58+21*O.length+(I==="panchang"?16:0)?"tall":"square",oa=B.useCallback(_=>{C(_),(ra(_)<ra(d)||ra(_)>ra(f))&&m(_)},[d,f,m]),La=_=>{oa(_),j("day")};z0(La);const W=()=>{oa(new Date),G(_=>_+1)},va=_=>ha?oa(Aa(ja.date,7*_)):g(_),Ca=B.useRef(0);B.useEffect(()=>{Ca.current=ra(ja.date)},[ja]);const Ta=B.useCallback(_=>{ua||ra(_)===Ca.current?(oa(_),j("day")):oa(_)},[oa,ua]),Ka=B.useCallback(_=>{K6(),F(_)},[]),Wa=B.useCallback(()=>F(null),[]),{events:Kt}=Fe(),Te=B.useMemo(()=>l6(Kt,v,n),[Kt,v,n]),le=[...ja.events.map(_=>({when:_.time?Et(_.time):_.holiday?"Holiday":"All day",name:`${_.emoji?`${_.emoji} `:""}${_.title}`,color:_.holiday?"var(--holiday)":_.color||"var(--gold-primary)"})),...Dt(ja,[I,...O],n).map(_=>({when:"",name:_.name,color:`var(--${_.calendar})`}))],Yn=B.useRef(null),vi=_=>({onTouchStart:ga=>{Yn.current={x:ga.touches[0].clientX,y:ga.touches[0].clientY}},onTouchEnd:ga=>{if(!Yn.current)return;const ka=ga.changedTouches[0].clientX-Yn.current.x,ie=ga.changedTouches[0].clientY-Yn.current.y;Yn.current=null,Math.abs(ka)>56&&Math.abs(ka)>Math.abs(ie)*1.8&&_(ka<0?1:-1)}});B.useEffect(()=>{const _=window;return _.__closeTopLayer=()=>{const ga=document.querySelector("[data-back]");if(V)X(null);else if(k)F(null);else if(S)L(!1);else if(ga)ga.click();else if(A==="settings"&&M)N(null);else if(A!=="month")j("month");else return!1;return!0},()=>{delete _.__closeTopLayer}},[V,k,S,M,A]);const[yl,vl]=B.useState(!1),Br=B.useRef(null),Al=B.useCallback(_=>{if(!_)return;const ga=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--status-bar"))||0,ka=_.querySelector(".sky-air");vl(_.scrollTop>(ka?ka.clientHeight-ga:4))},[]);B.useEffect(()=>{const _=requestAnimationFrame(()=>Al(Br.current?.querySelector(A==="month"?".month-page":".phone-page")));return()=>cancelAnimationFrame(_)},[Al,A,M]),B.useEffect(()=>k0(n.theme==="light"&&(yl||A!=="month"&&A!=="day")),[A,n.theme,yl]);const wu=ra(E)===ra(v);return o.jsxs("div",{className:"phone-app",children:[o.jsxs("div",{ref:Br,className:"phone-stage",onScrollCapture:_=>{const ga=_.target;ga.matches(".month-page, .phone-page")&&Al(ga)},children:[o.jsx("div",{className:`under-clock ${yl?"on":""}`,"aria-hidden":"true"}),o.jsxs("div",{ref:xa,className:`month-page ${ua?"roomy":""} ${ne&&!ha?"tight":""}`,inert:A!=="month",children:[o.jsxs("header",{children:[o.jsx(bh,{date:ja.date,settings:n,arc:ha?96:ya.arc,corner:o.jsx(wr,{})},z),o.jsx(O4,{}),o.jsxs("div",{className:"page-tools",children:[o.jsx("div",{className:`view-switch ${ha?"":"second"}`,role:"radiogroup","aria-label":"Show",children:["week","month"].map(_=>o.jsx("button",{type:"button",role:"radio","aria-checked":n.monthView===_,onClick:()=>{C(ja.date),r({monthView:_})},children:_==="week"?"Week":"Month"},_))}),o.jsx(Xf,{of:ha?"week":"month",here:p&&ja.isToday,onStep:va,onToday:W})]}),o.jsxs("button",{type:"button",onClick:()=>L(!0),className:`month-title ${la.language}`,"aria-label":`${ea.months} ${ea.year}, choose a month`,children:[ea.months," ",ea.year,o.jsx(Ra,{name:"open",size:18})]}),O.length>0&&o.jsx("p",{className:"month-spans",children:O.map(_=>{const ga=n[`${_}Settings`],ka=Ln({first:d,last:f},_,ga.language,ga.headerFormat,h);return o.jsxs("span",{className:`${_} ${ga.language}`,children:[ka.months," ",ka.year]},_)})})]}),o.jsxs("main",{className:"track",style:{"--fit":`${ya.week}px`},...vi(va),children:[o.jsx("div",{className:"track-names",children:y0(n.firstDayOfWeek).map(_=>o.jsx("span",{children:pu.english.short[_]},_))}),o.jsxs("div",{className:`track-days ${ha?"week":Z} ${ha||ya.week>=kh+21?"":ya.week<kh+8?"snug least":"snug"}`,children:[o.jsx("i",{className:"puck","aria-hidden":!0,style:{transform:`translate(${$*100}%, calc(${ha?0:R*100}% + ${ha?aa[R]:ma}px))`}}),o.jsxs("div",{className:`track-weeks ${i.direction>0?"from-right":"from-left"}`,children:[o.jsx(m0,{days:s,others:O,basis:h,firsts:Y4,roomy:!0}),ia.map((_,ga)=>o.jsxs("div",{style:{"--head":`${aa[ga]}px`,"--foot":`${Q[ga].below}px`},className:`track-week ${ha&&ga!==R?"folded":""}`,inert:ha&&ga!==R,children:[fa[ga].map((ka,ie)=>o.jsx("span",{className:`opening ${ka.calendar} ${n[`${ka.calendar}Settings`].language} ${ka.column>3?"left":""}`,style:{"--at":ka.column,top:x[ga]===2?ie*17:0},children:ka.name},ka.calendar+ka.column)),_.map(ka=>o.jsx(_4,{day:ka,settings:n,others:O,onSelect:Ta,onHold:Ka,chosen:ka===ja},be(ka.date)))]},be(_[0].date)))]},d.getTime())]})]}),o.jsxs("div",{className:"planned",children:[le.length>0||!Te?o.jsxs("button",{type:"button",className:`planned-text ${le.length?"":"none"}`,style:{"--own":le[0]?.color},onClick:()=>La(ja.date),children:[o.jsx("b",{children:le[0]?.name??"Nothing planned"}),o.jsx("small",{children:[ja.isToday?"Today":ja.date.toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short"}),le[0]?.when,le.length>1&&`${le.length-1} more`].filter(Boolean).join(", ")})]}):o.jsxs("button",{type:"button",className:"planned-text",style:{"--own":Te.event.holiday?"var(--holiday)":Te.event.color||"var(--gold-primary)"},onClick:()=>oa(Te.date),children:[o.jsxs("b",{children:[Te.event.emoji," ",Te.event.title]}),o.jsx("small",{children:`${r6(Te.days)}${Te.event.time?` at ${Et(Te.event.time)}`:""}, ${Te.date.toLocaleDateString("en-US",{weekday:"short",day:"numeric",month:"short"})}`})]}),o.jsxs("button",{type:"button",className:"planned-add","aria-label":`Add an event on ${ja.date.toLocaleDateString("en-US",{day:"numeric",month:"long"})}`,onClick:()=>{C(ja.date),X("new")},children:[o.jsx(Ra,{name:"add",size:18}),"Add event"]})]}),o.jsx(L4,{date:ja.date,days:s,calendars:n.enabledCalendars,today:v,onOpen:()=>La(ja.date),onPick:oa,onEdit:X})]}),A!=="month"&&o.jsxs("div",{className:"phone-page",children:[A==="day"&&o.jsxs("div",{...vi(_=>oa(Aa(E,_))),className:"day-page min-h-full",children:[o.jsx(bh,{date:E,settings:n,legend:!1,corner:o.jsx(wr,{})},z),o.jsxs("div",{className:"page-tools",children:[o.jsxs("button",{type:"button",className:"place-button",onClick:()=>{N("place"),j("settings")},children:[o.jsx(Ra,{name:"place",size:18}),o.jsx("span",{children:n.userLocation.name})]}),o.jsx(Xf,{of:"day",here:wu,onStep:_=>oa(Aa(E,_)),onToday:W})]}),o.jsx(S0,{date:E,onAddEvent:()=>X("new"),onEditEvent:X})]}),A==="events"&&o.jsx(K0,{phone:!0,today:v,onDay:La,onAdd:()=>X("new"),onEdit:X,onHolidays:()=>{N("holidays"),j("settings")}}),A==="settings"&&o.jsx(H0,{phone:!0,page:M,onPage:N})]},A==="settings"?`settings-${M}`:A)]}),o.jsx("nav",{className:"tab-bar","aria-label":"Main",children:Object.keys(Zf).map(_=>o.jsxs("button",{type:"button","aria-current":A===_?"page":void 0,onClick:()=>{N(null),_==="day"&&A==="month"&&C(ja.date),j(_)},children:[o.jsx("span",{children:o.jsx(Ra,{name:_})}),Zf[_]]},_))}),k&&o.jsx(G4,{date:k,onClose:Wa,onOpen:()=>{F(null),La(k)},onAdd:()=>{F(null),C(k),X("new")},onEdit:_=>{F(null),C(k),X(_)}}),S&&o.jsx(p0,{settings:n,basis:h,span:{first:d,last:f},onPick:m,onClose:()=>L(!1)}),o.jsx(D0,{isOpen:V!==null,onClose:()=>X(null),selectedDate:E,editEvent:V==="new"?null:V})]})}function Xf({of:n,here:r,onStep:i,onToday:s}){return o.jsxs("div",{className:"stepper",children:[o.jsx("button",{type:"button",onClick:()=>i(-1),"aria-label":`Previous ${n}`,children:o.jsx(Ra,{name:"back",size:18})}),o.jsx("button",{type:"button",onClick:s,className:r?"here":"",children:"Today"}),o.jsx("button",{type:"button",onClick:()=>i(1),"aria-label":`Next ${n}`,children:o.jsx(Ra,{name:"next",size:18})})]})}const Y4=n=>[...n.querySelectorAll(".track-week")],J4=new Set(["new","first-quarter","full","last-quarter"]),q4=(n,r)=>r==="hindi"?n==="shukla"?"शु":"कृ":n==="shukla"?"S":"K";function V4(n,r){const i=B.useRef(null),s=B.useRef(!1),h=()=>{i.current&&clearTimeout(i.current.timer),i.current=null},d=()=>{h(),s.current||(s.current=!0,r())};return B.useEffect(()=>h,[]),{onPointerDown:f=>{h(),s.current=!1,f.button===0&&(i.current={x:f.clientX,y:f.clientY,timer:window.setTimeout(d,420)})},onPointerMove:f=>{i.current&&Math.hypot(f.clientX-i.current.x,f.clientY-i.current.y)>10&&h()},onPointerUp:h,onPointerCancel:h,onPointerLeave:h,onContextMenu:f=>{f.preventDefault(),d()},onClick:()=>{h(),s.current?s.current=!1:n()}}}const _4=B.memo(function({day:r,settings:i,others:s,onSelect:h,onHold:d,chosen:f}){const g=i.primaryCalendar,m=i[`${g}Settings`],p=i.userLocation,v=Qn(r.date,p),A=V4(()=>h(r.date),()=>d(r.date)),j=Dt(r,[g,...s],i),N=r.events.filter(S=>S.holiday).length?"var(--holiday)":rn(Gh(r.dayOfWeek,i.weekdayColors)||m.textColor,i.theme)||void 0,E=r.events.slice(0,3),C=r.events.find(S=>S.emoji||S.imageUrl);return o.jsxs("button",{...A,"aria-current":r.isToday?"date":void 0,"aria-label":[r.date.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long"}),...r.events.map(S=>S.time?`${S.title}, ${Et(S.time)}`:S.title),...j.map(S=>S.name)].join(", "),className:`phone-day ${f?"chosen":""} ${r.isToday?"today":""} ${r.isCurrentMonth?"":"other-month"} ${E.length?"marked":""}`,style:E.length?{"--own":E[0].holiday?"var(--holiday)":E[0].color||"var(--gold-primary)"}:void 0,children:[E.length>0&&o.jsx("span",{className:"phone-bars","aria-hidden":!0,children:E.map(S=>o.jsx("i",{style:{background:S.holiday?"var(--holiday)":S.color||"var(--gold-primary)"}},S.id))}),C&&o.jsx("span",{className:"phone-icon","aria-hidden":!0,children:C.emoji??o.jsx("img",{src:C.imageUrl,alt:""})}),o.jsx("span",{className:`phone-moon ${J4.has(v.phase)?"main":""}`,children:o.jsx(bt,{phase:v.phase,angle:v.angle,style:i.moonIconStyle,size:18,south:p.latitude<0})}),o.jsx("span",{className:`phone-main ${m.language}`,style:{color:N},children:Xe(r,g,m.language)}),g==="panchang"&&o.jsx("span",{className:"phone-half",children:nn(r.panchang.tithi.paksha,m.language)}),o.jsx("span",{className:"phone-others",children:s.map(S=>{const L=i[`${S}Settings`],k=yi(r,S,i);return o.jsxs("span",{className:`phone-other ${S} ${L.language} ${k?"opens":""}`,children:[Xe(r,S,L.language),S==="panchang"&&o.jsxs("small",{children:[" ",q4(r.panchang.tithi.paksha,L.language)]})]},S)})}),o.jsx("span",{className:"phone-dots",children:j.map(S=>o.jsx("i",{className:S.calendar},S.name))})]})}),rh={day:"Day",events:"Events",settings:"Settings"};function W4(){const{settings:n,toggleTheme:r}=pe(),i=v0(),[s,h]=B.useState("day"),[d,f]=B.useState(null),[g,m]=B.useState(i),[p,v]=B.useState(null);B.useEffect(()=>k0(n.theme==="light"),[n.theme]),z0(j=>{m(j),h("day")});const A=j=>{m(new Date(j)),h("day")};return o.jsxs("div",{className:"h-screen flex flex-col relative z-10",children:[o.jsxs("header",{className:"top-bar no-print",children:[o.jsx("h1",{children:"Celestial Calendar"}),o.jsx("nav",{"aria-label":"Panels",children:Object.keys(rh).map(j=>o.jsxs("button",{type:"button","aria-pressed":s===j,onClick:()=>{f(null),h(s===j&&!(j==="settings"&&d)?null:j)},children:[o.jsx(Ra,{name:j,size:18}),rh[j]]},j))}),o.jsx("button",{type:"button",className:"round",onClick:r,"aria-label":n.theme==="dark"?"Use the light theme":"Use the dark theme",children:o.jsx(Ra,{name:n.theme==="dark"?"light":"dark",size:20})})]}),o.jsxs("main",{className:"flex flex-1 min-h-0",children:[s&&o.jsxs("aside",{className:"side-panel no-print","aria-label":rh[s],children:[s==="day"&&o.jsx(S0,{date:g,onAddEvent:()=>v("new"),onEditEvent:v}),s==="events"&&o.jsx(K0,{today:i,onDay:A,onAdd:()=>v("new"),onEdit:v,onHolidays:()=>{h("settings"),f("holidays")}}),s==="settings"&&o.jsx(H0,{page:d,onPage:f})]}),o.jsxs("div",{className:"flex-1 min-w-0 overflow-y-auto p-5",children:[o.jsx("div",{className:"max-w-6xl mx-auto no-print wide-sky",children:o.jsx(bh,{date:g,settings:n,short:!0,legend:s!=="day"})}),o.jsx("div",{className:"max-w-6xl mx-auto",children:o.jsx(Fg,{onDaySelect:A,selectedDate:g,onCalendars:()=>{h("settings"),f(null)}})})]})]}),o.jsx(D0,{isOpen:p!==null,onClose:()=>v(null),selectedDate:g,editEvent:p==="new"?null:p})]})}function Z4(){const n="(max-width: 1023px)",[r,i]=B.useState(()=>window.matchMedia(n).matches);return B.useEffect(()=>{const s=window.matchMedia(n),h=d=>i(d.matches);return s.addEventListener("change",h),()=>s.removeEventListener("change",h)},[]),r}function X4(){return _6(),Z4()?o.jsx(Q4,{}):o.jsx(W4,{})}function F4(){return o.jsx(N3,{children:o.jsx(T3,{children:o.jsx(X4,{})})})}h3.createRoot(document.getElementById("root")).render(o.jsx(B.StrictMode,{children:o.jsx(F4,{})}));
