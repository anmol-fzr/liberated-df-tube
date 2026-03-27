import {
  T as sh,
  B as ei,
  a as ah,
  d as ch,
  v as fh,
  c as dh,
} from "./premium-2b3cb6cf.js";
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const l of document.querySelectorAll('link[rel="modulepreload"]')) i(l);
  new MutationObserver((l) => {
    for (const s of l)
      if (s.type === "childList")
        for (const p of s.addedNodes)
          p.tagName === "LINK" && p.rel === "modulepreload" && i(p);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(l) {
    const s = {};
    return (
      l.integrity && (s.integrity = l.integrity),
      l.referrerPolicy && (s.referrerPolicy = l.referrerPolicy),
      l.crossOrigin === "use-credentials"
        ? (s.credentials = "include")
        : l.crossOrigin === "anonymous"
          ? (s.credentials = "omit")
          : (s.credentials = "same-origin"),
      s
    );
  }
  function i(l) {
    if (l.ep) return;
    l.ep = !0;
    const s = n(l);
    fetch(l.href, s);
  }
})();
var ph =
  typeof globalThis < "u"
    ? globalThis
    : typeof window < "u"
      ? window
      : typeof global < "u"
        ? global
        : typeof self < "u"
          ? self
          : {};
function Yc(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var Kc = { exports: {} },
  ae = {}; /**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Hi = Symbol.for("react.element"),
  hh = Symbol.for("react.portal"),
  gh = Symbol.for("react.fragment"),
  vh = Symbol.for("react.strict_mode"),
  yh = Symbol.for("react.profiler"),
  mh = Symbol.for("react.provider"),
  wh = Symbol.for("react.context"),
  Sh = Symbol.for("react.forward_ref"),
  xh = Symbol.for("react.suspense"),
  kh = Symbol.for("react.memo"),
  Ch = Symbol.for("react.lazy"),
  Fa = Symbol.iterator;
function Eh(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Fa && e[Fa]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var Gc = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  Zc = Object.assign,
  Jc = {};
function Fr(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = Jc),
    (this.updater = n || Gc);
}
Fr.prototype.isReactComponent = {};
Fr.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
Fr.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function bc() {}
bc.prototype = Fr.prototype;
function us(e, t, n) {
  (this.props = e),
    (this.context = t),
    (this.refs = Jc),
    (this.updater = n || Gc);
}
var ss = (us.prototype = new bc());
ss.constructor = us;
Zc(ss, Fr.prototype);
ss.isPureReactComponent = !0;
var Ha = Array.isArray,
  ef = Object.prototype.hasOwnProperty,
  as = { current: null },
  tf = { key: !0, ref: !0, __self: !0, __source: !0 };
function nf(e, t, n) {
  var i,
    l = {},
    s = null,
    p = null;
  if (t != null)
    for (i in (t.ref !== void 0 && (p = t.ref),
    t.key !== void 0 && (s = "" + t.key),
    t))
      ef.call(t, i) && !tf.hasOwnProperty(i) && (l[i] = t[i]);
  var g = arguments.length - 2;
  if (g === 1) l.children = n;
  else if (1 < g) {
    for (var y = Array(g), E = 0; E < g; E++) y[E] = arguments[E + 2];
    l.children = y;
  }
  if (e && e.defaultProps)
    for (i in ((g = e.defaultProps), g)) l[i] === void 0 && (l[i] = g[i]);
  return {
    $$typeof: Hi,
    type: e,
    key: s,
    ref: p,
    props: l,
    _owner: as.current,
  };
}
function Th(e, t) {
  return {
    $$typeof: Hi,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function cs(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Hi;
}
function Nh(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var $a = /\/+/g;
function Bl(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? Nh("" + e.key)
    : t.toString(36);
}
function xo(e, t, n, i, l) {
  var s = typeof e;
  (s === "undefined" || s === "boolean") && (e = null);
  var p = !1;
  if (e === null) p = !0;
  else
    switch (s) {
      case "string":
      case "number":
        p = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case Hi:
          case hh:
            p = !0;
        }
    }
  if (p)
    return (
      (p = e),
      (l = l(p)),
      (e = i === "" ? "." + Bl(p, 0) : i),
      Ha(l)
        ? ((n = ""),
          e != null && (n = e.replace($a, "$&/") + "/"),
          xo(l, t, n, "", function (E) {
            return E;
          }))
        : l != null &&
          (cs(l) &&
            (l = Th(
              l,
              n +
                (!l.key || (p && p.key === l.key)
                  ? ""
                  : ("" + l.key).replace($a, "$&/") + "/") +
                e,
            )),
          t.push(l)),
      1
    );
  if (((p = 0), (i = i === "" ? "." : i + ":"), Ha(e)))
    for (var g = 0; g < e.length; g++) {
      s = e[g];
      var y = i + Bl(s, g);
      p += xo(s, t, n, y, l);
    }
  else if (((y = Eh(e)), typeof y == "function"))
    for (e = y.call(e), g = 0; !(s = e.next()).done; )
      (s = s.value), (y = i + Bl(s, g++)), (p += xo(s, t, n, y, l));
  else if (s === "object")
    throw (
      ((t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead.",
      ))
    );
  return p;
}
function to(e, t, n) {
  if (e == null) return e;
  var i = [],
    l = 0;
  return (
    xo(e, i, "", "", function (s) {
      return t.call(n, s, l++);
    }),
    i
  );
}
function _h(e) {
  if (e._status === -1) {
    var t = e._result;
    (t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = n));
        },
      ),
      e._status === -1 && ((e._status = 0), (e._result = t));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var be = { current: null },
  ko = { transition: null },
  Ph = {
    ReactCurrentDispatcher: be,
    ReactCurrentBatchConfig: ko,
    ReactCurrentOwner: as,
  };
function rf() {
  throw Error("act(...) is not supported in production builds of React.");
}
ae.Children = {
  map: to,
  forEach: function (e, t, n) {
    to(
      e,
      function () {
        t.apply(this, arguments);
      },
      n,
    );
  },
  count: function (e) {
    var t = 0;
    return (
      to(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      to(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!cs(e))
      throw Error(
        "React.Children.only expected to receive a single React element child.",
      );
    return e;
  },
};
ae.Component = Fr;
ae.Fragment = gh;
ae.Profiler = yh;
ae.PureComponent = us;
ae.StrictMode = vh;
ae.Suspense = xh;
ae.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Ph;
ae.act = rf;
ae.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        ".",
    );
  var i = Zc({}, e.props),
    l = e.key,
    s = e.ref,
    p = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((s = t.ref), (p = as.current)),
      t.key !== void 0 && (l = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var g = e.type.defaultProps;
    for (y in t)
      ef.call(t, y) &&
        !tf.hasOwnProperty(y) &&
        (i[y] = t[y] === void 0 && g !== void 0 ? g[y] : t[y]);
  }
  var y = arguments.length - 2;
  if (y === 1) i.children = n;
  else if (1 < y) {
    g = Array(y);
    for (var E = 0; E < y; E++) g[E] = arguments[E + 2];
    i.children = g;
  }
  return { $$typeof: Hi, type: e.type, key: l, ref: s, props: i, _owner: p };
};
ae.createContext = function (e) {
  return (
    (e = {
      $$typeof: wh,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: mh, _context: e }),
    (e.Consumer = e)
  );
};
ae.createElement = nf;
ae.createFactory = function (e) {
  var t = nf.bind(null, e);
  return (t.type = e), t;
};
ae.createRef = function () {
  return { current: null };
};
ae.forwardRef = function (e) {
  return { $$typeof: Sh, render: e };
};
ae.isValidElement = cs;
ae.lazy = function (e) {
  return { $$typeof: Ch, _payload: { _status: -1, _result: e }, _init: _h };
};
ae.memo = function (e, t) {
  return { $$typeof: kh, type: e, compare: t === void 0 ? null : t };
};
ae.startTransition = function (e) {
  var t = ko.transition;
  ko.transition = {};
  try {
    e();
  } finally {
    ko.transition = t;
  }
};
ae.unstable_act = rf;
ae.useCallback = function (e, t) {
  return be.current.useCallback(e, t);
};
ae.useContext = function (e) {
  return be.current.useContext(e);
};
ae.useDebugValue = function () {};
ae.useDeferredValue = function (e) {
  return be.current.useDeferredValue(e);
};
ae.useEffect = function (e, t) {
  return be.current.useEffect(e, t);
};
ae.useId = function () {
  return be.current.useId();
};
ae.useImperativeHandle = function (e, t, n) {
  return be.current.useImperativeHandle(e, t, n);
};
ae.useInsertionEffect = function (e, t) {
  return be.current.useInsertionEffect(e, t);
};
ae.useLayoutEffect = function (e, t) {
  return be.current.useLayoutEffect(e, t);
};
ae.useMemo = function (e, t) {
  return be.current.useMemo(e, t);
};
ae.useReducer = function (e, t, n) {
  return be.current.useReducer(e, t, n);
};
ae.useRef = function (e) {
  return be.current.useRef(e);
};
ae.useState = function (e) {
  return be.current.useState(e);
};
ae.useSyncExternalStore = function (e, t, n) {
  return be.current.useSyncExternalStore(e, t, n);
};
ae.useTransition = function () {
  return be.current.useTransition();
};
ae.version = "18.3.1";
Kc.exports = ae;
var Ue = Kc.exports;
const Lh = Yc(Ue);
var hu = {},
  of = { exports: {} },
  vt = {},
  lf = { exports: {} },
  uf = {}; /**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function (e) {
  function t(X, ee) {
    var oe = X.length;
    X.push(ee);
    e: for (; 0 < oe; ) {
      var Ee = (oe - 1) >>> 1,
        je = X[Ee];
      if (0 < l(je, ee)) (X[Ee] = ee), (X[oe] = je), (oe = Ee);
      else break e;
    }
  }
  function n(X) {
    return X.length === 0 ? null : X[0];
  }
  function i(X) {
    if (X.length === 0) return null;
    var ee = X[0],
      oe = X.pop();
    if (oe !== ee) {
      X[0] = oe;
      e: for (var Ee = 0, je = X.length, dn = je >>> 1; Ee < dn; ) {
        var Rt = 2 * (Ee + 1) - 1,
          Br = X[Rt],
          Kt = Rt + 1,
          nr = X[Kt];
        if (0 > l(Br, oe))
          Kt < je && 0 > l(nr, Br)
            ? ((X[Ee] = nr), (X[Kt] = oe), (Ee = Kt))
            : ((X[Ee] = Br), (X[Rt] = oe), (Ee = Rt));
        else if (Kt < je && 0 > l(nr, oe))
          (X[Ee] = nr), (X[Kt] = oe), (Ee = Kt);
        else break e;
      }
    }
    return ee;
  }
  function l(X, ee) {
    var oe = X.sortIndex - ee.sortIndex;
    return oe !== 0 ? oe : X.id - ee.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var s = performance;
    e.unstable_now = function () {
      return s.now();
    };
  } else {
    var p = Date,
      g = p.now();
    e.unstable_now = function () {
      return p.now() - g;
    };
  }
  var y = [],
    E = [],
    R = 1,
    z = null,
    D = 3,
    U = !1,
    M = !1,
    A = !1,
    pe = typeof setTimeout == "function" ? setTimeout : null,
    S = typeof clearTimeout == "function" ? clearTimeout : null,
    x = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function T(X) {
    for (var ee = n(E); ee !== null; ) {
      if (ee.callback === null) i(E);
      else if (ee.startTime <= X)
        i(E), (ee.sortIndex = ee.expirationTime), t(y, ee);
      else break;
      ee = n(E);
    }
  }
  function I(X) {
    if (((A = !1), T(X), !M))
      if (n(y) !== null) (M = !0), Ur(Q);
      else {
        var ee = n(E);
        ee !== null && ft(I, ee.startTime - X);
      }
  }
  function Q(X, ee) {
    (M = !1), A && ((A = !1), S(B), (B = -1)), (U = !0);
    var oe = D;
    try {
      for (
        T(ee), z = n(y);
        z !== null && (!(z.expirationTime > ee) || (X && !Oe()));
      ) {
        var Ee = z.callback;
        if (typeof Ee == "function") {
          (z.callback = null), (D = z.priorityLevel);
          var je = Ee(z.expirationTime <= ee);
          (ee = e.unstable_now()),
            typeof je == "function" ? (z.callback = je) : z === n(y) && i(y),
            T(ee);
        } else i(y);
        z = n(y);
      }
      if (z !== null) var dn = !0;
      else {
        var Rt = n(E);
        Rt !== null && ft(I, Rt.startTime - ee), (dn = !1);
      }
      return dn;
    } finally {
      (z = null), (D = oe), (U = !1);
    }
  }
  var G = !1,
    a = null,
    B = -1,
    K = 5,
    ie = -1;
  function Oe() {
    return !(e.unstable_now() - ie < K);
  }
  function ct() {
    if (a !== null) {
      var X = e.unstable_now();
      ie = X;
      var ee = !0;
      try {
        ee = a(!0, X);
      } finally {
        ee ? fe() : ((G = !1), (a = null));
      }
    } else G = !1;
  }
  var fe;
  if (typeof x == "function")
    fe = function () {
      x(ct);
    };
  else if (typeof MessageChannel < "u") {
    var fn = new MessageChannel(),
      wl = fn.port2;
    (fn.port1.onmessage = ct),
      (fe = function () {
        wl.postMessage(null);
      });
  } else
    fe = function () {
      pe(ct, 0);
    };
  function Ur(X) {
    (a = X), G || ((G = !0), fe());
  }
  function ft(X, ee) {
    B = pe(function () {
      X(e.unstable_now());
    }, ee);
  }
  (e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (X) {
      X.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      M || U || ((M = !0), Ur(Q));
    }),
    (e.unstable_forceFrameRate = function (X) {
      0 > X || 125 < X
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (K = 0 < X ? Math.floor(1e3 / X) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return D;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(y);
    }),
    (e.unstable_next = function (X) {
      switch (D) {
        case 1:
        case 2:
        case 3:
          var ee = 3;
          break;
        default:
          ee = D;
      }
      var oe = D;
      D = ee;
      try {
        return X();
      } finally {
        D = oe;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (X, ee) {
      switch (X) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          X = 3;
      }
      var oe = D;
      D = X;
      try {
        return ee();
      } finally {
        D = oe;
      }
    }),
    (e.unstable_scheduleCallback = function (X, ee, oe) {
      var Ee = e.unstable_now();
      switch (
        (typeof oe == "object" && oe !== null
          ? ((oe = oe.delay),
            (oe = typeof oe == "number" && 0 < oe ? Ee + oe : Ee))
          : (oe = Ee),
        X)
      ) {
        case 1:
          var je = -1;
          break;
        case 2:
          je = 250;
          break;
        case 5:
          je = 1073741823;
          break;
        case 4:
          je = 1e4;
          break;
        default:
          je = 5e3;
      }
      return (
        (je = oe + je),
        (X = {
          id: R++,
          callback: ee,
          priorityLevel: X,
          startTime: oe,
          expirationTime: je,
          sortIndex: -1,
        }),
        oe > Ee
          ? ((X.sortIndex = oe),
            t(E, X),
            n(y) === null &&
              X === n(E) &&
              (A ? (S(B), (B = -1)) : (A = !0), ft(I, oe - Ee)))
          : ((X.sortIndex = je), t(y, X), M || U || ((M = !0), Ur(Q))),
        X
      );
    }),
    (e.unstable_shouldYield = Oe),
    (e.unstable_wrapCallback = function (X) {
      var ee = D;
      return function () {
        var oe = D;
        D = ee;
        try {
          return X.apply(this, arguments);
        } finally {
          D = oe;
        }
      };
    });
})(uf);
lf.exports = uf;
var Dh = lf.exports; /**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Oh = Ue,
  gt = Dh;
function H(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var sf = new Set(),
  ki = {};
function er(e, t) {
  Or(e, t), Or(e + "Capture", t);
}
function Or(e, t) {
  for (ki[e] = t, e = 0; e < t.length; e++) sf.add(t[e]);
}
var ln = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  gu = Object.prototype.hasOwnProperty,
  jh =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  Ua = {},
  Ba = {};
function zh(e) {
  return gu.call(Ba, e)
    ? !0
    : gu.call(Ua, e)
      ? !1
      : jh.test(e)
        ? (Ba[e] = !0)
        : ((Ua[e] = !0), !1);
}
function Mh(e, t, n, i) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return i
        ? !1
        : n !== null
          ? !n.acceptsBooleans
          : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function Ah(e, t, n, i) {
  if (t === null || typeof t > "u" || Mh(e, t, n, i)) return !0;
  if (i) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function et(e, t, n, i, l, s, p) {
  (this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = i),
    (this.attributeNamespace = l),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = s),
    (this.removeEmptyString = p);
}
var Ve = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    Ve[e] = new et(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  Ve[t] = new et(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  Ve[e] = new et(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  Ve[e] = new et(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    Ve[e] = new et(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  Ve[e] = new et(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  Ve[e] = new et(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  Ve[e] = new et(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  Ve[e] = new et(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var fs = /[\-:]([a-z])/g;
function ds(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(fs, ds);
    Ve[t] = new et(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(fs, ds);
    Ve[t] = new et(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(fs, ds);
  Ve[t] = new et(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  Ve[e] = new et(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
Ve.xlinkHref = new et(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1,
);
["src", "href", "action", "formAction"].forEach(function (e) {
  Ve[e] = new et(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function ps(e, t, n, i) {
  var l = Ve.hasOwnProperty(t) ? Ve[t] : null;
  (l !== null
    ? l.type !== 0
    : i ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (Ah(t, n, l, i) && (n = null),
    i || l === null
      ? zh(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : l.mustUseProperty
        ? (e[l.propertyName] = n === null ? (l.type === 3 ? !1 : "") : n)
        : ((t = l.attributeName),
          (i = l.attributeNamespace),
          n === null
            ? e.removeAttribute(t)
            : ((l = l.type),
              (n = l === 3 || (l === 4 && n === !0) ? "" : "" + n),
              i ? e.setAttributeNS(i, t, n) : e.setAttribute(t, n))));
}
var cn = Oh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  no = Symbol.for("react.element"),
  pr = Symbol.for("react.portal"),
  hr = Symbol.for("react.fragment"),
  hs = Symbol.for("react.strict_mode"),
  vu = Symbol.for("react.profiler"),
  af = Symbol.for("react.provider"),
  cf = Symbol.for("react.context"),
  gs = Symbol.for("react.forward_ref"),
  yu = Symbol.for("react.suspense"),
  mu = Symbol.for("react.suspense_list"),
  vs = Symbol.for("react.memo"),
  yn = Symbol.for("react.lazy"),
  ff = Symbol.for("react.offscreen"),
  Wa = Symbol.iterator;
function ti(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Wa && e[Wa]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var Pe = Object.assign,
  Wl;
function ai(e) {
  if (Wl === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      Wl = (t && t[1]) || "";
    }
  return (
    `
` +
    Wl +
    e
  );
}
var Vl = !1;
function ql(e, t) {
  if (!e || Vl) return "";
  Vl = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (E) {
          var i = E;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (E) {
          i = E;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (E) {
        i = E;
      }
      e();
    }
  } catch (E) {
    if (E && i && typeof E.stack == "string") {
      for (
        var l = E.stack.split(`
`),
          s = i.stack.split(`
`),
          p = l.length - 1,
          g = s.length - 1;
        1 <= p && 0 <= g && l[p] !== s[g];
      )
        g--;
      for (; 1 <= p && 0 <= g; p--, g--)
        if (l[p] !== s[g]) {
          if (p !== 1 || g !== 1)
            do
              if ((p--, g--, 0 > g || l[p] !== s[g])) {
                var y =
                  `
` + l[p].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    y.includes("<anonymous>") &&
                    (y = y.replace("<anonymous>", e.displayName)),
                  y
                );
              }
            while (1 <= p && 0 <= g);
          break;
        }
    }
  } finally {
    (Vl = !1), (Error.prepareStackTrace = n);
  }
  return (e = e ? e.displayName || e.name : "") ? ai(e) : "";
}
function Rh(e) {
  switch (e.tag) {
    case 5:
      return ai(e.type);
    case 16:
      return ai("Lazy");
    case 13:
      return ai("Suspense");
    case 19:
      return ai("SuspenseList");
    case 0:
    case 2:
    case 15:
      return (e = ql(e.type, !1)), e;
    case 11:
      return (e = ql(e.type.render, !1)), e;
    case 1:
      return (e = ql(e.type, !0)), e;
    default:
      return "";
  }
}
function wu(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case hr:
      return "Fragment";
    case pr:
      return "Portal";
    case vu:
      return "Profiler";
    case hs:
      return "StrictMode";
    case yu:
      return "Suspense";
    case mu:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case cf:
        return (e.displayName || "Context") + ".Consumer";
      case af:
        return (e._context.displayName || "Context") + ".Provider";
      case gs:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case vs:
        return (
          (t = e.displayName || null), t !== null ? t : wu(e.type) || "Memo"
        );
      case yn:
        (t = e._payload), (e = e._init);
        try {
          return wu(e(t));
        } catch {}
    }
  return null;
}
function Ih(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return wu(t);
    case 8:
      return t === hs ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function On(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function df(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function Fh(e) {
  var t = df(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    i = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var l = n.get,
      s = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return l.call(this);
        },
        set: function (p) {
          (i = "" + p), s.call(this, p);
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return i;
        },
        setValue: function (p) {
          i = "" + p;
        },
        stopTracking: function () {
          (e._valueTracker = null), delete e[t];
        },
      }
    );
  }
}
function ro(e) {
  e._valueTracker || (e._valueTracker = Fh(e));
}
function pf(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    i = "";
  return (
    e && (i = df(e) ? (e.checked ? "true" : "false") : e.value),
    (e = i),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function zo(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Su(e, t) {
  var n = t.checked;
  return Pe({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function Va(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    i = t.checked != null ? t.checked : t.defaultChecked;
  (n = On(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: i,
      initialValue: n,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    });
}
function hf(e, t) {
  (t = t.checked), t != null && ps(e, "checked", t, !1);
}
function xu(e, t) {
  hf(e, t);
  var n = On(t.value),
    i = t.type;
  if (n != null)
    i === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (i === "submit" || i === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value")
    ? ku(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && ku(e, t.type, On(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked);
}
function qa(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var i = t.type;
    if (
      !(
        (i !== "submit" && i !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      )
    )
      return;
    (t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t);
  }
  (n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n);
}
function ku(e, t, n) {
  (t !== "number" || zo(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var ci = Array.isArray;
function Tr(e, t, n, i) {
  if (((e = e.options), t)) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++)
      (l = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== l && (e[n].selected = l),
        l && i && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + On(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        (e[l].selected = !0), i && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function Cu(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(H(91));
  return Pe({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function Qa(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(H(92));
      if (ci(n)) {
        if (1 < n.length) throw Error(H(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), (n = t);
  }
  e._wrapperState = { initialValue: On(n) };
}
function gf(e, t) {
  var n = On(t.value),
    i = On(t.defaultValue);
  n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    i != null && (e.defaultValue = "" + i);
}
function Xa(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function vf(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Eu(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? vf(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : e;
}
var io,
  yf = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, i, l) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, i, l);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        io = io || document.createElement("div"),
          io.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = io.firstChild;
        e.firstChild;
      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function Ci(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var pi = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  Hh = ["Webkit", "ms", "Moz", "O"];
Object.keys(pi).forEach(function (e) {
  Hh.forEach(function (t) {
    (t = t + e.charAt(0).toUpperCase() + e.substring(1)), (pi[t] = pi[e]);
  });
});
function mf(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (pi.hasOwnProperty(e) && pi[e])
      ? ("" + t).trim()
      : t + "px";
}
function wf(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var i = n.indexOf("--") === 0,
        l = mf(n, t[n], i);
      n === "float" && (n = "cssFloat"), i ? e.setProperty(n, l) : (e[n] = l);
    }
}
var $h = Pe(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  },
);
function Tu(e, t) {
  if (t) {
    if ($h[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(H(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(H(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(H(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(H(62));
  }
}
function Nu(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var _u = null;
function ys(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var Pu = null,
  Nr = null,
  _r = null;
function Ya(e) {
  if ((e = Bi(e))) {
    if (typeof Pu != "function") throw Error(H(280));
    var t = e.stateNode;
    t && ((t = ul(t)), Pu(e.stateNode, e.type, t));
  }
}
function Sf(e) {
  Nr ? (_r ? _r.push(e) : (_r = [e])) : (Nr = e);
}
function xf() {
  if (Nr) {
    var e = Nr,
      t = _r;
    if (((_r = Nr = null), Ya(e), t)) for (e = 0; e < t.length; e++) Ya(t[e]);
  }
}
function kf(e, t) {
  return e(t);
}
function Cf() {}
var Ql = !1;
function Ef(e, t, n) {
  if (Ql) return e(t, n);
  Ql = !0;
  try {
    return kf(e, t, n);
  } finally {
    (Ql = !1), (Nr !== null || _r !== null) && (Cf(), xf());
  }
}
function Ei(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var i = ul(n);
  if (i === null) return null;
  n = i[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (i = !i.disabled) ||
        ((e = e.type),
        (i = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !i);
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(H(231, t, typeof n));
  return n;
}
var Lu = !1;
if (ln)
  try {
    var ni = {};
    Object.defineProperty(ni, "passive", {
      get: function () {
        Lu = !0;
      },
    }),
      window.addEventListener("test", ni, ni),
      window.removeEventListener("test", ni, ni);
  } catch {
    Lu = !1;
  }
function Uh(e, t, n, i, l, s, p, g, y) {
  var E = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, E);
  } catch (R) {
    this.onError(R);
  }
}
var hi = !1,
  Mo = null,
  Ao = !1,
  Du = null,
  Bh = {
    onError: function (e) {
      (hi = !0), (Mo = e);
    },
  };
function Wh(e, t, n, i, l, s, p, g, y) {
  (hi = !1), (Mo = null), Uh.apply(Bh, arguments);
}
function Vh(e, t, n, i, l, s, p, g, y) {
  if ((Wh.apply(this, arguments), hi)) {
    if (hi) {
      var E = Mo;
      (hi = !1), (Mo = null);
    } else throw Error(H(198));
    Ao || ((Ao = !0), (Du = E));
  }
}
function tr(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do (t = e), t.flags & 4098 && (n = t.return), (e = t.return);
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function Tf(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function Ka(e) {
  if (tr(e) !== e) throw Error(H(188));
}
function qh(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = tr(e)), t === null)) throw Error(H(188));
    return t !== e ? null : e;
  }
  for (var n = e, i = t; ; ) {
    var l = n.return;
    if (l === null) break;
    var s = l.alternate;
    if (s === null) {
      if (((i = l.return), i !== null)) {
        n = i;
        continue;
      }
      break;
    }
    if (l.child === s.child) {
      for (s = l.child; s; ) {
        if (s === n) return Ka(l), e;
        if (s === i) return Ka(l), t;
        s = s.sibling;
      }
      throw Error(H(188));
    }
    if (n.return !== i.return) (n = l), (i = s);
    else {
      for (var p = !1, g = l.child; g; ) {
        if (g === n) {
          (p = !0), (n = l), (i = s);
          break;
        }
        if (g === i) {
          (p = !0), (i = l), (n = s);
          break;
        }
        g = g.sibling;
      }
      if (!p) {
        for (g = s.child; g; ) {
          if (g === n) {
            (p = !0), (n = s), (i = l);
            break;
          }
          if (g === i) {
            (p = !0), (i = s), (n = l);
            break;
          }
          g = g.sibling;
        }
        if (!p) throw Error(H(189));
      }
    }
    if (n.alternate !== i) throw Error(H(190));
  }
  if (n.tag !== 3) throw Error(H(188));
  return n.stateNode.current === n ? e : t;
}
function Nf(e) {
  return (e = qh(e)), e !== null ? _f(e) : null;
}
function _f(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = _f(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Pf = gt.unstable_scheduleCallback,
  Ga = gt.unstable_cancelCallback,
  Qh = gt.unstable_shouldYield,
  Xh = gt.unstable_requestPaint,
  ze = gt.unstable_now,
  Yh = gt.unstable_getCurrentPriorityLevel,
  ms = gt.unstable_ImmediatePriority,
  Lf = gt.unstable_UserBlockingPriority,
  Ro = gt.unstable_NormalPriority,
  Kh = gt.unstable_LowPriority,
  Df = gt.unstable_IdlePriority,
  rl = null,
  Xt = null;
function Gh(e) {
  if (Xt && typeof Xt.onCommitFiberRoot == "function")
    try {
      Xt.onCommitFiberRoot(rl, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var zt = Math.clz32 ? Math.clz32 : bh,
  Zh = Math.log,
  Jh = Math.LN2;
function bh(e) {
  return (e >>>= 0), e === 0 ? 32 : (31 - ((Zh(e) / Jh) | 0)) | 0;
}
var oo = 64,
  lo = 4194304;
function fi(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Io(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var i = 0,
    l = e.suspendedLanes,
    s = e.pingedLanes,
    p = n & 268435455;
  if (p !== 0) {
    var g = p & ~l;
    g !== 0 ? (i = fi(g)) : ((s &= p), s !== 0 && (i = fi(s)));
  } else (p = n & ~l), p !== 0 ? (i = fi(p)) : s !== 0 && (i = fi(s));
  if (i === 0) return 0;
  if (
    t !== 0 &&
    t !== i &&
    !(t & l) &&
    ((l = i & -i), (s = t & -t), l >= s || (l === 16 && (s & 4194240) !== 0))
  )
    return t;
  if ((i & 4 && (i |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= i; 0 < t; )
      (n = 31 - zt(t)), (l = 1 << n), (i |= e[n]), (t &= ~l);
  return i;
}
function eg(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function tg(e, t) {
  for (
    var n = e.suspendedLanes,
      i = e.pingedLanes,
      l = e.expirationTimes,
      s = e.pendingLanes;
    0 < s;
  ) {
    var p = 31 - zt(s),
      g = 1 << p,
      y = l[p];
    y === -1
      ? (!(g & n) || g & i) && (l[p] = eg(g, t))
      : y <= t && (e.expiredLanes |= g),
      (s &= ~g);
  }
}
function Ou(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function Of() {
  var e = oo;
  return (oo <<= 1), !(oo & 4194240) && (oo = 64), e;
}
function Xl(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function $i(e, t, n) {
  (e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - zt(t)),
    (e[t] = n);
}
function ng(e, t) {
  var n = e.pendingLanes & ~t;
  (e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements);
  var i = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - zt(n),
      s = 1 << l;
    (t[l] = 0), (i[l] = -1), (e[l] = -1), (n &= ~s);
  }
}
function ws(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n; ) {
    var i = 31 - zt(n),
      l = 1 << i;
    (l & t) | (e[i] & t) && (e[i] |= t), (n &= ~l);
  }
}
var we = 0;
function jf(e) {
  return (e &= -e), 1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1;
}
var zf,
  Ss,
  Mf,
  Af,
  Rf,
  ju = !1,
  uo = [],
  Cn = null,
  En = null,
  Tn = null,
  Ti = new Map(),
  Ni = new Map(),
  wn = [],
  rg =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " ",
    );
function Za(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Cn = null;
      break;
    case "dragenter":
    case "dragleave":
      En = null;
      break;
    case "mouseover":
    case "mouseout":
      Tn = null;
      break;
    case "pointerover":
    case "pointerout":
      Ti.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Ni.delete(t.pointerId);
  }
}
function ri(e, t, n, i, l, s) {
  return e === null || e.nativeEvent !== s
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: i,
        nativeEvent: s,
        targetContainers: [l],
      }),
      t !== null && ((t = Bi(t)), t !== null && Ss(t)),
      e)
    : ((e.eventSystemFlags |= i),
      (t = e.targetContainers),
      l !== null && t.indexOf(l) === -1 && t.push(l),
      e);
}
function ig(e, t, n, i, l) {
  switch (t) {
    case "focusin":
      return (Cn = ri(Cn, e, t, n, i, l)), !0;
    case "dragenter":
      return (En = ri(En, e, t, n, i, l)), !0;
    case "mouseover":
      return (Tn = ri(Tn, e, t, n, i, l)), !0;
    case "pointerover":
      var s = l.pointerId;
      return Ti.set(s, ri(Ti.get(s) || null, e, t, n, i, l)), !0;
    case "gotpointercapture":
      return (
        (s = l.pointerId), Ni.set(s, ri(Ni.get(s) || null, e, t, n, i, l)), !0
      );
  }
  return !1;
}
function If(e) {
  var t = Wn(e.target);
  if (t !== null) {
    var n = tr(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = Tf(n)), t !== null)) {
          (e.blockedOn = t),
            Rf(e.priority, function () {
              Mf(n);
            });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Co(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = zu(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var i = new n.constructor(n.type, n);
      (_u = i), n.target.dispatchEvent(i), (_u = null);
    } else return (t = Bi(n)), t !== null && Ss(t), (e.blockedOn = n), !1;
    t.shift();
  }
  return !0;
}
function Ja(e, t, n) {
  Co(e) && n.delete(t);
}
function og() {
  (ju = !1),
    Cn !== null && Co(Cn) && (Cn = null),
    En !== null && Co(En) && (En = null),
    Tn !== null && Co(Tn) && (Tn = null),
    Ti.forEach(Ja),
    Ni.forEach(Ja);
}
function ii(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    ju ||
      ((ju = !0),
      gt.unstable_scheduleCallback(gt.unstable_NormalPriority, og)));
}
function _i(e) {
  function t(l) {
    return ii(l, e);
  }
  if (0 < uo.length) {
    ii(uo[0], e);
    for (var n = 1; n < uo.length; n++) {
      var i = uo[n];
      i.blockedOn === e && (i.blockedOn = null);
    }
  }
  for (
    Cn !== null && ii(Cn, e),
      En !== null && ii(En, e),
      Tn !== null && ii(Tn, e),
      Ti.forEach(t),
      Ni.forEach(t),
      n = 0;
    n < wn.length;
    n++
  )
    (i = wn[n]), i.blockedOn === e && (i.blockedOn = null);
  for (; 0 < wn.length && ((n = wn[0]), n.blockedOn === null); )
    If(n), n.blockedOn === null && wn.shift();
}
var Pr = cn.ReactCurrentBatchConfig,
  Fo = !0;
function lg(e, t, n, i) {
  var l = we,
    s = Pr.transition;
  Pr.transition = null;
  try {
    (we = 1), xs(e, t, n, i);
  } finally {
    (we = l), (Pr.transition = s);
  }
}
function ug(e, t, n, i) {
  var l = we,
    s = Pr.transition;
  Pr.transition = null;
  try {
    (we = 4), xs(e, t, n, i);
  } finally {
    (we = l), (Pr.transition = s);
  }
}
function xs(e, t, n, i) {
  if (Fo) {
    var l = zu(e, t, n, i);
    if (l === null) ru(e, t, i, Ho, n), Za(e, i);
    else if (ig(l, e, t, n, i)) i.stopPropagation();
    else if ((Za(e, i), t & 4 && -1 < rg.indexOf(e))) {
      for (; l !== null; ) {
        var s = Bi(l);
        if (
          (s !== null && zf(s),
          (s = zu(e, t, n, i)),
          s === null && ru(e, t, i, Ho, n),
          s === l)
        )
          break;
        l = s;
      }
      l !== null && i.stopPropagation();
    } else ru(e, t, i, null, n);
  }
}
var Ho = null;
function zu(e, t, n, i) {
  if (((Ho = null), (e = ys(i)), (e = Wn(e)), e !== null))
    if (((t = tr(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = Tf(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return (Ho = e), null;
}
function Ff(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (Yh()) {
        case ms:
          return 1;
        case Lf:
          return 4;
        case Ro:
        case Kh:
          return 16;
        case Df:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var xn = null,
  ks = null,
  Eo = null;
function Hf() {
  if (Eo) return Eo;
  var e,
    t = ks,
    n = t.length,
    i,
    l = "value" in xn ? xn.value : xn.textContent,
    s = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++);
  var p = n - e;
  for (i = 1; i <= p && t[n - i] === l[s - i]; i++);
  return (Eo = l.slice(e, 1 < i ? 1 - i : void 0));
}
function To(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function so() {
  return !0;
}
function ba() {
  return !1;
}
function yt(e) {
  function t(n, i, l, s, p) {
    (this._reactName = n),
      (this._targetInst = l),
      (this.type = i),
      (this.nativeEvent = s),
      (this.target = p),
      (this.currentTarget = null);
    for (var g in e)
      e.hasOwnProperty(g) && ((n = e[g]), (this[g] = n ? n(s) : s[g]));
    return (
      (this.isDefaultPrevented = (
        s.defaultPrevented != null
          ? s.defaultPrevented
          : s.returnValue === !1
      )
        ? so
        : ba),
      (this.isPropagationStopped = ba),
      this
    );
  }
  return (
    Pe(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = so));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = so));
      },
      persist: function () {},
      isPersistent: so,
    }),
    t
  );
}
var Hr = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  Cs = yt(Hr),
  Ui = Pe({}, Hr, { view: 0, detail: 0 }),
  sg = yt(Ui),
  Yl,
  Kl,
  oi,
  il = Pe({}, Ui, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Es,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== oi &&
            (oi && e.type === "mousemove"
              ? ((Yl = e.screenX - oi.screenX), (Kl = e.screenY - oi.screenY))
              : (Kl = Yl = 0),
            (oi = e)),
          Yl);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : Kl;
    },
  }),
  ec = yt(il),
  ag = Pe({}, il, { dataTransfer: 0 }),
  cg = yt(ag),
  fg = Pe({}, Ui, { relatedTarget: 0 }),
  Gl = yt(fg),
  dg = Pe({}, Hr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  pg = yt(dg),
  hg = Pe({}, Hr, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  gg = yt(hg),
  vg = Pe({}, Hr, { data: 0 }),
  tc = yt(vg),
  yg = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified",
  },
  mg = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta",
  },
  wg = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function Sg(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = wg[e]) ? !!t[e] : !1;
}
function Es() {
  return Sg;
}
var xg = Pe({}, Ui, {
    key: function (e) {
      if (e.key) {
        var t = yg[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = To(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
          ? mg[e.keyCode] || "Unidentified"
          : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Es,
    charCode: function (e) {
      return e.type === "keypress" ? To(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? To(e)
        : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
    },
  }),
  kg = yt(xg),
  Cg = Pe({}, il, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  nc = yt(Cg),
  Eg = Pe({}, Ui, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Es,
  }),
  Tg = yt(Eg),
  Ng = Pe({}, Hr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  _g = yt(Ng),
  Pg = Pe({}, il, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
            ? -e.wheelDelta
            : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  Lg = yt(Pg),
  Dg = [9, 13, 27, 32],
  Ts = ln && "CompositionEvent" in window,
  gi = null;
ln && "documentMode" in document && (gi = document.documentMode);
var Og = ln && "TextEvent" in window && !gi,
  $f = ln && (!Ts || (gi && 8 < gi && 11 >= gi)),
  rc = String.fromCharCode(32),
  ic = !1;
function Uf(e, t) {
  switch (e) {
    case "keyup":
      return Dg.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function Bf(e) {
  return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
}
var gr = !1;
function jg(e, t) {
  switch (e) {
    case "compositionend":
      return Bf(t);
    case "keypress":
      return t.which !== 32 ? null : ((ic = !0), rc);
    case "textInput":
      return (e = t.data), e === rc && ic ? null : e;
    default:
      return null;
  }
}
function zg(e, t) {
  if (gr)
    return e === "compositionend" || (!Ts && Uf(e, t))
      ? ((e = Hf()), (Eo = ks = xn = null), (gr = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return $f && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Mg = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function oc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Mg[e.type] : t === "textarea";
}
function Wf(e, t, n, i) {
  Sf(i),
    (t = $o(t, "onChange")),
    0 < t.length &&
      ((n = new Cs("onChange", "change", null, n, i)),
      e.push({ event: n, listeners: t }));
}
var vi = null,
  Pi = null;
function Ag(e) {
  ed(e, 0);
}
function ol(e) {
  var t = mr(e);
  if (pf(t)) return e;
}
function Rg(e, t) {
  if (e === "change") return t;
}
var Vf = !1;
if (ln) {
  var Zl;
  if (ln) {
    var Jl = "oninput" in document;
    if (!Jl) {
      var lc = document.createElement("div");
      lc.setAttribute("oninput", "return;"),
        (Jl = typeof lc.oninput == "function");
    }
    Zl = Jl;
  } else Zl = !1;
  Vf = Zl && (!document.documentMode || 9 < document.documentMode);
}
function uc() {
  vi && (vi.detachEvent("onpropertychange", qf), (Pi = vi = null));
}
function qf(e) {
  if (e.propertyName === "value" && ol(Pi)) {
    var t = [];
    Wf(t, Pi, e, ys(e)), Ef(Ag, t);
  }
}
function Ig(e, t, n) {
  e === "focusin"
    ? (uc(), (vi = t), (Pi = n), vi.attachEvent("onpropertychange", qf))
    : e === "focusout" && uc();
}
function Fg(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return ol(Pi);
}
function Hg(e, t) {
  if (e === "click") return ol(t);
}
function $g(e, t) {
  if (e === "input" || e === "change") return ol(t);
}
function Ug(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var At = typeof Object.is == "function" ? Object.is : Ug;
function Li(e, t) {
  if (At(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e),
    i = Object.keys(t);
  if (n.length !== i.length) return !1;
  for (i = 0; i < n.length; i++) {
    var l = n[i];
    if (!gu.call(t, l) || !At(e[l], t[l])) return !1;
  }
  return !0;
}
function sc(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function ac(e, t) {
  var n = sc(e);
  e = 0;
  for (var i; n; ) {
    if (n.nodeType === 3) {
      if (((i = e + n.textContent.length), e <= t && i >= t))
        return { node: n, offset: t - e };
      e = i;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = sc(n);
  }
}
function Qf(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
          ? Qf(e, t.parentNode)
          : "contains" in e
            ? e.contains(t)
            : e.compareDocumentPosition
              ? !!(e.compareDocumentPosition(t) & 16)
              : !1
    : !1;
}
function Xf() {
  for (var e = window, t = zo(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = zo(e.document);
  }
  return t;
}
function Ns(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function Bg(e) {
  var t = Xf(),
    n = e.focusedElem,
    i = e.selectionRange;
  if (
    t !== n &&
    n &&
    n.ownerDocument &&
    Qf(n.ownerDocument.documentElement, n)
  ) {
    if (i !== null && Ns(n)) {
      if (
        ((t = i.start),
        (e = i.end),
        e === void 0 && (e = t),
        "selectionStart" in n)
      )
        (n.selectionStart = t), (n.selectionEnd = Math.min(e, n.value.length));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var l = n.textContent.length,
          s = Math.min(i.start, l);
        (i = i.end === void 0 ? s : Math.min(i.end, l)),
          !e.extend && s > i && ((l = i), (i = s), (s = l)),
          (l = ac(n, s));
        var p = ac(n, i);
        l &&
          p &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== l.node ||
            e.anchorOffset !== l.offset ||
            e.focusNode !== p.node ||
            e.focusOffset !== p.offset) &&
          ((t = t.createRange()),
          t.setStart(l.node, l.offset),
          e.removeAllRanges(),
          s > i
            ? (e.addRange(t), e.extend(p.node, p.offset))
            : (t.setEnd(p.node, p.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode); )
      e.nodeType === 1 &&
        t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      (e = t[n]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top);
  }
}
var Wg = ln && "documentMode" in document && 11 >= document.documentMode,
  vr = null,
  Mu = null,
  yi = null,
  Au = !1;
function cc(e, t, n) {
  var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Au ||
    vr == null ||
    vr !== zo(i) ||
    ((i = vr),
    "selectionStart" in i && Ns(i)
      ? (i = { start: i.selectionStart, end: i.selectionEnd })
      : ((i = (
          (i.ownerDocument && i.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (i = {
          anchorNode: i.anchorNode,
          anchorOffset: i.anchorOffset,
          focusNode: i.focusNode,
          focusOffset: i.focusOffset,
        })),
    (yi && Li(yi, i)) ||
      ((yi = i),
      (i = $o(Mu, "onSelect")),
      0 < i.length &&
        ((t = new Cs("onSelect", "select", null, t, n)),
        e.push({ event: t, listeners: i }),
        (t.target = vr))));
}
function ao(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var yr = {
    animationend: ao("Animation", "AnimationEnd"),
    animationiteration: ao("Animation", "AnimationIteration"),
    animationstart: ao("Animation", "AnimationStart"),
    transitionend: ao("Transition", "TransitionEnd"),
  },
  bl = {},
  Yf = {};
ln &&
  ((Yf = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete yr.animationend.animation,
    delete yr.animationiteration.animation,
    delete yr.animationstart.animation),
  "TransitionEvent" in window || delete yr.transitionend.transition);
function ll(e) {
  if (bl[e]) return bl[e];
  if (!yr[e]) return e;
  var t = yr[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in Yf) return (bl[e] = t[n]);
  return e;
}
var Kf = ll("animationend"),
  Gf = ll("animationiteration"),
  Zf = ll("animationstart"),
  Jf = ll("transitionend"),
  bf = new Map(),
  fc =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " ",
    );
function zn(e, t) {
  bf.set(e, t), er(t, [e]);
}
for (var eu = 0; eu < fc.length; eu++) {
  var tu = fc[eu],
    Vg = tu.toLowerCase(),
    qg = tu[0].toUpperCase() + tu.slice(1);
  zn(Vg, "on" + qg);
}
zn(Kf, "onAnimationEnd");
zn(Gf, "onAnimationIteration");
zn(Zf, "onAnimationStart");
zn("dblclick", "onDoubleClick");
zn("focusin", "onFocus");
zn("focusout", "onBlur");
zn(Jf, "onTransitionEnd");
Or("onMouseEnter", ["mouseout", "mouseover"]);
Or("onMouseLeave", ["mouseout", "mouseover"]);
Or("onPointerEnter", ["pointerout", "pointerover"]);
Or("onPointerLeave", ["pointerout", "pointerover"]);
er(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(
    " ",
  ),
);
er(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " ",
  ),
);
er("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
er(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" "),
);
er(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" "),
);
er(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
);
var di =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " ",
    ),
  Qg = new Set("cancel close invalid load scroll toggle".split(" ").concat(di));
function dc(e, t, n) {
  var i = e.type || "unknown-event";
  (e.currentTarget = n), Vh(i, t, void 0, e), (e.currentTarget = null);
}
function ed(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var i = e[n],
      l = i.event;
    i = i.listeners;
    e: {
      var s = void 0;
      if (t)
        for (var p = i.length - 1; 0 <= p; p--) {
          var g = i[p],
            y = g.instance,
            E = g.currentTarget;
          if (((g = g.listener), y !== s && l.isPropagationStopped())) break e;
          dc(l, g, E), (s = y);
        }
      else
        for (p = 0; p < i.length; p++) {
          if (
            ((g = i[p]),
            (y = g.instance),
            (E = g.currentTarget),
            (g = g.listener),
            y !== s && l.isPropagationStopped())
          )
            break e;
          dc(l, g, E), (s = y);
        }
    }
  }
  if (Ao) throw ((e = Du), (Ao = !1), (Du = null), e);
}
function ke(e, t) {
  var n = t[$u];
  n === void 0 && (n = t[$u] = new Set());
  var i = e + "__bubble";
  n.has(i) || (td(t, e, 2, !1), n.add(i));
}
function nu(e, t, n) {
  var i = 0;
  t && (i |= 4), td(n, e, i, t);
}
var co = "_reactListening" + Math.random().toString(36).slice(2);
function Di(e) {
  if (!e[co]) {
    (e[co] = !0),
      sf.forEach(function (n) {
        n !== "selectionchange" && (Qg.has(n) || nu(n, !1, e), nu(n, !0, e));
      });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[co] || ((t[co] = !0), nu("selectionchange", !1, t));
  }
}
function td(e, t, n, i) {
  switch (Ff(t)) {
    case 1:
      var l = lg;
      break;
    case 4:
      l = ug;
      break;
    default:
      l = xs;
  }
  (n = l.bind(null, t, n, e)),
    (l = void 0),
    !Lu ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (l = !0),
    i
      ? l !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: l })
        : e.addEventListener(t, n, !0)
      : l !== void 0
        ? e.addEventListener(t, n, { passive: l })
        : e.addEventListener(t, n, !1);
}
function ru(e, t, n, i, l) {
  var s = i;
  if (!(t & 1) && !(t & 2) && i !== null)
    e: for (;;) {
      if (i === null) return;
      var p = i.tag;
      if (p === 3 || p === 4) {
        var g = i.stateNode.containerInfo;
        if (g === l || (g.nodeType === 8 && g.parentNode === l)) break;
        if (p === 4)
          for (p = i.return; p !== null; ) {
            var y = p.tag;
            if (
              (y === 3 || y === 4) &&
              ((y = p.stateNode.containerInfo),
              y === l || (y.nodeType === 8 && y.parentNode === l))
            )
              return;
            p = p.return;
          }
        for (; g !== null; ) {
          if (((p = Wn(g)), p === null)) return;
          if (((y = p.tag), y === 5 || y === 6)) {
            i = s = p;
            continue e;
          }
          g = g.parentNode;
        }
      }
      i = i.return;
    }
  Ef(function () {
    var E = s,
      R = ys(n),
      z = [];
    e: {
      var D = bf.get(e);
      if (D !== void 0) {
        var U = Cs,
          M = e;
        switch (e) {
          case "keypress":
            if (To(n) === 0) break e;
          case "keydown":
          case "keyup":
            U = kg;
            break;
          case "focusin":
            (M = "focus"), (U = Gl);
            break;
          case "focusout":
            (M = "blur"), (U = Gl);
            break;
          case "beforeblur":
          case "afterblur":
            U = Gl;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            U = ec;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            U = cg;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            U = Tg;
            break;
          case Kf:
          case Gf:
          case Zf:
            U = pg;
            break;
          case Jf:
            U = _g;
            break;
          case "scroll":
            U = sg;
            break;
          case "wheel":
            U = Lg;
            break;
          case "copy":
          case "cut":
          case "paste":
            U = gg;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            U = nc;
        }
        var A = (t & 4) !== 0,
          pe = !A && e === "scroll",
          S = A ? (D !== null ? D + "Capture" : null) : D;
        A = [];
        for (var x = E, T; x !== null; ) {
          T = x;
          var I = T.stateNode;
          if (
            (T.tag === 5 &&
              I !== null &&
              ((T = I),
              S !== null && ((I = Ei(x, S)), I != null && A.push(Oi(x, I, T)))),
            pe)
          )
            break;
          x = x.return;
        }
        0 < A.length &&
          ((D = new U(D, M, null, n, R)), z.push({ event: D, listeners: A }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((D = e === "mouseover" || e === "pointerover"),
          (U = e === "mouseout" || e === "pointerout"),
          D &&
            n !== _u &&
            (M = n.relatedTarget || n.fromElement) &&
            (Wn(M) || M[un]))
        )
          break e;
        if (
          (U || D) &&
          ((D =
            R.window === R
              ? R
              : (D = R.ownerDocument)
                ? D.defaultView || D.parentWindow
                : window),
          U
            ? ((M = n.relatedTarget || n.toElement),
              (U = E),
              (M = M ? Wn(M) : null),
              M !== null &&
                ((pe = tr(M)), M !== pe || (M.tag !== 5 && M.tag !== 6)) &&
                (M = null))
            : ((U = null), (M = E)),
          U !== M)
        ) {
          if (
            ((A = ec),
            (I = "onMouseLeave"),
            (S = "onMouseEnter"),
            (x = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((A = nc),
              (I = "onPointerLeave"),
              (S = "onPointerEnter"),
              (x = "pointer")),
            (pe = U == null ? D : mr(U)),
            (T = M == null ? D : mr(M)),
            (D = new A(I, x + "leave", U, n, R)),
            (D.target = pe),
            (D.relatedTarget = T),
            (I = null),
            Wn(R) === E &&
              ((A = new A(S, x + "enter", M, n, R)),
              (A.target = T),
              (A.relatedTarget = pe),
              (I = A)),
            (pe = I),
            U && M)
          )
            t: {
              for (A = U, S = M, x = 0, T = A; T; T = dr(T)) x++;
              for (T = 0, I = S; I; I = dr(I)) T++;
              for (; 0 < x - T; ) (A = dr(A)), x--;
              for (; 0 < T - x; ) (S = dr(S)), T--;
              for (; x--; ) {
                if (A === S || (S !== null && A === S.alternate)) break t;
                (A = dr(A)), (S = dr(S));
              }
              A = null;
            }
          else A = null;
          U !== null && pc(z, D, U, A, !1),
            M !== null && pe !== null && pc(z, pe, M, A, !0);
        }
      }
      e: {
        if (
          ((D = E ? mr(E) : window),
          (U = D.nodeName && D.nodeName.toLowerCase()),
          U === "select" || (U === "input" && D.type === "file"))
        )
          var Q = Rg;
        else if (oc(D))
          if (Vf) Q = $g;
          else {
            Q = Fg;
            var G = Ig;
          }
        else
          (U = D.nodeName) &&
            U.toLowerCase() === "input" &&
            (D.type === "checkbox" || D.type === "radio") &&
            (Q = Hg);
        if (Q && (Q = Q(e, E))) {
          Wf(z, Q, n, R);
          break e;
        }
        G && G(e, D, E),
          e === "focusout" &&
            (G = D._wrapperState) &&
            G.controlled &&
            D.type === "number" &&
            ku(D, "number", D.value);
      }
      switch (((G = E ? mr(E) : window), e)) {
        case "focusin":
          (oc(G) || G.contentEditable === "true") &&
            ((vr = G), (Mu = E), (yi = null));
          break;
        case "focusout":
          yi = Mu = vr = null;
          break;
        case "mousedown":
          Au = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          (Au = !1), cc(z, n, R);
          break;
        case "selectionchange":
          if (Wg) break;
        case "keydown":
        case "keyup":
          cc(z, n, R);
      }
      var a;
      if (Ts)
        e: {
          switch (e) {
            case "compositionstart":
              var B = "onCompositionStart";
              break e;
            case "compositionend":
              B = "onCompositionEnd";
              break e;
            case "compositionupdate":
              B = "onCompositionUpdate";
              break e;
          }
          B = void 0;
        }
      else
        gr
          ? Uf(e, n) && (B = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (B = "onCompositionStart");
      B &&
        ($f &&
          n.locale !== "ko" &&
          (gr || B !== "onCompositionStart"
            ? B === "onCompositionEnd" && gr && (a = Hf())
            : ((xn = R),
              (ks = "value" in xn ? xn.value : xn.textContent),
              (gr = !0))),
        (G = $o(E, B)),
        0 < G.length &&
          ((B = new tc(B, e, null, n, R)),
          z.push({ event: B, listeners: G }),
          a ? (B.data = a) : ((a = Bf(n)), a !== null && (B.data = a)))),
        (a = Og ? jg(e, n) : zg(e, n)) &&
          ((E = $o(E, "onBeforeInput")),
          0 < E.length &&
            ((R = new tc("onBeforeInput", "beforeinput", null, n, R)),
            z.push({ event: R, listeners: E }),
            (R.data = a)));
    }
    ed(z, t);
  });
}
function Oi(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function $o(e, t) {
  for (var n = t + "Capture", i = []; e !== null; ) {
    var l = e,
      s = l.stateNode;
    l.tag === 5 &&
      s !== null &&
      ((l = s),
      (s = Ei(e, n)),
      s != null && i.unshift(Oi(e, s, l)),
      (s = Ei(e, t)),
      s != null && i.push(Oi(e, s, l))),
      (e = e.return);
  }
  return i;
}
function dr(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function pc(e, t, n, i, l) {
  for (var s = t._reactName, p = []; n !== null && n !== i; ) {
    var g = n,
      y = g.alternate,
      E = g.stateNode;
    if (y !== null && y === i) break;
    g.tag === 5 &&
      E !== null &&
      ((g = E),
      l
        ? ((y = Ei(n, s)), y != null && p.unshift(Oi(n, y, g)))
        : l || ((y = Ei(n, s)), y != null && p.push(Oi(n, y, g)))),
      (n = n.return);
  }
  p.length !== 0 && e.push({ event: t, listeners: p });
}
var Xg = /\r\n?/g,
  Yg = /\u0000|\uFFFD/g;
function hc(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      Xg,
      `
`,
    )
    .replace(Yg, "");
}
function fo(e, t, n) {
  if (((t = hc(t)), hc(e) !== t && n)) throw Error(H(425));
}
function Uo() {}
var Ru = null,
  Iu = null;
function Fu(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var Hu = typeof setTimeout == "function" ? setTimeout : void 0,
  Kg = typeof clearTimeout == "function" ? clearTimeout : void 0,
  gc = typeof Promise == "function" ? Promise : void 0,
  Gg =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof gc < "u"
        ? function (e) {
            return gc.resolve(null).then(e).catch(Zg);
          }
        : Hu;
function Zg(e) {
  setTimeout(function () {
    throw e;
  });
}
function iu(e, t) {
  var n = t,
    i = 0;
  do {
    var l = n.nextSibling;
    if ((e.removeChild(n), l && l.nodeType === 8))
      if (((n = l.data), n === "/$")) {
        if (i === 0) {
          e.removeChild(l), _i(t);
          return;
        }
        i--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || i++;
    n = l;
  } while (n);
  _i(t);
}
function Nn(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function vc(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var $r = Math.random().toString(36).slice(2),
  Qt = "__reactFiber$" + $r,
  ji = "__reactProps$" + $r,
  un = "__reactContainer$" + $r,
  $u = "__reactEvents$" + $r,
  Jg = "__reactListeners$" + $r,
  bg = "__reactHandles$" + $r;
function Wn(e) {
  var t = e[Qt];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if ((t = n[un] || n[Qt])) {
      if (
        ((n = t.alternate),
        t.child !== null || (n !== null && n.child !== null))
      )
        for (e = vc(e); e !== null; ) {
          if ((n = e[Qt])) return n;
          e = vc(e);
        }
      return t;
    }
    (e = n), (n = e.parentNode);
  }
  return null;
}
function Bi(e) {
  return (
    (e = e[Qt] || e[un]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function mr(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(H(33));
}
function ul(e) {
  return e[ji] || null;
}
var Uu = [],
  wr = -1;
function Mn(e) {
  return { current: e };
}
function Ce(e) {
  0 > wr || ((e.current = Uu[wr]), (Uu[wr] = null), wr--);
}
function xe(e, t) {
  wr++, (Uu[wr] = e.current), (e.current = t);
}
var jn = {},
  Ke = Mn(jn),
  ut = Mn(!1),
  Kn = jn;
function jr(e, t) {
  var n = e.type.contextTypes;
  if (!n) return jn;
  var i = e.stateNode;
  if (i && i.__reactInternalMemoizedUnmaskedChildContext === t)
    return i.__reactInternalMemoizedMaskedChildContext;
  var l = {},
    s;
  for (s in n) l[s] = t[s];
  return (
    i &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = l)),
    l
  );
}
function st(e) {
  return (e = e.childContextTypes), e != null;
}
function Bo() {
  Ce(ut), Ce(Ke);
}
function yc(e, t, n) {
  if (Ke.current !== jn) throw Error(H(168));
  xe(Ke, t), xe(ut, n);
}
function nd(e, t, n) {
  var i = e.stateNode;
  if (((t = t.childContextTypes), typeof i.getChildContext != "function"))
    return n;
  i = i.getChildContext();
  for (var l in i) if (!(l in t)) throw Error(H(108, Ih(e) || "Unknown", l));
  return Pe({}, n, i);
}
function Wo(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || jn),
    (Kn = Ke.current),
    xe(Ke, e),
    xe(ut, ut.current),
    !0
  );
}
function mc(e, t, n) {
  var i = e.stateNode;
  if (!i) throw Error(H(169));
  n
    ? ((e = nd(e, t, Kn)),
      (i.__reactInternalMemoizedMergedChildContext = e),
      Ce(ut),
      Ce(Ke),
      xe(Ke, e))
    : Ce(ut),
    xe(ut, n);
}
var tn = null,
  sl = !1,
  ou = !1;
function rd(e) {
  tn === null ? (tn = [e]) : tn.push(e);
}
function ev(e) {
  (sl = !0), rd(e);
}
function An() {
  if (!ou && tn !== null) {
    ou = !0;
    var e = 0,
      t = we;
    try {
      var n = tn;
      for (we = 1; e < n.length; e++) {
        var i = n[e];
        do i = i(!0);
        while (i !== null);
      }
      (tn = null), (sl = !1);
    } catch (l) {
      throw (tn !== null && (tn = tn.slice(e + 1)), Pf(ms, An), l);
    } finally {
      (we = t), (ou = !1);
    }
  }
  return null;
}
var Sr = [],
  xr = 0,
  Vo = null,
  qo = 0,
  xt = [],
  kt = 0,
  Gn = null,
  nn = 1,
  rn = "";
function Un(e, t) {
  (Sr[xr++] = qo), (Sr[xr++] = Vo), (Vo = e), (qo = t);
}
function id(e, t, n) {
  (xt[kt++] = nn), (xt[kt++] = rn), (xt[kt++] = Gn), (Gn = e);
  var i = nn;
  e = rn;
  var l = 32 - zt(i) - 1;
  (i &= ~(1 << l)), (n += 1);
  var s = 32 - zt(t) + l;
  if (30 < s) {
    var p = l - (l % 5);
    (s = (i & ((1 << p) - 1)).toString(32)),
      (i >>= p),
      (l -= p),
      (nn = (1 << (32 - zt(t) + l)) | (n << l) | i),
      (rn = s + e);
  } else (nn = (1 << s) | (n << l) | i), (rn = e);
}
function _s(e) {
  e.return !== null && (Un(e, 1), id(e, 1, 0));
}
function Ps(e) {
  for (; e === Vo; )
    (Vo = Sr[--xr]), (Sr[xr] = null), (qo = Sr[--xr]), (Sr[xr] = null);
  for (; e === Gn; )
    (Gn = xt[--kt]),
      (xt[kt] = null),
      (rn = xt[--kt]),
      (xt[kt] = null),
      (nn = xt[--kt]),
      (xt[kt] = null);
}
var ht = null,
  pt = null,
  Te = !1,
  jt = null;
function od(e, t) {
  var n = Ct(5, null, null, 0);
  (n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n);
}
function wc(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t =
          t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (ht = e), (pt = Nn(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (ht = e), (pt = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = Gn !== null ? { id: nn, overflow: rn } : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = Ct(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (ht = e),
            (pt = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function Bu(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Wu(e) {
  if (Te) {
    var t = pt;
    if (t) {
      var n = t;
      if (!wc(e, t)) {
        if (Bu(e)) throw Error(H(418));
        t = Nn(n.nextSibling);
        var i = ht;
        t && wc(e, t)
          ? od(i, n)
          : ((e.flags = (e.flags & -4097) | 2), (Te = !1), (ht = e));
      }
    } else {
      if (Bu(e)) throw Error(H(418));
      (e.flags = (e.flags & -4097) | 2), (Te = !1), (ht = e);
    }
  }
}
function Sc(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  ht = e;
}
function po(e) {
  if (e !== ht) return !1;
  if (!Te) return Sc(e), (Te = !0), !1;
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !Fu(e.type, e.memoizedProps))),
    t && (t = pt))
  ) {
    if (Bu(e)) throw (ld(), Error(H(418)));
    for (; t; ) od(e, t), (t = Nn(t.nextSibling));
  }
  if ((Sc(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(H(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              pt = Nn(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      pt = null;
    }
  } else pt = ht ? Nn(e.stateNode.nextSibling) : null;
  return !0;
}
function ld() {
  for (var e = pt; e; ) e = Nn(e.nextSibling);
}
function zr() {
  (pt = ht = null), (Te = !1);
}
function Ls(e) {
  jt === null ? (jt = [e]) : jt.push(e);
}
var tv = cn.ReactCurrentBatchConfig;
function li(e, t, n) {
  if (
    ((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(H(309));
        var i = n.stateNode;
      }
      if (!i) throw Error(H(147, e));
      var l = i,
        s = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === s
        ? t.ref
        : ((t = function (p) {
            var g = l.refs;
            p === null ? delete g[s] : (g[s] = p);
          }),
          (t._stringRef = s),
          t);
    }
    if (typeof e != "string") throw Error(H(284));
    if (!n._owner) throw Error(H(290, e));
  }
  return e;
}
function ho(e, t) {
  throw (
    ((e = Object.prototype.toString.call(t)),
    Error(
      H(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e,
      ),
    ))
  );
}
function xc(e) {
  var t = e._init;
  return t(e._payload);
}
function ud(e) {
  function t(S, x) {
    if (e) {
      var T = S.deletions;
      T === null ? ((S.deletions = [x]), (S.flags |= 16)) : T.push(x);
    }
  }
  function n(S, x) {
    if (!e) return null;
    for (; x !== null; ) t(S, x), (x = x.sibling);
    return null;
  }
  function i(S, x) {
    for (S = new Map(); x !== null; )
      x.key !== null ? S.set(x.key, x) : S.set(x.index, x), (x = x.sibling);
    return S;
  }
  function l(S, x) {
    return (S = Dn(S, x)), (S.index = 0), (S.sibling = null), S;
  }
  function s(S, x, T) {
    return (
      (S.index = T),
      e
        ? ((T = S.alternate),
          T !== null
            ? ((T = T.index), T < x ? ((S.flags |= 2), x) : T)
            : ((S.flags |= 2), x))
        : ((S.flags |= 1048576), x)
    );
  }
  function p(S) {
    return e && S.alternate === null && (S.flags |= 2), S;
  }
  function g(S, x, T, I) {
    return x === null || x.tag !== 6
      ? ((x = du(T, S.mode, I)), (x.return = S), x)
      : ((x = l(x, T)), (x.return = S), x);
  }
  function y(S, x, T, I) {
    var Q = T.type;
    return Q === hr
      ? R(S, x, T.props.children, I, T.key)
      : x !== null &&
          (x.elementType === Q ||
            (typeof Q == "object" &&
              Q !== null &&
              Q.$$typeof === yn &&
              xc(Q) === x.type))
        ? ((I = l(x, T.props)), (I.ref = li(S, x, T)), (I.return = S), I)
        : ((I = jo(T.type, T.key, T.props, null, S.mode, I)),
          (I.ref = li(S, x, T)),
          (I.return = S),
          I);
  }
  function E(S, x, T, I) {
    return x === null ||
      x.tag !== 4 ||
      x.stateNode.containerInfo !== T.containerInfo ||
      x.stateNode.implementation !== T.implementation
      ? ((x = pu(T, S.mode, I)), (x.return = S), x)
      : ((x = l(x, T.children || [])), (x.return = S), x);
  }
  function R(S, x, T, I, Q) {
    return x === null || x.tag !== 7
      ? ((x = Yn(T, S.mode, I, Q)), (x.return = S), x)
      : ((x = l(x, T)), (x.return = S), x);
  }
  function z(S, x, T) {
    if ((typeof x == "string" && x !== "") || typeof x == "number")
      return (x = du("" + x, S.mode, T)), (x.return = S), x;
    if (typeof x == "object" && x !== null) {
      switch (x.$$typeof) {
        case no:
          return (
            (T = jo(x.type, x.key, x.props, null, S.mode, T)),
            (T.ref = li(S, null, x)),
            (T.return = S),
            T
          );
        case pr:
          return (x = pu(x, S.mode, T)), (x.return = S), x;
        case yn:
          var I = x._init;
          return z(S, I(x._payload), T);
      }
      if (ci(x) || ti(x))
        return (x = Yn(x, S.mode, T, null)), (x.return = S), x;
      ho(S, x);
    }
    return null;
  }
  function D(S, x, T, I) {
    var Q = x !== null ? x.key : null;
    if ((typeof T == "string" && T !== "") || typeof T == "number")
      return Q !== null ? null : g(S, x, "" + T, I);
    if (typeof T == "object" && T !== null) {
      switch (T.$$typeof) {
        case no:
          return T.key === Q ? y(S, x, T, I) : null;
        case pr:
          return T.key === Q ? E(S, x, T, I) : null;
        case yn:
          return (Q = T._init), D(S, x, Q(T._payload), I);
      }
      if (ci(T) || ti(T)) return Q !== null ? null : R(S, x, T, I, null);
      ho(S, T);
    }
    return null;
  }
  function U(S, x, T, I, Q) {
    if ((typeof I == "string" && I !== "") || typeof I == "number")
      return (S = S.get(T) || null), g(x, S, "" + I, Q);
    if (typeof I == "object" && I !== null) {
      switch (I.$$typeof) {
        case no:
          return (S = S.get(I.key === null ? T : I.key) || null), y(x, S, I, Q);
        case pr:
          return (S = S.get(I.key === null ? T : I.key) || null), E(x, S, I, Q);
        case yn:
          var G = I._init;
          return U(S, x, T, G(I._payload), Q);
      }
      if (ci(I) || ti(I)) return (S = S.get(T) || null), R(x, S, I, Q, null);
      ho(x, I);
    }
    return null;
  }
  function M(S, x, T, I) {
    for (
      var Q = null, G = null, a = x, B = (x = 0), K = null;
      a !== null && B < T.length;
      B++
    ) {
      a.index > B ? ((K = a), (a = null)) : (K = a.sibling);
      var ie = D(S, a, T[B], I);
      if (ie === null) {
        a === null && (a = K);
        break;
      }
      e && a && ie.alternate === null && t(S, a),
        (x = s(ie, x, B)),
        G === null ? (Q = ie) : (G.sibling = ie),
        (G = ie),
        (a = K);
    }
    if (B === T.length) return n(S, a), Te && Un(S, B), Q;
    if (a === null) {
      for (; B < T.length; B++)
        (a = z(S, T[B], I)),
          a !== null &&
            ((x = s(a, x, B)), G === null ? (Q = a) : (G.sibling = a), (G = a));
      return Te && Un(S, B), Q;
    }
    for (a = i(S, a); B < T.length; B++)
      (K = U(a, S, B, T[B], I)),
        K !== null &&
          (e && K.alternate !== null && a.delete(K.key === null ? B : K.key),
          (x = s(K, x, B)),
          G === null ? (Q = K) : (G.sibling = K),
          (G = K));
    return (
      e &&
        a.forEach(function (Oe) {
          return t(S, Oe);
        }),
      Te && Un(S, B),
      Q
    );
  }
  function A(S, x, T, I) {
    var Q = ti(T);
    if (typeof Q != "function") throw Error(H(150));
    if (((T = Q.call(T)), T == null)) throw Error(H(151));
    for (
      var G = (Q = null), a = x, B = (x = 0), K = null, ie = T.next();
      a !== null && !ie.done;
      B++, ie = T.next()
    ) {
      a.index > B ? ((K = a), (a = null)) : (K = a.sibling);
      var Oe = D(S, a, ie.value, I);
      if (Oe === null) {
        a === null && (a = K);
        break;
      }
      e && a && Oe.alternate === null && t(S, a),
        (x = s(Oe, x, B)),
        G === null ? (Q = Oe) : (G.sibling = Oe),
        (G = Oe),
        (a = K);
    }
    if (ie.done) return n(S, a), Te && Un(S, B), Q;
    if (a === null) {
      for (; !ie.done; B++, ie = T.next())
        (ie = z(S, ie.value, I)),
          ie !== null &&
            ((x = s(ie, x, B)),
            G === null ? (Q = ie) : (G.sibling = ie),
            (G = ie));
      return Te && Un(S, B), Q;
    }
    for (a = i(S, a); !ie.done; B++, ie = T.next())
      (ie = U(a, S, B, ie.value, I)),
        ie !== null &&
          (e && ie.alternate !== null && a.delete(ie.key === null ? B : ie.key),
          (x = s(ie, x, B)),
          G === null ? (Q = ie) : (G.sibling = ie),
          (G = ie));
    return (
      e &&
        a.forEach(function (ct) {
          return t(S, ct);
        }),
      Te && Un(S, B),
      Q
    );
  }
  function pe(S, x, T, I) {
    if (
      (typeof T == "object" &&
        T !== null &&
        T.type === hr &&
        T.key === null &&
        (T = T.props.children),
      typeof T == "object" && T !== null)
    ) {
      switch (T.$$typeof) {
        case no:
          e: {
            for (var Q = T.key, G = x; G !== null; ) {
              if (G.key === Q) {
                if (((Q = T.type), Q === hr)) {
                  if (G.tag === 7) {
                    n(S, G.sibling),
                      (x = l(G, T.props.children)),
                      (x.return = S),
                      (S = x);
                    break e;
                  }
                } else if (
                  G.elementType === Q ||
                  (typeof Q == "object" &&
                    Q !== null &&
                    Q.$$typeof === yn &&
                    xc(Q) === G.type)
                ) {
                  n(S, G.sibling),
                    (x = l(G, T.props)),
                    (x.ref = li(S, G, T)),
                    (x.return = S),
                    (S = x);
                  break e;
                }
                n(S, G);
                break;
              } else t(S, G);
              G = G.sibling;
            }
            T.type === hr
              ? ((x = Yn(T.props.children, S.mode, I, T.key)),
                (x.return = S),
                (S = x))
              : ((I = jo(T.type, T.key, T.props, null, S.mode, I)),
                (I.ref = li(S, x, T)),
                (I.return = S),
                (S = I));
          }
          return p(S);
        case pr:
          e: {
            for (G = T.key; x !== null; ) {
              if (x.key === G)
                if (
                  x.tag === 4 &&
                  x.stateNode.containerInfo === T.containerInfo &&
                  x.stateNode.implementation === T.implementation
                ) {
                  n(S, x.sibling),
                    (x = l(x, T.children || [])),
                    (x.return = S),
                    (S = x);
                  break e;
                } else {
                  n(S, x);
                  break;
                }
              else t(S, x);
              x = x.sibling;
            }
            (x = pu(T, S.mode, I)), (x.return = S), (S = x);
          }
          return p(S);
        case yn:
          return (G = T._init), pe(S, x, G(T._payload), I);
      }
      if (ci(T)) return M(S, x, T, I);
      if (ti(T)) return A(S, x, T, I);
      ho(S, T);
    }
    return (typeof T == "string" && T !== "") || typeof T == "number"
      ? ((T = "" + T),
        x !== null && x.tag === 6
          ? (n(S, x.sibling), (x = l(x, T)), (x.return = S), (S = x))
          : (n(S, x), (x = du(T, S.mode, I)), (x.return = S), (S = x)),
        p(S))
      : n(S, x);
  }
  return pe;
}
var Mr = ud(!0),
  sd = ud(!1),
  Qo = Mn(null),
  Xo = null,
  kr = null,
  Ds = null;
function Os() {
  Ds = kr = Xo = null;
}
function js(e) {
  var t = Qo.current;
  Ce(Qo), (e._currentValue = t);
}
function Vu(e, t, n) {
  for (; e !== null; ) {
    var i = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), i !== null && (i.childLanes |= t))
        : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function Lr(e, t) {
  (Xo = e),
    (Ds = kr = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (lt = !0), (e.firstContext = null));
}
function Tt(e) {
  var t = e._currentValue;
  if (Ds !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), kr === null)) {
      if (Xo === null) throw Error(H(308));
      (kr = e), (Xo.dependencies = { lanes: 0, firstContext: e });
    } else kr = kr.next = e;
  return t;
}
var Vn = null;
function zs(e) {
  Vn === null ? (Vn = [e]) : Vn.push(e);
}
function ad(e, t, n, i) {
  var l = t.interleaved;
  return (
    l === null ? ((n.next = n), zs(t)) : ((n.next = l.next), (l.next = n)),
    (t.interleaved = n),
    sn(e, i)
  );
}
function sn(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    (e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return);
  return n.tag === 3 ? n.stateNode : null;
}
var mn = !1;
function Ms(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function cd(e, t) {
  (e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      });
}
function on(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function _n(e, t, n) {
  var i = e.updateQueue;
  if (i === null) return null;
  if (((i = i.shared), ge & 2)) {
    var l = i.pending;
    return (
      l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
      (i.pending = t),
      sn(e, n)
    );
  }
  return (
    (l = i.interleaved),
    l === null ? ((t.next = t), zs(i)) : ((t.next = l.next), (l.next = t)),
    (i.interleaved = t),
    sn(e, n)
  );
}
function No(e, t, n) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
  ) {
    var i = t.lanes;
    (i &= e.pendingLanes), (n |= i), (t.lanes = n), ws(e, n);
  }
}
function kc(e, t) {
  var n = e.updateQueue,
    i = e.alternate;
  if (i !== null && ((i = i.updateQueue), n === i)) {
    var l = null,
      s = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var p = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        s === null ? (l = s = p) : (s = s.next = p), (n = n.next);
      } while (n !== null);
      s === null ? (l = s = t) : (s = s.next = t);
    } else l = s = t;
    (n = {
      baseState: i.baseState,
      firstBaseUpdate: l,
      lastBaseUpdate: s,
      shared: i.shared,
      effects: i.effects,
    }),
      (e.updateQueue = n);
    return;
  }
  (e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t);
}
function Yo(e, t, n, i) {
  var l = e.updateQueue;
  mn = !1;
  var s = l.firstBaseUpdate,
    p = l.lastBaseUpdate,
    g = l.shared.pending;
  if (g !== null) {
    l.shared.pending = null;
    var y = g,
      E = y.next;
    (y.next = null), p === null ? (s = E) : (p.next = E), (p = y);
    var R = e.alternate;
    R !== null &&
      ((R = R.updateQueue),
      (g = R.lastBaseUpdate),
      g !== p &&
        (g === null ? (R.firstBaseUpdate = E) : (g.next = E),
        (R.lastBaseUpdate = y)));
  }
  if (s !== null) {
    var z = l.baseState;
    (p = 0), (R = E = y = null), (g = s);
    do {
      var D = g.lane,
        U = g.eventTime;
      if ((i & D) === D) {
        R !== null &&
          (R = R.next =
            {
              eventTime: U,
              lane: 0,
              tag: g.tag,
              payload: g.payload,
              callback: g.callback,
              next: null,
            });
        e: {
          var M = e,
            A = g;
          switch (((D = t), (U = n), A.tag)) {
            case 1:
              if (((M = A.payload), typeof M == "function")) {
                z = M.call(U, z, D);
                break e;
              }
              z = M;
              break e;
            case 3:
              M.flags = (M.flags & -65537) | 128;
            case 0:
              if (
                ((M = A.payload),
                (D = typeof M == "function" ? M.call(U, z, D) : M),
                D == null)
              )
                break e;
              z = Pe({}, z, D);
              break e;
            case 2:
              mn = !0;
          }
        }
        g.callback !== null &&
          g.lane !== 0 &&
          ((e.flags |= 64),
          (D = l.effects),
          D === null ? (l.effects = [g]) : D.push(g));
      } else
        (U = {
          eventTime: U,
          lane: D,
          tag: g.tag,
          payload: g.payload,
          callback: g.callback,
          next: null,
        }),
          R === null ? ((E = R = U), (y = z)) : (R = R.next = U),
          (p |= D);
      if (((g = g.next), g === null)) {
        if (((g = l.shared.pending), g === null)) break;
        (D = g),
          (g = D.next),
          (D.next = null),
          (l.lastBaseUpdate = D),
          (l.shared.pending = null);
      }
    } while (1);
    if (
      (R === null && (y = z),
      (l.baseState = y),
      (l.firstBaseUpdate = E),
      (l.lastBaseUpdate = R),
      (t = l.shared.interleaved),
      t !== null)
    ) {
      l = t;
      do (p |= l.lane), (l = l.next);
      while (l !== t);
    } else s === null && (l.shared.lanes = 0);
    (Jn |= p), (e.lanes = p), (e.memoizedState = z);
  }
}
function Cc(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var i = e[t],
        l = i.callback;
      if (l !== null) {
        if (((i.callback = null), (i = n), typeof l != "function"))
          throw Error(H(191, l));
        l.call(i);
      }
    }
}
var Wi = {},
  Yt = Mn(Wi),
  zi = Mn(Wi),
  Mi = Mn(Wi);
function qn(e) {
  if (e === Wi) throw Error(H(174));
  return e;
}
function As(e, t) {
  switch ((xe(Mi, t), xe(zi, e), xe(Yt, Wi), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Eu(null, "");
      break;
    default:
      (e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = Eu(t, e));
  }
  Ce(Yt), xe(Yt, t);
}
function Ar() {
  Ce(Yt), Ce(zi), Ce(Mi);
}
function fd(e) {
  qn(Mi.current);
  var t = qn(Yt.current),
    n = Eu(t, e.type);
  t !== n && (xe(zi, e), xe(Yt, n));
}
function Rs(e) {
  zi.current === e && (Ce(Yt), Ce(zi));
}
var Ne = Mn(0);
function Ko(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      (t.child.return = t), (t = t.child);
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    (t.sibling.return = t.return), (t = t.sibling);
  }
  return null;
}
var lu = [];
function Is() {
  for (var e = 0; e < lu.length; e++)
    lu[e]._workInProgressVersionPrimary = null;
  lu.length = 0;
}
var _o = cn.ReactCurrentDispatcher,
  uu = cn.ReactCurrentBatchConfig,
  Zn = 0,
  _e = null,
  Re = null,
  Fe = null,
  Go = !1,
  mi = !1,
  Ai = 0,
  nv = 0;
function Qe() {
  throw Error(H(321));
}
function Fs(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!At(e[n], t[n])) return !1;
  return !0;
}
function Hs(e, t, n, i, l, s) {
  if (
    ((Zn = s),
    (_e = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (_o.current = e === null || e.memoizedState === null ? lv : uv),
    (e = n(i, l)),
    mi)
  ) {
    s = 0;
    do {
      if (((mi = !1), (Ai = 0), 25 <= s)) throw Error(H(301));
      (s += 1),
        (Fe = Re = null),
        (t.updateQueue = null),
        (_o.current = sv),
        (e = n(i, l));
    } while (mi);
  }
  if (
    ((_o.current = Zo),
    (t = Re !== null && Re.next !== null),
    (Zn = 0),
    (Fe = Re = _e = null),
    (Go = !1),
    t)
  )
    throw Error(H(300));
  return e;
}
function $s() {
  var e = Ai !== 0;
  return (Ai = 0), e;
}
function qt() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return Fe === null ? (_e.memoizedState = Fe = e) : (Fe = Fe.next = e), Fe;
}
function Nt() {
  if (Re === null) {
    var e = _e.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = Re.next;
  var t = Fe === null ? _e.memoizedState : Fe.next;
  if (t !== null) (Fe = t), (Re = e);
  else {
    if (e === null) throw Error(H(310));
    (Re = e),
      (e = {
        memoizedState: Re.memoizedState,
        baseState: Re.baseState,
        baseQueue: Re.baseQueue,
        queue: Re.queue,
        next: null,
      }),
      Fe === null ? (_e.memoizedState = Fe = e) : (Fe = Fe.next = e);
  }
  return Fe;
}
function Ri(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function su(e) {
  var t = Nt(),
    n = t.queue;
  if (n === null) throw Error(H(311));
  n.lastRenderedReducer = e;
  var i = Re,
    l = i.baseQueue,
    s = n.pending;
  if (s !== null) {
    if (l !== null) {
      var p = l.next;
      (l.next = s.next), (s.next = p);
    }
    (i.baseQueue = l = s), (n.pending = null);
  }
  if (l !== null) {
    (s = l.next), (i = i.baseState);
    var g = (p = null),
      y = null,
      E = s;
    do {
      var R = E.lane;
      if ((Zn & R) === R)
        y !== null &&
          (y = y.next =
            {
              lane: 0,
              action: E.action,
              hasEagerState: E.hasEagerState,
              eagerState: E.eagerState,
              next: null,
            }),
          (i = E.hasEagerState ? E.eagerState : e(i, E.action));
      else {
        var z = {
          lane: R,
          action: E.action,
          hasEagerState: E.hasEagerState,
          eagerState: E.eagerState,
          next: null,
        };
        y === null ? ((g = y = z), (p = i)) : (y = y.next = z),
          (_e.lanes |= R),
          (Jn |= R);
      }
      E = E.next;
    } while (E !== null && E !== s);
    y === null ? (p = i) : (y.next = g),
      At(i, t.memoizedState) || (lt = !0),
      (t.memoizedState = i),
      (t.baseState = p),
      (t.baseQueue = y),
      (n.lastRenderedState = i);
  }
  if (((e = n.interleaved), e !== null)) {
    l = e;
    do (s = l.lane), (_e.lanes |= s), (Jn |= s), (l = l.next);
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function au(e) {
  var t = Nt(),
    n = t.queue;
  if (n === null) throw Error(H(311));
  n.lastRenderedReducer = e;
  var i = n.dispatch,
    l = n.pending,
    s = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var p = (l = l.next);
    do (s = e(s, p.action)), (p = p.next);
    while (p !== l);
    At(s, t.memoizedState) || (lt = !0),
      (t.memoizedState = s),
      t.baseQueue === null && (t.baseState = s),
      (n.lastRenderedState = s);
  }
  return [s, i];
}
function dd() {}
function pd(e, t) {
  var n = _e,
    i = Nt(),
    l = t(),
    s = !At(i.memoizedState, l);
  if (
    (s && ((i.memoizedState = l), (lt = !0)),
    (i = i.queue),
    Us(vd.bind(null, n, i, e), [e]),
    i.getSnapshot !== t || s || (Fe !== null && Fe.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      Ii(9, gd.bind(null, n, i, l, t), void 0, null),
      He === null)
    )
      throw Error(H(349));
    Zn & 30 || hd(n, t, l);
  }
  return l;
}
function hd(e, t, n) {
  (e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = _e.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (_e.updateQueue = t),
        (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e));
}
function gd(e, t, n, i) {
  (t.value = n), (t.getSnapshot = i), yd(t) && md(e);
}
function vd(e, t, n) {
  return n(function () {
    yd(t) && md(e);
  });
}
function yd(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !At(e, n);
  } catch {
    return !0;
  }
}
function md(e) {
  var t = sn(e, 1);
  t !== null && Mt(t, e, 1, -1);
}
function Ec(e) {
  var t = qt();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ri,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = ov.bind(null, _e, e)),
    [t.memoizedState, e]
  );
}
function Ii(e, t, n, i) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: i, next: null }),
    (t = _e.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (_e.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((i = n.next), (n.next = e), (e.next = i), (t.lastEffect = e))),
    e
  );
}
function wd() {
  return Nt().memoizedState;
}
function Po(e, t, n, i) {
  var l = qt();
  (_e.flags |= e),
    (l.memoizedState = Ii(1 | t, n, void 0, i === void 0 ? null : i));
}
function al(e, t, n, i) {
  var l = Nt();
  i = i === void 0 ? null : i;
  var s = void 0;
  if (Re !== null) {
    var p = Re.memoizedState;
    if (((s = p.destroy), i !== null && Fs(i, p.deps))) {
      l.memoizedState = Ii(t, n, s, i);
      return;
    }
  }
  (_e.flags |= e), (l.memoizedState = Ii(1 | t, n, s, i));
}
function Tc(e, t) {
  return Po(8390656, 8, e, t);
}
function Us(e, t) {
  return al(2048, 8, e, t);
}
function Sd(e, t) {
  return al(4, 2, e, t);
}
function xd(e, t) {
  return al(4, 4, e, t);
}
function kd(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function Cd(e, t, n) {
  return (
    (n = n != null ? n.concat([e]) : null), al(4, 4, kd.bind(null, t, e), n)
  );
}
function Bs() {}
function Ed(e, t) {
  var n = Nt();
  t = t === void 0 ? null : t;
  var i = n.memoizedState;
  return i !== null && t !== null && Fs(t, i[1])
    ? i[0]
    : ((n.memoizedState = [e, t]), e);
}
function Td(e, t) {
  var n = Nt();
  t = t === void 0 ? null : t;
  var i = n.memoizedState;
  return i !== null && t !== null && Fs(t, i[1])
    ? i[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function Nd(e, t, n) {
  return Zn & 21
    ? (At(n, t) || ((n = Of()), (_e.lanes |= n), (Jn |= n), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (lt = !0)), (e.memoizedState = n));
}
function rv(e, t) {
  var n = we;
  (we = n !== 0 && 4 > n ? n : 4), e(!0);
  var i = uu.transition;
  uu.transition = {};
  try {
    e(!1), t();
  } finally {
    (we = n), (uu.transition = i);
  }
}
function _d() {
  return Nt().memoizedState;
}
function iv(e, t, n) {
  var i = Ln(e);
  if (
    ((n = {
      lane: i,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    Pd(e))
  )
    Ld(t, n);
  else if (((n = ad(e, t, n, i)), n !== null)) {
    var l = Je();
    Mt(n, e, i, l), Dd(n, t, i);
  }
}
function ov(e, t, n) {
  var i = Ln(e),
    l = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Pd(e)) Ld(t, l);
  else {
    var s = e.alternate;
    if (
      e.lanes === 0 &&
      (s === null || s.lanes === 0) &&
      ((s = t.lastRenderedReducer), s !== null)
    )
      try {
        var p = t.lastRenderedState,
          g = s(p, n);
        if (((l.hasEagerState = !0), (l.eagerState = g), At(g, p))) {
          var y = t.interleaved;
          y === null
            ? ((l.next = l), zs(t))
            : ((l.next = y.next), (y.next = l)),
            (t.interleaved = l);
          return;
        }
      } catch {
      } finally {
      }
    (n = ad(e, t, l, i)),
      n !== null && ((l = Je()), Mt(n, e, i, l), Dd(n, t, i));
  }
}
function Pd(e) {
  var t = e.alternate;
  return e === _e || (t !== null && t === _e);
}
function Ld(e, t) {
  mi = Go = !0;
  var n = e.pending;
  n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
    (e.pending = t);
}
function Dd(e, t, n) {
  if (n & 4194240) {
    var i = t.lanes;
    (i &= e.pendingLanes), (n |= i), (t.lanes = n), ws(e, n);
  }
}
var Zo = {
    readContext: Tt,
    useCallback: Qe,
    useContext: Qe,
    useEffect: Qe,
    useImperativeHandle: Qe,
    useInsertionEffect: Qe,
    useLayoutEffect: Qe,
    useMemo: Qe,
    useReducer: Qe,
    useRef: Qe,
    useState: Qe,
    useDebugValue: Qe,
    useDeferredValue: Qe,
    useTransition: Qe,
    useMutableSource: Qe,
    useSyncExternalStore: Qe,
    useId: Qe,
    unstable_isNewReconciler: !1,
  },
  lv = {
    readContext: Tt,
    useCallback: function (e, t) {
      return (qt().memoizedState = [e, t === void 0 ? null : t]), e;
    },
    useContext: Tt,
    useEffect: Tc,
    useImperativeHandle: function (e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        Po(4194308, 4, kd.bind(null, t, e), n)
      );
    },
    useLayoutEffect: function (e, t) {
      return Po(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return Po(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = qt();
      return (
        (t = t === void 0 ? null : t), (e = e()), (n.memoizedState = [e, t]), e
      );
    },
    useReducer: function (e, t, n) {
      var i = qt();
      return (
        (t = n !== void 0 ? n(t) : t),
        (i.memoizedState = i.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (i.queue = e),
        (e = e.dispatch = iv.bind(null, _e, e)),
        [i.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = qt();
      return (e = { current: e }), (t.memoizedState = e);
    },
    useState: Ec,
    useDebugValue: Bs,
    useDeferredValue: function (e) {
      return (qt().memoizedState = e);
    },
    useTransition: function () {
      var e = Ec(!1),
        t = e[0];
      return (e = rv.bind(null, e[1])), (qt().memoizedState = e), [t, e];
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var i = _e,
        l = qt();
      if (Te) {
        if (n === void 0) throw Error(H(407));
        n = n();
      } else {
        if (((n = t()), He === null)) throw Error(H(349));
        Zn & 30 || hd(i, t, n);
      }
      l.memoizedState = n;
      var s = { value: n, getSnapshot: t };
      return (
        (l.queue = s),
        Tc(vd.bind(null, i, s, e), [e]),
        (i.flags |= 2048),
        Ii(9, gd.bind(null, i, s, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = qt(),
        t = He.identifierPrefix;
      if (Te) {
        var n = rn,
          i = nn;
        (n = (i & ~(1 << (32 - zt(i) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = Ai++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":");
      } else (n = nv++), (t = ":" + t + "r" + n.toString(32) + ":");
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  uv = {
    readContext: Tt,
    useCallback: Ed,
    useContext: Tt,
    useEffect: Us,
    useImperativeHandle: Cd,
    useInsertionEffect: Sd,
    useLayoutEffect: xd,
    useMemo: Td,
    useReducer: su,
    useRef: wd,
    useState: function () {
      return su(Ri);
    },
    useDebugValue: Bs,
    useDeferredValue: function (e) {
      var t = Nt();
      return Nd(t, Re.memoizedState, e);
    },
    useTransition: function () {
      var e = su(Ri)[0],
        t = Nt().memoizedState;
      return [e, t];
    },
    useMutableSource: dd,
    useSyncExternalStore: pd,
    useId: _d,
    unstable_isNewReconciler: !1,
  },
  sv = {
    readContext: Tt,
    useCallback: Ed,
    useContext: Tt,
    useEffect: Us,
    useImperativeHandle: Cd,
    useInsertionEffect: Sd,
    useLayoutEffect: xd,
    useMemo: Td,
    useReducer: au,
    useRef: wd,
    useState: function () {
      return au(Ri);
    },
    useDebugValue: Bs,
    useDeferredValue: function (e) {
      var t = Nt();
      return Re === null ? (t.memoizedState = e) : Nd(t, Re.memoizedState, e);
    },
    useTransition: function () {
      var e = au(Ri)[0],
        t = Nt().memoizedState;
      return [e, t];
    },
    useMutableSource: dd,
    useSyncExternalStore: pd,
    useId: _d,
    unstable_isNewReconciler: !1,
  };
function Dt(e, t) {
  if (e && e.defaultProps) {
    (t = Pe({}, t)), (e = e.defaultProps);
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function qu(e, t, n, i) {
  (t = e.memoizedState),
    (n = n(i, t)),
    (n = n == null ? t : Pe({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n);
}
var cl = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? tr(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var i = Je(),
      l = Ln(e),
      s = on(i, l);
    (s.payload = t),
      n != null && (s.callback = n),
      (t = _n(e, s, l)),
      t !== null && (Mt(t, e, l, i), No(t, e, l));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var i = Je(),
      l = Ln(e),
      s = on(i, l);
    (s.tag = 1),
      (s.payload = t),
      n != null && (s.callback = n),
      (t = _n(e, s, l)),
      t !== null && (Mt(t, e, l, i), No(t, e, l));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = Je(),
      i = Ln(e),
      l = on(n, i);
    (l.tag = 2),
      t != null && (l.callback = t),
      (t = _n(e, l, i)),
      t !== null && (Mt(t, e, i, n), No(t, e, i));
  },
};
function Nc(e, t, n, i, l, s, p) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(i, s, p)
      : t.prototype && t.prototype.isPureReactComponent
        ? !Li(n, i) || !Li(l, s)
        : !0
  );
}
function Od(e, t, n) {
  var i = !1,
    l = jn,
    s = t.contextType;
  return (
    typeof s == "object" && s !== null
      ? (s = Tt(s))
      : ((l = st(t) ? Kn : Ke.current),
        (i = t.contextTypes),
        (s = (i = i != null) ? jr(e, l) : jn)),
    (t = new t(n, s)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = cl),
    (e.stateNode = t),
    (t._reactInternals = e),
    i &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = l),
      (e.__reactInternalMemoizedMaskedChildContext = s)),
    t
  );
}
function _c(e, t, n, i) {
  (e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(n, i),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, i),
    t.state !== e && cl.enqueueReplaceState(t, t.state, null);
}
function Qu(e, t, n, i) {
  var l = e.stateNode;
  (l.props = n), (l.state = e.memoizedState), (l.refs = {}), Ms(e);
  var s = t.contextType;
  typeof s == "object" && s !== null
    ? (l.context = Tt(s))
    : ((s = st(t) ? Kn : Ke.current), (l.context = jr(e, s))),
    (l.state = e.memoizedState),
    (s = t.getDerivedStateFromProps),
    typeof s == "function" && (qu(e, t, s, n), (l.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof l.getSnapshotBeforeUpdate == "function" ||
      (typeof l.UNSAFE_componentWillMount != "function" &&
        typeof l.componentWillMount != "function") ||
      ((t = l.state),
      typeof l.componentWillMount == "function" && l.componentWillMount(),
      typeof l.UNSAFE_componentWillMount == "function" &&
        l.UNSAFE_componentWillMount(),
      t !== l.state && cl.enqueueReplaceState(l, l.state, null),
      Yo(e, n, l, i),
      (l.state = e.memoizedState)),
    typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function Rr(e, t) {
  try {
    var n = "",
      i = t;
    do (n += Rh(i)), (i = i.return);
    while (i);
    var l = n;
  } catch (s) {
    l =
      `
Error generating stack: ` +
      s.message +
      `
` +
      s.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function cu(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Xu(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var av = typeof WeakMap == "function" ? WeakMap : Map;
function jd(e, t, n) {
  (n = on(-1, n)), (n.tag = 3), (n.payload = { element: null });
  var i = t.value;
  return (
    (n.callback = function () {
      bo || ((bo = !0), (rs = i)), Xu(e, t);
    }),
    n
  );
}
function zd(e, t, n) {
  (n = on(-1, n)), (n.tag = 3);
  var i = e.type.getDerivedStateFromError;
  if (typeof i == "function") {
    var l = t.value;
    (n.payload = function () {
      return i(l);
    }),
      (n.callback = function () {
        Xu(e, t);
      });
  }
  var s = e.stateNode;
  return (
    s !== null &&
      typeof s.componentDidCatch == "function" &&
      (n.callback = function () {
        Xu(e, t),
          typeof i != "function" &&
            (Pn === null ? (Pn = new Set([this])) : Pn.add(this));
        var p = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: p !== null ? p : "",
        });
      }),
    n
  );
}
function Pc(e, t, n) {
  var i = e.pingCache;
  if (i === null) {
    i = e.pingCache = new av();
    var l = new Set();
    i.set(t, l);
  } else (l = i.get(t)), l === void 0 && ((l = new Set()), i.set(t, l));
  l.has(n) || (l.add(n), (e = Cv.bind(null, e, t, n)), t.then(e, e));
}
function Lc(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Dc(e, t, n, i, l) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = l), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((t = on(-1, 1)), (t.tag = 2), _n(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var cv = cn.ReactCurrentOwner,
  lt = !1;
function Ze(e, t, n, i) {
  t.child = e === null ? sd(t, null, n, i) : Mr(t, e.child, n, i);
}
function Oc(e, t, n, i, l) {
  n = n.render;
  var s = t.ref;
  return (
    Lr(t, l),
    (i = Hs(e, t, n, i, s, l)),
    (n = $s()),
    e !== null && !lt
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~l),
        an(e, t, l))
      : (Te && n && _s(t), (t.flags |= 1), Ze(e, t, i, l), t.child)
  );
}
function jc(e, t, n, i, l) {
  if (e === null) {
    var s = n.type;
    return typeof s == "function" &&
      !Gs(s) &&
      s.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = s), Md(e, t, s, i, l))
      : ((e = jo(n.type, null, i, t, t.mode, l)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((s = e.child), !(e.lanes & l))) {
    var p = s.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : Li), n(p, i) && e.ref === t.ref)
    )
      return an(e, t, l);
  }
  return (
    (t.flags |= 1),
    (e = Dn(s, i)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function Md(e, t, n, i, l) {
  if (e !== null) {
    var s = e.memoizedProps;
    if (Li(s, i) && e.ref === t.ref)
      if (((lt = !1), (t.pendingProps = i = s), (e.lanes & l) !== 0))
        e.flags & 131072 && (lt = !0);
      else return (t.lanes = e.lanes), an(e, t, l);
  }
  return Yu(e, t, n, i, l);
}
function Ad(e, t, n) {
  var i = t.pendingProps,
    l = i.children,
    s = e !== null ? e.memoizedState : null;
  if (i.mode === "hidden")
    if (!(t.mode & 1))
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        xe(Er, dt),
        (dt |= n);
    else {
      if (!(n & 1073741824))
        return (
          (e = s !== null ? s.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          xe(Er, dt),
          (dt |= e),
          null
        );
      (t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (i = s !== null ? s.baseLanes : n),
        xe(Er, dt),
        (dt |= i);
    }
  else
    s !== null ? ((i = s.baseLanes | n), (t.memoizedState = null)) : (i = n),
      xe(Er, dt),
      (dt |= i);
  return Ze(e, t, l, n), t.child;
}
function Rd(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function Yu(e, t, n, i, l) {
  var s = st(n) ? Kn : Ke.current;
  return (
    (s = jr(t, s)),
    Lr(t, l),
    (n = Hs(e, t, n, i, s, l)),
    (i = $s()),
    e !== null && !lt
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~l),
        an(e, t, l))
      : (Te && i && _s(t), (t.flags |= 1), Ze(e, t, n, l), t.child)
  );
}
function zc(e, t, n, i, l) {
  if (st(n)) {
    var s = !0;
    Wo(t);
  } else s = !1;
  if ((Lr(t, l), t.stateNode === null))
    Lo(e, t), Od(t, n, i), Qu(t, n, i, l), (i = !0);
  else if (e === null) {
    var p = t.stateNode,
      g = t.memoizedProps;
    p.props = g;
    var y = p.context,
      E = n.contextType;
    typeof E == "object" && E !== null
      ? (E = Tt(E))
      : ((E = st(n) ? Kn : Ke.current), (E = jr(t, E)));
    var R = n.getDerivedStateFromProps,
      z =
        typeof R == "function" ||
        typeof p.getSnapshotBeforeUpdate == "function";
    z ||
      (typeof p.UNSAFE_componentWillReceiveProps != "function" &&
        typeof p.componentWillReceiveProps != "function") ||
      ((g !== i || y !== E) && _c(t, p, i, E)),
      (mn = !1);
    var D = t.memoizedState;
    (p.state = D),
      Yo(t, i, p, l),
      (y = t.memoizedState),
      g !== i || D !== y || ut.current || mn
        ? (typeof R == "function" && (qu(t, n, R, i), (y = t.memoizedState)),
          (g = mn || Nc(t, n, g, i, D, y, E))
            ? (z ||
                (typeof p.UNSAFE_componentWillMount != "function" &&
                  typeof p.componentWillMount != "function") ||
                (typeof p.componentWillMount == "function" &&
                  p.componentWillMount(),
                typeof p.UNSAFE_componentWillMount == "function" &&
                  p.UNSAFE_componentWillMount()),
              typeof p.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof p.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = i),
              (t.memoizedState = y)),
          (p.props = i),
          (p.state = y),
          (p.context = E),
          (i = g))
        : (typeof p.componentDidMount == "function" && (t.flags |= 4194308),
          (i = !1));
  } else {
    (p = t.stateNode),
      cd(e, t),
      (g = t.memoizedProps),
      (E = t.type === t.elementType ? g : Dt(t.type, g)),
      (p.props = E),
      (z = t.pendingProps),
      (D = p.context),
      (y = n.contextType),
      typeof y == "object" && y !== null
        ? (y = Tt(y))
        : ((y = st(n) ? Kn : Ke.current), (y = jr(t, y)));
    var U = n.getDerivedStateFromProps;
    (R =
      typeof U == "function" ||
      typeof p.getSnapshotBeforeUpdate == "function") ||
      (typeof p.UNSAFE_componentWillReceiveProps != "function" &&
        typeof p.componentWillReceiveProps != "function") ||
      ((g !== z || D !== y) && _c(t, p, i, y)),
      (mn = !1),
      (D = t.memoizedState),
      (p.state = D),
      Yo(t, i, p, l);
    var M = t.memoizedState;
    g !== z || D !== M || ut.current || mn
      ? (typeof U == "function" && (qu(t, n, U, i), (M = t.memoizedState)),
        (E = mn || Nc(t, n, E, i, D, M, y) || !1)
          ? (R ||
              (typeof p.UNSAFE_componentWillUpdate != "function" &&
                typeof p.componentWillUpdate != "function") ||
              (typeof p.componentWillUpdate == "function" &&
                p.componentWillUpdate(i, M, y),
              typeof p.UNSAFE_componentWillUpdate == "function" &&
                p.UNSAFE_componentWillUpdate(i, M, y)),
            typeof p.componentDidUpdate == "function" && (t.flags |= 4),
            typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof p.componentDidUpdate != "function" ||
              (g === e.memoizedProps && D === e.memoizedState) ||
              (t.flags |= 4),
            typeof p.getSnapshotBeforeUpdate != "function" ||
              (g === e.memoizedProps && D === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = i),
            (t.memoizedState = M)),
        (p.props = i),
        (p.state = M),
        (p.context = y),
        (i = E))
      : (typeof p.componentDidUpdate != "function" ||
          (g === e.memoizedProps && D === e.memoizedState) ||
          (t.flags |= 4),
        typeof p.getSnapshotBeforeUpdate != "function" ||
          (g === e.memoizedProps && D === e.memoizedState) ||
          (t.flags |= 1024),
        (i = !1));
  }
  return Ku(e, t, n, i, s, l);
}
function Ku(e, t, n, i, l, s) {
  Rd(e, t);
  var p = (t.flags & 128) !== 0;
  if (!i && !p) return l && mc(t, n, !1), an(e, t, s);
  (i = t.stateNode), (cv.current = t);
  var g =
    p && typeof n.getDerivedStateFromError != "function" ? null : i.render();
  return (
    (t.flags |= 1),
    e !== null && p
      ? ((t.child = Mr(t, e.child, null, s)), (t.child = Mr(t, null, g, s)))
      : Ze(e, t, g, s),
    (t.memoizedState = i.state),
    l && mc(t, n, !0),
    t.child
  );
}
function Id(e) {
  var t = e.stateNode;
  t.pendingContext
    ? yc(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && yc(e, t.context, !1),
    As(e, t.containerInfo);
}
function Mc(e, t, n, i, l) {
  return zr(), Ls(l), (t.flags |= 256), Ze(e, t, n, i), t.child;
}
var Gu = { dehydrated: null, treeContext: null, retryLane: 0 };
function Zu(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Fd(e, t, n) {
  var i = t.pendingProps,
    l = Ne.current,
    s = !1,
    p = (t.flags & 128) !== 0,
    g;
  if (
    ((g = p) ||
      (g = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0),
    g
      ? ((s = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (l |= 1),
    xe(Ne, l & 1),
    e === null)
  )
    return (
      Wu(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((p = i.children),
          (e = i.fallback),
          s
            ? ((i = t.mode),
              (s = t.child),
              (p = { mode: "hidden", children: p }),
              !(i & 1) && s !== null
                ? ((s.childLanes = 0), (s.pendingProps = p))
                : (s = pl(p, i, 0, null)),
              (e = Yn(e, i, n, null)),
              (s.return = t),
              (e.return = t),
              (s.sibling = e),
              (t.child = s),
              (t.child.memoizedState = Zu(n)),
              (t.memoizedState = Gu),
              e)
            : Ws(t, p))
    );
  if (((l = e.memoizedState), l !== null && ((g = l.dehydrated), g !== null)))
    return fv(e, t, p, i, g, l, n);
  if (s) {
    (s = i.fallback), (p = t.mode), (l = e.child), (g = l.sibling);
    var y = { mode: "hidden", children: i.children };
    return (
      !(p & 1) && t.child !== l
        ? ((i = t.child),
          (i.childLanes = 0),
          (i.pendingProps = y),
          (t.deletions = null))
        : ((i = Dn(l, y)), (i.subtreeFlags = l.subtreeFlags & 14680064)),
      g !== null ? (s = Dn(g, s)) : ((s = Yn(s, p, n, null)), (s.flags |= 2)),
      (s.return = t),
      (i.return = t),
      (i.sibling = s),
      (t.child = i),
      (i = s),
      (s = t.child),
      (p = e.child.memoizedState),
      (p =
        p === null
          ? Zu(n)
          : {
              baseLanes: p.baseLanes | n,
              cachePool: null,
              transitions: p.transitions,
            }),
      (s.memoizedState = p),
      (s.childLanes = e.childLanes & ~n),
      (t.memoizedState = Gu),
      i
    );
  }
  return (
    (s = e.child),
    (e = s.sibling),
    (i = Dn(s, { mode: "visible", children: i.children })),
    !(t.mode & 1) && (i.lanes = n),
    (i.return = t),
    (i.sibling = null),
    e !== null &&
      ((n = t.deletions),
      n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = i),
    (t.memoizedState = null),
    i
  );
}
function Ws(e, t) {
  return (
    (t = pl({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function go(e, t, n, i) {
  return (
    i !== null && Ls(i),
    Mr(t, e.child, null, n),
    (e = Ws(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function fv(e, t, n, i, l, s, p) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (i = cu(Error(H(422)))), go(e, t, p, i))
      : t.memoizedState !== null
        ? ((t.child = e.child), (t.flags |= 128), null)
        : ((s = i.fallback),
          (l = t.mode),
          (i = pl({ mode: "visible", children: i.children }, l, 0, null)),
          (s = Yn(s, l, p, null)),
          (s.flags |= 2),
          (i.return = t),
          (s.return = t),
          (i.sibling = s),
          (t.child = i),
          t.mode & 1 && Mr(t, e.child, null, p),
          (t.child.memoizedState = Zu(p)),
          (t.memoizedState = Gu),
          s);
  if (!(t.mode & 1)) return go(e, t, p, null);
  if (l.data === "$!") {
    if (((i = l.nextSibling && l.nextSibling.dataset), i)) var g = i.dgst;
    return (i = g), (s = Error(H(419))), (i = cu(s, i, void 0)), go(e, t, p, i);
  }
  if (((g = (p & e.childLanes) !== 0), lt || g)) {
    if (((i = He), i !== null)) {
      switch (p & -p) {
        case 4:
          l = 2;
          break;
        case 16:
          l = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          l = 32;
          break;
        case 536870912:
          l = 268435456;
          break;
        default:
          l = 0;
      }
      (l = l & (i.suspendedLanes | p) ? 0 : l),
        l !== 0 &&
          l !== s.retryLane &&
          ((s.retryLane = l), sn(e, l), Mt(i, e, l, -1));
    }
    return Ks(), (i = cu(Error(H(421)))), go(e, t, p, i);
  }
  return l.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = Ev.bind(null, e)),
      (l._reactRetry = t),
      null)
    : ((e = s.treeContext),
      (pt = Nn(l.nextSibling)),
      (ht = t),
      (Te = !0),
      (jt = null),
      e !== null &&
        ((xt[kt++] = nn),
        (xt[kt++] = rn),
        (xt[kt++] = Gn),
        (nn = e.id),
        (rn = e.overflow),
        (Gn = t)),
      (t = Ws(t, i.children)),
      (t.flags |= 4096),
      t);
}
function Ac(e, t, n) {
  e.lanes |= t;
  var i = e.alternate;
  i !== null && (i.lanes |= t), Vu(e.return, t, n);
}
function fu(e, t, n, i, l) {
  var s = e.memoizedState;
  s === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: i,
        tail: n,
        tailMode: l,
      })
    : ((s.isBackwards = t),
      (s.rendering = null),
      (s.renderingStartTime = 0),
      (s.last = i),
      (s.tail = n),
      (s.tailMode = l));
}
function Hd(e, t, n) {
  var i = t.pendingProps,
    l = i.revealOrder,
    s = i.tail;
  if ((Ze(e, t, i.children, n), (i = Ne.current), i & 2))
    (i = (i & 1) | 2), (t.flags |= 128);
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Ac(e, n, t);
        else if (e.tag === 19) Ac(e, n, t);
        else if (e.child !== null) {
          (e.child.return = e), (e = e.child);
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    i &= 1;
  }
  if ((xe(Ne, i), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; )
          (e = n.alternate),
            e !== null && Ko(e) === null && (l = n),
            (n = n.sibling);
        (n = l),
          n === null
            ? ((l = t.child), (t.child = null))
            : ((l = n.sibling), (n.sibling = null)),
          fu(t, !1, l, n, s);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (((e = l.alternate), e !== null && Ko(e) === null)) {
            t.child = l;
            break;
          }
          (e = l.sibling), (l.sibling = n), (n = l), (l = e);
        }
        fu(t, !0, n, null, s);
        break;
      case "together":
        fu(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function Lo(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function an(e, t, n) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (Jn |= t.lanes),
    !(n & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(H(153));
  if (t.child !== null) {
    for (
      e = t.child, n = Dn(e, e.pendingProps), t.child = n, n.return = t;
      e.sibling !== null;
    )
      (e = e.sibling), (n = n.sibling = Dn(e, e.pendingProps)), (n.return = t);
    n.sibling = null;
  }
  return t.child;
}
function dv(e, t, n) {
  switch (t.tag) {
    case 3:
      Id(t), zr();
      break;
    case 5:
      fd(t);
      break;
    case 1:
      st(t.type) && Wo(t);
      break;
    case 4:
      As(t, t.stateNode.containerInfo);
      break;
    case 10:
      var i = t.type._context,
        l = t.memoizedProps.value;
      xe(Qo, i._currentValue), (i._currentValue = l);
      break;
    case 13:
      if (((i = t.memoizedState), i !== null))
        return i.dehydrated !== null
          ? (xe(Ne, Ne.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
            ? Fd(e, t, n)
            : (xe(Ne, Ne.current & 1),
              (e = an(e, t, n)),
              e !== null ? e.sibling : null);
      xe(Ne, Ne.current & 1);
      break;
    case 19:
      if (((i = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (i) return Hd(e, t, n);
        t.flags |= 128;
      }
      if (
        ((l = t.memoizedState),
        l !== null &&
          ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
        xe(Ne, Ne.current),
        i)
      )
        break;
      return null;
    case 22:
    case 23:
      return (t.lanes = 0), Ad(e, t, n);
  }
  return an(e, t, n);
}
var $d, Ju, Ud, Bd;
$d = function (e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      (n.child.return = n), (n = n.child);
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    (n.sibling.return = n.return), (n = n.sibling);
  }
};
Ju = function () {};
Ud = function (e, t, n, i) {
  var l = e.memoizedProps;
  if (l !== i) {
    (e = t.stateNode), qn(Yt.current);
    var s = null;
    switch (n) {
      case "input":
        (l = Su(e, l)), (i = Su(e, i)), (s = []);
        break;
      case "select":
        (l = Pe({}, l, { value: void 0 })),
          (i = Pe({}, i, { value: void 0 })),
          (s = []);
        break;
      case "textarea":
        (l = Cu(e, l)), (i = Cu(e, i)), (s = []);
        break;
      default:
        typeof l.onClick != "function" &&
          typeof i.onClick == "function" &&
          (e.onclick = Uo);
    }
    Tu(n, i);
    var p;
    n = null;
    for (E in l)
      if (!i.hasOwnProperty(E) && l.hasOwnProperty(E) && l[E] != null)
        if (E === "style") {
          var g = l[E];
          for (p in g) g.hasOwnProperty(p) && (n || (n = {}), (n[p] = ""));
        } else
          E !== "dangerouslySetInnerHTML" &&
            E !== "children" &&
            E !== "suppressContentEditableWarning" &&
            E !== "suppressHydrationWarning" &&
            E !== "autoFocus" &&
            (ki.hasOwnProperty(E)
              ? s || (s = [])
              : (s = s || []).push(E, null));
    for (E in i) {
      var y = i[E];
      if (
        ((g = l != null ? l[E] : void 0),
        i.hasOwnProperty(E) && y !== g && (y != null || g != null))
      )
        if (E === "style")
          if (g) {
            for (p in g)
              !g.hasOwnProperty(p) ||
                (y && y.hasOwnProperty(p)) ||
                (n || (n = {}), (n[p] = ""));
            for (p in y)
              y.hasOwnProperty(p) &&
                g[p] !== y[p] &&
                (n || (n = {}), (n[p] = y[p]));
          } else n || (s || (s = []), s.push(E, n)), (n = y);
        else
          E === "dangerouslySetInnerHTML"
            ? ((y = y ? y.__html : void 0),
              (g = g ? g.__html : void 0),
              y != null && g !== y && (s = s || []).push(E, y))
            : E === "children"
              ? (typeof y != "string" && typeof y != "number") ||
                (s = s || []).push(E, "" + y)
              : E !== "suppressContentEditableWarning" &&
                E !== "suppressHydrationWarning" &&
                (ki.hasOwnProperty(E)
                  ? (y != null && E === "onScroll" && ke("scroll", e),
                    s || g === y || (s = []))
                  : (s = s || []).push(E, y));
    }
    n && (s = s || []).push("style", n);
    var E = s;
    (t.updateQueue = E) && (t.flags |= 4);
  }
};
Bd = function (e, t, n, i) {
  n !== i && (t.flags |= 4);
};
function ui(e, t) {
  if (!Te)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          t.alternate !== null && (n = t), (t = t.sibling);
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var i = null; n !== null; )
          n.alternate !== null && (i = n), (n = n.sibling);
        i === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (i.sibling = null);
    }
}
function Xe(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    i = 0;
  if (t)
    for (var l = e.child; l !== null; )
      (n |= l.lanes | l.childLanes),
        (i |= l.subtreeFlags & 14680064),
        (i |= l.flags & 14680064),
        (l.return = e),
        (l = l.sibling);
  else
    for (l = e.child; l !== null; )
      (n |= l.lanes | l.childLanes),
        (i |= l.subtreeFlags),
        (i |= l.flags),
        (l.return = e),
        (l = l.sibling);
  return (e.subtreeFlags |= i), (e.childLanes = n), t;
}
function pv(e, t, n) {
  var i = t.pendingProps;
  switch ((Ps(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return Xe(t), null;
    case 1:
      return st(t.type) && Bo(), Xe(t), null;
    case 3:
      return (
        (i = t.stateNode),
        Ar(),
        Ce(ut),
        Ce(Ke),
        Is(),
        i.pendingContext &&
          ((i.context = i.pendingContext), (i.pendingContext = null)),
        (e === null || e.child === null) &&
          (po(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), jt !== null && (ls(jt), (jt = null)))),
        Ju(e, t),
        Xe(t),
        null
      );
    case 5:
      Rs(t);
      var l = qn(Mi.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        Ud(e, t, n, i, l),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152));
      else {
        if (!i) {
          if (t.stateNode === null) throw Error(H(166));
          return Xe(t), null;
        }
        if (((e = qn(Yt.current)), po(t))) {
          (i = t.stateNode), (n = t.type);
          var s = t.memoizedProps;
          switch (((i[Qt] = t), (i[ji] = s), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              ke("cancel", i), ke("close", i);
              break;
            case "iframe":
            case "object":
            case "embed":
              ke("load", i);
              break;
            case "video":
            case "audio":
              for (l = 0; l < di.length; l++) ke(di[l], i);
              break;
            case "source":
              ke("error", i);
              break;
            case "img":
            case "image":
            case "link":
              ke("error", i), ke("load", i);
              break;
            case "details":
              ke("toggle", i);
              break;
            case "input":
              Va(i, s), ke("invalid", i);
              break;
            case "select":
              (i._wrapperState = { wasMultiple: !!s.multiple }),
                ke("invalid", i);
              break;
            case "textarea":
              Qa(i, s), ke("invalid", i);
          }
          Tu(n, s), (l = null);
          for (var p in s)
            if (s.hasOwnProperty(p)) {
              var g = s[p];
              p === "children"
                ? typeof g == "string"
                  ? i.textContent !== g &&
                    (s.suppressHydrationWarning !== !0 &&
                      fo(i.textContent, g, e),
                    (l = ["children", g]))
                  : typeof g == "number" &&
                    i.textContent !== "" + g &&
                    (s.suppressHydrationWarning !== !0 &&
                      fo(i.textContent, g, e),
                    (l = ["children", "" + g]))
                : ki.hasOwnProperty(p) &&
                  g != null &&
                  p === "onScroll" &&
                  ke("scroll", i);
            }
          switch (n) {
            case "input":
              ro(i), qa(i, s, !0);
              break;
            case "textarea":
              ro(i), Xa(i);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof s.onClick == "function" && (i.onclick = Uo);
          }
          (i = l), (t.updateQueue = i), i !== null && (t.flags |= 4);
        } else {
          (p = l.nodeType === 9 ? l : l.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = vf(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = p.createElement("div")),
                  (e.innerHTML = "<script><\/script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof i.is == "string"
                  ? (e = p.createElement(n, { is: i.is }))
                  : ((e = p.createElement(n)),
                    n === "select" &&
                      ((p = e),
                      i.multiple
                        ? (p.multiple = !0)
                        : i.size && (p.size = i.size)))
              : (e = p.createElementNS(e, n)),
            (e[Qt] = t),
            (e[ji] = i),
            $d(e, t, !1, !1),
            (t.stateNode = e);
          e: {
            switch (((p = Nu(n, i)), n)) {
              case "dialog":
                ke("cancel", e), ke("close", e), (l = i);
                break;
              case "iframe":
              case "object":
              case "embed":
                ke("load", e), (l = i);
                break;
              case "video":
              case "audio":
                for (l = 0; l < di.length; l++) ke(di[l], e);
                l = i;
                break;
              case "source":
                ke("error", e), (l = i);
                break;
              case "img":
              case "image":
              case "link":
                ke("error", e), ke("load", e), (l = i);
                break;
              case "details":
                ke("toggle", e), (l = i);
                break;
              case "input":
                Va(e, i), (l = Su(e, i)), ke("invalid", e);
                break;
              case "option":
                l = i;
                break;
              case "select":
                (e._wrapperState = { wasMultiple: !!i.multiple }),
                  (l = Pe({}, i, { value: void 0 })),
                  ke("invalid", e);
                break;
              case "textarea":
                Qa(e, i), (l = Cu(e, i)), ke("invalid", e);
                break;
              default:
                l = i;
            }
            Tu(n, l), (g = l);
            for (s in g)
              if (g.hasOwnProperty(s)) {
                var y = g[s];
                s === "style"
                  ? wf(e, y)
                  : s === "dangerouslySetInnerHTML"
                    ? ((y = y ? y.__html : void 0), y != null && yf(e, y))
                    : s === "children"
                      ? typeof y == "string"
                        ? (n !== "textarea" || y !== "") && Ci(e, y)
                        : typeof y == "number" && Ci(e, "" + y)
                      : s !== "suppressContentEditableWarning" &&
                        s !== "suppressHydrationWarning" &&
                        s !== "autoFocus" &&
                        (ki.hasOwnProperty(s)
                          ? y != null && s === "onScroll" && ke("scroll", e)
                          : y != null && ps(e, s, y, p));
              }
            switch (n) {
              case "input":
                ro(e), qa(e, i, !1);
                break;
              case "textarea":
                ro(e), Xa(e);
                break;
              case "option":
                i.value != null && e.setAttribute("value", "" + On(i.value));
                break;
              case "select":
                (e.multiple = !!i.multiple),
                  (s = i.value),
                  s != null
                    ? Tr(e, !!i.multiple, s, !1)
                    : i.defaultValue != null &&
                      Tr(e, !!i.multiple, i.defaultValue, !0);
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = Uo);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                i = !!i.autoFocus;
                break e;
              case "img":
                i = !0;
                break e;
              default:
                i = !1;
            }
          }
          i && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return Xe(t), null;
    case 6:
      if (e && t.stateNode != null) Bd(e, t, e.memoizedProps, i);
      else {
        if (typeof i != "string" && t.stateNode === null) throw Error(H(166));
        if (((n = qn(Mi.current)), qn(Yt.current), po(t))) {
          if (
            ((i = t.stateNode),
            (n = t.memoizedProps),
            (i[Qt] = t),
            (s = i.nodeValue !== n) && ((e = ht), e !== null))
          )
            switch (e.tag) {
              case 3:
                fo(i.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  fo(i.nodeValue, n, (e.mode & 1) !== 0);
            }
          s && (t.flags |= 4);
        } else
          (i = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(i)),
            (i[Qt] = t),
            (t.stateNode = i);
      }
      return Xe(t), null;
    case 13:
      if (
        (Ce(Ne),
        (i = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (Te && pt !== null && t.mode & 1 && !(t.flags & 128))
          ld(), zr(), (t.flags |= 98560), (s = !1);
        else if (((s = po(t)), i !== null && i.dehydrated !== null)) {
          if (e === null) {
            if (!s) throw Error(H(318));
            if (
              ((s = t.memoizedState),
              (s = s !== null ? s.dehydrated : null),
              !s)
            )
              throw Error(H(317));
            s[Qt] = t;
          } else
            zr(), !(t.flags & 128) && (t.memoizedState = null), (t.flags |= 4);
          Xe(t), (s = !1);
        } else jt !== null && (ls(jt), (jt = null)), (s = !0);
        if (!s) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((i = i !== null),
          i !== (e !== null && e.memoizedState !== null) &&
            i &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || Ne.current & 1 ? Ie === 0 && (Ie = 3) : Ks())),
          t.updateQueue !== null && (t.flags |= 4),
          Xe(t),
          null);
    case 4:
      return (
        Ar(), Ju(e, t), e === null && Di(t.stateNode.containerInfo), Xe(t), null
      );
    case 10:
      return js(t.type._context), Xe(t), null;
    case 17:
      return st(t.type) && Bo(), Xe(t), null;
    case 19:
      if ((Ce(Ne), (s = t.memoizedState), s === null)) return Xe(t), null;
      if (((i = (t.flags & 128) !== 0), (p = s.rendering), p === null))
        if (i) ui(s, !1);
        else {
          if (Ie !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((p = Ko(e)), p !== null)) {
                for (
                  t.flags |= 128,
                    ui(s, !1),
                    i = p.updateQueue,
                    i !== null && ((t.updateQueue = i), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    i = n,
                    n = t.child;
                  n !== null;
                )
                  (s = n),
                    (e = i),
                    (s.flags &= 14680066),
                    (p = s.alternate),
                    p === null
                      ? ((s.childLanes = 0),
                        (s.lanes = e),
                        (s.child = null),
                        (s.subtreeFlags = 0),
                        (s.memoizedProps = null),
                        (s.memoizedState = null),
                        (s.updateQueue = null),
                        (s.dependencies = null),
                        (s.stateNode = null))
                      : ((s.childLanes = p.childLanes),
                        (s.lanes = p.lanes),
                        (s.child = p.child),
                        (s.subtreeFlags = 0),
                        (s.deletions = null),
                        (s.memoizedProps = p.memoizedProps),
                        (s.memoizedState = p.memoizedState),
                        (s.updateQueue = p.updateQueue),
                        (s.type = p.type),
                        (e = p.dependencies),
                        (s.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (n = n.sibling);
                return xe(Ne, (Ne.current & 1) | 2), t.child;
              }
              e = e.sibling;
            }
          s.tail !== null &&
            ze() > Ir &&
            ((t.flags |= 128), (i = !0), ui(s, !1), (t.lanes = 4194304));
        }
      else {
        if (!i)
          if (((e = Ko(p)), e !== null)) {
            if (
              ((t.flags |= 128),
              (i = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              ui(s, !0),
              s.tail === null && s.tailMode === "hidden" && !p.alternate && !Te)
            )
              return Xe(t), null;
          } else
            2 * ze() - s.renderingStartTime > Ir &&
              n !== 1073741824 &&
              ((t.flags |= 128), (i = !0), ui(s, !1), (t.lanes = 4194304));
        s.isBackwards
          ? ((p.sibling = t.child), (t.child = p))
          : ((n = s.last),
            n !== null ? (n.sibling = p) : (t.child = p),
            (s.last = p));
      }
      return s.tail !== null
        ? ((t = s.tail),
          (s.rendering = t),
          (s.tail = t.sibling),
          (s.renderingStartTime = ze()),
          (t.sibling = null),
          (n = Ne.current),
          xe(Ne, i ? (n & 1) | 2 : n & 1),
          t)
        : (Xe(t), null);
    case 22:
    case 23:
      return (
        Ys(),
        (i = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== i && (t.flags |= 8192),
        i && t.mode & 1
          ? dt & 1073741824 && (Xe(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : Xe(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(H(156, t.tag));
}
function hv(e, t) {
  switch ((Ps(t), t.tag)) {
    case 1:
      return (
        st(t.type) && Bo(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        Ar(),
        Ce(ut),
        Ce(Ke),
        Is(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return Rs(t), null;
    case 13:
      if (
        (Ce(Ne), (e = t.memoizedState), e !== null && e.dehydrated !== null)
      ) {
        if (t.alternate === null) throw Error(H(340));
        zr();
      }
      return (
        (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return Ce(Ne), null;
    case 4:
      return Ar(), null;
    case 10:
      return js(t.type._context), null;
    case 22:
    case 23:
      return Ys(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var vo = !1,
  Ye = !1,
  gv = typeof WeakSet == "function" ? WeakSet : Set,
  Y = null;
function Cr(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (i) {
        De(e, t, i);
      }
    else n.current = null;
}
function bu(e, t, n) {
  try {
    n();
  } catch (i) {
    De(e, t, i);
  }
}
var Rc = !1;
function vv(e, t) {
  if (((Ru = Fo), (e = Xf()), Ns(e))) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var i = n.getSelection && n.getSelection();
        if (i && i.rangeCount !== 0) {
          n = i.anchorNode;
          var l = i.anchorOffset,
            s = i.focusNode;
          i = i.focusOffset;
          try {
            n.nodeType, s.nodeType;
          } catch {
            n = null;
            break e;
          }
          var p = 0,
            g = -1,
            y = -1,
            E = 0,
            R = 0,
            z = e,
            D = null;
          t: for (;;) {
            for (
              var U;
              z !== n || (l !== 0 && z.nodeType !== 3) || (g = p + l),
                z !== s || (i !== 0 && z.nodeType !== 3) || (y = p + i),
                z.nodeType === 3 && (p += z.nodeValue.length),
                (U = z.firstChild) !== null;
            )
              (D = z), (z = U);
            for (;;) {
              if (z === e) break t;
              if (
                (D === n && ++E === l && (g = p),
                D === s && ++R === i && (y = p),
                (U = z.nextSibling) !== null)
              )
                break;
              (z = D), (D = z.parentNode);
            }
            z = U;
          }
          n = g === -1 || y === -1 ? null : { start: g, end: y };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Iu = { focusedElem: e, selectionRange: n }, Fo = !1, Y = t; Y !== null; )
    if (((t = Y), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      (e.return = t), (Y = e);
    else
      for (; Y !== null; ) {
        t = Y;
        try {
          var M = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (M !== null) {
                  var A = M.memoizedProps,
                    pe = M.memoizedState,
                    S = t.stateNode,
                    x = S.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? A : Dt(t.type, A),
                      pe,
                    );
                  S.__reactInternalSnapshotBeforeUpdate = x;
                }
                break;
              case 3:
                var T = t.stateNode.containerInfo;
                T.nodeType === 1
                  ? (T.textContent = "")
                  : T.nodeType === 9 &&
                    T.documentElement &&
                    T.removeChild(T.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(H(163));
            }
        } catch (I) {
          De(t, t.return, I);
        }
        if (((e = t.sibling), e !== null)) {
          (e.return = t.return), (Y = e);
          break;
        }
        Y = t.return;
      }
  return (M = Rc), (Rc = !1), M;
}
function wi(e, t, n) {
  var i = t.updateQueue;
  if (((i = i !== null ? i.lastEffect : null), i !== null)) {
    var l = (i = i.next);
    do {
      if ((l.tag & e) === e) {
        var s = l.destroy;
        (l.destroy = void 0), s !== void 0 && bu(t, n, s);
      }
      l = l.next;
    } while (l !== i);
  }
}
function fl(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var i = n.create;
        n.destroy = i();
      }
      n = n.next;
    } while (n !== t);
  }
}
function es(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function Wd(e) {
  var t = e.alternate;
  t !== null && ((e.alternate = null), Wd(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[Qt], delete t[ji], delete t[$u], delete t[Jg], delete t[bg])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null);
}
function Vd(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Ic(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || Vd(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      (e.child.return = e), (e = e.child);
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function ts(e, t, n) {
  var i = e.tag;
  if (i === 5 || i === 6)
    (e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = Uo));
  else if (i !== 4 && ((e = e.child), e !== null))
    for (ts(e, t, n), e = e.sibling; e !== null; ) ts(e, t, n), (e = e.sibling);
}
function ns(e, t, n) {
  var i = e.tag;
  if (i === 5 || i === 6)
    (e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (i !== 4 && ((e = e.child), e !== null))
    for (ns(e, t, n), e = e.sibling; e !== null; ) ns(e, t, n), (e = e.sibling);
}
var Be = null,
  Ot = !1;
function vn(e, t, n) {
  for (n = n.child; n !== null; ) qd(e, t, n), (n = n.sibling);
}
function qd(e, t, n) {
  if (Xt && typeof Xt.onCommitFiberUnmount == "function")
    try {
      Xt.onCommitFiberUnmount(rl, n);
    } catch {}
  switch (n.tag) {
    case 5:
      Ye || Cr(n, t);
    case 6:
      var i = Be,
        l = Ot;
      (Be = null),
        vn(e, t, n),
        (Be = i),
        (Ot = l),
        Be !== null &&
          (Ot
            ? ((e = Be),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : Be.removeChild(n.stateNode));
      break;
    case 18:
      Be !== null &&
        (Ot
          ? ((e = Be),
            (n = n.stateNode),
            e.nodeType === 8
              ? iu(e.parentNode, n)
              : e.nodeType === 1 && iu(e, n),
            _i(e))
          : iu(Be, n.stateNode));
      break;
    case 4:
      (i = Be),
        (l = Ot),
        (Be = n.stateNode.containerInfo),
        (Ot = !0),
        vn(e, t, n),
        (Be = i),
        (Ot = l);
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !Ye &&
        ((i = n.updateQueue), i !== null && ((i = i.lastEffect), i !== null))
      ) {
        l = i = i.next;
        do {
          var s = l,
            p = s.destroy;
          (s = s.tag),
            p !== void 0 && (s & 2 || s & 4) && bu(n, t, p),
            (l = l.next);
        } while (l !== i);
      }
      vn(e, t, n);
      break;
    case 1:
      if (
        !Ye &&
        (Cr(n, t),
        (i = n.stateNode),
        typeof i.componentWillUnmount == "function")
      )
        try {
          (i.props = n.memoizedProps),
            (i.state = n.memoizedState),
            i.componentWillUnmount();
        } catch (g) {
          De(n, t, g);
        }
      vn(e, t, n);
      break;
    case 21:
      vn(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((Ye = (i = Ye) || n.memoizedState !== null), vn(e, t, n), (Ye = i))
        : vn(e, t, n);
      break;
    default:
      vn(e, t, n);
  }
}
function Fc(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new gv()),
      t.forEach(function (i) {
        var l = Tv.bind(null, e, i);
        n.has(i) || (n.add(i), i.then(l, l));
      });
  }
}
function Lt(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var i = 0; i < n.length; i++) {
      var l = n[i];
      try {
        var s = e,
          p = t,
          g = p;
        e: for (; g !== null; ) {
          switch (g.tag) {
            case 5:
              (Be = g.stateNode), (Ot = !1);
              break e;
            case 3:
              (Be = g.stateNode.containerInfo), (Ot = !0);
              break e;
            case 4:
              (Be = g.stateNode.containerInfo), (Ot = !0);
              break e;
          }
          g = g.return;
        }
        if (Be === null) throw Error(H(160));
        qd(s, p, l), (Be = null), (Ot = !1);
        var y = l.alternate;
        y !== null && (y.return = null), (l.return = null);
      } catch (E) {
        De(l, t, E);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; ) Qd(t, e), (t = t.sibling);
}
function Qd(e, t) {
  var n = e.alternate,
    i = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((Lt(t, e), Vt(e), i & 4)) {
        try {
          wi(3, e, e.return), fl(3, e);
        } catch (A) {
          De(e, e.return, A);
        }
        try {
          wi(5, e, e.return);
        } catch (A) {
          De(e, e.return, A);
        }
      }
      break;
    case 1:
      Lt(t, e), Vt(e), i & 512 && n !== null && Cr(n, n.return);
      break;
    case 5:
      if (
        (Lt(t, e),
        Vt(e),
        i & 512 && n !== null && Cr(n, n.return),
        e.flags & 32)
      ) {
        var l = e.stateNode;
        try {
          Ci(l, "");
        } catch (A) {
          De(e, e.return, A);
        }
      }
      if (i & 4 && ((l = e.stateNode), l != null)) {
        var s = e.memoizedProps,
          p = n !== null ? n.memoizedProps : s,
          g = e.type,
          y = e.updateQueue;
        if (((e.updateQueue = null), y !== null))
          try {
            g === "input" && s.type === "radio" && s.name != null && hf(l, s),
              Nu(g, p);
            var E = Nu(g, s);
            for (p = 0; p < y.length; p += 2) {
              var R = y[p],
                z = y[p + 1];
              R === "style"
                ? wf(l, z)
                : R === "dangerouslySetInnerHTML"
                  ? yf(l, z)
                  : R === "children"
                    ? Ci(l, z)
                    : ps(l, R, z, E);
            }
            switch (g) {
              case "input":
                xu(l, s);
                break;
              case "textarea":
                gf(l, s);
                break;
              case "select":
                var D = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!s.multiple;
                var U = s.value;
                U != null
                  ? Tr(l, !!s.multiple, U, !1)
                  : D !== !!s.multiple &&
                    (s.defaultValue != null
                      ? Tr(l, !!s.multiple, s.defaultValue, !0)
                      : Tr(l, !!s.multiple, s.multiple ? [] : "", !1));
            }
            l[ji] = s;
          } catch (A) {
            De(e, e.return, A);
          }
      }
      break;
    case 6:
      if ((Lt(t, e), Vt(e), i & 4)) {
        if (e.stateNode === null) throw Error(H(162));
        (l = e.stateNode), (s = e.memoizedProps);
        try {
          l.nodeValue = s;
        } catch (A) {
          De(e, e.return, A);
        }
      }
      break;
    case 3:
      if (
        (Lt(t, e), Vt(e), i & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          _i(t.containerInfo);
        } catch (A) {
          De(e, e.return, A);
        }
      break;
    case 4:
      Lt(t, e), Vt(e);
      break;
    case 13:
      Lt(t, e),
        Vt(e),
        (l = e.child),
        l.flags & 8192 &&
          ((s = l.memoizedState !== null),
          (l.stateNode.isHidden = s),
          !s ||
            (l.alternate !== null && l.alternate.memoizedState !== null) ||
            (Qs = ze())),
        i & 4 && Fc(e);
      break;
    case 22:
      if (
        ((R = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((Ye = (E = Ye) || R), Lt(t, e), (Ye = E)) : Lt(t, e),
        Vt(e),
        i & 8192)
      ) {
        if (
          ((E = e.memoizedState !== null),
          (e.stateNode.isHidden = E) && !R && e.mode & 1)
        )
          for (Y = e, R = e.child; R !== null; ) {
            for (z = Y = R; Y !== null; ) {
              switch (((D = Y), (U = D.child), D.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  wi(4, D, D.return);
                  break;
                case 1:
                  Cr(D, D.return);
                  var M = D.stateNode;
                  if (typeof M.componentWillUnmount == "function") {
                    (i = D), (n = D.return);
                    try {
                      (t = i),
                        (M.props = t.memoizedProps),
                        (M.state = t.memoizedState),
                        M.componentWillUnmount();
                    } catch (A) {
                      De(i, n, A);
                    }
                  }
                  break;
                case 5:
                  Cr(D, D.return);
                  break;
                case 22:
                  if (D.memoizedState !== null) {
                    $c(z);
                    continue;
                  }
              }
              U !== null ? ((U.return = D), (Y = U)) : $c(z);
            }
            R = R.sibling;
          }
        e: for (R = null, z = e; ; ) {
          if (z.tag === 5) {
            if (R === null) {
              R = z;
              try {
                (l = z.stateNode),
                  E
                    ? ((s = l.style),
                      typeof s.setProperty == "function"
                        ? s.setProperty("display", "none", "important")
                        : (s.display = "none"))
                    : ((g = z.stateNode),
                      (y = z.memoizedProps.style),
                      (p =
                        y != null && y.hasOwnProperty("display")
                          ? y.display
                          : null),
                      (g.style.display = mf("display", p)));
              } catch (A) {
                De(e, e.return, A);
              }
            }
          } else if (z.tag === 6) {
            if (R === null)
              try {
                z.stateNode.nodeValue = E ? "" : z.memoizedProps;
              } catch (A) {
                De(e, e.return, A);
              }
          } else if (
            ((z.tag !== 22 && z.tag !== 23) ||
              z.memoizedState === null ||
              z === e) &&
            z.child !== null
          ) {
            (z.child.return = z), (z = z.child);
            continue;
          }
          if (z === e) break e;
          for (; z.sibling === null; ) {
            if (z.return === null || z.return === e) break e;
            R === z && (R = null), (z = z.return);
          }
          R === z && (R = null), (z.sibling.return = z.return), (z = z.sibling);
        }
      }
      break;
    case 19:
      Lt(t, e), Vt(e), i & 4 && Fc(e);
      break;
    case 21:
      break;
    default:
      Lt(t, e), Vt(e);
  }
}
function Vt(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Vd(n)) {
            var i = n;
            break e;
          }
          n = n.return;
        }
        throw Error(H(160));
      }
      switch (i.tag) {
        case 5:
          var l = i.stateNode;
          i.flags & 32 && (Ci(l, ""), (i.flags &= -33));
          var s = Ic(e);
          ns(e, s, l);
          break;
        case 3:
        case 4:
          var p = i.stateNode.containerInfo,
            g = Ic(e);
          ts(e, g, p);
          break;
        default:
          throw Error(H(161));
      }
    } catch (y) {
      De(e, e.return, y);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function yv(e, t, n) {
  (Y = e), Xd(e);
}
function Xd(e, t, n) {
  for (var i = (e.mode & 1) !== 0; Y !== null; ) {
    var l = Y,
      s = l.child;
    if (l.tag === 22 && i) {
      var p = l.memoizedState !== null || vo;
      if (!p) {
        var g = l.alternate,
          y = (g !== null && g.memoizedState !== null) || Ye;
        g = vo;
        var E = Ye;
        if (((vo = p), (Ye = y) && !E))
          for (Y = l; Y !== null; )
            (p = Y),
              (y = p.child),
              p.tag === 22 && p.memoizedState !== null
                ? Uc(l)
                : y !== null
                  ? ((y.return = p), (Y = y))
                  : Uc(l);
        for (; s !== null; ) (Y = s), Xd(s), (s = s.sibling);
        (Y = l), (vo = g), (Ye = E);
      }
      Hc(e);
    } else
      l.subtreeFlags & 8772 && s !== null ? ((s.return = l), (Y = s)) : Hc(e);
  }
}
function Hc(e) {
  for (; Y !== null; ) {
    var t = Y;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Ye || fl(5, t);
              break;
            case 1:
              var i = t.stateNode;
              if (t.flags & 4 && !Ye)
                if (n === null) i.componentDidMount();
                else {
                  var l =
                    t.elementType === t.type
                      ? n.memoizedProps
                      : Dt(t.type, n.memoizedProps);
                  i.componentDidUpdate(
                    l,
                    n.memoizedState,
                    i.__reactInternalSnapshotBeforeUpdate,
                  );
                }
              var s = t.updateQueue;
              s !== null && Cc(t, s, i);
              break;
            case 3:
              var p = t.updateQueue;
              if (p !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                Cc(t, p, n);
              }
              break;
            case 5:
              var g = t.stateNode;
              if (n === null && t.flags & 4) {
                n = g;
                var y = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    y.autoFocus && n.focus();
                    break;
                  case "img":
                    y.src && (n.src = y.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var E = t.alternate;
                if (E !== null) {
                  var R = E.memoizedState;
                  if (R !== null) {
                    var z = R.dehydrated;
                    z !== null && _i(z);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(H(163));
          }
        Ye || (t.flags & 512 && es(t));
      } catch (D) {
        De(t, t.return, D);
      }
    }
    if (t === e) {
      Y = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      (n.return = t.return), (Y = n);
      break;
    }
    Y = t.return;
  }
}
function $c(e) {
  for (; Y !== null; ) {
    var t = Y;
    if (t === e) {
      Y = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      (n.return = t.return), (Y = n);
      break;
    }
    Y = t.return;
  }
}
function Uc(e) {
  for (; Y !== null; ) {
    var t = Y;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            fl(4, t);
          } catch (y) {
            De(t, n, y);
          }
          break;
        case 1:
          var i = t.stateNode;
          if (typeof i.componentDidMount == "function") {
            var l = t.return;
            try {
              i.componentDidMount();
            } catch (y) {
              De(t, l, y);
            }
          }
          var s = t.return;
          try {
            es(t);
          } catch (y) {
            De(t, s, y);
          }
          break;
        case 5:
          var p = t.return;
          try {
            es(t);
          } catch (y) {
            De(t, p, y);
          }
      }
    } catch (y) {
      De(t, t.return, y);
    }
    if (t === e) {
      Y = null;
      break;
    }
    var g = t.sibling;
    if (g !== null) {
      (g.return = t.return), (Y = g);
      break;
    }
    Y = t.return;
  }
}
var mv = Math.ceil,
  Jo = cn.ReactCurrentDispatcher,
  Vs = cn.ReactCurrentOwner,
  Et = cn.ReactCurrentBatchConfig,
  ge = 0,
  He = null,
  Me = null,
  We = 0,
  dt = 0,
  Er = Mn(0),
  Ie = 0,
  Fi = null,
  Jn = 0,
  dl = 0,
  qs = 0,
  Si = null,
  ot = null,
  Qs = 0,
  Ir = 1 / 0,
  en = null,
  bo = !1,
  rs = null,
  Pn = null,
  yo = !1,
  kn = null,
  el = 0,
  xi = 0,
  is = null,
  Do = -1,
  Oo = 0;
function Je() {
  return ge & 6 ? ze() : Do !== -1 ? Do : (Do = ze());
}
function Ln(e) {
  return e.mode & 1
    ? ge & 2 && We !== 0
      ? We & -We
      : tv.transition !== null
        ? (Oo === 0 && (Oo = Of()), Oo)
        : ((e = we),
          e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : Ff(e.type))),
          e)
    : 1;
}
function Mt(e, t, n, i) {
  if (50 < xi) throw ((xi = 0), (is = null), Error(H(185)));
  $i(e, n, i),
    (!(ge & 2) || e !== He) &&
      (e === He && (!(ge & 2) && (dl |= n), Ie === 4 && Sn(e, We)),
      at(e, i),
      n === 1 && ge === 0 && !(t.mode & 1) && ((Ir = ze() + 500), sl && An()));
}
function at(e, t) {
  var n = e.callbackNode;
  tg(e, t);
  var i = Io(e, e === He ? We : 0);
  if (i === 0)
    n !== null && Ga(n), (e.callbackNode = null), (e.callbackPriority = 0);
  else if (((t = i & -i), e.callbackPriority !== t)) {
    if ((n != null && Ga(n), t === 1))
      e.tag === 0 ? ev(Bc.bind(null, e)) : rd(Bc.bind(null, e)),
        Gg(function () {
          !(ge & 6) && An();
        }),
        (n = null);
    else {
      switch (jf(i)) {
        case 1:
          n = ms;
          break;
        case 4:
          n = Lf;
          break;
        case 16:
          n = Ro;
          break;
        case 536870912:
          n = Df;
          break;
        default:
          n = Ro;
      }
      n = tp(n, Yd.bind(null, e));
    }
    (e.callbackPriority = t), (e.callbackNode = n);
  }
}
function Yd(e, t) {
  if (((Do = -1), (Oo = 0), ge & 6)) throw Error(H(327));
  var n = e.callbackNode;
  if (Dr() && e.callbackNode !== n) return null;
  var i = Io(e, e === He ? We : 0);
  if (i === 0) return null;
  if (i & 30 || i & e.expiredLanes || t) t = tl(e, i);
  else {
    t = i;
    var l = ge;
    ge |= 2;
    var s = Gd();
    (He !== e || We !== t) && ((en = null), (Ir = ze() + 500), Xn(e, t));
    do
      try {
        xv();
        break;
      } catch (g) {
        Kd(e, g);
      }
    while (1);
    Os(),
      (Jo.current = s),
      (ge = l),
      Me !== null ? (t = 0) : ((He = null), (We = 0), (t = Ie));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((l = Ou(e)), l !== 0 && ((i = l), (t = os(e, l)))), t === 1)
    )
      throw ((n = Fi), Xn(e, 0), Sn(e, i), at(e, ze()), n);
    if (t === 6) Sn(e, i);
    else {
      if (
        ((l = e.current.alternate),
        !(i & 30) &&
          !wv(l) &&
          ((t = tl(e, i)),
          t === 2 && ((s = Ou(e)), s !== 0 && ((i = s), (t = os(e, s)))),
          t === 1))
      )
        throw ((n = Fi), Xn(e, 0), Sn(e, i), at(e, ze()), n);
      switch (((e.finishedWork = l), (e.finishedLanes = i), t)) {
        case 0:
        case 1:
          throw Error(H(345));
        case 2:
          Bn(e, ot, en);
          break;
        case 3:
          if (
            (Sn(e, i), (i & 130023424) === i && ((t = Qs + 500 - ze()), 10 < t))
          ) {
            if (Io(e, 0) !== 0) break;
            if (((l = e.suspendedLanes), (l & i) !== i)) {
              Je(), (e.pingedLanes |= e.suspendedLanes & l);
              break;
            }
            e.timeoutHandle = Hu(Bn.bind(null, e, ot, en), t);
            break;
          }
          Bn(e, ot, en);
          break;
        case 4:
          if ((Sn(e, i), (i & 4194240) === i)) break;
          for (t = e.eventTimes, l = -1; 0 < i; ) {
            var p = 31 - zt(i);
            (s = 1 << p), (p = t[p]), p > l && (l = p), (i &= ~s);
          }
          if (
            ((i = l),
            (i = ze() - i),
            (i =
              (120 > i
                ? 120
                : 480 > i
                  ? 480
                  : 1080 > i
                    ? 1080
                    : 1920 > i
                      ? 1920
                      : 3e3 > i
                        ? 3e3
                        : 4320 > i
                          ? 4320
                          : 1960 * mv(i / 1960)) - i),
            10 < i)
          ) {
            e.timeoutHandle = Hu(Bn.bind(null, e, ot, en), i);
            break;
          }
          Bn(e, ot, en);
          break;
        case 5:
          Bn(e, ot, en);
          break;
        default:
          throw Error(H(329));
      }
    }
  }
  return at(e, ze()), e.callbackNode === n ? Yd.bind(null, e) : null;
}
function os(e, t) {
  var n = Si;
  return (
    e.current.memoizedState.isDehydrated && (Xn(e, t).flags |= 256),
    (e = tl(e, t)),
    e !== 2 && ((t = ot), (ot = n), t !== null && ls(t)),
    e
  );
}
function ls(e) {
  ot === null ? (ot = e) : ot.push.apply(ot, e);
}
function wv(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var i = 0; i < n.length; i++) {
          var l = n[i],
            s = l.getSnapshot;
          l = l.value;
          try {
            if (!At(s(), l)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
      (n.return = t), (t = n);
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
  }
  return !0;
}
function Sn(e, t) {
  for (
    t &= ~qs,
      t &= ~dl,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;
  ) {
    var n = 31 - zt(t),
      i = 1 << n;
    (e[n] = -1), (t &= ~i);
  }
}
function Bc(e) {
  if (ge & 6) throw Error(H(327));
  Dr();
  var t = Io(e, 0);
  if (!(t & 1)) return at(e, ze()), null;
  var n = tl(e, t);
  if (e.tag !== 0 && n === 2) {
    var i = Ou(e);
    i !== 0 && ((t = i), (n = os(e, i)));
  }
  if (n === 1) throw ((n = Fi), Xn(e, 0), Sn(e, t), at(e, ze()), n);
  if (n === 6) throw Error(H(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    Bn(e, ot, en),
    at(e, ze()),
    null
  );
}
function Xs(e, t) {
  var n = ge;
  ge |= 1;
  try {
    return e(t);
  } finally {
    (ge = n), ge === 0 && ((Ir = ze() + 500), sl && An());
  }
}
function bn(e) {
  kn !== null && kn.tag === 0 && !(ge & 6) && Dr();
  var t = ge;
  ge |= 1;
  var n = Et.transition,
    i = we;
  try {
    if (((Et.transition = null), (we = 1), e)) return e();
  } finally {
    (we = i), (Et.transition = n), (ge = t), !(ge & 6) && An();
  }
}
function Ys() {
  (dt = Er.current), Ce(Er);
}
function Xn(e, t) {
  (e.finishedWork = null), (e.finishedLanes = 0);
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), Kg(n)), Me !== null))
    for (n = Me.return; n !== null; ) {
      var i = n;
      switch ((Ps(i), i.tag)) {
        case 1:
          (i = i.type.childContextTypes), i != null && Bo();
          break;
        case 3:
          Ar(), Ce(ut), Ce(Ke), Is();
          break;
        case 5:
          Rs(i);
          break;
        case 4:
          Ar();
          break;
        case 13:
          Ce(Ne);
          break;
        case 19:
          Ce(Ne);
          break;
        case 10:
          js(i.type._context);
          break;
        case 22:
        case 23:
          Ys();
      }
      n = n.return;
    }
  if (
    ((He = e),
    (Me = e = Dn(e.current, null)),
    (We = dt = t),
    (Ie = 0),
    (Fi = null),
    (qs = dl = Jn = 0),
    (ot = Si = null),
    Vn !== null)
  ) {
    for (t = 0; t < Vn.length; t++)
      if (((n = Vn[t]), (i = n.interleaved), i !== null)) {
        n.interleaved = null;
        var l = i.next,
          s = n.pending;
        if (s !== null) {
          var p = s.next;
          (s.next = l), (i.next = p);
        }
        n.pending = i;
      }
    Vn = null;
  }
  return e;
}
function Kd(e, t) {
  do {
    var n = Me;
    try {
      if ((Os(), (_o.current = Zo), Go)) {
        for (var i = _e.memoizedState; i !== null; ) {
          var l = i.queue;
          l !== null && (l.pending = null), (i = i.next);
        }
        Go = !1;
      }
      if (
        ((Zn = 0),
        (Fe = Re = _e = null),
        (mi = !1),
        (Ai = 0),
        (Vs.current = null),
        n === null || n.return === null)
      ) {
        (Ie = 1), (Fi = t), (Me = null);
        break;
      }
      e: {
        var s = e,
          p = n.return,
          g = n,
          y = t;
        if (
          ((t = We),
          (g.flags |= 32768),
          y !== null && typeof y == "object" && typeof y.then == "function")
        ) {
          var E = y,
            R = g,
            z = R.tag;
          if (!(R.mode & 1) && (z === 0 || z === 11 || z === 15)) {
            var D = R.alternate;
            D
              ? ((R.updateQueue = D.updateQueue),
                (R.memoizedState = D.memoizedState),
                (R.lanes = D.lanes))
              : ((R.updateQueue = null), (R.memoizedState = null));
          }
          var U = Lc(p);
          if (U !== null) {
            (U.flags &= -257),
              Dc(U, p, g, s, t),
              U.mode & 1 && Pc(s, E, t),
              (t = U),
              (y = E);
            var M = t.updateQueue;
            if (M === null) {
              var A = new Set();
              A.add(y), (t.updateQueue = A);
            } else M.add(y);
            break e;
          } else {
            if (!(t & 1)) {
              Pc(s, E, t), Ks();
              break e;
            }
            y = Error(H(426));
          }
        } else if (Te && g.mode & 1) {
          var pe = Lc(p);
          if (pe !== null) {
            !(pe.flags & 65536) && (pe.flags |= 256),
              Dc(pe, p, g, s, t),
              Ls(Rr(y, g));
            break e;
          }
        }
        (s = y = Rr(y, g)),
          Ie !== 4 && (Ie = 2),
          Si === null ? (Si = [s]) : Si.push(s),
          (s = p);
        do {
          switch (s.tag) {
            case 3:
              (s.flags |= 65536), (t &= -t), (s.lanes |= t);
              var S = jd(s, y, t);
              kc(s, S);
              break e;
            case 1:
              g = y;
              var x = s.type,
                T = s.stateNode;
              if (
                !(s.flags & 128) &&
                (typeof x.getDerivedStateFromError == "function" ||
                  (T !== null &&
                    typeof T.componentDidCatch == "function" &&
                    (Pn === null || !Pn.has(T))))
              ) {
                (s.flags |= 65536), (t &= -t), (s.lanes |= t);
                var I = zd(s, g, t);
                kc(s, I);
                break e;
              }
          }
          s = s.return;
        } while (s !== null);
      }
      Jd(n);
    } catch (Q) {
      (t = Q), Me === n && n !== null && (Me = n = n.return);
      continue;
    }
    break;
  } while (1);
}
function Gd() {
  var e = Jo.current;
  return (Jo.current = Zo), e === null ? Zo : e;
}
function Ks() {
  (Ie === 0 || Ie === 3 || Ie === 2) && (Ie = 4),
    He === null || (!(Jn & 268435455) && !(dl & 268435455)) || Sn(He, We);
}
function tl(e, t) {
  var n = ge;
  ge |= 2;
  var i = Gd();
  (He !== e || We !== t) && ((en = null), Xn(e, t));
  do
    try {
      Sv();
      break;
    } catch (l) {
      Kd(e, l);
    }
  while (1);
  if ((Os(), (ge = n), (Jo.current = i), Me !== null)) throw Error(H(261));
  return (He = null), (We = 0), Ie;
}
function Sv() {
  for (; Me !== null; ) Zd(Me);
}
function xv() {
  for (; Me !== null && !Qh(); ) Zd(Me);
}
function Zd(e) {
  var t = ep(e.alternate, e, dt);
  (e.memoizedProps = e.pendingProps),
    t === null ? Jd(e) : (Me = t),
    (Vs.current = null);
}
function Jd(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = hv(n, t)), n !== null)) {
        (n.flags &= 32767), (Me = n);
        return;
      }
      if (e !== null)
        (e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null);
      else {
        (Ie = 6), (Me = null);
        return;
      }
    } else if (((n = pv(n, t, dt)), n !== null)) {
      Me = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      Me = t;
      return;
    }
    Me = t = e;
  } while (t !== null);
  Ie === 0 && (Ie = 5);
}
function Bn(e, t, n) {
  var i = we,
    l = Et.transition;
  try {
    (Et.transition = null), (we = 1), kv(e, t, n, i);
  } finally {
    (Et.transition = l), (we = i);
  }
  return null;
}
function kv(e, t, n, i) {
  do Dr();
  while (kn !== null);
  if (ge & 6) throw Error(H(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
    throw Error(H(177));
  (e.callbackNode = null), (e.callbackPriority = 0);
  var s = n.lanes | n.childLanes;
  if (
    (ng(e, s),
    e === He && ((Me = He = null), (We = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      yo ||
      ((yo = !0),
      tp(Ro, function () {
        return Dr(), null;
      })),
    (s = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || s)
  ) {
    (s = Et.transition), (Et.transition = null);
    var p = we;
    we = 1;
    var g = ge;
    (ge |= 4),
      (Vs.current = null),
      vv(e, n),
      Qd(n, e),
      Bg(Iu),
      (Fo = !!Ru),
      (Iu = Ru = null),
      (e.current = n),
      yv(n),
      Xh(),
      (ge = g),
      (we = p),
      (Et.transition = s);
  } else e.current = n;
  if (
    (yo && ((yo = !1), (kn = e), (el = l)),
    (s = e.pendingLanes),
    s === 0 && (Pn = null),
    Gh(n.stateNode),
    at(e, ze()),
    t !== null)
  )
    for (i = e.onRecoverableError, n = 0; n < t.length; n++)
      (l = t[n]), i(l.value, { componentStack: l.stack, digest: l.digest });
  if (bo) throw ((bo = !1), (e = rs), (rs = null), e);
  return (
    el & 1 && e.tag !== 0 && Dr(),
    (s = e.pendingLanes),
    s & 1 ? (e === is ? xi++ : ((xi = 0), (is = e))) : (xi = 0),
    An(),
    null
  );
}
function Dr() {
  if (kn !== null) {
    var e = jf(el),
      t = Et.transition,
      n = we;
    try {
      if (((Et.transition = null), (we = 16 > e ? 16 : e), kn === null))
        var i = !1;
      else {
        if (((e = kn), (kn = null), (el = 0), ge & 6)) throw Error(H(331));
        var l = ge;
        for (ge |= 4, Y = e.current; Y !== null; ) {
          var s = Y,
            p = s.child;
          if (Y.flags & 16) {
            var g = s.deletions;
            if (g !== null) {
              for (var y = 0; y < g.length; y++) {
                var E = g[y];
                for (Y = E; Y !== null; ) {
                  var R = Y;
                  switch (R.tag) {
                    case 0:
                    case 11:
                    case 15:
                      wi(8, R, s);
                  }
                  var z = R.child;
                  if (z !== null) (z.return = R), (Y = z);
                  else
                    for (; Y !== null; ) {
                      R = Y;
                      var D = R.sibling,
                        U = R.return;
                      if ((Wd(R), R === E)) {
                        Y = null;
                        break;
                      }
                      if (D !== null) {
                        (D.return = U), (Y = D);
                        break;
                      }
                      Y = U;
                    }
                }
              }
              var M = s.alternate;
              if (M !== null) {
                var A = M.child;
                if (A !== null) {
                  M.child = null;
                  do {
                    var pe = A.sibling;
                    (A.sibling = null), (A = pe);
                  } while (A !== null);
                }
              }
              Y = s;
            }
          }
          if (s.subtreeFlags & 2064 && p !== null) (p.return = s), (Y = p);
          else
            e: for (; Y !== null; ) {
              if (((s = Y), s.flags & 2048))
                switch (s.tag) {
                  case 0:
                  case 11:
                  case 15:
                    wi(9, s, s.return);
                }
              var S = s.sibling;
              if (S !== null) {
                (S.return = s.return), (Y = S);
                break e;
              }
              Y = s.return;
            }
        }
        var x = e.current;
        for (Y = x; Y !== null; ) {
          p = Y;
          var T = p.child;
          if (p.subtreeFlags & 2064 && T !== null) (T.return = p), (Y = T);
          else
            e: for (p = x; Y !== null; ) {
              if (((g = Y), g.flags & 2048))
                try {
                  switch (g.tag) {
                    case 0:
                    case 11:
                    case 15:
                      fl(9, g);
                  }
                } catch (Q) {
                  De(g, g.return, Q);
                }
              if (g === p) {
                Y = null;
                break e;
              }
              var I = g.sibling;
              if (I !== null) {
                (I.return = g.return), (Y = I);
                break e;
              }
              Y = g.return;
            }
        }
        if (
          ((ge = l), An(), Xt && typeof Xt.onPostCommitFiberRoot == "function")
        )
          try {
            Xt.onPostCommitFiberRoot(rl, e);
          } catch {}
        i = !0;
      }
      return i;
    } finally {
      (we = n), (Et.transition = t);
    }
  }
  return !1;
}
function Wc(e, t, n) {
  (t = Rr(n, t)),
    (t = jd(e, t, 1)),
    (e = _n(e, t, 1)),
    (t = Je()),
    e !== null && ($i(e, 1, t), at(e, t));
}
function De(e, t, n) {
  if (e.tag === 3) Wc(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        Wc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var i = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof i.componentDidCatch == "function" &&
            (Pn === null || !Pn.has(i)))
        ) {
          (e = Rr(n, e)),
            (e = zd(t, e, 1)),
            (t = _n(t, e, 1)),
            (e = Je()),
            t !== null && ($i(t, 1, e), at(t, e));
          break;
        }
      }
      t = t.return;
    }
}
function Cv(e, t, n) {
  var i = e.pingCache;
  i !== null && i.delete(t),
    (t = Je()),
    (e.pingedLanes |= e.suspendedLanes & n),
    He === e &&
      (We & n) === n &&
      (Ie === 4 || (Ie === 3 && (We & 130023424) === We && 500 > ze() - Qs)
        ? Xn(e, 0)
        : (qs |= n)),
    at(e, t);
}
function bd(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = lo), (lo <<= 1), !(lo & 130023424) && (lo = 4194304))
      : (t = 1));
  var n = Je();
  (e = sn(e, t)), e !== null && ($i(e, t, n), at(e, n));
}
function Ev(e) {
  var t = e.memoizedState,
    n = 0;
  t !== null && (n = t.retryLane), bd(e, n);
}
function Tv(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var i = e.stateNode,
        l = e.memoizedState;
      l !== null && (n = l.retryLane);
      break;
    case 19:
      i = e.stateNode;
      break;
    default:
      throw Error(H(314));
  }
  i !== null && i.delete(t), bd(e, n);
}
var ep;
ep = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || ut.current) lt = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return (lt = !1), dv(e, t, n);
      lt = !!(e.flags & 131072);
    }
  else (lt = !1), Te && t.flags & 1048576 && id(t, qo, t.index);
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var i = t.type;
      Lo(e, t), (e = t.pendingProps);
      var l = jr(t, Ke.current);
      Lr(t, n), (l = Hs(null, t, i, e, l, n));
      var s = $s();
      return (
        (t.flags |= 1),
        typeof l == "object" &&
        l !== null &&
        typeof l.render == "function" &&
        l.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            st(i) ? ((s = !0), Wo(t)) : (s = !1),
            (t.memoizedState =
              l.state !== null && l.state !== void 0 ? l.state : null),
            Ms(t),
            (l.updater = cl),
            (t.stateNode = l),
            (l._reactInternals = t),
            Qu(t, i, e, n),
            (t = Ku(null, t, i, !0, s, n)))
          : ((t.tag = 0), Te && s && _s(t), Ze(null, t, l, n), (t = t.child)),
        t
      );
    case 16:
      i = t.elementType;
      e: {
        switch (
          (Lo(e, t),
          (e = t.pendingProps),
          (l = i._init),
          (i = l(i._payload)),
          (t.type = i),
          (l = t.tag = _v(i)),
          (e = Dt(i, e)),
          l)
        ) {
          case 0:
            t = Yu(null, t, i, e, n);
            break e;
          case 1:
            t = zc(null, t, i, e, n);
            break e;
          case 11:
            t = Oc(null, t, i, e, n);
            break e;
          case 14:
            t = jc(null, t, i, Dt(i.type, e), n);
            break e;
        }
        throw Error(H(306, i, ""));
      }
      return t;
    case 0:
      return (
        (i = t.type),
        (l = t.pendingProps),
        (l = t.elementType === i ? l : Dt(i, l)),
        Yu(e, t, i, l, n)
      );
    case 1:
      return (
        (i = t.type),
        (l = t.pendingProps),
        (l = t.elementType === i ? l : Dt(i, l)),
        zc(e, t, i, l, n)
      );
    case 3:
      e: {
        if ((Id(t), e === null)) throw Error(H(387));
        (i = t.pendingProps),
          (s = t.memoizedState),
          (l = s.element),
          cd(e, t),
          Yo(t, i, null, n);
        var p = t.memoizedState;
        if (((i = p.element), s.isDehydrated))
          if (
            ((s = {
              element: i,
              isDehydrated: !1,
              cache: p.cache,
              pendingSuspenseBoundaries: p.pendingSuspenseBoundaries,
              transitions: p.transitions,
            }),
            (t.updateQueue.baseState = s),
            (t.memoizedState = s),
            t.flags & 256)
          ) {
            (l = Rr(Error(H(423)), t)), (t = Mc(e, t, i, n, l));
            break e;
          } else if (i !== l) {
            (l = Rr(Error(H(424)), t)), (t = Mc(e, t, i, n, l));
            break e;
          } else
            for (
              pt = Nn(t.stateNode.containerInfo.firstChild),
                ht = t,
                Te = !0,
                jt = null,
                n = sd(t, null, i, n),
                t.child = n;
              n;
            )
              (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
        else {
          if ((zr(), i === l)) {
            t = an(e, t, n);
            break e;
          }
          Ze(e, t, i, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        fd(t),
        e === null && Wu(t),
        (i = t.type),
        (l = t.pendingProps),
        (s = e !== null ? e.memoizedProps : null),
        (p = l.children),
        Fu(i, l) ? (p = null) : s !== null && Fu(i, s) && (t.flags |= 32),
        Rd(e, t),
        Ze(e, t, p, n),
        t.child
      );
    case 6:
      return e === null && Wu(t), null;
    case 13:
      return Fd(e, t, n);
    case 4:
      return (
        As(t, t.stateNode.containerInfo),
        (i = t.pendingProps),
        e === null ? (t.child = Mr(t, null, i, n)) : Ze(e, t, i, n),
        t.child
      );
    case 11:
      return (
        (i = t.type),
        (l = t.pendingProps),
        (l = t.elementType === i ? l : Dt(i, l)),
        Oc(e, t, i, l, n)
      );
    case 7:
      return Ze(e, t, t.pendingProps, n), t.child;
    case 8:
      return Ze(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Ze(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (
          ((i = t.type._context),
          (l = t.pendingProps),
          (s = t.memoizedProps),
          (p = l.value),
          xe(Qo, i._currentValue),
          (i._currentValue = p),
          s !== null)
        )
          if (At(s.value, p)) {
            if (s.children === l.children && !ut.current) {
              t = an(e, t, n);
              break e;
            }
          } else
            for (s = t.child, s !== null && (s.return = t); s !== null; ) {
              var g = s.dependencies;
              if (g !== null) {
                p = s.child;
                for (var y = g.firstContext; y !== null; ) {
                  if (y.context === i) {
                    if (s.tag === 1) {
                      (y = on(-1, n & -n)), (y.tag = 2);
                      var E = s.updateQueue;
                      if (E !== null) {
                        E = E.shared;
                        var R = E.pending;
                        R === null
                          ? (y.next = y)
                          : ((y.next = R.next), (R.next = y)),
                          (E.pending = y);
                      }
                    }
                    (s.lanes |= n),
                      (y = s.alternate),
                      y !== null && (y.lanes |= n),
                      Vu(s.return, n, t),
                      (g.lanes |= n);
                    break;
                  }
                  y = y.next;
                }
              } else if (s.tag === 10) p = s.type === t.type ? null : s.child;
              else if (s.tag === 18) {
                if (((p = s.return), p === null)) throw Error(H(341));
                (p.lanes |= n),
                  (g = p.alternate),
                  g !== null && (g.lanes |= n),
                  Vu(p, n, t),
                  (p = s.sibling);
              } else p = s.child;
              if (p !== null) p.return = s;
              else
                for (p = s; p !== null; ) {
                  if (p === t) {
                    p = null;
                    break;
                  }
                  if (((s = p.sibling), s !== null)) {
                    (s.return = p.return), (p = s);
                    break;
                  }
                  p = p.return;
                }
              s = p;
            }
        Ze(e, t, l.children, n), (t = t.child);
      }
      return t;
    case 9:
      return (
        (l = t.type),
        (i = t.pendingProps.children),
        Lr(t, n),
        (l = Tt(l)),
        (i = i(l)),
        (t.flags |= 1),
        Ze(e, t, i, n),
        t.child
      );
    case 14:
      return (
        (i = t.type),
        (l = Dt(i, t.pendingProps)),
        (l = Dt(i.type, l)),
        jc(e, t, i, l, n)
      );
    case 15:
      return Md(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (i = t.type),
        (l = t.pendingProps),
        (l = t.elementType === i ? l : Dt(i, l)),
        Lo(e, t),
        (t.tag = 1),
        st(i) ? ((e = !0), Wo(t)) : (e = !1),
        Lr(t, n),
        Od(t, i, l),
        Qu(t, i, l, n),
        Ku(null, t, i, !0, e, n)
      );
    case 19:
      return Hd(e, t, n);
    case 22:
      return Ad(e, t, n);
  }
  throw Error(H(156, t.tag));
};
function tp(e, t) {
  return Pf(e, t);
}
function Nv(e, t, n, i) {
  (this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = i),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null);
}
function Ct(e, t, n, i) {
  return new Nv(e, t, n, i);
}
function Gs(e) {
  return (e = e.prototype), !(!e || !e.isReactComponent);
}
function _v(e) {
  if (typeof e == "function") return Gs(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === gs)) return 11;
    if (e === vs) return 14;
  }
  return 2;
}
function Dn(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = Ct(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies =
      t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function jo(e, t, n, i, l, s) {
  var p = 2;
  if (((i = e), typeof e == "function")) Gs(e) && (p = 1);
  else if (typeof e == "string") p = 5;
  else
    e: switch (e) {
      case hr:
        return Yn(n.children, l, s, t);
      case hs:
        (p = 8), (l |= 8);
        break;
      case vu:
        return (
          (e = Ct(12, n, t, l | 2)), (e.elementType = vu), (e.lanes = s), e
        );
      case yu:
        return (e = Ct(13, n, t, l)), (e.elementType = yu), (e.lanes = s), e;
      case mu:
        return (e = Ct(19, n, t, l)), (e.elementType = mu), (e.lanes = s), e;
      case ff:
        return pl(n, l, s, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case af:
              p = 10;
              break e;
            case cf:
              p = 9;
              break e;
            case gs:
              p = 11;
              break e;
            case vs:
              p = 14;
              break e;
            case yn:
              (p = 16), (i = null);
              break e;
          }
        throw Error(H(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = Ct(p, n, t, l)), (t.elementType = e), (t.type = i), (t.lanes = s), t
  );
}
function Yn(e, t, n, i) {
  return (e = Ct(7, e, i, t)), (e.lanes = n), e;
}
function pl(e, t, n, i) {
  return (
    (e = Ct(22, e, i, t)),
    (e.elementType = ff),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function du(e, t, n) {
  return (e = Ct(6, e, null, t)), (e.lanes = n), e;
}
function pu(e, t, n) {
  return (
    (t = Ct(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function Pv(e, t, n, i, l) {
  (this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = Xl(0)),
    (this.expirationTimes = Xl(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = Xl(0)),
    (this.identifierPrefix = i),
    (this.onRecoverableError = l),
    (this.mutableSourceEagerHydrationData = null);
}
function Zs(e, t, n, i, l, s, p, g, y) {
  return (
    (e = new Pv(e, t, n, g, y)),
    t === 1 ? ((t = 1), s === !0 && (t |= 8)) : (t = 0),
    (s = Ct(3, null, null, t)),
    (e.current = s),
    (s.stateNode = e),
    (s.memoizedState = {
      element: i,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    Ms(s),
    e
  );
}
function Lv(e, t, n) {
  var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: pr,
    key: i == null ? null : "" + i,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function np(e) {
  if (!e) return jn;
  e = e._reactInternals;
  e: {
    if (tr(e) !== e || e.tag !== 1) throw Error(H(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (st(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(H(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (st(n)) return nd(e, n, t);
  }
  return t;
}
function rp(e, t, n, i, l, s, p, g, y) {
  return (
    (e = Zs(n, i, !0, e, l, s, p, g, y)),
    (e.context = np(null)),
    (n = e.current),
    (i = Je()),
    (l = Ln(n)),
    (s = on(i, l)),
    (s.callback = t ?? null),
    _n(n, s, l),
    (e.current.lanes = l),
    $i(e, l, i),
    at(e, i),
    e
  );
}
function hl(e, t, n, i) {
  var l = t.current,
    s = Je(),
    p = Ln(l);
  return (
    (n = np(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = on(s, p)),
    (t.payload = { element: e }),
    (i = i === void 0 ? null : i),
    i !== null && (t.callback = i),
    (e = _n(l, t, p)),
    e !== null && (Mt(e, l, p, s), No(e, l, p)),
    p
  );
}
function nl(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Vc(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Js(e, t) {
  Vc(e, t), (e = e.alternate) && Vc(e, t);
}
function Dv() {
  return null;
}
var ip =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function bs(e) {
  this._internalRoot = e;
}
gl.prototype.render = bs.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(H(409));
  hl(e, t, null, null);
};
gl.prototype.unmount = bs.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    bn(function () {
      hl(null, e, null, null);
    }),
      (t[un] = null);
  }
};
function gl(e) {
  this._internalRoot = e;
}
gl.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = Af();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < wn.length && t !== 0 && t < wn[n].priority; n++);
    wn.splice(n, 0, e), n === 0 && If(e);
  }
};
function ea(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function vl(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function qc() {}
function Ov(e, t, n, i, l) {
  if (l) {
    if (typeof i == "function") {
      var s = i;
      i = function () {
        var E = nl(p);
        s.call(E);
      };
    }
    var p = rp(t, i, e, 0, null, !1, !1, "", qc);
    return (
      (e._reactRootContainer = p),
      (e[un] = p.current),
      Di(e.nodeType === 8 ? e.parentNode : e),
      bn(),
      p
    );
  }
  for (; (l = e.lastChild); ) e.removeChild(l);
  if (typeof i == "function") {
    var g = i;
    i = function () {
      var E = nl(y);
      g.call(E);
    };
  }
  var y = Zs(e, 0, !1, null, null, !1, !1, "", qc);
  return (
    (e._reactRootContainer = y),
    (e[un] = y.current),
    Di(e.nodeType === 8 ? e.parentNode : e),
    bn(function () {
      hl(t, y, n, i);
    }),
    y
  );
}
function yl(e, t, n, i, l) {
  var s = n._reactRootContainer;
  if (s) {
    var p = s;
    if (typeof l == "function") {
      var g = l;
      l = function () {
        var y = nl(p);
        g.call(y);
      };
    }
    hl(t, p, e, l);
  } else p = Ov(n, t, e, l, i);
  return nl(p);
}
zf = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = fi(t.pendingLanes);
        n !== 0 &&
          (ws(t, n | 1), at(t, ze()), !(ge & 6) && ((Ir = ze() + 500), An()));
      }
      break;
    case 13:
      bn(function () {
        var i = sn(e, 1);
        if (i !== null) {
          var l = Je();
          Mt(i, e, 1, l);
        }
      }),
        Js(e, 1);
  }
};
Ss = function (e) {
  if (e.tag === 13) {
    var t = sn(e, 134217728);
    if (t !== null) {
      var n = Je();
      Mt(t, e, 134217728, n);
    }
    Js(e, 134217728);
  }
};
Mf = function (e) {
  if (e.tag === 13) {
    var t = Ln(e),
      n = sn(e, t);
    if (n !== null) {
      var i = Je();
      Mt(n, e, t, i);
    }
    Js(e, t);
  }
};
Af = function () {
  return we;
};
Rf = function (e, t) {
  var n = we;
  try {
    return (we = e), t();
  } finally {
    we = n;
  }
};
Pu = function (e, t, n) {
  switch (t) {
    case "input":
      if ((xu(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
          ),
            t = 0;
          t < n.length;
          t++
        ) {
          var i = n[t];
          if (i !== e && i.form === e.form) {
            var l = ul(i);
            if (!l) throw Error(H(90));
            pf(i), xu(i, l);
          }
        }
      }
      break;
    case "textarea":
      gf(e, n);
      break;
    case "select":
      (t = n.value), t != null && Tr(e, !!n.multiple, t, !1);
  }
};
kf = Xs;
Cf = bn;
var jv = { usingClientEntryPoint: !1, Events: [Bi, mr, ul, Sf, xf, Xs] },
  si = {
    findFiberByHostInstance: Wn,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  zv = {
    bundleType: si.bundleType,
    version: si.version,
    rendererPackageName: si.rendererPackageName,
    rendererConfig: si.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: cn.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return (e = Nf(e)), e === null ? null : e.stateNode;
    },
    findFiberByHostInstance: si.findFiberByHostInstance || Dv,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var mo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!mo.isDisabled && mo.supportsFiber)
    try {
      (rl = mo.inject(zv)), (Xt = mo);
    } catch {}
}
vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = jv;
vt.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!ea(t)) throw Error(H(200));
  return Lv(e, t, null, n);
};
vt.createRoot = function (e, t) {
  if (!ea(e)) throw Error(H(299));
  var n = !1,
    i = "",
    l = ip;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (i = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (l = t.onRecoverableError)),
    (t = Zs(e, 1, !1, null, null, n, !1, i, l)),
    (e[un] = t.current),
    Di(e.nodeType === 8 ? e.parentNode : e),
    new bs(t)
  );
};
vt.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(H(188))
      : ((e = Object.keys(e).join(",")), Error(H(268, e)));
  return (e = Nf(t)), (e = e === null ? null : e.stateNode), e;
};
vt.flushSync = function (e) {
  return bn(e);
};
vt.hydrate = function (e, t, n) {
  if (!vl(t)) throw Error(H(200));
  return yl(null, e, t, !0, n);
};
vt.hydrateRoot = function (e, t, n) {
  if (!ea(e)) throw Error(H(405));
  var i = (n != null && n.hydratedSources) || null,
    l = !1,
    s = "",
    p = ip;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (l = !0),
      n.identifierPrefix !== void 0 && (s = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (p = n.onRecoverableError)),
    (t = rp(t, null, e, 1, n ?? null, l, !1, s, p)),
    (e[un] = t.current),
    Di(e),
    i)
  )
    for (e = 0; e < i.length; e++)
      (n = i[e]),
        (l = n._getVersion),
        (l = l(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, l])
          : t.mutableSourceEagerHydrationData.push(n, l);
  return new gl(t);
};
vt.render = function (e, t, n) {
  if (!vl(t)) throw Error(H(200));
  return yl(null, e, t, !1, n);
};
vt.unmountComponentAtNode = function (e) {
  if (!vl(e)) throw Error(H(40));
  return e._reactRootContainer
    ? (bn(function () {
        yl(null, null, e, !1, function () {
          (e._reactRootContainer = null), (e[un] = null);
        });
      }),
      !0)
    : !1;
};
vt.unstable_batchedUpdates = Xs;
vt.unstable_renderSubtreeIntoContainer = function (e, t, n, i) {
  if (!vl(n)) throw Error(H(200));
  if (e == null || e._reactInternals === void 0) throw Error(H(38));
  return yl(e, t, n, !1, i);
};
vt.version = "18.3.1-next-f1338f8080-20240426";
function op() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(op);
    } catch (e) {
      console.error(e);
    }
}
op(), (of.exports = vt);
var Mv = of.exports,
  Qc = Mv;
(hu.createRoot = Qc.createRoot), (hu.hydrateRoot = Qc.hydrateRoot);
var lp = { exports: {} }; /*!
 * jQuery JavaScript Library v3.7.1
 * https://jquery.com/
 *
 * Copyright OpenJS Foundation and other contributors
 * Released under the MIT license
 * https://jquery.org/license
 *
 * Date: 2023-08-28T13:37Z
 */
(function (e) {
  (function (t, n) {
    e.exports = t.document
      ? n(t, !0)
      : function (i) {
          if (!i.document)
            throw new Error("jQuery requires a window with a document");
          return n(i);
        };
  })(typeof window < "u" ? window : ph, function (t, n) {
    var i = [],
      l = Object.getPrototypeOf,
      s = i.slice,
      p = i.flat
        ? function (r) {
            return i.flat.call(r);
          }
        : function (r) {
            return i.concat.apply([], r);
          },
      g = i.push,
      y = i.indexOf,
      E = {},
      R = E.toString,
      z = E.hasOwnProperty,
      D = z.toString,
      U = D.call(Object),
      M = {},
      A = function (o) {
        return (
          typeof o == "function" &&
          typeof o.nodeType != "number" &&
          typeof o.item != "function"
        );
      },
      pe = function (o) {
        return o != null && o === o.window;
      },
      S = t.document,
      x = { type: !0, src: !0, nonce: !0, noModule: !0 };
    function T(r, o, u) {
      u = u || S;
      var c,
        f,
        d = u.createElement("script");
      if (((d.text = r), o))
        for (c in x)
          (f = o[c] || (o.getAttribute && o.getAttribute(c))),
            f && d.setAttribute(c, f);
      u.head.appendChild(d).parentNode.removeChild(d);
    }
    function I(r) {
      return r == null
        ? r + ""
        : typeof r == "object" || typeof r == "function"
          ? E[R.call(r)] || "object"
          : typeof r;
    }
    var Q = "3.7.1",
      G = /HTML$/i,
      a = function (r, o) {
        return new a.fn.init(r, o);
      };
    (a.fn = a.prototype =
      {
        jquery: Q,
        constructor: a,
        length: 0,
        toArray: function () {
          return s.call(this);
        },
        get: function (r) {
          return r == null
            ? s.call(this)
            : r < 0
              ? this[r + this.length]
              : this[r];
        },
        pushStack: function (r) {
          var o = a.merge(this.constructor(), r);
          return (o.prevObject = this), o;
        },
        each: function (r) {
          return a.each(this, r);
        },
        map: function (r) {
          return this.pushStack(
            a.map(this, function (o, u) {
              return r.call(o, u, o);
            }),
          );
        },
        slice: function () {
          return this.pushStack(s.apply(this, arguments));
        },
        first: function () {
          return this.eq(0);
        },
        last: function () {
          return this.eq(-1);
        },
        even: function () {
          return this.pushStack(
            a.grep(this, function (r, o) {
              return (o + 1) % 2;
            }),
          );
        },
        odd: function () {
          return this.pushStack(
            a.grep(this, function (r, o) {
              return o % 2;
            }),
          );
        },
        eq: function (r) {
          var o = this.length,
            u = +r + (r < 0 ? o : 0);
          return this.pushStack(u >= 0 && u < o ? [this[u]] : []);
        },
        end: function () {
          return this.prevObject || this.constructor();
        },
        push: g,
        sort: i.sort,
        splice: i.splice,
      }),
      (a.extend = a.fn.extend =
        function () {
          var r,
            o,
            u,
            c,
            f,
            d,
            h = arguments[0] || {},
            w = 1,
            m = arguments.length,
            C = !1;
          for (
            typeof h == "boolean" && ((C = h), (h = arguments[w] || {}), w++),
              typeof h != "object" && !A(h) && (h = {}),
              w === m && ((h = this), w--);
            w < m;
            w++
          )
            if ((r = arguments[w]) != null)
              for (o in r)
                (c = r[o]),
                  !(o === "__proto__" || h === c) &&
                    (C && c && (a.isPlainObject(c) || (f = Array.isArray(c)))
                      ? ((u = h[o]),
                        f && !Array.isArray(u)
                          ? (d = [])
                          : !f && !a.isPlainObject(u)
                            ? (d = {})
                            : (d = u),
                        (f = !1),
                        (h[o] = a.extend(C, d, c)))
                      : c !== void 0 && (h[o] = c));
          return h;
        }),
      a.extend({
        expando: "jQuery" + (Q + Math.random()).replace(/\D/g, ""),
        isReady: !0,
        error: function (r) {
          throw new Error(r);
        },
        noop: function () {},
        isPlainObject: function (r) {
          var o, u;
          return !r || R.call(r) !== "[object Object]"
            ? !1
            : ((o = l(r)),
              o
                ? ((u = z.call(o, "constructor") && o.constructor),
                  typeof u == "function" && D.call(u) === U)
                : !0);
        },
        isEmptyObject: function (r) {
          var o;
          for (o in r) return !1;
          return !0;
        },
        globalEval: function (r, o, u) {
          T(r, { nonce: o && o.nonce }, u);
        },
        each: function (r, o) {
          var u,
            c = 0;
          if (B(r))
            for (u = r.length; c < u && o.call(r[c], c, r[c]) !== !1; c++);
          else for (c in r) if (o.call(r[c], c, r[c]) === !1) break;
          return r;
        },
        text: function (r) {
          var o,
            u = "",
            c = 0,
            f = r.nodeType;
          if (!f) for (; (o = r[c++]); ) u += a.text(o);
          return f === 1 || f === 11
            ? r.textContent
            : f === 9
              ? r.documentElement.textContent
              : f === 3 || f === 4
                ? r.nodeValue
                : u;
        },
        makeArray: function (r, o) {
          var u = o || [];
          return (
            r != null &&
              (B(Object(r))
                ? a.merge(u, typeof r == "string" ? [r] : r)
                : g.call(u, r)),
            u
          );
        },
        inArray: function (r, o, u) {
          return o == null ? -1 : y.call(o, r, u);
        },
        isXMLDoc: function (r) {
          var o = r && r.namespaceURI,
            u = r && (r.ownerDocument || r).documentElement;
          return !G.test(o || (u && u.nodeName) || "HTML");
        },
        merge: function (r, o) {
          for (var u = +o.length, c = 0, f = r.length; c < u; c++)
            r[f++] = o[c];
          return (r.length = f), r;
        },
        grep: function (r, o, u) {
          for (var c, f = [], d = 0, h = r.length, w = !u; d < h; d++)
            (c = !o(r[d], d)), c !== w && f.push(r[d]);
          return f;
        },
        map: function (r, o, u) {
          var c,
            f,
            d = 0,
            h = [];
          if (B(r))
            for (c = r.length; d < c; d++)
              (f = o(r[d], d, u)), f != null && h.push(f);
          else for (d in r) (f = o(r[d], d, u)), f != null && h.push(f);
          return p(h);
        },
        guid: 1,
        support: M,
      }),
      typeof Symbol == "function" &&
        (a.fn[Symbol.iterator] = i[Symbol.iterator]),
      a.each(
        "Boolean Number String Function Array Date RegExp Object Error Symbol".split(
          " ",
        ),
        function (r, o) {
          E["[object " + o + "]"] = o.toLowerCase();
        },
      );
    function B(r) {
      var o = !!r && "length" in r && r.length,
        u = I(r);
      return A(r) || pe(r)
        ? !1
        : u === "array" ||
            o === 0 ||
            (typeof o == "number" && o > 0 && o - 1 in r);
    }
    function K(r, o) {
      return r.nodeName && r.nodeName.toLowerCase() === o.toLowerCase();
    }
    var ie = i.pop,
      Oe = i.sort,
      ct = i.splice,
      fe = "[\\x20\\t\\r\\n\\f]",
      fn = new RegExp(
        "^" + fe + "+|((?:^|[^\\\\])(?:\\\\.)*)" + fe + "+$",
        "g",
      );
    a.contains = function (r, o) {
      var u = o && o.parentNode;
      return (
        r === u ||
        !!(
          u &&
          u.nodeType === 1 &&
          (r.contains
            ? r.contains(u)
            : r.compareDocumentPosition && r.compareDocumentPosition(u) & 16)
        )
      );
    };
    var wl = /([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g;
    function Ur(r, o) {
      return o
        ? r === "\0"
          ? "�"
          : r.slice(0, -1) +
            "\\" +
            r.charCodeAt(r.length - 1).toString(16) +
            " "
        : "\\" + r;
    }
    a.escapeSelector = function (r) {
      return (r + "").replace(wl, Ur);
    };
    var ft = S,
      X = g;
    (function () {
      var r,
        o,
        u,
        c,
        f,
        d = X,
        h,
        w,
        m,
        C,
        L,
        j = a.expando,
        _ = 0,
        F = 0,
        ne = Zi(),
        de = Zi(),
        le = Zi(),
        $e = Zi(),
        Ae = function (v, k) {
          return v === k && (f = !0), 0;
        },
        Ht =
          "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",
        $t =
          "(?:\\\\[\\da-fA-F]{1,6}" +
          fe +
          "?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+",
        ce =
          "\\[" +
          fe +
          "*(" +
          $t +
          ")(?:" +
          fe +
          "*([*^$|!~]?=)" +
          fe +
          `*(?:'((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)"|(` +
          $t +
          "))|)" +
          fe +
          "*\\]",
        Hn =
          ":(" +
          $t +
          `)(?:\\((('((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)")|((?:\\\\.|[^\\\\()[\\]]|` +
          ce +
          ")*)|.*)\\)|)",
        he = new RegExp(fe + "+", "g"),
        Le = new RegExp("^" + fe + "*," + fe + "*"),
        Zr = new RegExp("^" + fe + "*([>+~]|" + fe + ")" + fe + "*"),
        Al = new RegExp(fe + "|>"),
        Ut = new RegExp(Hn),
        Jr = new RegExp("^" + $t + "$"),
        Bt = {
          ID: new RegExp("^#(" + $t + ")"),
          CLASS: new RegExp("^\\.(" + $t + ")"),
          TAG: new RegExp("^(" + $t + "|[*])"),
          ATTR: new RegExp("^" + ce),
          PSEUDO: new RegExp("^" + Hn),
          CHILD: new RegExp(
            "^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" +
              fe +
              "*(even|odd|(([+-]|)(\\d*)n|)" +
              fe +
              "*(?:([+-]|)" +
              fe +
              "*(\\d+)|))" +
              fe +
              "*\\)|)",
            "i",
          ),
          bool: new RegExp("^(?:" + Ht + ")$", "i"),
          needsContext: new RegExp(
            "^" +
              fe +
              "*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" +
              fe +
              "*((?:-\\d)?\\d*)" +
              fe +
              "*\\)|)(?=[^-]|$)",
            "i",
          ),
        },
        pn = /^(?:input|select|textarea|button)$/i,
        hn = /^h\d$/i,
        wt = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,
        Rl = /[+~]/,
        Jt = new RegExp(
          "\\\\[\\da-fA-F]{1,6}" + fe + "?|\\\\([^\\r\\n\\f])",
          "g",
        ),
        bt = function (v, k) {
          var N = "0x" + v.slice(1) - 65536;
          return (
            k ||
            (N < 0
              ? String.fromCharCode(N + 65536)
              : String.fromCharCode((N >> 10) | 55296, (N & 1023) | 56320))
          );
        },
        th = function () {
          gn();
        },
        nh = bi(
          function (v) {
            return v.disabled === !0 && K(v, "fieldset");
          },
          { dir: "parentNode", next: "legend" },
        );
      function rh() {
        try {
          return h.activeElement;
        } catch {}
      }
      try {
        d.apply((i = s.call(ft.childNodes)), ft.childNodes),
          i[ft.childNodes.length].nodeType;
      } catch {
        d = {
          apply: function (k, N) {
            X.apply(k, s.call(N));
          },
          call: function (k) {
            X.apply(k, s.call(arguments, 1));
          },
        };
      }
      function ye(v, k, N, P) {
        var O,
          $,
          V,
          Z,
          q,
          ue,
          te,
          re = k && k.ownerDocument,
          se = k ? k.nodeType : 9;
        if (
          ((N = N || []),
          typeof v != "string" || !v || (se !== 1 && se !== 9 && se !== 11))
        )
          return N;
        if (!P && (gn(k), (k = k || h), m)) {
          if (se !== 11 && (q = wt.exec(v)))
            if ((O = q[1])) {
              if (se === 9)
                if ((V = k.getElementById(O))) {
                  if (V.id === O) return d.call(N, V), N;
                } else return N;
              else if (
                re &&
                (V = re.getElementById(O)) &&
                ye.contains(k, V) &&
                V.id === O
              )
                return d.call(N, V), N;
            } else {
              if (q[2]) return d.apply(N, k.getElementsByTagName(v)), N;
              if ((O = q[3]) && k.getElementsByClassName)
                return d.apply(N, k.getElementsByClassName(O)), N;
            }
          if (!$e[v + " "] && (!C || !C.test(v))) {
            if (((te = v), (re = k), se === 1 && (Al.test(v) || Zr.test(v)))) {
              for (
                re = (Rl.test(v) && Il(k.parentNode)) || k,
                  (re != k || !M.scope) &&
                    ((Z = k.getAttribute("id"))
                      ? (Z = a.escapeSelector(Z))
                      : k.setAttribute("id", (Z = j))),
                  ue = br(v),
                  $ = ue.length;
                $--;
              )
                ue[$] = (Z ? "#" + Z : ":scope") + " " + Ji(ue[$]);
              te = ue.join(",");
            }
            try {
              return d.apply(N, re.querySelectorAll(te)), N;
            } catch {
              $e(v, !0);
            } finally {
              Z === j && k.removeAttribute("id");
            }
          }
        }
        return Ia(v.replace(fn, "$1"), k, N, P);
      }
      function Zi() {
        var v = [];
        function k(N, P) {
          return (
            v.push(N + " ") > o.cacheLength && delete k[v.shift()],
            (k[N + " "] = P)
          );
        }
        return k;
      }
      function Pt(v) {
        return (v[j] = !0), v;
      }
      function cr(v) {
        var k = h.createElement("fieldset");
        try {
          return !!v(k);
        } catch {
          return !1;
        } finally {
          k.parentNode && k.parentNode.removeChild(k), (k = null);
        }
      }
      function ih(v) {
        return function (k) {
          return K(k, "input") && k.type === v;
        };
      }
      function oh(v) {
        return function (k) {
          return (K(k, "input") || K(k, "button")) && k.type === v;
        };
      }
      function Aa(v) {
        return function (k) {
          return "form" in k
            ? k.parentNode && k.disabled === !1
              ? "label" in k
                ? "label" in k.parentNode
                  ? k.parentNode.disabled === v
                  : k.disabled === v
                : k.isDisabled === v || (k.isDisabled !== !v && nh(k) === v)
              : k.disabled === v
            : "label" in k
              ? k.disabled === v
              : !1;
        };
      }
      function $n(v) {
        return Pt(function (k) {
          return (
            (k = +k),
            Pt(function (N, P) {
              for (var O, $ = v([], N.length, k), V = $.length; V--; )
                N[(O = $[V])] && (N[O] = !(P[O] = N[O]));
            })
          );
        });
      }
      function Il(v) {
        return v && typeof v.getElementsByTagName < "u" && v;
      }
      function gn(v) {
        var k,
          N = v ? v.ownerDocument || v : ft;
        return (
          N == h ||
            N.nodeType !== 9 ||
            !N.documentElement ||
            ((h = N),
            (w = h.documentElement),
            (m = !a.isXMLDoc(h)),
            (L = w.matches || w.webkitMatchesSelector || w.msMatchesSelector),
            w.msMatchesSelector &&
              ft != h &&
              (k = h.defaultView) &&
              k.top !== k &&
              k.addEventListener("unload", th),
            (M.getById = cr(function (P) {
              return (
                (w.appendChild(P).id = a.expando),
                !h.getElementsByName || !h.getElementsByName(a.expando).length
              );
            })),
            (M.disconnectedMatch = cr(function (P) {
              return L.call(P, "*");
            })),
            (M.scope = cr(function () {
              return h.querySelectorAll(":scope");
            })),
            (M.cssHas = cr(function () {
              try {
                return h.querySelector(":has(*,:jqfake)"), !1;
              } catch {
                return !0;
              }
            })),
            M.getById
              ? ((o.filter.ID = function (P) {
                  var O = P.replace(Jt, bt);
                  return function ($) {
                    return $.getAttribute("id") === O;
                  };
                }),
                (o.find.ID = function (P, O) {
                  if (typeof O.getElementById < "u" && m) {
                    var $ = O.getElementById(P);
                    return $ ? [$] : [];
                  }
                }))
              : ((o.filter.ID = function (P) {
                  var O = P.replace(Jt, bt);
                  return function ($) {
                    var V =
                      typeof $.getAttributeNode < "u" &&
                      $.getAttributeNode("id");
                    return V && V.value === O;
                  };
                }),
                (o.find.ID = function (P, O) {
                  if (typeof O.getElementById < "u" && m) {
                    var $,
                      V,
                      Z,
                      q = O.getElementById(P);
                    if (q) {
                      if ((($ = q.getAttributeNode("id")), $ && $.value === P))
                        return [q];
                      for (Z = O.getElementsByName(P), V = 0; (q = Z[V++]); )
                        if (
                          (($ = q.getAttributeNode("id")), $ && $.value === P)
                        )
                          return [q];
                    }
                    return [];
                  }
                })),
            (o.find.TAG = function (P, O) {
              return typeof O.getElementsByTagName < "u"
                ? O.getElementsByTagName(P)
                : O.querySelectorAll(P);
            }),
            (o.find.CLASS = function (P, O) {
              if (typeof O.getElementsByClassName < "u" && m)
                return O.getElementsByClassName(P);
            }),
            (C = []),
            cr(function (P) {
              var O;
              (w.appendChild(P).innerHTML =
                "<a id='" +
                j +
                "' href='' disabled='disabled'></a><select id='" +
                j +
                "-\r\\' disabled='disabled'><option selected=''></option></select>"),
                P.querySelectorAll("[selected]").length ||
                  C.push("\\[" + fe + "*(?:value|" + Ht + ")"),
                P.querySelectorAll("[id~=" + j + "-]").length || C.push("~="),
                P.querySelectorAll("a#" + j + "+*").length ||
                  C.push(".#.+[+~]"),
                P.querySelectorAll(":checked").length || C.push(":checked"),
                (O = h.createElement("input")),
                O.setAttribute("type", "hidden"),
                P.appendChild(O).setAttribute("name", "D"),
                (w.appendChild(P).disabled = !0),
                P.querySelectorAll(":disabled").length !== 2 &&
                  C.push(":enabled", ":disabled"),
                (O = h.createElement("input")),
                O.setAttribute("name", ""),
                P.appendChild(O),
                P.querySelectorAll("[name='']").length ||
                  C.push("\\[" + fe + "*name" + fe + "*=" + fe + `*(?:''|"")`);
            }),
            M.cssHas || C.push(":has"),
            (C = C.length && new RegExp(C.join("|"))),
            (Ae = function (P, O) {
              if (P === O) return (f = !0), 0;
              var $ = !P.compareDocumentPosition - !O.compareDocumentPosition;
              return (
                $ ||
                (($ =
                  (P.ownerDocument || P) == (O.ownerDocument || O)
                    ? P.compareDocumentPosition(O)
                    : 1),
                $ & 1 || (!M.sortDetached && O.compareDocumentPosition(P) === $)
                  ? P === h || (P.ownerDocument == ft && ye.contains(ft, P))
                    ? -1
                    : O === h || (O.ownerDocument == ft && ye.contains(ft, O))
                      ? 1
                      : c
                        ? y.call(c, P) - y.call(c, O)
                        : 0
                  : $ & 4
                    ? -1
                    : 1)
              );
            })),
          h
        );
      }
      (ye.matches = function (v, k) {
        return ye(v, null, null, k);
      }),
        (ye.matchesSelector = function (v, k) {
          if ((gn(v), m && !$e[k + " "] && (!C || !C.test(k))))
            try {
              var N = L.call(v, k);
              if (
                N ||
                M.disconnectedMatch ||
                (v.document && v.document.nodeType !== 11)
              )
                return N;
            } catch {
              $e(k, !0);
            }
          return ye(k, h, null, [v]).length > 0;
        }),
        (ye.contains = function (v, k) {
          return (v.ownerDocument || v) != h && gn(v), a.contains(v, k);
        }),
        (ye.attr = function (v, k) {
          (v.ownerDocument || v) != h && gn(v);
          var N = o.attrHandle[k.toLowerCase()],
            P =
              N && z.call(o.attrHandle, k.toLowerCase()) ? N(v, k, !m) : void 0;
          return P !== void 0 ? P : v.getAttribute(k);
        }),
        (ye.error = function (v) {
          throw new Error("Syntax error, unrecognized expression: " + v);
        }),
        (a.uniqueSort = function (v) {
          var k,
            N = [],
            P = 0,
            O = 0;
          if (
            ((f = !M.sortStable),
            (c = !M.sortStable && s.call(v, 0)),
            Oe.call(v, Ae),
            f)
          ) {
            for (; (k = v[O++]); ) k === v[O] && (P = N.push(O));
            for (; P--; ) ct.call(v, N[P], 1);
          }
          return (c = null), v;
        }),
        (a.fn.uniqueSort = function () {
          return this.pushStack(a.uniqueSort(s.apply(this)));
        }),
        (o = a.expr =
          {
            cacheLength: 50,
            createPseudo: Pt,
            match: Bt,
            attrHandle: {},
            find: {},
            relative: {
              ">": { dir: "parentNode", first: !0 },
              " ": { dir: "parentNode" },
              "+": { dir: "previousSibling", first: !0 },
              "~": { dir: "previousSibling" },
            },
            preFilter: {
              ATTR: function (v) {
                return (
                  (v[1] = v[1].replace(Jt, bt)),
                  (v[3] = (v[3] || v[4] || v[5] || "").replace(Jt, bt)),
                  v[2] === "~=" && (v[3] = " " + v[3] + " "),
                  v.slice(0, 4)
                );
              },
              CHILD: function (v) {
                return (
                  (v[1] = v[1].toLowerCase()),
                  v[1].slice(0, 3) === "nth"
                    ? (v[3] || ye.error(v[0]),
                      (v[4] = +(v[4]
                        ? v[5] + (v[6] || 1)
                        : 2 * (v[3] === "even" || v[3] === "odd"))),
                      (v[5] = +(v[7] + v[8] || v[3] === "odd")))
                    : v[3] && ye.error(v[0]),
                  v
                );
              },
              PSEUDO: function (v) {
                var k,
                  N = !v[6] && v[2];
                return Bt.CHILD.test(v[0])
                  ? null
                  : (v[3]
                      ? (v[2] = v[4] || v[5] || "")
                      : N &&
                        Ut.test(N) &&
                        (k = br(N, !0)) &&
                        (k = N.indexOf(")", N.length - k) - N.length) &&
                        ((v[0] = v[0].slice(0, k)), (v[2] = N.slice(0, k))),
                    v.slice(0, 3));
              },
            },
            filter: {
              TAG: function (v) {
                var k = v.replace(Jt, bt).toLowerCase();
                return v === "*"
                  ? function () {
                      return !0;
                    }
                  : function (N) {
                      return K(N, k);
                    };
              },
              CLASS: function (v) {
                var k = ne[v + " "];
                return (
                  k ||
                  ((k = new RegExp("(^|" + fe + ")" + v + "(" + fe + "|$)")) &&
                    ne(v, function (N) {
                      return k.test(
                        (typeof N.className == "string" && N.className) ||
                          (typeof N.getAttribute < "u" &&
                            N.getAttribute("class")) ||
                          "",
                      );
                    }))
                );
              },
              ATTR: function (v, k, N) {
                return function (P) {
                  var O = ye.attr(P, v);
                  return O == null
                    ? k === "!="
                    : k
                      ? ((O += ""),
                        k === "="
                          ? O === N
                          : k === "!="
                            ? O !== N
                            : k === "^="
                              ? N && O.indexOf(N) === 0
                              : k === "*="
                                ? N && O.indexOf(N) > -1
                                : k === "$="
                                  ? N && O.slice(-N.length) === N
                                  : k === "~="
                                    ? (" " + O.replace(he, " ") + " ").indexOf(
                                        N,
                                      ) > -1
                                    : k === "|="
                                      ? O === N ||
                                        O.slice(0, N.length + 1) === N + "-"
                                      : !1)
                      : !0;
                };
              },
              CHILD: function (v, k, N, P, O) {
                var $ = v.slice(0, 3) !== "nth",
                  V = v.slice(-4) !== "last",
                  Z = k === "of-type";
                return P === 1 && O === 0
                  ? function (q) {
                      return !!q.parentNode;
                    }
                  : function (q, ue, te) {
                      var re,
                        se,
                        b,
                        Se,
                        it,
                        qe = $ !== V ? "nextSibling" : "previousSibling",
                        St = q.parentNode,
                        Wt = Z && q.nodeName.toLowerCase(),
                        fr = !te && !Z,
                        Ge = !1;
                      if (St) {
                        if ($) {
                          for (; qe; ) {
                            for (b = q; (b = b[qe]); )
                              if (Z ? K(b, Wt) : b.nodeType === 1) return !1;
                            it = qe = v === "only" && !it && "nextSibling";
                          }
                          return !0;
                        }
                        if (
                          ((it = [V ? St.firstChild : St.lastChild]), V && fr)
                        ) {
                          for (
                            se = St[j] || (St[j] = {}),
                              re = se[v] || [],
                              Se = re[0] === _ && re[1],
                              Ge = Se && re[2],
                              b = Se && St.childNodes[Se];
                            (b =
                              (++Se && b && b[qe]) ||
                              (Ge = Se = 0) ||
                              it.pop());
                          )
                            if (b.nodeType === 1 && ++Ge && b === q) {
                              se[v] = [_, Se, Ge];
                              break;
                            }
                        } else if (
                          (fr &&
                            ((se = q[j] || (q[j] = {})),
                            (re = se[v] || []),
                            (Se = re[0] === _ && re[1]),
                            (Ge = Se)),
                          Ge === !1)
                        )
                          for (
                            ;
                            (b =
                              (++Se && b && b[qe]) ||
                              (Ge = Se = 0) ||
                              it.pop()) &&
                            !(
                              (Z ? K(b, Wt) : b.nodeType === 1) &&
                              ++Ge &&
                              (fr &&
                                ((se = b[j] || (b[j] = {})), (se[v] = [_, Ge])),
                              b === q)
                            );
                          );
                        return (
                          (Ge -= O), Ge === P || (Ge % P === 0 && Ge / P >= 0)
                        );
                      }
                    };
              },
              PSEUDO: function (v, k) {
                var N,
                  P =
                    o.pseudos[v] ||
                    o.setFilters[v.toLowerCase()] ||
                    ye.error("unsupported pseudo: " + v);
                return P[j]
                  ? P(k)
                  : P.length > 1
                    ? ((N = [v, v, "", k]),
                      o.setFilters.hasOwnProperty(v.toLowerCase())
                        ? Pt(function (O, $) {
                            for (var V, Z = P(O, k), q = Z.length; q--; )
                              (V = y.call(O, Z[q])), (O[V] = !($[V] = Z[q]));
                          })
                        : function (O) {
                            return P(O, 0, N);
                          })
                    : P;
              },
            },
            pseudos: {
              not: Pt(function (v) {
                var k = [],
                  N = [],
                  P = Ul(v.replace(fn, "$1"));
                return P[j]
                  ? Pt(function (O, $, V, Z) {
                      for (var q, ue = P(O, null, Z, []), te = O.length; te--; )
                        (q = ue[te]) && (O[te] = !($[te] = q));
                    })
                  : function (O, $, V) {
                      return (
                        (k[0] = O), P(k, null, V, N), (k[0] = null), !N.pop()
                      );
                    };
              }),
              has: Pt(function (v) {
                return function (k) {
                  return ye(v, k).length > 0;
                };
              }),
              contains: Pt(function (v) {
                return (
                  (v = v.replace(Jt, bt)),
                  function (k) {
                    return (k.textContent || a.text(k)).indexOf(v) > -1;
                  }
                );
              }),
              lang: Pt(function (v) {
                return (
                  Jr.test(v || "") || ye.error("unsupported lang: " + v),
                  (v = v.replace(Jt, bt).toLowerCase()),
                  function (k) {
                    var N;
                    do
                      if (
                        (N = m
                          ? k.lang
                          : k.getAttribute("xml:lang") ||
                            k.getAttribute("lang"))
                      )
                        return (
                          (N = N.toLowerCase()),
                          N === v || N.indexOf(v + "-") === 0
                        );
                    while ((k = k.parentNode) && k.nodeType === 1);
                    return !1;
                  }
                );
              }),
              target: function (v) {
                var k = t.location && t.location.hash;
                return k && k.slice(1) === v.id;
              },
              root: function (v) {
                return v === w;
              },
              focus: function (v) {
                return (
                  v === rh() &&
                  h.hasFocus() &&
                  !!(v.type || v.href || ~v.tabIndex)
                );
              },
              enabled: Aa(!1),
              disabled: Aa(!0),
              checked: function (v) {
                return (
                  (K(v, "input") && !!v.checked) ||
                  (K(v, "option") && !!v.selected)
                );
              },
              selected: function (v) {
                return (
                  v.parentNode && v.parentNode.selectedIndex, v.selected === !0
                );
              },
              empty: function (v) {
                for (v = v.firstChild; v; v = v.nextSibling)
                  if (v.nodeType < 6) return !1;
                return !0;
              },
              parent: function (v) {
                return !o.pseudos.empty(v);
              },
              header: function (v) {
                return hn.test(v.nodeName);
              },
              input: function (v) {
                return pn.test(v.nodeName);
              },
              button: function (v) {
                return (K(v, "input") && v.type === "button") || K(v, "button");
              },
              text: function (v) {
                var k;
                return (
                  K(v, "input") &&
                  v.type === "text" &&
                  ((k = v.getAttribute("type")) == null ||
                    k.toLowerCase() === "text")
                );
              },
              first: $n(function () {
                return [0];
              }),
              last: $n(function (v, k) {
                return [k - 1];
              }),
              eq: $n(function (v, k, N) {
                return [N < 0 ? N + k : N];
              }),
              even: $n(function (v, k) {
                for (var N = 0; N < k; N += 2) v.push(N);
                return v;
              }),
              odd: $n(function (v, k) {
                for (var N = 1; N < k; N += 2) v.push(N);
                return v;
              }),
              lt: $n(function (v, k, N) {
                var P;
                for (
                  N < 0 ? (P = N + k) : N > k ? (P = k) : (P = N);
                  --P >= 0;
                )
                  v.push(P);
                return v;
              }),
              gt: $n(function (v, k, N) {
                for (var P = N < 0 ? N + k : N; ++P < k; ) v.push(P);
                return v;
              }),
            },
          }),
        (o.pseudos.nth = o.pseudos.eq);
      for (r in { radio: !0, checkbox: !0, file: !0, password: !0, image: !0 })
        o.pseudos[r] = ih(r);
      for (r in { submit: !0, reset: !0 }) o.pseudos[r] = oh(r);
      function Ra() {}
      (Ra.prototype = o.filters = o.pseudos), (o.setFilters = new Ra());
      function br(v, k) {
        var N,
          P,
          O,
          $,
          V,
          Z,
          q,
          ue = de[v + " "];
        if (ue) return k ? 0 : ue.slice(0);
        for (V = v, Z = [], q = o.preFilter; V; ) {
          (!N || (P = Le.exec(V))) &&
            (P && (V = V.slice(P[0].length) || V), Z.push((O = []))),
            (N = !1),
            (P = Zr.exec(V)) &&
              ((N = P.shift()),
              O.push({ value: N, type: P[0].replace(fn, " ") }),
              (V = V.slice(N.length)));
          for ($ in o.filter)
            (P = Bt[$].exec(V)) &&
              (!q[$] || (P = q[$](P))) &&
              ((N = P.shift()),
              O.push({ value: N, type: $, matches: P }),
              (V = V.slice(N.length)));
          if (!N) break;
        }
        return k ? V.length : V ? ye.error(v) : de(v, Z).slice(0);
      }
      function Ji(v) {
        for (var k = 0, N = v.length, P = ""; k < N; k++) P += v[k].value;
        return P;
      }
      function bi(v, k, N) {
        var P = k.dir,
          O = k.next,
          $ = O || P,
          V = N && $ === "parentNode",
          Z = F++;
        return k.first
          ? function (q, ue, te) {
              for (; (q = q[P]); )
                if (q.nodeType === 1 || V) return v(q, ue, te);
              return !1;
            }
          : function (q, ue, te) {
              var re,
                se,
                b = [_, Z];
              if (te) {
                for (; (q = q[P]); )
                  if ((q.nodeType === 1 || V) && v(q, ue, te)) return !0;
              } else
                for (; (q = q[P]); )
                  if (q.nodeType === 1 || V)
                    if (((se = q[j] || (q[j] = {})), O && K(q, O)))
                      q = q[P] || q;
                    else {
                      if ((re = se[$]) && re[0] === _ && re[1] === Z)
                        return (b[2] = re[2]);
                      if (((se[$] = b), (b[2] = v(q, ue, te)))) return !0;
                    }
              return !1;
            };
      }
      function Fl(v) {
        return v.length > 1
          ? function (k, N, P) {
              for (var O = v.length; O--; ) if (!v[O](k, N, P)) return !1;
              return !0;
            }
          : v[0];
      }
      function lh(v, k, N) {
        for (var P = 0, O = k.length; P < O; P++) ye(v, k[P], N);
        return N;
      }
      function eo(v, k, N, P, O) {
        for (var $, V = [], Z = 0, q = v.length, ue = k != null; Z < q; Z++)
          ($ = v[Z]) && (!N || N($, P, O)) && (V.push($), ue && k.push(Z));
        return V;
      }
      function Hl(v, k, N, P, O, $) {
        return (
          P && !P[j] && (P = Hl(P)),
          O && !O[j] && (O = Hl(O, $)),
          Pt(function (V, Z, q, ue) {
            var te,
              re,
              se,
              b,
              Se = [],
              it = [],
              qe = Z.length,
              St = V || lh(k || "*", q.nodeType ? [q] : q, []),
              Wt = v && (V || !k) ? eo(St, Se, v, q, ue) : St;
            if (
              (N
                ? ((b = O || (V ? v : qe || P) ? [] : Z), N(Wt, b, q, ue))
                : (b = Wt),
              P)
            )
              for (te = eo(b, it), P(te, [], q, ue), re = te.length; re--; )
                (se = te[re]) && (b[it[re]] = !(Wt[it[re]] = se));
            if (V) {
              if (O || v) {
                if (O) {
                  for (te = [], re = b.length; re--; )
                    (se = b[re]) && te.push((Wt[re] = se));
                  O(null, (b = []), te, ue);
                }
                for (re = b.length; re--; )
                  (se = b[re]) &&
                    (te = O ? y.call(V, se) : Se[re]) > -1 &&
                    (V[te] = !(Z[te] = se));
              }
            } else
              (b = eo(b === Z ? b.splice(qe, b.length) : b)),
                O ? O(null, Z, b, ue) : d.apply(Z, b);
          })
        );
      }
      function $l(v) {
        for (
          var k,
            N,
            P,
            O = v.length,
            $ = o.relative[v[0].type],
            V = $ || o.relative[" "],
            Z = $ ? 1 : 0,
            q = bi(
              function (re) {
                return re === k;
              },
              V,
              !0,
            ),
            ue = bi(
              function (re) {
                return y.call(k, re) > -1;
              },
              V,
              !0,
            ),
            te = [
              function (re, se, b) {
                var Se =
                  (!$ && (b || se != u)) ||
                  ((k = se).nodeType ? q(re, se, b) : ue(re, se, b));
                return (k = null), Se;
              },
            ];
          Z < O;
          Z++
        )
          if ((N = o.relative[v[Z].type])) te = [bi(Fl(te), N)];
          else {
            if (((N = o.filter[v[Z].type].apply(null, v[Z].matches)), N[j])) {
              for (P = ++Z; P < O && !o.relative[v[P].type]; P++);
              return Hl(
                Z > 1 && Fl(te),
                Z > 1 &&
                  Ji(
                    v
                      .slice(0, Z - 1)
                      .concat({ value: v[Z - 2].type === " " ? "*" : "" }),
                  ).replace(fn, "$1"),
                N,
                Z < P && $l(v.slice(Z, P)),
                P < O && $l((v = v.slice(P))),
                P < O && Ji(v),
              );
            }
            te.push(N);
          }
        return Fl(te);
      }
      function uh(v, k) {
        var N = k.length > 0,
          P = v.length > 0,
          O = function ($, V, Z, q, ue) {
            var te,
              re,
              se,
              b = 0,
              Se = "0",
              it = $ && [],
              qe = [],
              St = u,
              Wt = $ || (P && o.find.TAG("*", ue)),
              fr = (_ += St == null ? 1 : Math.random() || 0.1),
              Ge = Wt.length;
            for (
              ue && (u = V == h || V || ue);
              Se !== Ge && (te = Wt[Se]) != null;
              Se++
            ) {
              if (P && te) {
                for (
                  re = 0, !V && te.ownerDocument != h && (gn(te), (Z = !m));
                  (se = v[re++]);
                )
                  if (se(te, V || h, Z)) {
                    d.call(q, te);
                    break;
                  }
                ue && (_ = fr);
              }
              N && ((te = !se && te) && b--, $ && it.push(te));
            }
            if (((b += Se), N && Se !== b)) {
              for (re = 0; (se = k[re++]); ) se(it, qe, V, Z);
              if ($) {
                if (b > 0)
                  for (; Se--; ) it[Se] || qe[Se] || (qe[Se] = ie.call(q));
                qe = eo(qe);
              }
              d.apply(q, qe),
                ue &&
                  !$ &&
                  qe.length > 0 &&
                  b + k.length > 1 &&
                  a.uniqueSort(q);
            }
            return ue && ((_ = fr), (u = St)), it;
          };
        return N ? Pt(O) : O;
      }
      function Ul(v, k) {
        var N,
          P = [],
          O = [],
          $ = le[v + " "];
        if (!$) {
          for (k || (k = br(v)), N = k.length; N--; )
            ($ = $l(k[N])), $[j] ? P.push($) : O.push($);
          ($ = le(v, uh(O, P))), ($.selector = v);
        }
        return $;
      }
      function Ia(v, k, N, P) {
        var O,
          $,
          V,
          Z,
          q,
          ue = typeof v == "function" && v,
          te = !P && br((v = ue.selector || v));
        if (((N = N || []), te.length === 1)) {
          if (
            (($ = te[0] = te[0].slice(0)),
            $.length > 2 &&
              (V = $[0]).type === "ID" &&
              k.nodeType === 9 &&
              m &&
              o.relative[$[1].type])
          ) {
            if (
              ((k = (o.find.ID(V.matches[0].replace(Jt, bt), k) || [])[0]), k)
            )
              ue && (k = k.parentNode);
            else return N;
            v = v.slice($.shift().value.length);
          }
          for (
            O = Bt.needsContext.test(v) ? 0 : $.length;
            O-- && ((V = $[O]), !o.relative[(Z = V.type)]);
          )
            if (
              (q = o.find[Z]) &&
              (P = q(
                V.matches[0].replace(Jt, bt),
                (Rl.test($[0].type) && Il(k.parentNode)) || k,
              ))
            ) {
              if (($.splice(O, 1), (v = P.length && Ji($)), !v))
                return d.apply(N, P), N;
              break;
            }
        }
        return (
          (ue || Ul(v, te))(
            P,
            k,
            !m,
            N,
            !k || (Rl.test(v) && Il(k.parentNode)) || k,
          ),
          N
        );
      }
      (M.sortStable = j.split("").sort(Ae).join("") === j),
        gn(),
        (M.sortDetached = cr(function (v) {
          return v.compareDocumentPosition(h.createElement("fieldset")) & 1;
        })),
        (a.find = ye),
        (a.expr[":"] = a.expr.pseudos),
        (a.unique = a.uniqueSort),
        (ye.compile = Ul),
        (ye.select = Ia),
        (ye.setDocument = gn),
        (ye.tokenize = br),
        (ye.escape = a.escapeSelector),
        (ye.getText = a.text),
        (ye.isXML = a.isXMLDoc),
        (ye.selectors = a.expr),
        (ye.support = a.support),
        (ye.uniqueSort = a.uniqueSort);
    })();
    var ee = function (r, o, u) {
        for (var c = [], f = u !== void 0; (r = r[o]) && r.nodeType !== 9; )
          if (r.nodeType === 1) {
            if (f && a(r).is(u)) break;
            c.push(r);
          }
        return c;
      },
      oe = function (r, o) {
        for (var u = []; r; r = r.nextSibling)
          r.nodeType === 1 && r !== o && u.push(r);
        return u;
      },
      Ee = a.expr.match.needsContext,
      je = /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;
    function dn(r, o, u) {
      return A(o)
        ? a.grep(r, function (c, f) {
            return !!o.call(c, f, c) !== u;
          })
        : o.nodeType
          ? a.grep(r, function (c) {
              return (c === o) !== u;
            })
          : typeof o != "string"
            ? a.grep(r, function (c) {
                return y.call(o, c) > -1 !== u;
              })
            : a.filter(o, r, u);
    }
    (a.filter = function (r, o, u) {
      var c = o[0];
      return (
        u && (r = ":not(" + r + ")"),
        o.length === 1 && c.nodeType === 1
          ? a.find.matchesSelector(c, r)
            ? [c]
            : []
          : a.find.matches(
              r,
              a.grep(o, function (f) {
                return f.nodeType === 1;
              }),
            )
      );
    }),
      a.fn.extend({
        find: function (r) {
          var o,
            u,
            c = this.length,
            f = this;
          if (typeof r != "string")
            return this.pushStack(
              a(r).filter(function () {
                for (o = 0; o < c; o++) if (a.contains(f[o], this)) return !0;
              }),
            );
          for (u = this.pushStack([]), o = 0; o < c; o++) a.find(r, f[o], u);
          return c > 1 ? a.uniqueSort(u) : u;
        },
        filter: function (r) {
          return this.pushStack(dn(this, r || [], !1));
        },
        not: function (r) {
          return this.pushStack(dn(this, r || [], !0));
        },
        is: function (r) {
          return !!dn(
            this,
            typeof r == "string" && Ee.test(r) ? a(r) : r || [],
            !1,
          ).length;
        },
      });
    var Rt,
      Br = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/,
      Kt = (a.fn.init = function (r, o, u) {
        var c, f;
        if (!r) return this;
        if (((u = u || Rt), typeof r == "string"))
          if (
            (r[0] === "<" && r[r.length - 1] === ">" && r.length >= 3
              ? (c = [null, r, null])
              : (c = Br.exec(r)),
            c && (c[1] || !o))
          )
            if (c[1]) {
              if (
                ((o = o instanceof a ? o[0] : o),
                a.merge(
                  this,
                  a.parseHTML(
                    c[1],
                    o && o.nodeType ? o.ownerDocument || o : S,
                    !0,
                  ),
                ),
                je.test(c[1]) && a.isPlainObject(o))
              )
                for (c in o) A(this[c]) ? this[c](o[c]) : this.attr(c, o[c]);
              return this;
            } else
              return (
                (f = S.getElementById(c[2])),
                f && ((this[0] = f), (this.length = 1)),
                this
              );
          else
            return !o || o.jquery
              ? (o || u).find(r)
              : this.constructor(o).find(r);
        else {
          if (r.nodeType) return (this[0] = r), (this.length = 1), this;
          if (A(r)) return u.ready !== void 0 ? u.ready(r) : r(a);
        }
        return a.makeArray(r, this);
      });
    (Kt.prototype = a.fn), (Rt = a(S));
    var nr = /^(?:parents|prev(?:Until|All))/,
      cp = { children: !0, contents: !0, next: !0, prev: !0 };
    a.fn.extend({
      has: function (r) {
        var o = a(r, this),
          u = o.length;
        return this.filter(function () {
          for (var c = 0; c < u; c++) if (a.contains(this, o[c])) return !0;
        });
      },
      closest: function (r, o) {
        var u,
          c = 0,
          f = this.length,
          d = [],
          h = typeof r != "string" && a(r);
        if (!Ee.test(r)) {
          for (; c < f; c++)
            for (u = this[c]; u && u !== o; u = u.parentNode)
              if (
                u.nodeType < 11 &&
                (h
                  ? h.index(u) > -1
                  : u.nodeType === 1 && a.find.matchesSelector(u, r))
              ) {
                d.push(u);
                break;
              }
        }
        return this.pushStack(d.length > 1 ? a.uniqueSort(d) : d);
      },
      index: function (r) {
        return r
          ? typeof r == "string"
            ? y.call(a(r), this[0])
            : y.call(this, r.jquery ? r[0] : r)
          : this[0] && this[0].parentNode
            ? this.first().prevAll().length
            : -1;
      },
      add: function (r, o) {
        return this.pushStack(a.uniqueSort(a.merge(this.get(), a(r, o))));
      },
      addBack: function (r) {
        return this.add(
          r == null ? this.prevObject : this.prevObject.filter(r),
        );
      },
    });
    function na(r, o) {
      for (; (r = r[o]) && r.nodeType !== 1; );
      return r;
    }
    a.each(
      {
        parent: function (r) {
          var o = r.parentNode;
          return o && o.nodeType !== 11 ? o : null;
        },
        parents: function (r) {
          return ee(r, "parentNode");
        },
        parentsUntil: function (r, o, u) {
          return ee(r, "parentNode", u);
        },
        next: function (r) {
          return na(r, "nextSibling");
        },
        prev: function (r) {
          return na(r, "previousSibling");
        },
        nextAll: function (r) {
          return ee(r, "nextSibling");
        },
        prevAll: function (r) {
          return ee(r, "previousSibling");
        },
        nextUntil: function (r, o, u) {
          return ee(r, "nextSibling", u);
        },
        prevUntil: function (r, o, u) {
          return ee(r, "previousSibling", u);
        },
        siblings: function (r) {
          return oe((r.parentNode || {}).firstChild, r);
        },
        children: function (r) {
          return oe(r.firstChild);
        },
        contents: function (r) {
          return r.contentDocument != null && l(r.contentDocument)
            ? r.contentDocument
            : (K(r, "template") && (r = r.content || r),
              a.merge([], r.childNodes));
        },
      },
      function (r, o) {
        a.fn[r] = function (u, c) {
          var f = a.map(this, o, u);
          return (
            r.slice(-5) !== "Until" && (c = u),
            c && typeof c == "string" && (f = a.filter(c, f)),
            this.length > 1 &&
              (cp[r] || a.uniqueSort(f), nr.test(r) && f.reverse()),
            this.pushStack(f)
          );
        };
      },
    );
    var It = /[^\x20\t\r\n\f]+/g;
    function fp(r) {
      var o = {};
      return (
        a.each(r.match(It) || [], function (u, c) {
          o[c] = !0;
        }),
        o
      );
    }
    a.Callbacks = function (r) {
      r = typeof r == "string" ? fp(r) : a.extend({}, r);
      var o,
        u,
        c,
        f,
        d = [],
        h = [],
        w = -1,
        m = function () {
          for (f = f || r.once, c = o = !0; h.length; w = -1)
            for (u = h.shift(); ++w < d.length; )
              d[w].apply(u[0], u[1]) === !1 &&
                r.stopOnFalse &&
                ((w = d.length), (u = !1));
          r.memory || (u = !1), (o = !1), f && (u ? (d = []) : (d = ""));
        },
        C = {
          add: function () {
            return (
              d &&
                (u && !o && ((w = d.length - 1), h.push(u)),
                (function L(j) {
                  a.each(j, function (_, F) {
                    A(F)
                      ? (!r.unique || !C.has(F)) && d.push(F)
                      : F && F.length && I(F) !== "string" && L(F);
                  });
                })(arguments),
                u && !o && m()),
              this
            );
          },
          remove: function () {
            return (
              a.each(arguments, function (L, j) {
                for (var _; (_ = a.inArray(j, d, _)) > -1; )
                  d.splice(_, 1), _ <= w && w--;
              }),
              this
            );
          },
          has: function (L) {
            return L ? a.inArray(L, d) > -1 : d.length > 0;
          },
          empty: function () {
            return d && (d = []), this;
          },
          disable: function () {
            return (f = h = []), (d = u = ""), this;
          },
          disabled: function () {
            return !d;
          },
          lock: function () {
            return (f = h = []), !u && !o && (d = u = ""), this;
          },
          locked: function () {
            return !!f;
          },
          fireWith: function (L, j) {
            return (
              f ||
                ((j = j || []),
                (j = [L, j.slice ? j.slice() : j]),
                h.push(j),
                o || m()),
              this
            );
          },
          fire: function () {
            return C.fireWith(this, arguments), this;
          },
          fired: function () {
            return !!c;
          },
        };
      return C;
    };
    function rr(r) {
      return r;
    }
    function Vi(r) {
      throw r;
    }
    function ra(r, o, u, c) {
      var f;
      try {
        r && A((f = r.promise))
          ? f.call(r).done(o).fail(u)
          : r && A((f = r.then))
            ? f.call(r, o, u)
            : o.apply(void 0, [r].slice(c));
      } catch (d) {
        u.apply(void 0, [d]);
      }
    }
    a.extend({
      Deferred: function (r) {
        var o = [
            [
              "notify",
              "progress",
              a.Callbacks("memory"),
              a.Callbacks("memory"),
              2,
            ],
            [
              "resolve",
              "done",
              a.Callbacks("once memory"),
              a.Callbacks("once memory"),
              0,
              "resolved",
            ],
            [
              "reject",
              "fail",
              a.Callbacks("once memory"),
              a.Callbacks("once memory"),
              1,
              "rejected",
            ],
          ],
          u = "pending",
          c = {
            state: function () {
              return u;
            },
            always: function () {
              return f.done(arguments).fail(arguments), this;
            },
            catch: function (d) {
              return c.then(null, d);
            },
            pipe: function () {
              var d = arguments;
              return a
                .Deferred(function (h) {
                  a.each(o, function (w, m) {
                    var C = A(d[m[4]]) && d[m[4]];
                    f[m[1]](function () {
                      var L = C && C.apply(this, arguments);
                      L && A(L.promise)
                        ? L.promise()
                            .progress(h.notify)
                            .done(h.resolve)
                            .fail(h.reject)
                        : h[m[0] + "With"](this, C ? [L] : arguments);
                    });
                  }),
                    (d = null);
                })
                .promise();
            },
            then: function (d, h, w) {
              var m = 0;
              function C(L, j, _, F) {
                return function () {
                  var ne = this,
                    de = arguments,
                    le = function () {
                      var Ae, Ht;
                      if (!(L < m)) {
                        if (((Ae = _.apply(ne, de)), Ae === j.promise()))
                          throw new TypeError("Thenable self-resolution");
                        (Ht =
                          Ae &&
                          (typeof Ae == "object" || typeof Ae == "function") &&
                          Ae.then),
                          A(Ht)
                            ? F
                              ? Ht.call(Ae, C(m, j, rr, F), C(m, j, Vi, F))
                              : (m++,
                                Ht.call(
                                  Ae,
                                  C(m, j, rr, F),
                                  C(m, j, Vi, F),
                                  C(m, j, rr, j.notifyWith),
                                ))
                            : (_ !== rr && ((ne = void 0), (de = [Ae])),
                              (F || j.resolveWith)(ne, de));
                      }
                    },
                    $e = F
                      ? le
                      : function () {
                          try {
                            le();
                          } catch (Ae) {
                            a.Deferred.exceptionHook &&
                              a.Deferred.exceptionHook(Ae, $e.error),
                              L + 1 >= m &&
                                (_ !== Vi && ((ne = void 0), (de = [Ae])),
                                j.rejectWith(ne, de));
                          }
                        };
                  L
                    ? $e()
                    : (a.Deferred.getErrorHook
                        ? ($e.error = a.Deferred.getErrorHook())
                        : a.Deferred.getStackHook &&
                          ($e.error = a.Deferred.getStackHook()),
                      t.setTimeout($e));
                };
              }
              return a
                .Deferred(function (L) {
                  o[0][3].add(C(0, L, A(w) ? w : rr, L.notifyWith)),
                    o[1][3].add(C(0, L, A(d) ? d : rr)),
                    o[2][3].add(C(0, L, A(h) ? h : Vi));
                })
                .promise();
            },
            promise: function (d) {
              return d != null ? a.extend(d, c) : c;
            },
          },
          f = {};
        return (
          a.each(o, function (d, h) {
            var w = h[2],
              m = h[5];
            (c[h[1]] = w.add),
              m &&
                w.add(
                  function () {
                    u = m;
                  },
                  o[3 - d][2].disable,
                  o[3 - d][3].disable,
                  o[0][2].lock,
                  o[0][3].lock,
                ),
              w.add(h[3].fire),
              (f[h[0]] = function () {
                return (
                  f[h[0] + "With"](this === f ? void 0 : this, arguments), this
                );
              }),
              (f[h[0] + "With"] = w.fireWith);
          }),
          c.promise(f),
          r && r.call(f, f),
          f
        );
      },
      when: function (r) {
        var o = arguments.length,
          u = o,
          c = Array(u),
          f = s.call(arguments),
          d = a.Deferred(),
          h = function (w) {
            return function (m) {
              (c[w] = this),
                (f[w] = arguments.length > 1 ? s.call(arguments) : m),
                --o || d.resolveWith(c, f);
            };
          };
        if (
          o <= 1 &&
          (ra(r, d.done(h(u)).resolve, d.reject, !o),
          d.state() === "pending" || A(f[u] && f[u].then))
        )
          return d.then();
        for (; u--; ) ra(f[u], h(u), d.reject);
        return d.promise();
      },
    });
    var dp = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
    (a.Deferred.exceptionHook = function (r, o) {
      t.console &&
        t.console.warn &&
        r &&
        dp.test(r.name) &&
        t.console.warn("jQuery.Deferred exception: " + r.message, r.stack, o);
    }),
      (a.readyException = function (r) {
        t.setTimeout(function () {
          throw r;
        });
      });
    var Sl = a.Deferred();
    (a.fn.ready = function (r) {
      return (
        Sl.then(r).catch(function (o) {
          a.readyException(o);
        }),
        this
      );
    }),
      a.extend({
        isReady: !1,
        readyWait: 1,
        ready: function (r) {
          (r === !0 ? --a.readyWait : a.isReady) ||
            ((a.isReady = !0),
            !(r !== !0 && --a.readyWait > 0) && Sl.resolveWith(S, [a]));
        },
      }),
      (a.ready.then = Sl.then);
    function qi() {
      S.removeEventListener("DOMContentLoaded", qi),
        t.removeEventListener("load", qi),
        a.ready();
    }
    S.readyState === "complete" ||
    (S.readyState !== "loading" && !S.documentElement.doScroll)
      ? t.setTimeout(a.ready)
      : (S.addEventListener("DOMContentLoaded", qi),
        t.addEventListener("load", qi));
    var Gt = function (r, o, u, c, f, d, h) {
        var w = 0,
          m = r.length,
          C = u == null;
        if (I(u) === "object") {
          f = !0;
          for (w in u) Gt(r, o, w, u[w], !0, d, h);
        } else if (
          c !== void 0 &&
          ((f = !0),
          A(c) || (h = !0),
          C &&
            (h
              ? (o.call(r, c), (o = null))
              : ((C = o),
                (o = function (L, j, _) {
                  return C.call(a(L), _);
                }))),
          o)
        )
          for (; w < m; w++) o(r[w], u, h ? c : c.call(r[w], w, o(r[w], u)));
        return f ? r : C ? o.call(r) : m ? o(r[0], u) : d;
      },
      pp = /^-ms-/,
      hp = /-([a-z])/g;
    function gp(r, o) {
      return o.toUpperCase();
    }
    function Ft(r) {
      return r.replace(pp, "ms-").replace(hp, gp);
    }
    var Wr = function (r) {
      return r.nodeType === 1 || r.nodeType === 9 || !+r.nodeType;
    };
    function Vr() {
      this.expando = a.expando + Vr.uid++;
    }
    (Vr.uid = 1),
      (Vr.prototype = {
        cache: function (r) {
          var o = r[this.expando];
          return (
            o ||
              ((o = {}),
              Wr(r) &&
                (r.nodeType
                  ? (r[this.expando] = o)
                  : Object.defineProperty(r, this.expando, {
                      value: o,
                      configurable: !0,
                    }))),
            o
          );
        },
        set: function (r, o, u) {
          var c,
            f = this.cache(r);
          if (typeof o == "string") f[Ft(o)] = u;
          else for (c in o) f[Ft(c)] = o[c];
          return f;
        },
        get: function (r, o) {
          return o === void 0
            ? this.cache(r)
            : r[this.expando] && r[this.expando][Ft(o)];
        },
        access: function (r, o, u) {
          return o === void 0 || (o && typeof o == "string" && u === void 0)
            ? this.get(r, o)
            : (this.set(r, o, u), u !== void 0 ? u : o);
        },
        remove: function (r, o) {
          var u,
            c = r[this.expando];
          if (c !== void 0) {
            if (o !== void 0)
              for (
                Array.isArray(o)
                  ? (o = o.map(Ft))
                  : ((o = Ft(o)), (o = (o in c) ? [o] : o.match(It) || [])),
                  u = o.length;
                u--;
              )
                delete c[o[u]];
            (o === void 0 || a.isEmptyObject(c)) &&
              (r.nodeType
                ? (r[this.expando] = void 0)
                : delete r[this.expando]);
          }
        },
        hasData: function (r) {
          var o = r[this.expando];
          return o !== void 0 && !a.isEmptyObject(o);
        },
      });
    var J = new Vr(),
      tt = new Vr(),
      vp = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,
      yp = /[A-Z]/g;
    function mp(r) {
      return r === "true"
        ? !0
        : r === "false"
          ? !1
          : r === "null"
            ? null
            : r === +r + ""
              ? +r
              : vp.test(r)
                ? JSON.parse(r)
                : r;
    }
    function ia(r, o, u) {
      var c;
      if (u === void 0 && r.nodeType === 1)
        if (
          ((c = "data-" + o.replace(yp, "-$&").toLowerCase()),
          (u = r.getAttribute(c)),
          typeof u == "string")
        ) {
          try {
            u = mp(u);
          } catch {}
          tt.set(r, o, u);
        } else u = void 0;
      return u;
    }
    a.extend({
      hasData: function (r) {
        return tt.hasData(r) || J.hasData(r);
      },
      data: function (r, o, u) {
        return tt.access(r, o, u);
      },
      removeData: function (r, o) {
        tt.remove(r, o);
      },
      _data: function (r, o, u) {
        return J.access(r, o, u);
      },
      _removeData: function (r, o) {
        J.remove(r, o);
      },
    }),
      a.fn.extend({
        data: function (r, o) {
          var u,
            c,
            f,
            d = this[0],
            h = d && d.attributes;
          if (r === void 0) {
            if (
              this.length &&
              ((f = tt.get(d)), d.nodeType === 1 && !J.get(d, "hasDataAttrs"))
            ) {
              for (u = h.length; u--; )
                h[u] &&
                  ((c = h[u].name),
                  c.indexOf("data-") === 0 &&
                    ((c = Ft(c.slice(5))), ia(d, c, f[c])));
              J.set(d, "hasDataAttrs", !0);
            }
            return f;
          }
          return typeof r == "object"
            ? this.each(function () {
                tt.set(this, r);
              })
            : Gt(
                this,
                function (w) {
                  var m;
                  if (d && w === void 0)
                    return (
                      (m = tt.get(d, r)),
                      m !== void 0 || ((m = ia(d, r)), m !== void 0)
                        ? m
                        : void 0
                    );
                  this.each(function () {
                    tt.set(this, r, w);
                  });
                },
                null,
                o,
                arguments.length > 1,
                null,
                !0,
              );
        },
        removeData: function (r) {
          return this.each(function () {
            tt.remove(this, r);
          });
        },
      }),
      a.extend({
        queue: function (r, o, u) {
          var c;
          if (r)
            return (
              (o = (o || "fx") + "queue"),
              (c = J.get(r, o)),
              u &&
                (!c || Array.isArray(u)
                  ? (c = J.access(r, o, a.makeArray(u)))
                  : c.push(u)),
              c || []
            );
        },
        dequeue: function (r, o) {
          o = o || "fx";
          var u = a.queue(r, o),
            c = u.length,
            f = u.shift(),
            d = a._queueHooks(r, o),
            h = function () {
              a.dequeue(r, o);
            };
          f === "inprogress" && ((f = u.shift()), c--),
            f &&
              (o === "fx" && u.unshift("inprogress"),
              delete d.stop,
              f.call(r, h, d)),
            !c && d && d.empty.fire();
        },
        _queueHooks: function (r, o) {
          var u = o + "queueHooks";
          return (
            J.get(r, u) ||
            J.access(r, u, {
              empty: a.Callbacks("once memory").add(function () {
                J.remove(r, [o + "queue", u]);
              }),
            })
          );
        },
      }),
      a.fn.extend({
        queue: function (r, o) {
          var u = 2;
          return (
            typeof r != "string" && ((o = r), (r = "fx"), u--),
            arguments.length < u
              ? a.queue(this[0], r)
              : o === void 0
                ? this
                : this.each(function () {
                    var c = a.queue(this, r, o);
                    a._queueHooks(this, r),
                      r === "fx" && c[0] !== "inprogress" && a.dequeue(this, r);
                  })
          );
        },
        dequeue: function (r) {
          return this.each(function () {
            a.dequeue(this, r);
          });
        },
        clearQueue: function (r) {
          return this.queue(r || "fx", []);
        },
        promise: function (r, o) {
          var u,
            c = 1,
            f = a.Deferred(),
            d = this,
            h = this.length,
            w = function () {
              --c || f.resolveWith(d, [d]);
            };
          for (
            typeof r != "string" && ((o = r), (r = void 0)), r = r || "fx";
            h--;
          )
            (u = J.get(d[h], r + "queueHooks")),
              u && u.empty && (c++, u.empty.add(w));
          return w(), f.promise(o);
        },
      });
    var oa = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,
      qr = new RegExp("^(?:([+-])=|)(" + oa + ")([a-z%]*)$", "i"),
      Zt = ["Top", "Right", "Bottom", "Left"],
      Rn = S.documentElement,
      ir = function (r) {
        return a.contains(r.ownerDocument, r);
      },
      wp = { composed: !0 };
    Rn.getRootNode &&
      (ir = function (r) {
        return (
          a.contains(r.ownerDocument, r) ||
          r.getRootNode(wp) === r.ownerDocument
        );
      });
    var Qi = function (r, o) {
      return (
        (r = o || r),
        r.style.display === "none" ||
          (r.style.display === "" && ir(r) && a.css(r, "display") === "none")
      );
    };
    function la(r, o, u, c) {
      var f,
        d,
        h = 20,
        w = c
          ? function () {
              return c.cur();
            }
          : function () {
              return a.css(r, o, "");
            },
        m = w(),
        C = (u && u[3]) || (a.cssNumber[o] ? "" : "px"),
        L =
          r.nodeType &&
          (a.cssNumber[o] || (C !== "px" && +m)) &&
          qr.exec(a.css(r, o));
      if (L && L[3] !== C) {
        for (m = m / 2, C = C || L[3], L = +m || 1; h--; )
          a.style(r, o, L + C),
            (1 - d) * (1 - (d = w() / m || 0.5)) <= 0 && (h = 0),
            (L = L / d);
        (L = L * 2), a.style(r, o, L + C), (u = u || []);
      }
      return (
        u &&
          ((L = +L || +m || 0),
          (f = u[1] ? L + (u[1] + 1) * u[2] : +u[2]),
          c && ((c.unit = C), (c.start = L), (c.end = f))),
        f
      );
    }
    var ua = {};
    function Sp(r) {
      var o,
        u = r.ownerDocument,
        c = r.nodeName,
        f = ua[c];
      return (
        f ||
        ((o = u.body.appendChild(u.createElement(c))),
        (f = a.css(o, "display")),
        o.parentNode.removeChild(o),
        f === "none" && (f = "block"),
        (ua[c] = f),
        f)
      );
    }
    function or(r, o) {
      for (var u, c, f = [], d = 0, h = r.length; d < h; d++)
        (c = r[d]),
          c.style &&
            ((u = c.style.display),
            o
              ? (u === "none" &&
                  ((f[d] = J.get(c, "display") || null),
                  f[d] || (c.style.display = "")),
                c.style.display === "" && Qi(c) && (f[d] = Sp(c)))
              : u !== "none" && ((f[d] = "none"), J.set(c, "display", u)));
      for (d = 0; d < h; d++) f[d] != null && (r[d].style.display = f[d]);
      return r;
    }
    a.fn.extend({
      show: function () {
        return or(this, !0);
      },
      hide: function () {
        return or(this);
      },
      toggle: function (r) {
        return typeof r == "boolean"
          ? r
            ? this.show()
            : this.hide()
          : this.each(function () {
              Qi(this) ? a(this).show() : a(this).hide();
            });
      },
    });
    var Qr = /^(?:checkbox|radio)$/i,
      sa = /<([a-z][^\/\0>\x20\t\r\n\f]*)/i,
      aa = /^$|^module$|\/(?:java|ecma)script/i;
    (function () {
      var r = S.createDocumentFragment(),
        o = r.appendChild(S.createElement("div")),
        u = S.createElement("input");
      u.setAttribute("type", "radio"),
        u.setAttribute("checked", "checked"),
        u.setAttribute("name", "t"),
        o.appendChild(u),
        (M.checkClone = o.cloneNode(!0).cloneNode(!0).lastChild.checked),
        (o.innerHTML = "<textarea>x</textarea>"),
        (M.noCloneChecked = !!o.cloneNode(!0).lastChild.defaultValue),
        (o.innerHTML = "<option></option>"),
        (M.option = !!o.lastChild);
    })();
    var mt = {
      thead: [1, "<table>", "</table>"],
      col: [2, "<table><colgroup>", "</colgroup></table>"],
      tr: [2, "<table><tbody>", "</tbody></table>"],
      td: [3, "<table><tbody><tr>", "</tr></tbody></table>"],
      _default: [0, "", ""],
    };
    (mt.tbody = mt.tfoot = mt.colgroup = mt.caption = mt.thead),
      (mt.th = mt.td),
      M.option ||
        (mt.optgroup = mt.option =
          [1, "<select multiple='multiple'>", "</select>"]);
    function nt(r, o) {
      var u;
      return (
        typeof r.getElementsByTagName < "u"
          ? (u = r.getElementsByTagName(o || "*"))
          : typeof r.querySelectorAll < "u"
            ? (u = r.querySelectorAll(o || "*"))
            : (u = []),
        o === void 0 || (o && K(r, o)) ? a.merge([r], u) : u
      );
    }
    function xl(r, o) {
      for (var u = 0, c = r.length; u < c; u++)
        J.set(r[u], "globalEval", !o || J.get(o[u], "globalEval"));
    }
    var xp = /<|&#?\w+;/;
    function ca(r, o, u, c, f) {
      for (
        var d,
          h,
          w,
          m,
          C,
          L,
          j = o.createDocumentFragment(),
          _ = [],
          F = 0,
          ne = r.length;
        F < ne;
        F++
      )
        if (((d = r[F]), d || d === 0))
          if (I(d) === "object") a.merge(_, d.nodeType ? [d] : d);
          else if (!xp.test(d)) _.push(o.createTextNode(d));
          else {
            for (
              h = h || j.appendChild(o.createElement("div")),
                w = (sa.exec(d) || ["", ""])[1].toLowerCase(),
                m = mt[w] || mt._default,
                h.innerHTML = m[1] + a.htmlPrefilter(d) + m[2],
                L = m[0];
              L--;
            )
              h = h.lastChild;
            a.merge(_, h.childNodes), (h = j.firstChild), (h.textContent = "");
          }
      for (j.textContent = "", F = 0; (d = _[F++]); ) {
        if (c && a.inArray(d, c) > -1) {
          f && f.push(d);
          continue;
        }
        if (((C = ir(d)), (h = nt(j.appendChild(d), "script")), C && xl(h), u))
          for (L = 0; (d = h[L++]); ) aa.test(d.type || "") && u.push(d);
      }
      return j;
    }
    var fa = /^([^.]*)(?:\.(.+)|)/;
    function lr() {
      return !0;
    }
    function ur() {
      return !1;
    }
    function kl(r, o, u, c, f, d) {
      var h, w;
      if (typeof o == "object") {
        typeof u != "string" && ((c = c || u), (u = void 0));
        for (w in o) kl(r, w, u, c, o[w], d);
        return r;
      }
      if (
        (c == null && f == null
          ? ((f = u), (c = u = void 0))
          : f == null &&
            (typeof u == "string"
              ? ((f = c), (c = void 0))
              : ((f = c), (c = u), (u = void 0))),
        f === !1)
      )
        f = ur;
      else if (!f) return r;
      return (
        d === 1 &&
          ((h = f),
          (f = function (m) {
            return a().off(m), h.apply(this, arguments);
          }),
          (f.guid = h.guid || (h.guid = a.guid++))),
        r.each(function () {
          a.event.add(this, o, f, c, u);
        })
      );
    }
    a.event = {
      global: {},
      add: function (r, o, u, c, f) {
        var d,
          h,
          w,
          m,
          C,
          L,
          j,
          _,
          F,
          ne,
          de,
          le = J.get(r);
        if (Wr(r))
          for (
            u.handler && ((d = u), (u = d.handler), (f = d.selector)),
              f && a.find.matchesSelector(Rn, f),
              u.guid || (u.guid = a.guid++),
              (m = le.events) || (m = le.events = Object.create(null)),
              (h = le.handle) ||
                (h = le.handle =
                  function ($e) {
                    return typeof a < "u" && a.event.triggered !== $e.type
                      ? a.event.dispatch.apply(r, arguments)
                      : void 0;
                  }),
              o = (o || "").match(It) || [""],
              C = o.length;
            C--;
          )
            (w = fa.exec(o[C]) || []),
              (F = de = w[1]),
              (ne = (w[2] || "").split(".").sort()),
              F &&
                ((j = a.event.special[F] || {}),
                (F = (f ? j.delegateType : j.bindType) || F),
                (j = a.event.special[F] || {}),
                (L = a.extend(
                  {
                    type: F,
                    origType: de,
                    data: c,
                    handler: u,
                    guid: u.guid,
                    selector: f,
                    needsContext: f && a.expr.match.needsContext.test(f),
                    namespace: ne.join("."),
                  },
                  d,
                )),
                (_ = m[F]) ||
                  ((_ = m[F] = []),
                  (_.delegateCount = 0),
                  (!j.setup || j.setup.call(r, c, ne, h) === !1) &&
                    r.addEventListener &&
                    r.addEventListener(F, h)),
                j.add &&
                  (j.add.call(r, L),
                  L.handler.guid || (L.handler.guid = u.guid)),
                f ? _.splice(_.delegateCount++, 0, L) : _.push(L),
                (a.event.global[F] = !0));
      },
      remove: function (r, o, u, c, f) {
        var d,
          h,
          w,
          m,
          C,
          L,
          j,
          _,
          F,
          ne,
          de,
          le = J.hasData(r) && J.get(r);
        if (!(!le || !(m = le.events))) {
          for (o = (o || "").match(It) || [""], C = o.length; C--; ) {
            if (
              ((w = fa.exec(o[C]) || []),
              (F = de = w[1]),
              (ne = (w[2] || "").split(".").sort()),
              !F)
            ) {
              for (F in m) a.event.remove(r, F + o[C], u, c, !0);
              continue;
            }
            for (
              j = a.event.special[F] || {},
                F = (c ? j.delegateType : j.bindType) || F,
                _ = m[F] || [],
                w =
                  w[2] &&
                  new RegExp("(^|\\.)" + ne.join("\\.(?:.*\\.|)") + "(\\.|$)"),
                h = d = _.length;
              d--;
            )
              (L = _[d]),
                (f || de === L.origType) &&
                  (!u || u.guid === L.guid) &&
                  (!w || w.test(L.namespace)) &&
                  (!c || c === L.selector || (c === "**" && L.selector)) &&
                  (_.splice(d, 1),
                  L.selector && _.delegateCount--,
                  j.remove && j.remove.call(r, L));
            h &&
              !_.length &&
              ((!j.teardown || j.teardown.call(r, ne, le.handle) === !1) &&
                a.removeEvent(r, F, le.handle),
              delete m[F]);
          }
          a.isEmptyObject(m) && J.remove(r, "handle events");
        }
      },
      dispatch: function (r) {
        var o,
          u,
          c,
          f,
          d,
          h,
          w = new Array(arguments.length),
          m = a.event.fix(r),
          C = (J.get(this, "events") || Object.create(null))[m.type] || [],
          L = a.event.special[m.type] || {};
        for (w[0] = m, o = 1; o < arguments.length; o++) w[o] = arguments[o];
        if (
          ((m.delegateTarget = this),
          !(L.preDispatch && L.preDispatch.call(this, m) === !1))
        ) {
          for (
            h = a.event.handlers.call(this, m, C), o = 0;
            (f = h[o++]) && !m.isPropagationStopped();
          )
            for (
              m.currentTarget = f.elem, u = 0;
              (d = f.handlers[u++]) && !m.isImmediatePropagationStopped();
            )
              (!m.rnamespace ||
                d.namespace === !1 ||
                m.rnamespace.test(d.namespace)) &&
                ((m.handleObj = d),
                (m.data = d.data),
                (c = (
                  (a.event.special[d.origType] || {}).handle || d.handler
                ).apply(f.elem, w)),
                c !== void 0 &&
                  (m.result = c) === !1 &&
                  (m.preventDefault(), m.stopPropagation()));
          return L.postDispatch && L.postDispatch.call(this, m), m.result;
        }
      },
      handlers: function (r, o) {
        var u,
          c,
          f,
          d,
          h,
          w = [],
          m = o.delegateCount,
          C = r.target;
        if (m && C.nodeType && !(r.type === "click" && r.button >= 1)) {
          for (; C !== this; C = C.parentNode || this)
            if (
              C.nodeType === 1 &&
              !(r.type === "click" && C.disabled === !0)
            ) {
              for (d = [], h = {}, u = 0; u < m; u++)
                (c = o[u]),
                  (f = c.selector + " "),
                  h[f] === void 0 &&
                    (h[f] = c.needsContext
                      ? a(f, this).index(C) > -1
                      : a.find(f, this, null, [C]).length),
                  h[f] && d.push(c);
              d.length && w.push({ elem: C, handlers: d });
            }
        }
        return (
          (C = this),
          m < o.length && w.push({ elem: C, handlers: o.slice(m) }),
          w
        );
      },
      addProp: function (r, o) {
        Object.defineProperty(a.Event.prototype, r, {
          enumerable: !0,
          configurable: !0,
          get: A(o)
            ? function () {
                if (this.originalEvent) return o(this.originalEvent);
              }
            : function () {
                if (this.originalEvent) return this.originalEvent[r];
              },
          set: function (u) {
            Object.defineProperty(this, r, {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: u,
            });
          },
        });
      },
      fix: function (r) {
        return r[a.expando] ? r : new a.Event(r);
      },
      special: {
        load: { noBubble: !0 },
        click: {
          setup: function (r) {
            var o = this || r;
            return (
              Qr.test(o.type) && o.click && K(o, "input") && Xi(o, "click", !0),
              !1
            );
          },
          trigger: function (r) {
            var o = this || r;
            return (
              Qr.test(o.type) && o.click && K(o, "input") && Xi(o, "click"), !0
            );
          },
          _default: function (r) {
            var o = r.target;
            return (
              (Qr.test(o.type) &&
                o.click &&
                K(o, "input") &&
                J.get(o, "click")) ||
              K(o, "a")
            );
          },
        },
        beforeunload: {
          postDispatch: function (r) {
            r.result !== void 0 &&
              r.originalEvent &&
              (r.originalEvent.returnValue = r.result);
          },
        },
      },
    };
    function Xi(r, o, u) {
      if (!u) {
        J.get(r, o) === void 0 && a.event.add(r, o, lr);
        return;
      }
      J.set(r, o, !1),
        a.event.add(r, o, {
          namespace: !1,
          handler: function (c) {
            var f,
              d = J.get(this, o);
            if (c.isTrigger & 1 && this[o]) {
              if (d)
                (a.event.special[o] || {}).delegateType && c.stopPropagation();
              else if (
                ((d = s.call(arguments)),
                J.set(this, o, d),
                this[o](),
                (f = J.get(this, o)),
                J.set(this, o, !1),
                d !== f)
              )
                return c.stopImmediatePropagation(), c.preventDefault(), f;
            } else
              d &&
                (J.set(this, o, a.event.trigger(d[0], d.slice(1), this)),
                c.stopPropagation(),
                (c.isImmediatePropagationStopped = lr));
          },
        });
    }
    (a.removeEvent = function (r, o, u) {
      r.removeEventListener && r.removeEventListener(o, u);
    }),
      (a.Event = function (r, o) {
        if (!(this instanceof a.Event)) return new a.Event(r, o);
        r && r.type
          ? ((this.originalEvent = r),
            (this.type = r.type),
            (this.isDefaultPrevented =
              r.defaultPrevented ||
              (r.defaultPrevented === void 0 && r.returnValue === !1)
                ? lr
                : ur),
            (this.target =
              r.target && r.target.nodeType === 3
                ? r.target.parentNode
                : r.target),
            (this.currentTarget = r.currentTarget),
            (this.relatedTarget = r.relatedTarget))
          : (this.type = r),
          o && a.extend(this, o),
          (this.timeStamp = (r && r.timeStamp) || Date.now()),
          (this[a.expando] = !0);
      }),
      (a.Event.prototype = {
        constructor: a.Event,
        isDefaultPrevented: ur,
        isPropagationStopped: ur,
        isImmediatePropagationStopped: ur,
        isSimulated: !1,
        preventDefault: function () {
          var r = this.originalEvent;
          (this.isDefaultPrevented = lr),
            r && !this.isSimulated && r.preventDefault();
        },
        stopPropagation: function () {
          var r = this.originalEvent;
          (this.isPropagationStopped = lr),
            r && !this.isSimulated && r.stopPropagation();
        },
        stopImmediatePropagation: function () {
          var r = this.originalEvent;
          (this.isImmediatePropagationStopped = lr),
            r && !this.isSimulated && r.stopImmediatePropagation(),
            this.stopPropagation();
        },
      }),
      a.each(
        {
          altKey: !0,
          bubbles: !0,
          cancelable: !0,
          changedTouches: !0,
          ctrlKey: !0,
          detail: !0,
          eventPhase: !0,
          metaKey: !0,
          pageX: !0,
          pageY: !0,
          shiftKey: !0,
          view: !0,
          char: !0,
          code: !0,
          charCode: !0,
          key: !0,
          keyCode: !0,
          button: !0,
          buttons: !0,
          clientX: !0,
          clientY: !0,
          offsetX: !0,
          offsetY: !0,
          pointerId: !0,
          pointerType: !0,
          screenX: !0,
          screenY: !0,
          targetTouches: !0,
          toElement: !0,
          touches: !0,
          which: !0,
        },
        a.event.addProp,
      ),
      a.each({ focus: "focusin", blur: "focusout" }, function (r, o) {
        function u(c) {
          if (S.documentMode) {
            var f = J.get(this, "handle"),
              d = a.event.fix(c);
            (d.type = c.type === "focusin" ? "focus" : "blur"),
              (d.isSimulated = !0),
              f(c),
              d.target === d.currentTarget && f(d);
          } else a.event.simulate(o, c.target, a.event.fix(c));
        }
        (a.event.special[r] = {
          setup: function () {
            var c;
            if ((Xi(this, r, !0), S.documentMode))
              (c = J.get(this, o)),
                c || this.addEventListener(o, u),
                J.set(this, o, (c || 0) + 1);
            else return !1;
          },
          trigger: function () {
            return Xi(this, r), !0;
          },
          teardown: function () {
            var c;
            if (S.documentMode)
              (c = J.get(this, o) - 1),
                c
                  ? J.set(this, o, c)
                  : (this.removeEventListener(o, u), J.remove(this, o));
            else return !1;
          },
          _default: function (c) {
            return J.get(c.target, r);
          },
          delegateType: o,
        }),
          (a.event.special[o] = {
            setup: function () {
              var c = this.ownerDocument || this.document || this,
                f = S.documentMode ? this : c,
                d = J.get(f, o);
              d ||
                (S.documentMode
                  ? this.addEventListener(o, u)
                  : c.addEventListener(r, u, !0)),
                J.set(f, o, (d || 0) + 1);
            },
            teardown: function () {
              var c = this.ownerDocument || this.document || this,
                f = S.documentMode ? this : c,
                d = J.get(f, o) - 1;
              d
                ? J.set(f, o, d)
                : (S.documentMode
                    ? this.removeEventListener(o, u)
                    : c.removeEventListener(r, u, !0),
                  J.remove(f, o));
            },
          });
      }),
      a.each(
        {
          mouseenter: "mouseover",
          mouseleave: "mouseout",
          pointerenter: "pointerover",
          pointerleave: "pointerout",
        },
        function (r, o) {
          a.event.special[r] = {
            delegateType: o,
            bindType: o,
            handle: function (u) {
              var c,
                f = this,
                d = u.relatedTarget,
                h = u.handleObj;
              return (
                (!d || (d !== f && !a.contains(f, d))) &&
                  ((u.type = h.origType),
                  (c = h.handler.apply(this, arguments)),
                  (u.type = o)),
                c
              );
            },
          };
        },
      ),
      a.fn.extend({
        on: function (r, o, u, c) {
          return kl(this, r, o, u, c);
        },
        one: function (r, o, u, c) {
          return kl(this, r, o, u, c, 1);
        },
        off: function (r, o, u) {
          var c, f;
          if (r && r.preventDefault && r.handleObj)
            return (
              (c = r.handleObj),
              a(r.delegateTarget).off(
                c.namespace ? c.origType + "." + c.namespace : c.origType,
                c.selector,
                c.handler,
              ),
              this
            );
          if (typeof r == "object") {
            for (f in r) this.off(f, o, r[f]);
            return this;
          }
          return (
            (o === !1 || typeof o == "function") && ((u = o), (o = void 0)),
            u === !1 && (u = ur),
            this.each(function () {
              a.event.remove(this, r, u, o);
            })
          );
        },
      });
    var kp = /<script|<style|<link/i,
      Cp = /checked\s*(?:[^=]|=\s*.checked.)/i,
      Ep = /^\s*<!\[CDATA\[|\]\]>\s*$/g;
    function da(r, o) {
      return (
        (K(r, "table") &&
          K(o.nodeType !== 11 ? o : o.firstChild, "tr") &&
          a(r).children("tbody")[0]) ||
        r
      );
    }
    function Tp(r) {
      return (r.type = (r.getAttribute("type") !== null) + "/" + r.type), r;
    }
    function Np(r) {
      return (
        (r.type || "").slice(0, 5) === "true/"
          ? (r.type = r.type.slice(5))
          : r.removeAttribute("type"),
        r
      );
    }
    function pa(r, o) {
      var u, c, f, d, h, w, m;
      if (o.nodeType === 1) {
        if (J.hasData(r) && ((d = J.get(r)), (m = d.events), m)) {
          J.remove(o, "handle events");
          for (f in m)
            for (u = 0, c = m[f].length; u < c; u++) a.event.add(o, f, m[f][u]);
        }
        tt.hasData(r) &&
          ((h = tt.access(r)), (w = a.extend({}, h)), tt.set(o, w));
      }
    }
    function _p(r, o) {
      var u = o.nodeName.toLowerCase();
      u === "input" && Qr.test(r.type)
        ? (o.checked = r.checked)
        : (u === "input" || u === "textarea") &&
          (o.defaultValue = r.defaultValue);
    }
    function sr(r, o, u, c) {
      o = p(o);
      var f,
        d,
        h,
        w,
        m,
        C,
        L = 0,
        j = r.length,
        _ = j - 1,
        F = o[0],
        ne = A(F);
      if (ne || (j > 1 && typeof F == "string" && !M.checkClone && Cp.test(F)))
        return r.each(function (de) {
          var le = r.eq(de);
          ne && (o[0] = F.call(this, de, le.html())), sr(le, o, u, c);
        });
      if (
        j &&
        ((f = ca(o, r[0].ownerDocument, !1, r, c)),
        (d = f.firstChild),
        f.childNodes.length === 1 && (f = d),
        d || c)
      ) {
        for (h = a.map(nt(f, "script"), Tp), w = h.length; L < j; L++)
          (m = f),
            L !== _ &&
              ((m = a.clone(m, !0, !0)), w && a.merge(h, nt(m, "script"))),
            u.call(r[L], m, L);
        if (w)
          for (
            C = h[h.length - 1].ownerDocument, a.map(h, Np), L = 0;
            L < w;
            L++
          )
            (m = h[L]),
              aa.test(m.type || "") &&
                !J.access(m, "globalEval") &&
                a.contains(C, m) &&
                (m.src && (m.type || "").toLowerCase() !== "module"
                  ? a._evalUrl &&
                    !m.noModule &&
                    a._evalUrl(
                      m.src,
                      { nonce: m.nonce || m.getAttribute("nonce") },
                      C,
                    )
                  : T(m.textContent.replace(Ep, ""), m, C));
      }
      return r;
    }
    function ha(r, o, u) {
      for (var c, f = o ? a.filter(o, r) : r, d = 0; (c = f[d]) != null; d++)
        !u && c.nodeType === 1 && a.cleanData(nt(c)),
          c.parentNode &&
            (u && ir(c) && xl(nt(c, "script")), c.parentNode.removeChild(c));
      return r;
    }
    a.extend({
      htmlPrefilter: function (r) {
        return r;
      },
      clone: function (r, o, u) {
        var c,
          f,
          d,
          h,
          w = r.cloneNode(!0),
          m = ir(r);
        if (
          !M.noCloneChecked &&
          (r.nodeType === 1 || r.nodeType === 11) &&
          !a.isXMLDoc(r)
        )
          for (h = nt(w), d = nt(r), c = 0, f = d.length; c < f; c++)
            _p(d[c], h[c]);
        if (o)
          if (u)
            for (
              d = d || nt(r), h = h || nt(w), c = 0, f = d.length;
              c < f;
              c++
            )
              pa(d[c], h[c]);
          else pa(r, w);
        return (
          (h = nt(w, "script")), h.length > 0 && xl(h, !m && nt(r, "script")), w
        );
      },
      cleanData: function (r) {
        for (
          var o, u, c, f = a.event.special, d = 0;
          (u = r[d]) !== void 0;
          d++
        )
          if (Wr(u)) {
            if ((o = u[J.expando])) {
              if (o.events)
                for (c in o.events)
                  f[c] ? a.event.remove(u, c) : a.removeEvent(u, c, o.handle);
              u[J.expando] = void 0;
            }
            u[tt.expando] && (u[tt.expando] = void 0);
          }
      },
    }),
      a.fn.extend({
        detach: function (r) {
          return ha(this, r, !0);
        },
        remove: function (r) {
          return ha(this, r);
        },
        text: function (r) {
          return Gt(
            this,
            function (o) {
              return o === void 0
                ? a.text(this)
                : this.empty().each(function () {
                    (this.nodeType === 1 ||
                      this.nodeType === 11 ||
                      this.nodeType === 9) &&
                      (this.textContent = o);
                  });
            },
            null,
            r,
            arguments.length,
          );
        },
        append: function () {
          return sr(this, arguments, function (r) {
            if (
              this.nodeType === 1 ||
              this.nodeType === 11 ||
              this.nodeType === 9
            ) {
              var o = da(this, r);
              o.appendChild(r);
            }
          });
        },
        prepend: function () {
          return sr(this, arguments, function (r) {
            if (
              this.nodeType === 1 ||
              this.nodeType === 11 ||
              this.nodeType === 9
            ) {
              var o = da(this, r);
              o.insertBefore(r, o.firstChild);
            }
          });
        },
        before: function () {
          return sr(this, arguments, function (r) {
            this.parentNode && this.parentNode.insertBefore(r, this);
          });
        },
        after: function () {
          return sr(this, arguments, function (r) {
            this.parentNode &&
              this.parentNode.insertBefore(r, this.nextSibling);
          });
        },
        empty: function () {
          for (var r, o = 0; (r = this[o]) != null; o++)
            r.nodeType === 1 && (a.cleanData(nt(r, !1)), (r.textContent = ""));
          return this;
        },
        clone: function (r, o) {
          return (
            (r = r ?? !1),
            (o = o ?? r),
            this.map(function () {
              return a.clone(this, r, o);
            })
          );
        },
        html: function (r) {
          return Gt(
            this,
            function (o) {
              var u = this[0] || {},
                c = 0,
                f = this.length;
              if (o === void 0 && u.nodeType === 1) return u.innerHTML;
              if (
                typeof o == "string" &&
                !kp.test(o) &&
                !mt[(sa.exec(o) || ["", ""])[1].toLowerCase()]
              ) {
                o = a.htmlPrefilter(o);
                try {
                  for (; c < f; c++)
                    (u = this[c] || {}),
                      u.nodeType === 1 &&
                        (a.cleanData(nt(u, !1)), (u.innerHTML = o));
                  u = 0;
                } catch {}
              }
              u && this.empty().append(o);
            },
            null,
            r,
            arguments.length,
          );
        },
        replaceWith: function () {
          var r = [];
          return sr(
            this,
            arguments,
            function (o) {
              var u = this.parentNode;
              a.inArray(this, r) < 0 &&
                (a.cleanData(nt(this)), u && u.replaceChild(o, this));
            },
            r,
          );
        },
      }),
      a.each(
        {
          appendTo: "append",
          prependTo: "prepend",
          insertBefore: "before",
          insertAfter: "after",
          replaceAll: "replaceWith",
        },
        function (r, o) {
          a.fn[r] = function (u) {
            for (var c, f = [], d = a(u), h = d.length - 1, w = 0; w <= h; w++)
              (c = w === h ? this : this.clone(!0)),
                a(d[w])[o](c),
                g.apply(f, c.get());
            return this.pushStack(f);
          };
        },
      );
    var Cl = new RegExp("^(" + oa + ")(?!px)[a-z%]+$", "i"),
      El = /^--/,
      Yi = function (r) {
        var o = r.ownerDocument.defaultView;
        return (!o || !o.opener) && (o = t), o.getComputedStyle(r);
      },
      ga = function (r, o, u) {
        var c,
          f,
          d = {};
        for (f in o) (d[f] = r.style[f]), (r.style[f] = o[f]);
        c = u.call(r);
        for (f in o) r.style[f] = d[f];
        return c;
      },
      Pp = new RegExp(Zt.join("|"), "i");
    (function () {
      function r() {
        if (C) {
          (m.style.cssText =
            "position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0"),
            (C.style.cssText =
              "position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%"),
            Rn.appendChild(m).appendChild(C);
          var L = t.getComputedStyle(C);
          (u = L.top !== "1%"),
            (w = o(L.marginLeft) === 12),
            (C.style.right = "60%"),
            (d = o(L.right) === 36),
            (c = o(L.width) === 36),
            (C.style.position = "absolute"),
            (f = o(C.offsetWidth / 3) === 12),
            Rn.removeChild(m),
            (C = null);
        }
      }
      function o(L) {
        return Math.round(parseFloat(L));
      }
      var u,
        c,
        f,
        d,
        h,
        w,
        m = S.createElement("div"),
        C = S.createElement("div");
      C.style &&
        ((C.style.backgroundClip = "content-box"),
        (C.cloneNode(!0).style.backgroundClip = ""),
        (M.clearCloneStyle = C.style.backgroundClip === "content-box"),
        a.extend(M, {
          boxSizingReliable: function () {
            return r(), c;
          },
          pixelBoxStyles: function () {
            return r(), d;
          },
          pixelPosition: function () {
            return r(), u;
          },
          reliableMarginLeft: function () {
            return r(), w;
          },
          scrollboxSize: function () {
            return r(), f;
          },
          reliableTrDimensions: function () {
            var L, j, _, F;
            return (
              h == null &&
                ((L = S.createElement("table")),
                (j = S.createElement("tr")),
                (_ = S.createElement("div")),
                (L.style.cssText =
                  "position:absolute;left:-11111px;border-collapse:separate"),
                (j.style.cssText = "box-sizing:content-box;border:1px solid"),
                (j.style.height = "1px"),
                (_.style.height = "9px"),
                (_.style.display = "block"),
                Rn.appendChild(L).appendChild(j).appendChild(_),
                (F = t.getComputedStyle(j)),
                (h =
                  parseInt(F.height, 10) +
                    parseInt(F.borderTopWidth, 10) +
                    parseInt(F.borderBottomWidth, 10) ===
                  j.offsetHeight),
                Rn.removeChild(L)),
              h
            );
          },
        }));
    })();
    function Xr(r, o, u) {
      var c,
        f,
        d,
        h,
        w = El.test(o),
        m = r.style;
      return (
        (u = u || Yi(r)),
        u &&
          ((h = u.getPropertyValue(o) || u[o]),
          w && h && (h = h.replace(fn, "$1") || void 0),
          h === "" && !ir(r) && (h = a.style(r, o)),
          !M.pixelBoxStyles() &&
            Cl.test(h) &&
            Pp.test(o) &&
            ((c = m.width),
            (f = m.minWidth),
            (d = m.maxWidth),
            (m.minWidth = m.maxWidth = m.width = h),
            (h = u.width),
            (m.width = c),
            (m.minWidth = f),
            (m.maxWidth = d))),
        h !== void 0 ? h + "" : h
      );
    }
    function va(r, o) {
      return {
        get: function () {
          if (r()) {
            delete this.get;
            return;
          }
          return (this.get = o).apply(this, arguments);
        },
      };
    }
    var ya = ["Webkit", "Moz", "ms"],
      ma = S.createElement("div").style,
      wa = {};
    function Lp(r) {
      for (var o = r[0].toUpperCase() + r.slice(1), u = ya.length; u--; )
        if (((r = ya[u] + o), r in ma)) return r;
    }
    function Tl(r) {
      var o = a.cssProps[r] || wa[r];
      return o || (r in ma ? r : (wa[r] = Lp(r) || r));
    }
    var Dp = /^(none|table(?!-c[ea]).+)/,
      Op = { position: "absolute", visibility: "hidden", display: "block" },
      Sa = { letterSpacing: "0", fontWeight: "400" };
    function xa(r, o, u) {
      var c = qr.exec(o);
      return c ? Math.max(0, c[2] - (u || 0)) + (c[3] || "px") : o;
    }
    function Nl(r, o, u, c, f, d) {
      var h = o === "width" ? 1 : 0,
        w = 0,
        m = 0,
        C = 0;
      if (u === (c ? "border" : "content")) return 0;
      for (; h < 4; h += 2)
        u === "margin" && (C += a.css(r, u + Zt[h], !0, f)),
          c
            ? (u === "content" && (m -= a.css(r, "padding" + Zt[h], !0, f)),
              u !== "margin" &&
                (m -= a.css(r, "border" + Zt[h] + "Width", !0, f)))
            : ((m += a.css(r, "padding" + Zt[h], !0, f)),
              u !== "padding"
                ? (m += a.css(r, "border" + Zt[h] + "Width", !0, f))
                : (w += a.css(r, "border" + Zt[h] + "Width", !0, f)));
      return (
        !c &&
          d >= 0 &&
          (m +=
            Math.max(
              0,
              Math.ceil(
                r["offset" + o[0].toUpperCase() + o.slice(1)] - d - m - w - 0.5,
              ),
            ) || 0),
        m + C
      );
    }
    function ka(r, o, u) {
      var c = Yi(r),
        f = !M.boxSizingReliable() || u,
        d = f && a.css(r, "boxSizing", !1, c) === "border-box",
        h = d,
        w = Xr(r, o, c),
        m = "offset" + o[0].toUpperCase() + o.slice(1);
      if (Cl.test(w)) {
        if (!u) return w;
        w = "auto";
      }
      return (
        ((!M.boxSizingReliable() && d) ||
          (!M.reliableTrDimensions() && K(r, "tr")) ||
          w === "auto" ||
          (!parseFloat(w) && a.css(r, "display", !1, c) === "inline")) &&
          r.getClientRects().length &&
          ((d = a.css(r, "boxSizing", !1, c) === "border-box"),
          (h = m in r),
          h && (w = r[m])),
        (w = parseFloat(w) || 0),
        w + Nl(r, o, u || (d ? "border" : "content"), h, c, w) + "px"
      );
    }
    a.extend({
      cssHooks: {
        opacity: {
          get: function (r, o) {
            if (o) {
              var u = Xr(r, "opacity");
              return u === "" ? "1" : u;
            }
          },
        },
      },
      cssNumber: {
        animationIterationCount: !0,
        aspectRatio: !0,
        borderImageSlice: !0,
        columnCount: !0,
        flexGrow: !0,
        flexShrink: !0,
        fontWeight: !0,
        gridArea: !0,
        gridColumn: !0,
        gridColumnEnd: !0,
        gridColumnStart: !0,
        gridRow: !0,
        gridRowEnd: !0,
        gridRowStart: !0,
        lineHeight: !0,
        opacity: !0,
        order: !0,
        orphans: !0,
        scale: !0,
        widows: !0,
        zIndex: !0,
        zoom: !0,
        fillOpacity: !0,
        floodOpacity: !0,
        stopOpacity: !0,
        strokeMiterlimit: !0,
        strokeOpacity: !0,
      },
      cssProps: {},
      style: function (r, o, u, c) {
        if (!(!r || r.nodeType === 3 || r.nodeType === 8 || !r.style)) {
          var f,
            d,
            h,
            w = Ft(o),
            m = El.test(o),
            C = r.style;
          if (
            (m || (o = Tl(w)),
            (h = a.cssHooks[o] || a.cssHooks[w]),
            u !== void 0)
          ) {
            if (
              ((d = typeof u),
              d === "string" &&
                (f = qr.exec(u)) &&
                f[1] &&
                ((u = la(r, o, f)), (d = "number")),
              u == null || u !== u)
            )
              return;
            d === "number" &&
              !m &&
              (u += (f && f[3]) || (a.cssNumber[w] ? "" : "px")),
              !M.clearCloneStyle &&
                u === "" &&
                o.indexOf("background") === 0 &&
                (C[o] = "inherit"),
              (!h || !("set" in h) || (u = h.set(r, u, c)) !== void 0) &&
                (m ? C.setProperty(o, u) : (C[o] = u));
          } else
            return h && "get" in h && (f = h.get(r, !1, c)) !== void 0
              ? f
              : C[o];
        }
      },
      css: function (r, o, u, c) {
        var f,
          d,
          h,
          w = Ft(o),
          m = El.test(o);
        return (
          m || (o = Tl(w)),
          (h = a.cssHooks[o] || a.cssHooks[w]),
          h && "get" in h && (f = h.get(r, !0, u)),
          f === void 0 && (f = Xr(r, o, c)),
          f === "normal" && o in Sa && (f = Sa[o]),
          u === "" || u
            ? ((d = parseFloat(f)), u === !0 || isFinite(d) ? d || 0 : f)
            : f
        );
      },
    }),
      a.each(["height", "width"], function (r, o) {
        a.cssHooks[o] = {
          get: function (u, c, f) {
            if (c)
              return Dp.test(a.css(u, "display")) &&
                (!u.getClientRects().length || !u.getBoundingClientRect().width)
                ? ga(u, Op, function () {
                    return ka(u, o, f);
                  })
                : ka(u, o, f);
          },
          set: function (u, c, f) {
            var d,
              h = Yi(u),
              w = !M.scrollboxSize() && h.position === "absolute",
              m = w || f,
              C = m && a.css(u, "boxSizing", !1, h) === "border-box",
              L = f ? Nl(u, o, f, C, h) : 0;
            return (
              C &&
                w &&
                (L -= Math.ceil(
                  u["offset" + o[0].toUpperCase() + o.slice(1)] -
                    parseFloat(h[o]) -
                    Nl(u, o, "border", !1, h) -
                    0.5,
                )),
              L &&
                (d = qr.exec(c)) &&
                (d[3] || "px") !== "px" &&
                ((u.style[o] = c), (c = a.css(u, o))),
              xa(u, c, L)
            );
          },
        };
      }),
      (a.cssHooks.marginLeft = va(M.reliableMarginLeft, function (r, o) {
        if (o)
          return (
            (parseFloat(Xr(r, "marginLeft")) ||
              r.getBoundingClientRect().left -
                ga(r, { marginLeft: 0 }, function () {
                  return r.getBoundingClientRect().left;
                })) + "px"
          );
      })),
      a.each({ margin: "", padding: "", border: "Width" }, function (r, o) {
        (a.cssHooks[r + o] = {
          expand: function (u) {
            for (
              var c = 0, f = {}, d = typeof u == "string" ? u.split(" ") : [u];
              c < 4;
              c++
            )
              f[r + Zt[c] + o] = d[c] || d[c - 2] || d[0];
            return f;
          },
        }),
          r !== "margin" && (a.cssHooks[r + o].set = xa);
      }),
      a.fn.extend({
        css: function (r, o) {
          return Gt(
            this,
            function (u, c, f) {
              var d,
                h,
                w = {},
                m = 0;
              if (Array.isArray(c)) {
                for (d = Yi(u), h = c.length; m < h; m++)
                  w[c[m]] = a.css(u, c[m], !1, d);
                return w;
              }
              return f !== void 0 ? a.style(u, c, f) : a.css(u, c);
            },
            r,
            o,
            arguments.length > 1,
          );
        },
      });
    function rt(r, o, u, c, f) {
      return new rt.prototype.init(r, o, u, c, f);
    }
    (a.Tween = rt),
      (rt.prototype = {
        constructor: rt,
        init: function (r, o, u, c, f, d) {
          (this.elem = r),
            (this.prop = u),
            (this.easing = f || a.easing._default),
            (this.options = o),
            (this.start = this.now = this.cur()),
            (this.end = c),
            (this.unit = d || (a.cssNumber[u] ? "" : "px"));
        },
        cur: function () {
          var r = rt.propHooks[this.prop];
          return r && r.get ? r.get(this) : rt.propHooks._default.get(this);
        },
        run: function (r) {
          var o,
            u = rt.propHooks[this.prop];
          return (
            this.options.duration
              ? (this.pos = o =
                  a.easing[this.easing](
                    r,
                    this.options.duration * r,
                    0,
                    1,
                    this.options.duration,
                  ))
              : (this.pos = o = r),
            (this.now = (this.end - this.start) * o + this.start),
            this.options.step &&
              this.options.step.call(this.elem, this.now, this),
            u && u.set ? u.set(this) : rt.propHooks._default.set(this),
            this
          );
        },
      }),
      (rt.prototype.init.prototype = rt.prototype),
      (rt.propHooks = {
        _default: {
          get: function (r) {
            var o;
            return r.elem.nodeType !== 1 ||
              (r.elem[r.prop] != null && r.elem.style[r.prop] == null)
              ? r.elem[r.prop]
              : ((o = a.css(r.elem, r.prop, "")), !o || o === "auto" ? 0 : o);
          },
          set: function (r) {
            a.fx.step[r.prop]
              ? a.fx.step[r.prop](r)
              : r.elem.nodeType === 1 &&
                  (a.cssHooks[r.prop] || r.elem.style[Tl(r.prop)] != null)
                ? a.style(r.elem, r.prop, r.now + r.unit)
                : (r.elem[r.prop] = r.now);
          },
        },
      }),
      (rt.propHooks.scrollTop = rt.propHooks.scrollLeft =
        {
          set: function (r) {
            r.elem.nodeType && r.elem.parentNode && (r.elem[r.prop] = r.now);
          },
        }),
      (a.easing = {
        linear: function (r) {
          return r;
        },
        swing: function (r) {
          return 0.5 - Math.cos(r * Math.PI) / 2;
        },
        _default: "swing",
      }),
      (a.fx = rt.prototype.init),
      (a.fx.step = {});
    var ar,
      Ki,
      jp = /^(?:toggle|show|hide)$/,
      zp = /queueHooks$/;
    function _l() {
      Ki &&
        (S.hidden === !1 && t.requestAnimationFrame
          ? t.requestAnimationFrame(_l)
          : t.setTimeout(_l, a.fx.interval),
        a.fx.tick());
    }
    function Ca() {
      return (
        t.setTimeout(function () {
          ar = void 0;
        }),
        (ar = Date.now())
      );
    }
    function Gi(r, o) {
      var u,
        c = 0,
        f = { height: r };
      for (o = o ? 1 : 0; c < 4; c += 2 - o)
        (u = Zt[c]), (f["margin" + u] = f["padding" + u] = r);
      return o && (f.opacity = f.width = r), f;
    }
    function Ea(r, o, u) {
      for (
        var c,
          f = (_t.tweeners[o] || []).concat(_t.tweeners["*"]),
          d = 0,
          h = f.length;
        d < h;
        d++
      )
        if ((c = f[d].call(u, o, r))) return c;
    }
    function Mp(r, o, u) {
      var c,
        f,
        d,
        h,
        w,
        m,
        C,
        L,
        j = "width" in o || "height" in o,
        _ = this,
        F = {},
        ne = r.style,
        de = r.nodeType && Qi(r),
        le = J.get(r, "fxshow");
      u.queue ||
        ((h = a._queueHooks(r, "fx")),
        h.unqueued == null &&
          ((h.unqueued = 0),
          (w = h.empty.fire),
          (h.empty.fire = function () {
            h.unqueued || w();
          })),
        h.unqueued++,
        _.always(function () {
          _.always(function () {
            h.unqueued--, a.queue(r, "fx").length || h.empty.fire();
          });
        }));
      for (c in o)
        if (((f = o[c]), jp.test(f))) {
          if (
            (delete o[c],
            (d = d || f === "toggle"),
            f === (de ? "hide" : "show"))
          )
            if (f === "show" && le && le[c] !== void 0) de = !0;
            else continue;
          F[c] = (le && le[c]) || a.style(r, c);
        }
      if (((m = !a.isEmptyObject(o)), !(!m && a.isEmptyObject(F)))) {
        j &&
          r.nodeType === 1 &&
          ((u.overflow = [ne.overflow, ne.overflowX, ne.overflowY]),
          (C = le && le.display),
          C == null && (C = J.get(r, "display")),
          (L = a.css(r, "display")),
          L === "none" &&
            (C
              ? (L = C)
              : (or([r], !0),
                (C = r.style.display || C),
                (L = a.css(r, "display")),
                or([r]))),
          (L === "inline" || (L === "inline-block" && C != null)) &&
            a.css(r, "float") === "none" &&
            (m ||
              (_.done(function () {
                ne.display = C;
              }),
              C == null && ((L = ne.display), (C = L === "none" ? "" : L))),
            (ne.display = "inline-block"))),
          u.overflow &&
            ((ne.overflow = "hidden"),
            _.always(function () {
              (ne.overflow = u.overflow[0]),
                (ne.overflowX = u.overflow[1]),
                (ne.overflowY = u.overflow[2]);
            })),
          (m = !1);
        for (c in F)
          m ||
            (le
              ? "hidden" in le && (de = le.hidden)
              : (le = J.access(r, "fxshow", { display: C })),
            d && (le.hidden = !de),
            de && or([r], !0),
            _.done(function () {
              de || or([r]), J.remove(r, "fxshow");
              for (c in F) a.style(r, c, F[c]);
            })),
            (m = Ea(de ? le[c] : 0, c, _)),
            c in le ||
              ((le[c] = m.start), de && ((m.end = m.start), (m.start = 0)));
      }
    }
    function Ap(r, o) {
      var u, c, f, d, h;
      for (u in r)
        if (
          ((c = Ft(u)),
          (f = o[c]),
          (d = r[u]),
          Array.isArray(d) && ((f = d[1]), (d = r[u] = d[0])),
          u !== c && ((r[c] = d), delete r[u]),
          (h = a.cssHooks[c]),
          h && "expand" in h)
        ) {
          (d = h.expand(d)), delete r[c];
          for (u in d) u in r || ((r[u] = d[u]), (o[u] = f));
        } else o[c] = f;
    }
    function _t(r, o, u) {
      var c,
        f,
        d = 0,
        h = _t.prefilters.length,
        w = a.Deferred().always(function () {
          delete m.elem;
        }),
        m = function () {
          if (f) return !1;
          for (
            var j = ar || Ca(),
              _ = Math.max(0, C.startTime + C.duration - j),
              F = _ / C.duration || 0,
              ne = 1 - F,
              de = 0,
              le = C.tweens.length;
            de < le;
            de++
          )
            C.tweens[de].run(ne);
          return (
            w.notifyWith(r, [C, ne, _]),
            ne < 1 && le
              ? _
              : (le || w.notifyWith(r, [C, 1, 0]), w.resolveWith(r, [C]), !1)
          );
        },
        C = w.promise({
          elem: r,
          props: a.extend({}, o),
          opts: a.extend(
            !0,
            { specialEasing: {}, easing: a.easing._default },
            u,
          ),
          originalProperties: o,
          originalOptions: u,
          startTime: ar || Ca(),
          duration: u.duration,
          tweens: [],
          createTween: function (j, _) {
            var F = a.Tween(
              r,
              C.opts,
              j,
              _,
              C.opts.specialEasing[j] || C.opts.easing,
            );
            return C.tweens.push(F), F;
          },
          stop: function (j) {
            var _ = 0,
              F = j ? C.tweens.length : 0;
            if (f) return this;
            for (f = !0; _ < F; _++) C.tweens[_].run(1);
            return (
              j
                ? (w.notifyWith(r, [C, 1, 0]), w.resolveWith(r, [C, j]))
                : w.rejectWith(r, [C, j]),
              this
            );
          },
        }),
        L = C.props;
      for (Ap(L, C.opts.specialEasing); d < h; d++)
        if (((c = _t.prefilters[d].call(C, r, L, C.opts)), c))
          return (
            A(c.stop) &&
              (a._queueHooks(C.elem, C.opts.queue).stop = c.stop.bind(c)),
            c
          );
      return (
        a.map(L, Ea, C),
        A(C.opts.start) && C.opts.start.call(r, C),
        C.progress(C.opts.progress)
          .done(C.opts.done, C.opts.complete)
          .fail(C.opts.fail)
          .always(C.opts.always),
        a.fx.timer(a.extend(m, { elem: r, anim: C, queue: C.opts.queue })),
        C
      );
    }
    (a.Animation = a.extend(_t, {
      tweeners: {
        "*": [
          function (r, o) {
            var u = this.createTween(r, o);
            return la(u.elem, r, qr.exec(o), u), u;
          },
        ],
      },
      tweener: function (r, o) {
        A(r) ? ((o = r), (r = ["*"])) : (r = r.match(It));
        for (var u, c = 0, f = r.length; c < f; c++)
          (u = r[c]),
            (_t.tweeners[u] = _t.tweeners[u] || []),
            _t.tweeners[u].unshift(o);
      },
      prefilters: [Mp],
      prefilter: function (r, o) {
        o ? _t.prefilters.unshift(r) : _t.prefilters.push(r);
      },
    })),
      (a.speed = function (r, o, u) {
        var c =
          r && typeof r == "object"
            ? a.extend({}, r)
            : {
                complete: u || (!u && o) || (A(r) && r),
                duration: r,
                easing: (u && o) || (o && !A(o) && o),
              };
        return (
          a.fx.off
            ? (c.duration = 0)
            : typeof c.duration != "number" &&
              (c.duration in a.fx.speeds
                ? (c.duration = a.fx.speeds[c.duration])
                : (c.duration = a.fx.speeds._default)),
          (c.queue == null || c.queue === !0) && (c.queue = "fx"),
          (c.old = c.complete),
          (c.complete = function () {
            A(c.old) && c.old.call(this), c.queue && a.dequeue(this, c.queue);
          }),
          c
        );
      }),
      a.fn.extend({
        fadeTo: function (r, o, u, c) {
          return this.filter(Qi)
            .css("opacity", 0)
            .show()
            .end()
            .animate({ opacity: o }, r, u, c);
        },
        animate: function (r, o, u, c) {
          var f = a.isEmptyObject(r),
            d = a.speed(o, u, c),
            h = function () {
              var w = _t(this, a.extend({}, r), d);
              (f || J.get(this, "finish")) && w.stop(!0);
            };
          return (
            (h.finish = h),
            f || d.queue === !1 ? this.each(h) : this.queue(d.queue, h)
          );
        },
        stop: function (r, o, u) {
          var c = function (f) {
            var d = f.stop;
            delete f.stop, d(u);
          };
          return (
            typeof r != "string" && ((u = o), (o = r), (r = void 0)),
            o && this.queue(r || "fx", []),
            this.each(function () {
              var f = !0,
                d = r != null && r + "queueHooks",
                h = a.timers,
                w = J.get(this);
              if (d) w[d] && w[d].stop && c(w[d]);
              else for (d in w) w[d] && w[d].stop && zp.test(d) && c(w[d]);
              for (d = h.length; d--; )
                h[d].elem === this &&
                  (r == null || h[d].queue === r) &&
                  (h[d].anim.stop(u), (f = !1), h.splice(d, 1));
              (f || !u) && a.dequeue(this, r);
            })
          );
        },
        finish: function (r) {
          return (
            r !== !1 && (r = r || "fx"),
            this.each(function () {
              var o,
                u = J.get(this),
                c = u[r + "queue"],
                f = u[r + "queueHooks"],
                d = a.timers,
                h = c ? c.length : 0;
              for (
                u.finish = !0,
                  a.queue(this, r, []),
                  f && f.stop && f.stop.call(this, !0),
                  o = d.length;
                o--;
              )
                d[o].elem === this &&
                  d[o].queue === r &&
                  (d[o].anim.stop(!0), d.splice(o, 1));
              for (o = 0; o < h; o++)
                c[o] && c[o].finish && c[o].finish.call(this);
              delete u.finish;
            })
          );
        },
      }),
      a.each(["toggle", "show", "hide"], function (r, o) {
        var u = a.fn[o];
        a.fn[o] = function (c, f, d) {
          return c == null || typeof c == "boolean"
            ? u.apply(this, arguments)
            : this.animate(Gi(o, !0), c, f, d);
        };
      }),
      a.each(
        {
          slideDown: Gi("show"),
          slideUp: Gi("hide"),
          slideToggle: Gi("toggle"),
          fadeIn: { opacity: "show" },
          fadeOut: { opacity: "hide" },
          fadeToggle: { opacity: "toggle" },
        },
        function (r, o) {
          a.fn[r] = function (u, c, f) {
            return this.animate(o, u, c, f);
          };
        },
      ),
      (a.timers = []),
      (a.fx.tick = function () {
        var r,
          o = 0,
          u = a.timers;
        for (ar = Date.now(); o < u.length; o++)
          (r = u[o]), !r() && u[o] === r && u.splice(o--, 1);
        u.length || a.fx.stop(), (ar = void 0);
      }),
      (a.fx.timer = function (r) {
        a.timers.push(r), a.fx.start();
      }),
      (a.fx.interval = 13),
      (a.fx.start = function () {
        Ki || ((Ki = !0), _l());
      }),
      (a.fx.stop = function () {
        Ki = null;
      }),
      (a.fx.speeds = { slow: 600, fast: 200, _default: 400 }),
      (a.fn.delay = function (r, o) {
        return (
          (r = (a.fx && a.fx.speeds[r]) || r),
          (o = o || "fx"),
          this.queue(o, function (u, c) {
            var f = t.setTimeout(u, r);
            c.stop = function () {
              t.clearTimeout(f);
            };
          })
        );
      }),
      (function () {
        var r = S.createElement("input"),
          o = S.createElement("select"),
          u = o.appendChild(S.createElement("option"));
        (r.type = "checkbox"),
          (M.checkOn = r.value !== ""),
          (M.optSelected = u.selected),
          (r = S.createElement("input")),
          (r.value = "t"),
          (r.type = "radio"),
          (M.radioValue = r.value === "t");
      })();
    var Ta,
      Yr = a.expr.attrHandle;
    a.fn.extend({
      attr: function (r, o) {
        return Gt(this, a.attr, r, o, arguments.length > 1);
      },
      removeAttr: function (r) {
        return this.each(function () {
          a.removeAttr(this, r);
        });
      },
    }),
      a.extend({
        attr: function (r, o, u) {
          var c,
            f,
            d = r.nodeType;
          if (!(d === 3 || d === 8 || d === 2)) {
            if (typeof r.getAttribute > "u") return a.prop(r, o, u);
            if (
              ((d !== 1 || !a.isXMLDoc(r)) &&
                (f =
                  a.attrHooks[o.toLowerCase()] ||
                  (a.expr.match.bool.test(o) ? Ta : void 0)),
              u !== void 0)
            ) {
              if (u === null) {
                a.removeAttr(r, o);
                return;
              }
              return f && "set" in f && (c = f.set(r, u, o)) !== void 0
                ? c
                : (r.setAttribute(o, u + ""), u);
            }
            return f && "get" in f && (c = f.get(r, o)) !== null
              ? c
              : ((c = a.find.attr(r, o)), c ?? void 0);
          }
        },
        attrHooks: {
          type: {
            set: function (r, o) {
              if (!M.radioValue && o === "radio" && K(r, "input")) {
                var u = r.value;
                return r.setAttribute("type", o), u && (r.value = u), o;
              }
            },
          },
        },
        removeAttr: function (r, o) {
          var u,
            c = 0,
            f = o && o.match(It);
          if (f && r.nodeType === 1)
            for (; (u = f[c++]); ) r.removeAttribute(u);
        },
      }),
      (Ta = {
        set: function (r, o, u) {
          return o === !1 ? a.removeAttr(r, u) : r.setAttribute(u, u), u;
        },
      }),
      a.each(a.expr.match.bool.source.match(/\w+/g), function (r, o) {
        var u = Yr[o] || a.find.attr;
        Yr[o] = function (c, f, d) {
          var h,
            w,
            m = f.toLowerCase();
          return (
            d ||
              ((w = Yr[m]),
              (Yr[m] = h),
              (h = u(c, f, d) != null ? m : null),
              (Yr[m] = w)),
            h
          );
        };
      });
    var Rp = /^(?:input|select|textarea|button)$/i,
      Ip = /^(?:a|area)$/i;
    a.fn.extend({
      prop: function (r, o) {
        return Gt(this, a.prop, r, o, arguments.length > 1);
      },
      removeProp: function (r) {
        return this.each(function () {
          delete this[a.propFix[r] || r];
        });
      },
    }),
      a.extend({
        prop: function (r, o, u) {
          var c,
            f,
            d = r.nodeType;
          if (!(d === 3 || d === 8 || d === 2))
            return (
              (d !== 1 || !a.isXMLDoc(r)) &&
                ((o = a.propFix[o] || o), (f = a.propHooks[o])),
              u !== void 0
                ? f && "set" in f && (c = f.set(r, u, o)) !== void 0
                  ? c
                  : (r[o] = u)
                : f && "get" in f && (c = f.get(r, o)) !== null
                  ? c
                  : r[o]
            );
        },
        propHooks: {
          tabIndex: {
            get: function (r) {
              var o = a.find.attr(r, "tabindex");
              return o
                ? parseInt(o, 10)
                : Rp.test(r.nodeName) || (Ip.test(r.nodeName) && r.href)
                  ? 0
                  : -1;
            },
          },
        },
        propFix: { for: "htmlFor", class: "className" },
      }),
      M.optSelected ||
        (a.propHooks.selected = {
          get: function (r) {
            var o = r.parentNode;
            return o && o.parentNode && o.parentNode.selectedIndex, null;
          },
          set: function (r) {
            var o = r.parentNode;
            o && (o.selectedIndex, o.parentNode && o.parentNode.selectedIndex);
          },
        }),
      a.each(
        [
          "tabIndex",
          "readOnly",
          "maxLength",
          "cellSpacing",
          "cellPadding",
          "rowSpan",
          "colSpan",
          "useMap",
          "frameBorder",
          "contentEditable",
        ],
        function () {
          a.propFix[this.toLowerCase()] = this;
        },
      );
    function In(r) {
      var o = r.match(It) || [];
      return o.join(" ");
    }
    function Fn(r) {
      return (r.getAttribute && r.getAttribute("class")) || "";
    }
    function Pl(r) {
      return Array.isArray(r)
        ? r
        : typeof r == "string"
          ? r.match(It) || []
          : [];
    }
    a.fn.extend({
      addClass: function (r) {
        var o, u, c, f, d, h;
        return A(r)
          ? this.each(function (w) {
              a(this).addClass(r.call(this, w, Fn(this)));
            })
          : ((o = Pl(r)),
            o.length
              ? this.each(function () {
                  if (
                    ((c = Fn(this)),
                    (u = this.nodeType === 1 && " " + In(c) + " "),
                    u)
                  ) {
                    for (d = 0; d < o.length; d++)
                      (f = o[d]),
                        u.indexOf(" " + f + " ") < 0 && (u += f + " ");
                    (h = In(u)), c !== h && this.setAttribute("class", h);
                  }
                })
              : this);
      },
      removeClass: function (r) {
        var o, u, c, f, d, h;
        return A(r)
          ? this.each(function (w) {
              a(this).removeClass(r.call(this, w, Fn(this)));
            })
          : arguments.length
            ? ((o = Pl(r)),
              o.length
                ? this.each(function () {
                    if (
                      ((c = Fn(this)),
                      (u = this.nodeType === 1 && " " + In(c) + " "),
                      u)
                    ) {
                      for (d = 0; d < o.length; d++)
                        for (f = o[d]; u.indexOf(" " + f + " ") > -1; )
                          u = u.replace(" " + f + " ", " ");
                      (h = In(u)), c !== h && this.setAttribute("class", h);
                    }
                  })
                : this)
            : this.attr("class", "");
      },
      toggleClass: function (r, o) {
        var u,
          c,
          f,
          d,
          h = typeof r,
          w = h === "string" || Array.isArray(r);
        return A(r)
          ? this.each(function (m) {
              a(this).toggleClass(r.call(this, m, Fn(this), o), o);
            })
          : typeof o == "boolean" && w
            ? o
              ? this.addClass(r)
              : this.removeClass(r)
            : ((u = Pl(r)),
              this.each(function () {
                if (w)
                  for (d = a(this), f = 0; f < u.length; f++)
                    (c = u[f]),
                      d.hasClass(c) ? d.removeClass(c) : d.addClass(c);
                else
                  (r === void 0 || h === "boolean") &&
                    ((c = Fn(this)),
                    c && J.set(this, "__className__", c),
                    this.setAttribute &&
                      this.setAttribute(
                        "class",
                        c || r === !1 ? "" : J.get(this, "__className__") || "",
                      ));
              }));
      },
      hasClass: function (r) {
        var o,
          u,
          c = 0;
        for (o = " " + r + " "; (u = this[c++]); )
          if (u.nodeType === 1 && (" " + In(Fn(u)) + " ").indexOf(o) > -1)
            return !0;
        return !1;
      },
    });
    var Fp = /\r/g;
    a.fn.extend({
      val: function (r) {
        var o,
          u,
          c,
          f = this[0];
        return arguments.length
          ? ((c = A(r)),
            this.each(function (d) {
              var h;
              this.nodeType === 1 &&
                (c ? (h = r.call(this, d, a(this).val())) : (h = r),
                h == null
                  ? (h = "")
                  : typeof h == "number"
                    ? (h += "")
                    : Array.isArray(h) &&
                      (h = a.map(h, function (w) {
                        return w == null ? "" : w + "";
                      })),
                (o =
                  a.valHooks[this.type] ||
                  a.valHooks[this.nodeName.toLowerCase()]),
                (!o || !("set" in o) || o.set(this, h, "value") === void 0) &&
                  (this.value = h));
            }))
          : f
            ? ((o = a.valHooks[f.type] || a.valHooks[f.nodeName.toLowerCase()]),
              o && "get" in o && (u = o.get(f, "value")) !== void 0
                ? u
                : ((u = f.value),
                  typeof u == "string" ? u.replace(Fp, "") : (u ?? "")))
            : void 0;
      },
    }),
      a.extend({
        valHooks: {
          option: {
            get: function (r) {
              var o = a.find.attr(r, "value");
              return o ?? In(a.text(r));
            },
          },
          select: {
            get: function (r) {
              var o,
                u,
                c,
                f = r.options,
                d = r.selectedIndex,
                h = r.type === "select-one",
                w = h ? null : [],
                m = h ? d + 1 : f.length;
              for (d < 0 ? (c = m) : (c = h ? d : 0); c < m; c++)
                if (
                  ((u = f[c]),
                  (u.selected || c === d) &&
                    !u.disabled &&
                    (!u.parentNode.disabled || !K(u.parentNode, "optgroup")))
                ) {
                  if (((o = a(u).val()), h)) return o;
                  w.push(o);
                }
              return w;
            },
            set: function (r, o) {
              for (
                var u, c, f = r.options, d = a.makeArray(o), h = f.length;
                h--;
              )
                (c = f[h]),
                  (c.selected = a.inArray(a.valHooks.option.get(c), d) > -1) &&
                    (u = !0);
              return u || (r.selectedIndex = -1), d;
            },
          },
        },
      }),
      a.each(["radio", "checkbox"], function () {
        (a.valHooks[this] = {
          set: function (r, o) {
            if (Array.isArray(o))
              return (r.checked = a.inArray(a(r).val(), o) > -1);
          },
        }),
          M.checkOn ||
            (a.valHooks[this].get = function (r) {
              return r.getAttribute("value") === null ? "on" : r.value;
            });
      });
    var Kr = t.location,
      Na = { guid: Date.now() },
      Ll = /\?/;
    a.parseXML = function (r) {
      var o, u;
      if (!r || typeof r != "string") return null;
      try {
        o = new t.DOMParser().parseFromString(r, "text/xml");
      } catch {}
      return (
        (u = o && o.getElementsByTagName("parsererror")[0]),
        (!o || u) &&
          a.error(
            "Invalid XML: " +
              (u
                ? a
                    .map(u.childNodes, function (c) {
                      return c.textContent;
                    })
                    .join(`
`)
                : r),
          ),
        o
      );
    };
    var _a = /^(?:focusinfocus|focusoutblur)$/,
      Pa = function (r) {
        r.stopPropagation();
      };
    a.extend(a.event, {
      trigger: function (r, o, u, c) {
        var f,
          d,
          h,
          w,
          m,
          C,
          L,
          j,
          _ = [u || S],
          F = z.call(r, "type") ? r.type : r,
          ne = z.call(r, "namespace") ? r.namespace.split(".") : [];
        if (
          ((d = j = h = u = u || S),
          !(u.nodeType === 3 || u.nodeType === 8) &&
            !_a.test(F + a.event.triggered) &&
            (F.indexOf(".") > -1 &&
              ((ne = F.split(".")), (F = ne.shift()), ne.sort()),
            (m = F.indexOf(":") < 0 && "on" + F),
            (r = r[a.expando] ? r : new a.Event(F, typeof r == "object" && r)),
            (r.isTrigger = c ? 2 : 3),
            (r.namespace = ne.join(".")),
            (r.rnamespace = r.namespace
              ? new RegExp("(^|\\.)" + ne.join("\\.(?:.*\\.|)") + "(\\.|$)")
              : null),
            (r.result = void 0),
            r.target || (r.target = u),
            (o = o == null ? [r] : a.makeArray(o, [r])),
            (L = a.event.special[F] || {}),
            !(!c && L.trigger && L.trigger.apply(u, o) === !1)))
        ) {
          if (!c && !L.noBubble && !pe(u)) {
            for (
              w = L.delegateType || F, _a.test(w + F) || (d = d.parentNode);
              d;
              d = d.parentNode
            )
              _.push(d), (h = d);
            h === (u.ownerDocument || S) &&
              _.push(h.defaultView || h.parentWindow || t);
          }
          for (f = 0; (d = _[f++]) && !r.isPropagationStopped(); )
            (j = d),
              (r.type = f > 1 ? w : L.bindType || F),
              (C =
                (J.get(d, "events") || Object.create(null))[r.type] &&
                J.get(d, "handle")),
              C && C.apply(d, o),
              (C = m && d[m]),
              C &&
                C.apply &&
                Wr(d) &&
                ((r.result = C.apply(d, o)),
                r.result === !1 && r.preventDefault());
          return (
            (r.type = F),
            !c &&
              !r.isDefaultPrevented() &&
              (!L._default || L._default.apply(_.pop(), o) === !1) &&
              Wr(u) &&
              m &&
              A(u[F]) &&
              !pe(u) &&
              ((h = u[m]),
              h && (u[m] = null),
              (a.event.triggered = F),
              r.isPropagationStopped() && j.addEventListener(F, Pa),
              u[F](),
              r.isPropagationStopped() && j.removeEventListener(F, Pa),
              (a.event.triggered = void 0),
              h && (u[m] = h)),
            r.result
          );
        }
      },
      simulate: function (r, o, u) {
        var c = a.extend(new a.Event(), u, { type: r, isSimulated: !0 });
        a.event.trigger(c, null, o);
      },
    }),
      a.fn.extend({
        trigger: function (r, o) {
          return this.each(function () {
            a.event.trigger(r, o, this);
          });
        },
        triggerHandler: function (r, o) {
          var u = this[0];
          if (u) return a.event.trigger(r, o, u, !0);
        },
      });
    var Hp = /\[\]$/,
      La = /\r?\n/g,
      $p = /^(?:submit|button|image|reset|file)$/i,
      Up = /^(?:input|select|textarea|keygen)/i;
    function Dl(r, o, u, c) {
      var f;
      if (Array.isArray(o))
        a.each(o, function (d, h) {
          u || Hp.test(r)
            ? c(r, h)
            : Dl(
                r + "[" + (typeof h == "object" && h != null ? d : "") + "]",
                h,
                u,
                c,
              );
        });
      else if (!u && I(o) === "object")
        for (f in o) Dl(r + "[" + f + "]", o[f], u, c);
      else c(r, o);
    }
    (a.param = function (r, o) {
      var u,
        c = [],
        f = function (d, h) {
          var w = A(h) ? h() : h;
          c[c.length] =
            encodeURIComponent(d) + "=" + encodeURIComponent(w ?? "");
        };
      if (r == null) return "";
      if (Array.isArray(r) || (r.jquery && !a.isPlainObject(r)))
        a.each(r, function () {
          f(this.name, this.value);
        });
      else for (u in r) Dl(u, r[u], o, f);
      return c.join("&");
    }),
      a.fn.extend({
        serialize: function () {
          return a.param(this.serializeArray());
        },
        serializeArray: function () {
          return this.map(function () {
            var r = a.prop(this, "elements");
            return r ? a.makeArray(r) : this;
          })
            .filter(function () {
              var r = this.type;
              return (
                this.name &&
                !a(this).is(":disabled") &&
                Up.test(this.nodeName) &&
                !$p.test(r) &&
                (this.checked || !Qr.test(r))
              );
            })
            .map(function (r, o) {
              var u = a(this).val();
              return u == null
                ? null
                : Array.isArray(u)
                  ? a.map(u, function (c) {
                      return {
                        name: o.name,
                        value: c.replace(
                          La,
                          `\r
`,
                        ),
                      };
                    })
                  : {
                      name: o.name,
                      value: u.replace(
                        La,
                        `\r
`,
                      ),
                    };
            })
            .get();
        },
      });
    var Bp = /%20/g,
      Wp = /#.*$/,
      Vp = /([?&])_=[^&]*/,
      qp = /^(.*?):[ \t]*([^\r\n]*)$/gm,
      Qp = /^(?:about|app|app-storage|.+-extension|file|res|widget):$/,
      Xp = /^(?:GET|HEAD)$/,
      Yp = /^\/\//,
      Da = {},
      Ol = {},
      Oa = "*/".concat("*"),
      jl = S.createElement("a");
    jl.href = Kr.href;
    function ja(r) {
      return function (o, u) {
        typeof o != "string" && ((u = o), (o = "*"));
        var c,
          f = 0,
          d = o.toLowerCase().match(It) || [];
        if (A(u))
          for (; (c = d[f++]); )
            c[0] === "+"
              ? ((c = c.slice(1) || "*"), (r[c] = r[c] || []).unshift(u))
              : (r[c] = r[c] || []).push(u);
      };
    }
    function za(r, o, u, c) {
      var f = {},
        d = r === Ol;
      function h(w) {
        var m;
        return (
          (f[w] = !0),
          a.each(r[w] || [], function (C, L) {
            var j = L(o, u, c);
            if (typeof j == "string" && !d && !f[j])
              return o.dataTypes.unshift(j), h(j), !1;
            if (d) return !(m = j);
          }),
          m
        );
      }
      return h(o.dataTypes[0]) || (!f["*"] && h("*"));
    }
    function zl(r, o) {
      var u,
        c,
        f = a.ajaxSettings.flatOptions || {};
      for (u in o) o[u] !== void 0 && ((f[u] ? r : c || (c = {}))[u] = o[u]);
      return c && a.extend(!0, r, c), r;
    }
    function Kp(r, o, u) {
      for (var c, f, d, h, w = r.contents, m = r.dataTypes; m[0] === "*"; )
        m.shift(),
          c === void 0 &&
            (c = r.mimeType || o.getResponseHeader("Content-Type"));
      if (c) {
        for (f in w)
          if (w[f] && w[f].test(c)) {
            m.unshift(f);
            break;
          }
      }
      if (m[0] in u) d = m[0];
      else {
        for (f in u) {
          if (!m[0] || r.converters[f + " " + m[0]]) {
            d = f;
            break;
          }
          h || (h = f);
        }
        d = d || h;
      }
      if (d) return d !== m[0] && m.unshift(d), u[d];
    }
    function Gp(r, o, u, c) {
      var f,
        d,
        h,
        w,
        m,
        C = {},
        L = r.dataTypes.slice();
      if (L[1]) for (h in r.converters) C[h.toLowerCase()] = r.converters[h];
      for (d = L.shift(); d; )
        if (
          (r.responseFields[d] && (u[r.responseFields[d]] = o),
          !m && c && r.dataFilter && (o = r.dataFilter(o, r.dataType)),
          (m = d),
          (d = L.shift()),
          d)
        ) {
          if (d === "*") d = m;
          else if (m !== "*" && m !== d) {
            if (((h = C[m + " " + d] || C["* " + d]), !h)) {
              for (f in C)
                if (
                  ((w = f.split(" ")),
                  w[1] === d && ((h = C[m + " " + w[0]] || C["* " + w[0]]), h))
                ) {
                  h === !0
                    ? (h = C[f])
                    : C[f] !== !0 && ((d = w[0]), L.unshift(w[1]));
                  break;
                }
            }
            if (h !== !0)
              if (h && r.throws) o = h(o);
              else
                try {
                  o = h(o);
                } catch (j) {
                  return {
                    state: "parsererror",
                    error: h ? j : "No conversion from " + m + " to " + d,
                  };
                }
          }
        }
      return { state: "success", data: o };
    }
    a.extend({
      active: 0,
      lastModified: {},
      etag: {},
      ajaxSettings: {
        url: Kr.href,
        type: "GET",
        isLocal: Qp.test(Kr.protocol),
        global: !0,
        processData: !0,
        async: !0,
        contentType: "application/x-www-form-urlencoded; charset=UTF-8",
        accepts: {
          "*": Oa,
          text: "text/plain",
          html: "text/html",
          xml: "application/xml, text/xml",
          json: "application/json, text/javascript",
        },
        contents: { xml: /\bxml\b/, html: /\bhtml/, json: /\bjson\b/ },
        responseFields: {
          xml: "responseXML",
          text: "responseText",
          json: "responseJSON",
        },
        converters: {
          "* text": String,
          "text html": !0,
          "text json": JSON.parse,
          "text xml": a.parseXML,
        },
        flatOptions: { url: !0, context: !0 },
      },
      ajaxSetup: function (r, o) {
        return o ? zl(zl(r, a.ajaxSettings), o) : zl(a.ajaxSettings, r);
      },
      ajaxPrefilter: ja(Da),
      ajaxTransport: ja(Ol),
      ajax: function (r, o) {
        typeof r == "object" && ((o = r), (r = void 0)), (o = o || {});
        var u,
          c,
          f,
          d,
          h,
          w,
          m,
          C,
          L,
          j,
          _ = a.ajaxSetup({}, o),
          F = _.context || _,
          ne = _.context && (F.nodeType || F.jquery) ? a(F) : a.event,
          de = a.Deferred(),
          le = a.Callbacks("once memory"),
          $e = _.statusCode || {},
          Ae = {},
          Ht = {},
          $t = "canceled",
          ce = {
            readyState: 0,
            getResponseHeader: function (he) {
              var Le;
              if (m) {
                if (!d)
                  for (d = {}; (Le = qp.exec(f)); )
                    d[Le[1].toLowerCase() + " "] = (
                      d[Le[1].toLowerCase() + " "] || []
                    ).concat(Le[2]);
                Le = d[he.toLowerCase() + " "];
              }
              return Le == null ? null : Le.join(", ");
            },
            getAllResponseHeaders: function () {
              return m ? f : null;
            },
            setRequestHeader: function (he, Le) {
              return (
                m == null &&
                  ((he = Ht[he.toLowerCase()] = Ht[he.toLowerCase()] || he),
                  (Ae[he] = Le)),
                this
              );
            },
            overrideMimeType: function (he) {
              return m == null && (_.mimeType = he), this;
            },
            statusCode: function (he) {
              var Le;
              if (he)
                if (m) ce.always(he[ce.status]);
                else for (Le in he) $e[Le] = [$e[Le], he[Le]];
              return this;
            },
            abort: function (he) {
              var Le = he || $t;
              return u && u.abort(Le), Hn(0, Le), this;
            },
          };
        if (
          (de.promise(ce),
          (_.url = ((r || _.url || Kr.href) + "").replace(
            Yp,
            Kr.protocol + "//",
          )),
          (_.type = o.method || o.type || _.method || _.type),
          (_.dataTypes = (_.dataType || "*").toLowerCase().match(It) || [""]),
          _.crossDomain == null)
        ) {
          w = S.createElement("a");
          try {
            (w.href = _.url),
              (w.href = w.href),
              (_.crossDomain =
                jl.protocol + "//" + jl.host != w.protocol + "//" + w.host);
          } catch {
            _.crossDomain = !0;
          }
        }
        if (
          (_.data &&
            _.processData &&
            typeof _.data != "string" &&
            (_.data = a.param(_.data, _.traditional)),
          za(Da, _, o, ce),
          m)
        )
          return ce;
        (C = a.event && _.global),
          C && a.active++ === 0 && a.event.trigger("ajaxStart"),
          (_.type = _.type.toUpperCase()),
          (_.hasContent = !Xp.test(_.type)),
          (c = _.url.replace(Wp, "")),
          _.hasContent
            ? _.data &&
              _.processData &&
              (_.contentType || "").indexOf(
                "application/x-www-form-urlencoded",
              ) === 0 &&
              (_.data = _.data.replace(Bp, "+"))
            : ((j = _.url.slice(c.length)),
              _.data &&
                (_.processData || typeof _.data == "string") &&
                ((c += (Ll.test(c) ? "&" : "?") + _.data), delete _.data),
              _.cache === !1 &&
                ((c = c.replace(Vp, "$1")),
                (j = (Ll.test(c) ? "&" : "?") + "_=" + Na.guid++ + j)),
              (_.url = c + j)),
          _.ifModified &&
            (a.lastModified[c] &&
              ce.setRequestHeader("If-Modified-Since", a.lastModified[c]),
            a.etag[c] && ce.setRequestHeader("If-None-Match", a.etag[c])),
          ((_.data && _.hasContent && _.contentType !== !1) || o.contentType) &&
            ce.setRequestHeader("Content-Type", _.contentType),
          ce.setRequestHeader(
            "Accept",
            _.dataTypes[0] && _.accepts[_.dataTypes[0]]
              ? _.accepts[_.dataTypes[0]] +
                  (_.dataTypes[0] !== "*" ? ", " + Oa + "; q=0.01" : "")
              : _.accepts["*"],
          );
        for (L in _.headers) ce.setRequestHeader(L, _.headers[L]);
        if (_.beforeSend && (_.beforeSend.call(F, ce, _) === !1 || m))
          return ce.abort();
        if (
          (($t = "abort"),
          le.add(_.complete),
          ce.done(_.success),
          ce.fail(_.error),
          (u = za(Ol, _, o, ce)),
          !u)
        )
          Hn(-1, "No Transport");
        else {
          if (((ce.readyState = 1), C && ne.trigger("ajaxSend", [ce, _]), m))
            return ce;
          _.async &&
            _.timeout > 0 &&
            (h = t.setTimeout(function () {
              ce.abort("timeout");
            }, _.timeout));
          try {
            (m = !1), u.send(Ae, Hn);
          } catch (he) {
            if (m) throw he;
            Hn(-1, he);
          }
        }
        function Hn(he, Le, Zr, Al) {
          var Ut,
            Jr,
            Bt,
            pn,
            hn,
            wt = Le;
          m ||
            ((m = !0),
            h && t.clearTimeout(h),
            (u = void 0),
            (f = Al || ""),
            (ce.readyState = he > 0 ? 4 : 0),
            (Ut = (he >= 200 && he < 300) || he === 304),
            Zr && (pn = Kp(_, ce, Zr)),
            !Ut &&
              a.inArray("script", _.dataTypes) > -1 &&
              a.inArray("json", _.dataTypes) < 0 &&
              (_.converters["text script"] = function () {}),
            (pn = Gp(_, pn, ce, Ut)),
            Ut
              ? (_.ifModified &&
                  ((hn = ce.getResponseHeader("Last-Modified")),
                  hn && (a.lastModified[c] = hn),
                  (hn = ce.getResponseHeader("etag")),
                  hn && (a.etag[c] = hn)),
                he === 204 || _.type === "HEAD"
                  ? (wt = "nocontent")
                  : he === 304
                    ? (wt = "notmodified")
                    : ((wt = pn.state),
                      (Jr = pn.data),
                      (Bt = pn.error),
                      (Ut = !Bt)))
              : ((Bt = wt),
                (he || !wt) && ((wt = "error"), he < 0 && (he = 0))),
            (ce.status = he),
            (ce.statusText = (Le || wt) + ""),
            Ut
              ? de.resolveWith(F, [Jr, wt, ce])
              : de.rejectWith(F, [ce, wt, Bt]),
            ce.statusCode($e),
            ($e = void 0),
            C &&
              ne.trigger(Ut ? "ajaxSuccess" : "ajaxError", [
                ce,
                _,
                Ut ? Jr : Bt,
              ]),
            le.fireWith(F, [ce, wt]),
            C &&
              (ne.trigger("ajaxComplete", [ce, _]),
              --a.active || a.event.trigger("ajaxStop")));
        }
        return ce;
      },
      getJSON: function (r, o, u) {
        return a.get(r, o, u, "json");
      },
      getScript: function (r, o) {
        return a.get(r, void 0, o, "script");
      },
    }),
      a.each(["get", "post"], function (r, o) {
        a[o] = function (u, c, f, d) {
          return (
            A(c) && ((d = d || f), (f = c), (c = void 0)),
            a.ajax(
              a.extend(
                { url: u, type: o, dataType: d, data: c, success: f },
                a.isPlainObject(u) && u,
              ),
            )
          );
        };
      }),
      a.ajaxPrefilter(function (r) {
        var o;
        for (o in r.headers)
          o.toLowerCase() === "content-type" &&
            (r.contentType = r.headers[o] || "");
      }),
      (a._evalUrl = function (r, o, u) {
        return a.ajax({
          url: r,
          type: "GET",
          dataType: "script",
          cache: !0,
          async: !1,
          global: !1,
          converters: { "text script": function () {} },
          dataFilter: function (c) {
            a.globalEval(c, o, u);
          },
        });
      }),
      a.fn.extend({
        wrapAll: function (r) {
          var o;
          return (
            this[0] &&
              (A(r) && (r = r.call(this[0])),
              (o = a(r, this[0].ownerDocument).eq(0).clone(!0)),
              this[0].parentNode && o.insertBefore(this[0]),
              o
                .map(function () {
                  for (var u = this; u.firstElementChild; )
                    u = u.firstElementChild;
                  return u;
                })
                .append(this)),
            this
          );
        },
        wrapInner: function (r) {
          return A(r)
            ? this.each(function (o) {
                a(this).wrapInner(r.call(this, o));
              })
            : this.each(function () {
                var o = a(this),
                  u = o.contents();
                u.length ? u.wrapAll(r) : o.append(r);
              });
        },
        wrap: function (r) {
          var o = A(r);
          return this.each(function (u) {
            a(this).wrapAll(o ? r.call(this, u) : r);
          });
        },
        unwrap: function (r) {
          return (
            this.parent(r)
              .not("body")
              .each(function () {
                a(this).replaceWith(this.childNodes);
              }),
            this
          );
        },
      }),
      (a.expr.pseudos.hidden = function (r) {
        return !a.expr.pseudos.visible(r);
      }),
      (a.expr.pseudos.visible = function (r) {
        return !!(r.offsetWidth || r.offsetHeight || r.getClientRects().length);
      }),
      (a.ajaxSettings.xhr = function () {
        try {
          return new t.XMLHttpRequest();
        } catch {}
      });
    var Zp = { 0: 200, 1223: 204 },
      Gr = a.ajaxSettings.xhr();
    (M.cors = !!Gr && "withCredentials" in Gr),
      (M.ajax = Gr = !!Gr),
      a.ajaxTransport(function (r) {
        var o, u;
        if (M.cors || (Gr && !r.crossDomain))
          return {
            send: function (c, f) {
              var d,
                h = r.xhr();
              if (
                (h.open(r.type, r.url, r.async, r.username, r.password),
                r.xhrFields)
              )
                for (d in r.xhrFields) h[d] = r.xhrFields[d];
              r.mimeType &&
                h.overrideMimeType &&
                h.overrideMimeType(r.mimeType),
                !r.crossDomain &&
                  !c["X-Requested-With"] &&
                  (c["X-Requested-With"] = "XMLHttpRequest");
              for (d in c) h.setRequestHeader(d, c[d]);
              (o = function (w) {
                return function () {
                  o &&
                    ((o =
                      u =
                      h.onload =
                      h.onerror =
                      h.onabort =
                      h.ontimeout =
                      h.onreadystatechange =
                        null),
                    w === "abort"
                      ? h.abort()
                      : w === "error"
                        ? typeof h.status != "number"
                          ? f(0, "error")
                          : f(h.status, h.statusText)
                        : f(
                            Zp[h.status] || h.status,
                            h.statusText,
                            (h.responseType || "text") !== "text" ||
                              typeof h.responseText != "string"
                              ? { binary: h.response }
                              : { text: h.responseText },
                            h.getAllResponseHeaders(),
                          ));
                };
              }),
                (h.onload = o()),
                (u = h.onerror = h.ontimeout = o("error")),
                h.onabort !== void 0
                  ? (h.onabort = u)
                  : (h.onreadystatechange = function () {
                      h.readyState === 4 &&
                        t.setTimeout(function () {
                          o && u();
                        });
                    }),
                (o = o("abort"));
              try {
                h.send((r.hasContent && r.data) || null);
              } catch (w) {
                if (o) throw w;
              }
            },
            abort: function () {
              o && o();
            },
          };
      }),
      a.ajaxPrefilter(function (r) {
        r.crossDomain && (r.contents.script = !1);
      }),
      a.ajaxSetup({
        accepts: {
          script:
            "text/javascript, application/javascript, application/ecmascript, application/x-ecmascript",
        },
        contents: { script: /\b(?:java|ecma)script\b/ },
        converters: {
          "text script": function (r) {
            return a.globalEval(r), r;
          },
        },
      }),
      a.ajaxPrefilter("script", function (r) {
        r.cache === void 0 && (r.cache = !1), r.crossDomain && (r.type = "GET");
      }),
      a.ajaxTransport("script", function (r) {
        if (r.crossDomain || r.scriptAttrs) {
          var o, u;
          return {
            send: function (c, f) {
              (o = a("<script>")
                .attr(r.scriptAttrs || {})
                .prop({ charset: r.scriptCharset, src: r.url })
                .on(
                  "load error",
                  (u = function (d) {
                    o.remove(),
                      (u = null),
                      d && f(d.type === "error" ? 404 : 200, d.type);
                  }),
                )),
                S.head.appendChild(o[0]);
            },
            abort: function () {
              u && u();
            },
          };
        }
      });
    var Ma = [],
      Ml = /(=)\?(?=&|$)|\?\?/;
    a.ajaxSetup({
      jsonp: "callback",
      jsonpCallback: function () {
        var r = Ma.pop() || a.expando + "_" + Na.guid++;
        return (this[r] = !0), r;
      },
    }),
      a.ajaxPrefilter("json jsonp", function (r, o, u) {
        var c,
          f,
          d,
          h =
            r.jsonp !== !1 &&
            (Ml.test(r.url)
              ? "url"
              : typeof r.data == "string" &&
                (r.contentType || "").indexOf(
                  "application/x-www-form-urlencoded",
                ) === 0 &&
                Ml.test(r.data) &&
                "data");
        if (h || r.dataTypes[0] === "jsonp")
          return (
            (c = r.jsonpCallback =
              A(r.jsonpCallback) ? r.jsonpCallback() : r.jsonpCallback),
            h
              ? (r[h] = r[h].replace(Ml, "$1" + c))
              : r.jsonp !== !1 &&
                (r.url += (Ll.test(r.url) ? "&" : "?") + r.jsonp + "=" + c),
            (r.converters["script json"] = function () {
              return d || a.error(c + " was not called"), d[0];
            }),
            (r.dataTypes[0] = "json"),
            (f = t[c]),
            (t[c] = function () {
              d = arguments;
            }),
            u.always(function () {
              f === void 0 ? a(t).removeProp(c) : (t[c] = f),
                r[c] && ((r.jsonpCallback = o.jsonpCallback), Ma.push(c)),
                d && A(f) && f(d[0]),
                (d = f = void 0);
            }),
            "script"
          );
      }),
      (M.createHTMLDocument = (function () {
        var r = S.implementation.createHTMLDocument("").body;
        return (
          (r.innerHTML = "<form></form><form></form>"),
          r.childNodes.length === 2
        );
      })()),
      (a.parseHTML = function (r, o, u) {
        if (typeof r != "string") return [];
        typeof o == "boolean" && ((u = o), (o = !1));
        var c, f, d;
        return (
          o ||
            (M.createHTMLDocument
              ? ((o = S.implementation.createHTMLDocument("")),
                (c = o.createElement("base")),
                (c.href = S.location.href),
                o.head.appendChild(c))
              : (o = S)),
          (f = je.exec(r)),
          (d = !u && []),
          f
            ? [o.createElement(f[1])]
            : ((f = ca([r], o, d)),
              d && d.length && a(d).remove(),
              a.merge([], f.childNodes))
        );
      }),
      (a.fn.load = function (r, o, u) {
        var c,
          f,
          d,
          h = this,
          w = r.indexOf(" ");
        return (
          w > -1 && ((c = In(r.slice(w))), (r = r.slice(0, w))),
          A(o)
            ? ((u = o), (o = void 0))
            : o && typeof o == "object" && (f = "POST"),
          h.length > 0 &&
            a
              .ajax({ url: r, type: f || "GET", dataType: "html", data: o })
              .done(function (m) {
                (d = arguments),
                  h.html(c ? a("<div>").append(a.parseHTML(m)).find(c) : m);
              })
              .always(
                u &&
                  function (m, C) {
                    h.each(function () {
                      u.apply(this, d || [m.responseText, C, m]);
                    });
                  },
              ),
          this
        );
      }),
      (a.expr.pseudos.animated = function (r) {
        return a.grep(a.timers, function (o) {
          return r === o.elem;
        }).length;
      }),
      (a.offset = {
        setOffset: function (r, o, u) {
          var c,
            f,
            d,
            h,
            w,
            m,
            C,
            L = a.css(r, "position"),
            j = a(r),
            _ = {};
          L === "static" && (r.style.position = "relative"),
            (w = j.offset()),
            (d = a.css(r, "top")),
            (m = a.css(r, "left")),
            (C =
              (L === "absolute" || L === "fixed") &&
              (d + m).indexOf("auto") > -1),
            C
              ? ((c = j.position()), (h = c.top), (f = c.left))
              : ((h = parseFloat(d) || 0), (f = parseFloat(m) || 0)),
            A(o) && (o = o.call(r, u, a.extend({}, w))),
            o.top != null && (_.top = o.top - w.top + h),
            o.left != null && (_.left = o.left - w.left + f),
            "using" in o ? o.using.call(r, _) : j.css(_);
        },
      }),
      a.fn.extend({
        offset: function (r) {
          if (arguments.length)
            return r === void 0
              ? this
              : this.each(function (f) {
                  a.offset.setOffset(this, r, f);
                });
          var o,
            u,
            c = this[0];
          if (c)
            return c.getClientRects().length
              ? ((o = c.getBoundingClientRect()),
                (u = c.ownerDocument.defaultView),
                { top: o.top + u.pageYOffset, left: o.left + u.pageXOffset })
              : { top: 0, left: 0 };
        },
        position: function () {
          if (this[0]) {
            var r,
              o,
              u,
              c = this[0],
              f = { top: 0, left: 0 };
            if (a.css(c, "position") === "fixed") o = c.getBoundingClientRect();
            else {
              for (
                o = this.offset(),
                  u = c.ownerDocument,
                  r = c.offsetParent || u.documentElement;
                r &&
                (r === u.body || r === u.documentElement) &&
                a.css(r, "position") === "static";
              )
                r = r.parentNode;
              r &&
                r !== c &&
                r.nodeType === 1 &&
                ((f = a(r).offset()),
                (f.top += a.css(r, "borderTopWidth", !0)),
                (f.left += a.css(r, "borderLeftWidth", !0)));
            }
            return {
              top: o.top - f.top - a.css(c, "marginTop", !0),
              left: o.left - f.left - a.css(c, "marginLeft", !0),
            };
          }
        },
        offsetParent: function () {
          return this.map(function () {
            for (
              var r = this.offsetParent;
              r && a.css(r, "position") === "static";
            )
              r = r.offsetParent;
            return r || Rn;
          });
        },
      }),
      a.each(
        { scrollLeft: "pageXOffset", scrollTop: "pageYOffset" },
        function (r, o) {
          var u = o === "pageYOffset";
          a.fn[r] = function (c) {
            return Gt(
              this,
              function (f, d, h) {
                var w;
                if (
                  (pe(f) ? (w = f) : f.nodeType === 9 && (w = f.defaultView),
                  h === void 0)
                )
                  return w ? w[o] : f[d];
                w
                  ? w.scrollTo(u ? w.pageXOffset : h, u ? h : w.pageYOffset)
                  : (f[d] = h);
              },
              r,
              c,
              arguments.length,
            );
          };
        },
      ),
      a.each(["top", "left"], function (r, o) {
        a.cssHooks[o] = va(M.pixelPosition, function (u, c) {
          if (c)
            return (c = Xr(u, o)), Cl.test(c) ? a(u).position()[o] + "px" : c;
        });
      }),
      a.each({ Height: "height", Width: "width" }, function (r, o) {
        a.each(
          { padding: "inner" + r, content: o, "": "outer" + r },
          function (u, c) {
            a.fn[c] = function (f, d) {
              var h = arguments.length && (u || typeof f != "boolean"),
                w = u || (f === !0 || d === !0 ? "margin" : "border");
              return Gt(
                this,
                function (m, C, L) {
                  var j;
                  return pe(m)
                    ? c.indexOf("outer") === 0
                      ? m["inner" + r]
                      : m.document.documentElement["client" + r]
                    : m.nodeType === 9
                      ? ((j = m.documentElement),
                        Math.max(
                          m.body["scroll" + r],
                          j["scroll" + r],
                          m.body["offset" + r],
                          j["offset" + r],
                          j["client" + r],
                        ))
                      : L === void 0
                        ? a.css(m, C, w)
                        : a.style(m, C, L, w);
                },
                o,
                h ? f : void 0,
                h,
              );
            };
          },
        );
      }),
      a.each(
        [
          "ajaxStart",
          "ajaxStop",
          "ajaxComplete",
          "ajaxError",
          "ajaxSuccess",
          "ajaxSend",
        ],
        function (r, o) {
          a.fn[o] = function (u) {
            return this.on(o, u);
          };
        },
      ),
      a.fn.extend({
        bind: function (r, o, u) {
          return this.on(r, null, o, u);
        },
        unbind: function (r, o) {
          return this.off(r, null, o);
        },
        delegate: function (r, o, u, c) {
          return this.on(o, r, u, c);
        },
        undelegate: function (r, o, u) {
          return arguments.length === 1
            ? this.off(r, "**")
            : this.off(o, r || "**", u);
        },
        hover: function (r, o) {
          return this.on("mouseenter", r).on("mouseleave", o || r);
        },
      }),
      a.each(
        "blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(
          " ",
        ),
        function (r, o) {
          a.fn[o] = function (u, c) {
            return arguments.length > 0
              ? this.on(o, null, u, c)
              : this.trigger(o);
          };
        },
      );
    var Jp = /^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;
    (a.proxy = function (r, o) {
      var u, c, f;
      if ((typeof o == "string" && ((u = r[o]), (o = r), (r = u)), !!A(r)))
        return (
          (c = s.call(arguments, 2)),
          (f = function () {
            return r.apply(o || this, c.concat(s.call(arguments)));
          }),
          (f.guid = r.guid = r.guid || a.guid++),
          f
        );
    }),
      (a.holdReady = function (r) {
        r ? a.readyWait++ : a.ready(!0);
      }),
      (a.isArray = Array.isArray),
      (a.parseJSON = JSON.parse),
      (a.nodeName = K),
      (a.isFunction = A),
      (a.isWindow = pe),
      (a.camelCase = Ft),
      (a.type = I),
      (a.now = Date.now),
      (a.isNumeric = function (r) {
        var o = a.type(r);
        return (o === "number" || o === "string") && !isNaN(r - parseFloat(r));
      }),
      (a.trim = function (r) {
        return r == null ? "" : (r + "").replace(Jp, "$1");
      });
    var bp = t.jQuery,
      eh = t.$;
    return (
      (a.noConflict = function (r) {
        return (
          t.$ === a && (t.$ = eh), r && t.jQuery === a && (t.jQuery = bp), a
        );
      }),
      typeof n > "u" && (t.jQuery = t.$ = a),
      a
    );
  });
})(lp);
var Av = lp.exports;
const me = Yc(Av);
var up, Qn;
me(document).ready(function () {
  console.log("ready"),
    (up = me("#content")),
    (Qn = me(".setActive")),
    chrome.runtime.sendMessage({ query: "get options" }, function (e) {
      var t = e.options;
      Rv(e.options),
        t.alert
          ? me(".options").removeClass("hidden")
          : me(".boxed").removeClass("boxed");
    }),
    chrome.runtime.sendMessage({ query: "set alert", alert: !1 }),
    Iv();
});
function Rv(e) {
  e.active ? me(".activate", Qn).hide() : me(".deactivate", Qn).hide(),
    Object.keys(e.visibility).forEach((t) => {
      e.visibility[t] ||
        me(".option[data-option=" + t + "]").removeClass("checked");
    }),
    Object.keys(e).forEach((t) => {
      e[t] === !1 &&
        me(".option[data-option=" + t + "]").removeClass("checked");
    }),
    up.show();
}
function Iv() {
  me(".setActive .activate span").on("click", function () {
    Xc(!0);
  }),
    me(".setActive .deactivate span").on("click", function () {
      Xc(!1);
    }),
    me(".option.visibility").on("click", function () {
      var n = me(this);
      Fv(n.attr("data-option"), !n.hasClass("checked")),
        n.toggleClass("checked");
    }),
    me(".option[data-option=hideRelated]").on("click", function () {
      ($this = me(this)), wo($this), $this.toggleClass("checked");
    }),
    me(".option[data-option=applyInstantly]").on("click", function () {
      wo(me(this)), value ? refresh.hide() : refresh.show();
    }),
    me(".option[data-option=disablePlaylists]").on("click", function () {
      wo(me(this));
    }),
    me(".option[data-option=disableAutoplay]").on("click", function () {
      wo(me(this));
    }),
    me(".subOption").on("click", function (n) {
      n.stopPropagation();
    });
  var e = me(".options"),
    t = me(".toggleOptions span");
  me(".toggleOptions").on("click", function () {
    e.hasClass("hidden") ? t.html("-") : t.html("+"), e.toggleClass("hidden");
  });
}
function Fv(e, t) {
  chrome.runtime.sendMessage({
    query: "set visibility",
    component: e,
    value: t,
  });
}
function Xc(e) {
  chrome.runtime.sendMessage({ query: "set active", active: e }),
    e
      ? (me(".activate", Qn).hide(), me(".deactivate", Qn).show())
      : (me(".activate", Qn).show(), me(".deactivate", Qn).hide());
}
function wo(e) {
  var t = !e.hasClass("checked");
  chrome.runtime.sendMessage({
    query: "set option",
    option: e.attr("data-option"),
    value: t,
  }),
    e.toggleClass("checked");
}
var sp = { exports: {} },
  ml = {}; /**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Hv = Ue,
  $v = Symbol.for("react.element"),
  Uv = Symbol.for("react.fragment"),
  Bv = Object.prototype.hasOwnProperty,
  Wv = Hv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  Vv = { key: !0, ref: !0, __self: !0, __source: !0 };
function ap(e, t, n) {
  var i,
    l = {},
    s = null,
    p = null;
  n !== void 0 && (s = "" + n),
    t.key !== void 0 && (s = "" + t.key),
    t.ref !== void 0 && (p = t.ref);
  for (i in t) Bv.call(t, i) && !Vv.hasOwnProperty(i) && (l[i] = t[i]);
  if (e && e.defaultProps)
    for (i in ((t = e.defaultProps), t)) l[i] === void 0 && (l[i] = t[i]);
  return {
    $$typeof: $v,
    type: e,
    key: s,
    ref: p,
    props: l,
    _owner: Wv.current,
  };
}
ml.Fragment = Uv;
ml.jsx = ap;
ml.jsxs = ap;
sp.exports = ml;
var ta = sp.exports;
const W = ta.jsx,
  ve = ta.jsxs,
  So = ta.Fragment;
function qv() {
  Ue.useState(0);
  const [e, t] = Ue.useState(0),
    [n, i] = Ue.useState("s"),
    [l, s] = Ue.useState("0s"),
    [p, g] = Ue.useState(!1),
    [y, E] = Ue.useState(!1),
    [R, z] = Ue.useState(""),
    [D, U] = Ue.useState(null),
    [M, A] = Ue.useState(""),
    [pe, S] = Ue.useState(!0),
    [x, T] = Ue.useState(!1);
  Ue.useEffect(() => {
    const a = () => {
      chrome.runtime.sendMessage({ query: "get options" }, function (K) {
        if (K && K.options && K.options.dfTubeViewTime) {
          const ie = new Date().toDateString(),
            Oe =
              (K.options.dfTubeViewTime.date === ie &&
                K.options.dfTubeViewTime.totalTime) ||
              0;
          t(Oe), I(Oe);
        }
      });
    };
    a();
    const B = setInterval(a, 1e4);
    return () => clearInterval(B);
  }, []),
    Ue.useEffect(() => {
      (async () => {
        const { activated: B, error: K, type: ie } = await fh();
        E(B), z(K), U(ie), S(!1);
      })();
    }, []),
    Ue.useEffect(() => {
      (async () => {
        const { enablePurchase: B } = await dh();
        T(B);
      })();
    }, []);
  const I = (a) => {
    const B = Math.floor(a / 1e3),
      K = Math.floor(B / 60),
      ie = Math.floor(K / 60);
    let Oe, ct;
    K < 1
      ? ((Oe = B), (ct = "s"))
      : ie < 1
        ? ((Oe = K), (ct = "m"))
        : ((Oe = ie), (ct = "h")),
      i(ct),
      s(`${Oe}${ct}`);
  };
  return ve("div", {
    id: "content",
    className: "hidden",
    children: [
      W("h3", { className: "centerText", children: "DF Tube" }),
      ve("h6", {
        className: "centerText",
        style: { marginBottom: "10px" },
        children: ["v", chrome.runtime.getManifest().version],
      }),
      ve("div", {
        className: "setActive",
        children: [
          W("div", {
            className: "deactivate",
            children: W("span", {
              className: "redButton",
              children: "Disable",
            }),
          }),
          W("div", {
            className: "activate",
            children: W("span", {
              className: "greenButton",
              children: "Enable",
            }),
          }),
        ],
      }),
      x &&
        W("div", {
          className: "centerText timeUsage",
          children: ve("span", {
            children: [
              "Today's usage time: ",
              l,
              " /",
              " ",
              y ? "∞" : `${sh / (60 * 60 * 1e3)}h`,
            ],
          }),
        }),
      x &&
        ve("div", {
          id: "licenseType",
          className: "centerText",
          children: [
            "Subscription Status:",
            " ",
            D === ei.MONTHLY
              ? W("span", { className: "blueText", children: "Monthly" })
              : D === ei.YEARLY
                ? W("span", { className: "greenText", children: "Yearly" })
                : D === ei.ONETIME
                  ? W("span", { className: "goldenText", children: "Lifetime" })
                  : pe
                    ? W("span", {
                        className: "grayText",
                        children: "Loading...",
                      })
                    : W("span", { className: "grayText", children: "Free" }),
          ],
        }),
      ve("h4", {
        className: "toggleOptions noHighlight centerText",
        style: { textAlign: "center", width: "100%" },
        children: [W("span", { children: "+" }), "Options"],
      }),
      ve("div", {
        className: "options hidden",
        children: [
          ve("div", {
            className: "option noHighlight checked visibility",
            "data-option": "hideNotificationBell",
            children: [
              W("span", { className: "checkBox icon-" }),
              W("span", {
                className: "description",
                children: "Hide NotificationBell",
              }),
            ],
          }),
          ve("div", {
            className: "option noHighlight checked visibility",
            "data-option": "hideFeed",
            children: [
              W("span", { className: "checkBox icon-" }),
              W("span", { className: "description", children: "Hide Feed" }),
            ],
          }),
          ve("div", {
            className: "option noHighlight checked boxed",
            "data-option": "disableAutoplay",
            children: [
              W("span", { className: "checkBox icon-" }),
              W("span", {
                className: "description",
                children: "Disable Autoplay",
              }),
            ],
          }),
          ve("div", {
            className: "option noHighlight checked visibility",
            "data-option": "hideShortVideos",
            children: [
              W("span", { className: "checkBox icon-" }),
              W("span", {
                className: "description",
                children: "Hide Shorts Videos (Unstable)",
              }),
            ],
          }),
          ve("div", {
            className: "option noHighlight checked visibility",
            "data-option": "hideShorts",
            children: [
              W("span", { className: "checkBox icon-" }),
              W("span", {
                className: "description",
                children: "Hide Shorts Tab",
              }),
            ],
          }),
          ve("div", {
            className: "option noHighlight checked visibility",
            "data-option": "hideSubBar",
            children: [
              W("span", { className: "checkBox icon-" }),
              W("span", {
                className: "description",
                children: "Hide Subscriptions Tab",
              }),
            ],
          }),
          ve("div", {
            className: "option noHighlight checked visibility",
            "data-option": "hideNonLists",
            children: [
              W("span", { className: "checkBox icon-" }),
              W("span", {
                className: "description",
                children: "Show Only Library/Lists",
              }),
            ],
          }),
          ve("div", {
            className: "option noHighlight checked visibility",
            "data-option": "hideRelated",
            children: [
              W("span", { className: "checkBox icon-" }),
              W("span", {
                className: "description",
                children: "Hide Related Videos (end of video)",
              }),
            ],
          }),
          ve("div", {
            className: "option noHighlight checked visibility",
            "data-option": "hideSidebar",
            children: [
              W("span", { className: "checkBox icon-" }),
              W("span", {
                className: "description",
                children: "Hide Sidebar Related videos",
              }),
            ],
          }),
          ve("div", {
            className: "option noHighlight checked visibility",
            "data-option": "hideLiveChat",
            children: [
              W("span", { className: "checkBox icon-" }),
              W("span", {
                className: "description",
                children: "Hide Sidebar Live Chat",
              }),
            ],
          }),
          ve("div", {
            className: "option noHighlight checked visibility",
            "data-option": "hidePlaylist",
            children: [
              W("span", { className: "checkBox icon-" }),
              W("span", {
                className: "description",
                children: "Hide Sidebar Playlists",
              }),
            ],
          }),
          ve("div", {
            className: "option noHighlight checked visibility",
            "data-option": "hideMerch",
            children: [
              W("span", { className: "checkBox icon-" }),
              W("span", { className: "description", children: "Hide Merch" }),
            ],
          }),
          ve("div", {
            className: "option noHighlight checked visibility",
            "data-option": "hideComments",
            children: [
              W("span", { className: "checkBox icon-" }),
              W("span", {
                className: "description",
                children: "Hide Comments",
              }),
            ],
          }),
          ve("div", {
            className: "option noHighlight checked",
            "data-option": "disablePlaylists",
            children: [
              W("span", { className: "checkBox icon-" }),
              W("span", {
                className: "description",
                children: "Disable Playlists",
              }),
            ],
          }),
        ],
      }),
      x &&
        ve("div", {
          className: "faq-section",
          children: [
            W("h4", {
              className: "faq-header",
              style: { textAlign: "center", width: "100%" },
              onClick: () => g(!p),
              children: ve("span", { children: [p ? "-" : "+", " FAQ"] }),
            }),
            p &&
              ve("div", {
                className: "faq-content",
                children: [
                  W("h5", { children: "Can I use for free?" }),
                  W("p", {
                    children:
                      "Yes, you can use it for free. However, you will be limited to 1h usage per day.",
                  }),
                  W("h5", { children: "How to active my license key" }),
                  W("p", {
                    children:
                      "After purchase, you will receive an email with your license key. Copy the license key from the email and activate it on this page.",
                  }),
                  W("h5", {
                    children:
                      "I have purchased but forgot my license key, how can I get it back?",
                  }),
                  ve("p", {
                    children: [
                      "You can go to",
                      " ",
                      W("a", {
                        href: "https://app.lemonsqueezy.com/my-orders/",
                        target: "_blank",
                        children: "https://app.lemonsqueezy.com/my-orders/",
                      }),
                      " ",
                      "to access your license key.",
                    ],
                  }),
                  W("h5", {
                    children:
                      "How do I remove a device from my license? How to access the License Manager?",
                  }),
                  W("p", {
                    children: "Click the Deactivate button on this page.",
                  }),
                  W("h5", {
                    children:
                      "Do I need to re-enter keys whenever I log into another computers?",
                  }),
                  W("p", {
                    children:
                      "Yes, your data is only saved locally per browser. If you use multiple browsers or devices, you will need to enter both your license key for each device or browser.",
                  }),
                  W("h5", { children: "What is your refund policy?" }),
                  W("p", {
                    children:
                      "The free version allows you to use all features except for the usage time limit, so we do not support refunds, if you have any problems, you can contact us, we will solve it as soon as possible",
                  }),
                ],
              }),
          ],
        }),
      W("div", {
        className: "centerText",
        children: W("a", {
          href: "https://dftube.userjot.com/",
          title: "Leave Feedback",
          target: "_blank",
          children: "Contact Us",
        }),
      }),
    ],
  });
  async function Q() {
    const a = prompt("Please enter your license key");
    a &&
      (A(""),
      ah(a)
        .then((B) => {
          E(!0), U(B.type), z("");
        })
        .catch((B) => {
          var K;
          console.log(B),
            A(((K = B.data) == null ? void 0 : K.error) || B.message);
        }));
  }
  async function G() {
    confirm("Are you sure you want to deactivate your license?") &&
      ch()
        .then(() => {
          E(!1), U(null), z("");
        })
        .catch((a) => {
          var B;
          A(((B = a.data) == null ? void 0 : B.error) || a.message);
        });
  }
}
hu.createRoot(document.getElementById("root")).render(
  W(Lh.StrictMode, { children: W(qv, {}) }),
);
