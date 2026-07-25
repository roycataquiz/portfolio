import React from "react";

// Strip framer-motion-only props so they don't leak onto real DOM nodes
// and trigger React "unknown prop" warnings during tests.
const MOTION_PROPS = new Set([
  "initial",
  "animate",
  "exit",
  "variants",
  "transition",
  "whileHover",
  "whileTap",
  "whileFocus",
  "whileInView",
  "viewport",
  "layout",
  "layoutId",
  "drag",
  "dragConstraints",
  "custom",
]);

function clean(props: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(props)) {
    if (!MOTION_PROPS.has(key)) out[key] = props[key];
  }
  return out;
}

export const motion: Record<string, React.ElementType> = new Proxy(
  {},
  {
    get: (_target, tag: string) =>
      React.forwardRef<unknown, Record<string, unknown>>((props, ref) =>
        React.createElement(
          tag,
          { ref, ...clean(props) },
          props.children as React.ReactNode
        )
      ),
  }
) as Record<string, React.ElementType>;

export const AnimatePresence = ({ children }: { children: React.ReactNode }) =>
  React.createElement(React.Fragment, null, children);
