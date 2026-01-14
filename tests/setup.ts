import React from "react";
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

vi.mock("@atlaskit/platform-feature-flags", () => {
  const falseResolver = () => false;
  return {
    setBooleanFeatureFlagResolver: vi.fn(),
    setStringFeatureFlagResolver: vi.fn(),
    getBooleanFF: falseResolver,
    getBooleanFlag: falseResolver,
    getBooleanFFUnsafe: falseResolver,
    getStringFF: vi.fn(() => undefined),
    getVariantFF: vi.fn(() => undefined),
  };
});

vi.mock("@atlaskit/feature-gate-js-client", () => {
  const client = {
    assertInitialized: () => {},
    checkGate: () => false,
    evaluate: () => false,
    evaluateBooleanFlag: () => false,
    on: vi.fn(),
    off: vi.fn(),
  };
  return {
    __esModule: true,
    default: {
      getInstance: () => client,
      createClient: () => client,
    },
    Client: class {
      assertInitialized() {}
      checkGate() {
        return false;
      }
    },
  };
});

vi.mock("@atlaskit/feature-gate-js-client/dist/cjs/index.js", () => {
  const client = {
    assertInitialized: () => {},
    checkGate: () => false,
    evaluateBooleanFlag: () => false,
    evaluate: () => false,
    on: vi.fn(),
    off: vi.fn(),
  };
  return {
    __esModule: true,
    getInstance: () => client,
    createClient: () => client,
    default: {
      getInstance: () => client,
      createClient: () => client,
    },
    Client: class {
      assertInitialized() {}
      checkGate() {
        return false;
      }
    },
  };
});

vi.mock("@atlaskit/feature-gate-js-client/dist/cjs/client/Client.js", () => {
  return {
    __esModule: true,
    default: class {
      assertInitialized() {}
      checkGate() {
        return false;
      }
    },
  };
});

vi.mock("@atlaskit/textfield", () => {
  const Textfield = React.forwardRef(
    (props: React.InputHTMLAttributes<HTMLInputElement>, ref: React.Ref<HTMLInputElement>) =>
      React.createElement("input", { ...props, ref }),
  );
  Textfield.displayName = "MockTextfield";
  return { __esModule: true, default: Textfield };
});

vi.mock("@atlaskit/button/new", () => {
  const Button = ({ children, isDisabled, isSelected, ...rest }: any) =>
    React.createElement(
      "button",
      { ...rest, disabled: isDisabled, "aria-pressed": isSelected },
      children,
    );
  return { __esModule: true, default: Button };
});

vi.mock("@atlaskit/select", () => {
  const Select = (props: any) => {
    const {
      options = [],
      value,
      onChange,
      placeholder,
      className,
      classNamePrefix,
      isClearable: _ignored,
      ...rest
    } = props;
    return React.createElement(
      "select",
      {
        "aria-label": placeholder ?? "select",
        value: value?.value ?? "",
        onChange: (e: any) => {
          const found = options.find((opt: any) => opt.value === e.target.value) ?? null;
          onChange(found);
        },
        className,
        "data-class-prefix": classNamePrefix,
        ...rest,
      },
      [
        React.createElement("option", { key: "placeholder", value: "" }, placeholder ?? ""),
        ...options.map((opt: any) =>
          React.createElement("option", { key: opt.value, value: opt.value }, opt.label),
        ),
      ],
    );
  };
  return { __esModule: true, default: Select };
});

vi.mock("next/link", () => ({
  __esModule: true,
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) =>
    React.createElement("a", { href, ...rest }, children),
}));

vi.mock("next/image", () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) =>
    React.createElement("img", props),
}));

if (!window.matchMedia) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

// Atlaskit components rely on ResizeObserver/scrollIntoView in jsdom
if (!("ResizeObserver" in window)) {
  // @ts-expect-error jsdom polyfill
  window.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

if (!Element.prototype.scrollIntoView) {
  // @ts-expect-error jsdom polyfill
  Element.prototype.scrollIntoView = vi.fn();
}

beforeEach(() => {
  vi.restoreAllMocks();
  // default fetch mock to prevent accidental network calls
  global.fetch = vi.fn(() =>
    Promise.reject(new Error("fetch called without mock in test")),
  ) as unknown as typeof fetch;
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});
