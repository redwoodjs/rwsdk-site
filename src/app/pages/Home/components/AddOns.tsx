import { CONSTANTS } from "@/app/lib/constants";
import { ThreeDots } from "./ThreeDots";

const AddOns = () => {
  return (
    <section className="border-1 border-primary m-[6px]">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] xl:grid-cols-[1fr_2fr]">
        <div className="p-6">
          <div className="relative w-full aspect-video">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/W9BdORkHOf0?si=4V04ufop-Z_u_N4f"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </div>
        <div className="py-8 px-10">
          <h2 className="tertiary-heading text-primary mb-8">
            RedwoodSDK Add-Ons
          </h2>
          <h3 className="section-heading text-active mb-3">
            The features you need, without reinventing the wheel.
          </h3>
          <p>
            Why build common features from scratch? RedwoodSDK Add-ons provide
            battle-tested functionality that drops right into your app.
          </p>
        </div>
      </div>

      <div
        className="border-t-1 border-primary grid md:grid-cols-3
      [&>div]:border-b-1 md:[&>div]:border-r-1 md:[&>div]:border-b-0
      [&>div]:border-primary [&>div]:p-3 [&>div]:flex [&>div]:flex-col
      [&>div]:last-of-type:border-r-0 [&>div]:last-of-type:border-b-0
      [&_img]:pb-8
      [&_h4]:font-display [&_h4]:text-4xl [&_h4]:text-primary [&_h4]:mb-4 [&_h4]:px-1
      [&_p]:flex-1 [&_p]:pb-10 [&_a]:px-1
      [&_span]:hidden lg:[&_span]:inline
      "
      >
        <div>
          <ThreeDots className="mb-2" />
          {/* screenshot */}
          <img src="/images/screenshot__changelog.png" alt="Changelog" />
          <h4>Changelog</h4>
          <p>
            This add-on grabs the releases from a GitHub repository and displays
            them in a web page. This allows you to have a published changelog on
            your website.
          </p>
          <a
            href={CONSTANTS.CHANGELOG}
            className="button outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Install <span>Changelog Add On</span>
          </a>
        </div>
        <div>
          <ThreeDots className="mb-2" />
          {/* screenshot */}
          <img src="/images/screenshot__passkey.png" alt="Passkey" />
          <h4>Passkey Authentication</h4>
          <p>
            This addon provides passkey (WebAuthn) authentication for a
            RedwoodSDK project.
          </p>
          <a
            href={CONSTANTS.PASSKEY}
            className="button outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Install <span>Passkey Add On</span>
          </a>
        </div>
        <div>
          <ThreeDots className="mb-2" />
          {/* screenshot */}
          <img src="/images/screenshot__blog.png" alt="Blog" />
          <h4>Blog</h4>
          <p>
            A Content Collections integration with RedwoodSDK to create a modern
            blog with protected content, user authentication, and HTML
            compilation for Cloudflare Workers compatibility.
          </p>
          <a
            href={CONSTANTS.BLOG}
            className="button outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Install <span>Blog Add On</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export { AddOns };
