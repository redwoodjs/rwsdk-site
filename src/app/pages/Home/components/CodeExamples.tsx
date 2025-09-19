import React from "react";

const CodeExamples = () => {
  return (
    <div className="grid grid-cols-2">
      <div className="pl-6 pr-10 py-[100px] border-r-1 border-primary">
        <h2 className="font-mono text-active uppercase mb-4 font-bold">
          Router
        </h2>
        <h3 className="font-display text-5xl leading-snug text-primary mb-2">
          Functions that Return Anything
        </h3>
        <h4 className="font-tertiary text-xl text-primary mb-4">
          Routes are just functions
        </h4>
        <p>
          Every route is a function that can return a component, a Response, or
          anything else. No complex file structures or magic conventions.
        </p>
      </div>

      <div>Code Block</div>
    </div>
  );
};

export { CodeExamples };
