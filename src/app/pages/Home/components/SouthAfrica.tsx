import React from "react";

const SouthAfrica = () => {
  return (
    <div className="grid md:grid-cols-2 py-6 px-8 gap-x-10 items-center">
      <div>
        <h2 className="text-active text-4xl font-display leading-snug mb-8">
          Why Cloudflare deserves first-class support
        </h2>
        <p>
          Most of our team is from South Africa, where bandwidth can be slow and
          costly. We've experienced firsthand how frustrating it is when
          applications are built only for fast, cheap internet.
        </p>

        <p>
          <strong className="text-primary">
            But here's what we discovered:
          </strong>{" "}
          Cloudflare's edge network makes applications blazingly fast even with
          challenging connectivity. What's good for South Africa turns out to be
          good for the rest of the world.
        </p>

        <p>
          <strong className="text-primary">
            We built RedwoodSDK with this philosophy:
          </strong>{" "}
          if it performs well under tough conditions, it'll be exceptional
          everywhere else.{" "}
        </p>
      </div>
      <div>
        <img
          src="/images/south-africa.png"
          srcSet="/images/south-africa@2x.png 2x, /images/south-africa.png"
          alt="South Africa"
          className="max-h-[600px]"
        />
      </div>
    </div>
  );
};

export { SouthAfrica };
