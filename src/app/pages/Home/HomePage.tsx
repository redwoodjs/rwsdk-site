import { RequestInfo } from "rwsdk/worker";
import { Hero } from "./components/Hero";
import { SeeRedwoodInAction } from "./components/SeeRedwoodInAction";
import { Testimonial } from "./components/Testimonial";
import { AddOns } from "./components/AddOns";
import { LearningPath } from "./components/LearningPath";
import { Community } from "./components/Community";
import { Newsletter } from "@/app/components/Newsletter";
import { PerfectForYou } from "./components/PerfectForYou";
import { DifferentChoices } from "./components/DifferentChoices";
import { SouthAfrica } from "./components/SouthAfrica";
import { BentoBoxes } from "./components/BentoBoxes";
import { CodeExamples } from "./components/CodeExamples";
import { WallOfLove } from "./components/WallOfLove";

export function HomePage({ ctx }: RequestInfo) {
  return (
    <div>
      {/* hero */}
      <Hero />

      {/* See Redwood in Action */}
      <SeeRedwoodInAction />

      {/* Testimonial */}
      <Testimonial avatar="/images/testimonial__jonathan-bowers.jpg">
        Wow. RedwoodSDK is so good. I managed to get a first working version of
        a small app built in a morning... server components w/ server fns for
        fetching/posting persisting in Cloudflare Durable Objects. The DX is
        great.
      </Testimonial>

      {/* Add Ons */}
      <AddOns />

      {/* The React Framework that Gets out of Your Way */}
      <div className="py-10 px-6">
        <h2 className="section-heading text-active">
          The React Framework that gets out of Your Way
        </h2>
        <p>
          RedwoodSDK was built to solve one problem really well: making
          full-stack React development on Cloudflare simple and joyful.
        </p>
      </div>

      {/* Cloudflare + W3C */}
      <DifferentChoices />

      {/* South Africa */}
      <SouthAfrica />

      {/* Bento Boxes */}
      <BentoBoxes />

      {/* Testimonial */}
      <Testimonial avatar="/images/testimonial__oscar-gabriel.png">
        Things I didn't know about @RedwoodJS two days ago:
        <br />
        * They've figured out RSCs
        <br />
        * It comes with a powerful API framework and no-magic, code-based router
        <br />
        * They make realtime easier (vanilla DOs are awesome but NOT easy)
        <br />* I don't HAVE to use Prisma (huge)
      </Testimonial>

      {/* Perfect for You */}
      <PerfectForYou />

      {/* Testimonial */}
      <Testimonial avatar="/images/testimonial__nick-balestra-foster.jpg">
        Respect! This complete redesign is fresh, concrete, and clear — esp. re:
        deployment. Congrats
      </Testimonial>

      {/* Wall of Love */}
      <WallOfLove />

      {/* Features that Make Redwood Different */}
      {/* <section className="py-10 px-6 border-b-1 border-primary">
        <h2 className="section-heading text-active">
          The Features that Make Redwood Different
        </h2>
        <h3 className="font-tertiary text-xl text-primary mb-0">
          Real code examples showing how RedwoodSDK’s features work in practice.
        </h3>
      </section>

      <CodeExamples /> */}

      {/* Learning Path */}
      <LearningPath />

      {/* Testimonial */}
      <Testimonial avatar="/images/testimonial__jonathan-bowers.jpg">
        Wow. RedwoodSDK is so good. I managed to get a first working version of
        a small app built in a morning... server components w/ server fns for
        fetching/posting persisting in Cloudflare Durable Objects. The DX is
        great.
      </Testimonial>

      {/* Community */}
      <Community />

      {/* Newsletter */}
      <Newsletter />
    </div>
  );
}
