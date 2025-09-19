import React from "react";
import { Icon } from "./Icon";

const FooterLinks = () => {
  return (
    <div
      className="flex gap-6 font-bold text-primary text-sm border-t-2 border-interior-border pt-4 mt-10
      [&_a]:flex [&_a]:items-center [&_a]:gap-2
      [&_svg]:fill-current"
    >
      <a href="#" className="underline hover:no-underline">
        <Icon id="github" />
        Edit on GitHub
      </a>
      <a href="#" className="underline hover:no-underline">
        <Icon id="github" />
        View on GitHub
      </a>
    </div>
  );
};

export { FooterLinks };
