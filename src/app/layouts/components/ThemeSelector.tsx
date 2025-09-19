"use client";

import { Icon } from "./Icon";

const ThemeSelector = () => {
  return (
    <button className="[&_svg]:fill-current">
      <Icon id="sun" />
    </button>
  );
};

export { ThemeSelector };
