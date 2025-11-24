import { useState, useEffect, useRef, useCallback } from "react";
import React from "react";

// 1- usePrevious
export const usePrevious = (value) => {
  const prevRef = React.useRef();

  React.useEffect(() => {
    prevRef.current = value;
  }, [value]);
  return prevRef.current;
};

// 2 - useIdel
export const useIdle = (delay) => {
  const [isIdle, setIsIdle] = useState(false);

  // create a new reference to track timer
  const timeoutId = useRef();

  // assign and remove the listeners
  useEffect(() => {
    setup();

    return () => {
      cleanUp();
    };
  }, [delay]);

  const startTimer = () => {
    // wait till delay time before calling goInactive
    timeoutId.current = setTimeout(goInactive, delay);
  };

  const resetTimer = () => {
    //reset the timer and make user active
    clearTimeout(timeoutId.current);
    goActive();
  };

  const goInactive = () => {
    setIsIdle(true);
  };

  const goActive = () => {
    setIsIdle(false);

    // start the timer to track Inactiveness
    startTimer();
  };

  const setup = () => {
    document.addEventListener("mousemove", resetTimer, false);
    document.addEventListener("mousedown", resetTimer, false);
    document.addEventListener("keypress", resetTimer, false);
    document.addEventListener("DOMMouseScroll", resetTimer, false);
    document.addEventListener("mousewheel", resetTimer, false);
    document.addEventListener("touchmove", resetTimer, false);
    document.addEventListener("MSPointerMove", resetTimer, false);

    //edge case
    //if tab is changed or is out of focus
    window.addEventListener("blur", startTimer, false);
    window.addEventListener("focus", resetTimer, false);
  };

  const cleanUp = () => {
    document.removeEventListener("mousemove", resetTimer);
    document.removeEventListener("mousedown", resetTimer);
    document.removeEventListener("keypress", resetTimer);
    document.removeEventListener("DOMMouseScroll", resetTimer);
    document.removeEventListener("mousewheel", resetTimer);
    document.removeEventListener("touchmove", resetTimer);
    document.removeEventListener("MSPointerMove", resetTimer);

    //edge case
    //if tab is changed or is out of focus
    window.removeEventListener("blur", startTimer);
    window.removeEventListener("focus", resetTimer);

    // memory leak
    clearTimeout(timeoutId.current);
  };

  // return previous value (happens before update in useEffect above)
  return isIdle;
};

// 3 -  useAsync
export const useAsync = (fn, immediate = true) => {
  const [state, setState] = useState({
    status: "idle",
    value: null,
    error: null,
  });

  async function refetch(fn) {
    try {
      setState({ status: "pending", value: null, error: null });
      const data = await fn();
      setState({ status: "success", value: data, error: null });
    } catch (e) {
      setState({ status: "error", value: null, error: e });
    }
  }

  useEffect(() => {
    if (immediate) {
      refetch(fn);
    }
  }, [immediate, refetch]);

  const { status, value, error } = state;
  return { status, value, error, refetch };
};

// 4 - useDebounce
export const useDebounce = (fn, delay, immediate) => {
  const timerId = useRef(null);
  function debounce(...args) {
    const context = this;
    if (!timerId.current && immediate) {
      fn.apply(context, args);
      timerId.current = null;
    }
    clearTimeout(timerId.current);
    timerId.current = setTimeout(() => {
      timerId.current = null;
      if (!immediate) {
        fn.apply(context, args);
      }
    }, delay);
  }
  return debounce;
};

// 5 - useThrottle
export const useThrottle = (fn, delay) => {
  const lastCalled = useRef(0);
  //   const lastArgs = useRef(null);

  function throttle(...args) {
    // const context = this;
    const now = Date.now();
    if (now - lastCalled.current >= delay) {
      lastCalled.current = now;
      fn(...args);
    }
  }
  return throttle;
};

// 6 - useResponsive
export const useResponsive = () => {
  const [state, setState] = useState({
    isMobile: false,
    isTab: false,
    isDesktop: false,
  });

  const resizeThrottled = useThrottle(resize, 4000);

  function resize() {
    const isMobile = window.innerWidth <= 768;
    const isTab = window.innerWidth > 768 && window.innerWidth > 1220;
    const isDesktop = window.innerWidth > 1220;

    setState({ isMobile, isTab, isDesktop });
  }

  useEffect(() => {
    resize();
    window.addEventListener("resize", resizeThrottled);

    return () => {
      window.removeEventListener("resize", resizeThrottled);
    };
  }, []);
  return state;
};

// 7 - useWhyDidYouUpdate
export const useWhyDidYouUpdate = (props) => {
  const prevProps = useRef(null);
  const changeObj = {};

  function compareIfPropsChanges() {
    const keys = Object.keys({ ...prevProps.current, ...props });
    keys.forEach((key) => {
      if (
        typeof prevProps.current[key] === "object" &&
        typeof props[key] === "object"
      ) {
        if (
          JSON.stringify(prevProps.current[key]) !== JSON.stringify(props[key])
        ) {
          changeObj[key] = {
            from: prevProps.current[key],
            to: props[key],
          };
        }
      } else {
        if (prevProps.current[key] !== props[key]) {
          changeObj[key] = {
            from: prevProps.current[key],
            to: props[key],
          };
        }
      }
    });
  }

  useEffect(() => {
    if (prevProps.current) {
      compareIfPropsChanges();

      if (Object.keys(changeObj).length) {
        Object.keys(changeObj).forEach((key) => {
          console.log(
            `prop: ${key} changes from ${changeObj[key].from} to ${changeObj[key].to}`
          );
        });
      }
    }
    prevProps.current = props;
  });
};

