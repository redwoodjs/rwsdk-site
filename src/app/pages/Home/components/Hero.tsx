import { CopyCode } from "./CopyCode";

const Hero = () => {
  return (
    <div className="home-hero relative">
      {/* this image is only for mobile */}
      <img
        src="/images/hero-mobile.png"
        alt=""
        srcSet="/images/hero-mobile@2x.png 2x"
        className="w-full md:hidden"
      />
      <div
        className="max-w-[640px]
        md:absolute md:px-0 right-20 top-10
        hero:right-[175px] hero:top-10 px-5"
      >
        <img
          src="/images/logo--light.svg"
          alt="RedwoodSDK"
          className="w-[600px] md:w-[450px] md:mb-4 lg:w-[600px] lg:mb-0 relative lg:-left-[118px] max-w-full"
        />
        <h2 className="tertiary-heading text-active mb-6">
          Start something small. Build something powerful.
        </h2>
        <p className="mb-10">
          RedwoodSDK is a React framework for Cloudflare that helps developers
          of all levels create full-stack applications with less code, less
          complexity, and more ownership.
        </p>
        <div className="max-w-[540px] mb-20 md:mb-0">
          <CopyCode className="mb-7">npx create-rwsdk my-next-project</CopyCode>

          <div className="flex gap-5 sm:gap-10 items-center flex-col sm:flex-row">
            <button className="primary-cta">Create an App in 15 Minutes</button>
            <a
              href="https://docs.rwsdk.com"
              className="underline underline-offset-4 text-active font-tertiary hover:text-primary"
            >
              View Docs
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export { Hero };