// 8 - useOnScreen
export const useOnScreen = (ref) => {
  const [onScreen, setOnScreen] = useState(false);
  const offset = 50;

  function checkForOnScreen() {
    const top = ref.current.getBoundingClientRect().top;
    setOnScreen(top + offset >= 0 && top - offset <= window.innerHeight);
  }

  useEffect(() => {
    checkForOnScreen();
    window.addEventListener("scroll", checkForOnScreen);

    return () => {
      window.removeEventListener("scroll", checkForOnScreen);
    };
  }, []);
  return onScreen;
};

// 9 - useOnClickOutside
export const useOnClickOutside = (ref, callback) => {
  function checkClick(event) {
    if (!ref.current || ref.current.contains(event.target)) {
      return;
    }
    callback(event);
  }
  useEffect(() => {
    document.addEventListener("mousedown", checkClick);
    document.addEventListener("touchstart", checkClick);

    return () => {
      document.removeEventListener("mousedown", checkClick);
      document.removeEventListener("touchstart", checkClick);
    };
  }, [ref, callback]);
};

// 10 - useHasFocus
export const useHasFocus = () => {
  const [hasFocus, setHasFocus] = useState(document.hasFocus());

  useEffect(() => {
    window.addEventListener("focus", () => setHasFocus(true));
    window.addEventListener("blur", () => setHasFocus(false));
  }, []);
  return hasFocus;
};

// 11 - use Toggle
export const useToggle = (list, index) => {
  const [currIndex, setCurrIndex] = useState(index);

  const toggle = useCallback(() => {
    if (currIndex >= list.length - 1) {
      setCurrIndex(0);
    } else {
      setCurrIndex((prev) => prev + 1);
    }
  }, [list]);

  return { toggle, value: list[currIndex] };
};

// 12 - useCopy
export const useCopy = (text) => {
  const [copiedText, setCopiedText] = useState(text);
  async function copy() {
    if (!navigator?.clipboard) {
      console.warn("Clipboard not supported");
      return false;
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(text);
    } catch (e) {
      console.log("something went wrong", e);
      setCopiedText("");
    }
  }
  return [copiedText, copy];
};

// 13 - polyfill for useMemo
export const useMemoPoly = (callback, deps) => {
  const memoisedRef = useRef(null);

  function detectNoChanges(prevDeps, deps) {
    if (prevDeps === null) return false;
    if (prevDeps.length !== deps.length) return false;
    for (let i = 0; i < deps.length; i++) {
      if (deps[i] !== prevDeps[i]) {
        return false;
      }
    }
    return true;
  }

  if (
    !memoisedRef.current ||
    !detectNoChanges(memoisedRef.current.deps, deps)
  ) {
    memoisedRef.current = {
      value: callback(),
      deps: deps,
    };
  }
  //reset the value
  useEffect(() => {
    return () => {
      memoizedRef.current = null;
    };
  }, []);

  return memoisedRef.current.value;
};

// 14 - polyfill for useCallback
export const useCallbackPoly = (callback, deps) => {
  const memoisedRef = useRef(null);

  function detectNoChanges(prevDeps, deps) {
    if (prevDeps === null) return false;
    if (prevDeps.length !== deps.length) return false;
    for (let i = 0; i < deps.length; i++) {
      if (deps[i] !== prevDeps[i]) {
        return false;
      }
    }
    return true;
  }

  if (
    !memoisedRef.current ||
    !detectNoChanges(memoisedRef.current.deps, deps)
  ) {
    memoisedRef.current = {
      value: callback,
      deps: deps,
    };
  }
  //reset the value
  useEffect(() => {
    return () => {
      memoizedRef.current = null;
    };
  }, []);

  return memoisedRef.current.value;
};

// 15 - usePageVisit
export const usePageVisit = (page) => {
  const [pageViews, setPageViews] = useState(0);

  useEffect(() => {
    const views = localStorage.getItem(page) ?? 0;
    localStorage.setItems(page, views + 1);
    setPageViews(views + 1);
  }, [page]);

  return pageViews;
};

// 16 - useHover
export const useHover = (docRef) => {
  const [isHover, setIsHover] = useState(false);

  function StartHover() {
    setIsHover(true);
  }

  function EndHover() {
    setIsHover(false);
  }

  useEffect(() => {
    docRef.current.addEventListener("mouseenter", StartHover);
    docRef.current.addEventListener("mouseleave", EndHover);

    return () => {
      docRef.current.removeEventListener("mouseenter", StartHover);
      docRef.current.removeEventListener("mouseleave", EndHover);
    };
  }, [docRef.current]);

  return isHover;
};

//17 - useMount
export const useMount = (callback) => {
  const callbackRef = useRef(callback);

  useEffect(() => {
    return () => {
      if (callbackRef.current) {
        callbackRef.current?.();
      }
    };
  }, []);
};
