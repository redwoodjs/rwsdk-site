import React from "react";
import { SocialPost } from "./SocialPost";

const WallOfLove = () => {
  return (
    <div
      className="grid md:grid-cols-4 border-y-1 border-primary
      md:[&>div]:border-r-1 [&>div]:border-primary
      [&>div]:last-of-type:border-r-0
      [&>div>div]:border-b-1 [&>div>div]:border-b-primary
      md:[&>div>div]:last-of-type:border-b-0
      "
    >
      <div>
        <SocialPost
          name="Adam"
          where="x"
          company="Mail0"
          title="Research"
          publishDate="August 18, 2025"
          link="https://x.com/cmdhaus/status/1957521619221704842"
          avatar="/images/avatar-adam-mail0.jpg"
        >
          <p>
            if you're starting a new project and want a head start on everyone
            else.
          </p>
        </SocialPost>
        <SocialPost
          name="Nick Balestra-Foster"
          where="x"
          company=""
          title=""
          publishDate="May 17, 2025"
          link="https://x.com/nickbalestra/status/1923895047982022834"
          avatar="/images/avatar-nick.jpg"
        >
          OMG, just getting started with @RedwoodJS but dang how nice is to
          build full stack apps on CF stack with it - thank you for such
          awesomeness
        </SocialPost>
        <SocialPost
          name="Kevin Kipp"
          where="x"
          company=""
          title=""
          publishDate="August 15, 2025"
          link="https://x.com/kevin_kipp/status/1956442620345135224"
          avatar="/images/avatar-kevin-kipp.jpg"
        >
          <p>Criminally underrated</p>
        </SocialPost>
      </div>
      <div>
        <SocialPost
          name="Paul Henri"
          where="x"
          company=""
          title=""
          publishDate="August 8, 2025"
          link="https://x.com/PaulHenri_L/status/1953919442577961161"
          avatar="/images/avatar-paul-henri.jpg"
        >
          <p>
            Feels like @RedwoodJS is the JS spiritual successor of Laravel. All
            batteries included, similar routing/middleware logic. I think
            they're onto something
          </p>
        </SocialPost>
        <SocialPost
          name="Ryan Quinn"
          where="x"
          company=""
          title=""
          publishDate="July 30, 2025"
          link="https://x.com/Frown360Turn/status/1950421992630636990"
          avatar="/images/avatar-ryan-quinn.jpg"
        >
          <p>
            My analogy for SDK has been “instead of trying to explain your order
            to the chef how to make your food, you get to just step into the
            kitchen and make it.”
          </p>
          <p>
            Feels like cheating for how nice it’s felt with RSC, SSR,
            Cloudflare, web-primitive approach.
          </p>
        </SocialPost>
      </div>
      <div>
        <SocialPost
          name="Jürgen Leschner"
          where="x"
          company=""
          title=""
          publishDate="June 29, 2025"
          link="https://x.com/jldec/status/1939402579986829715"
          avatar="/images/avatar-jurgen.jpg"
        >
          <>
            I'm impressed with how well RSCs with @RedwoodJS just works.
            RedwoodSDK is a pleasure.
          </>
        </SocialPost>
        <SocialPost
          name="Ben Patton"
          where="x"
          company=""
          title=""
          publishDate="August 31, 2025"
          link="https://x.com/benapatton/status/1936230876402401742"
          avatar="/images/avatar-ben-patton.jpg"
        >
          <p>The defacto way to learn react server components should be</p>
          <p>@RedwoodJS RWSDK also treats rsc as a hypermedia implementation</p>
        </SocialPost>
        <SocialPost
          name="Emmanuel Chucks"
          where="x"
          company=""
          title=""
          publishDate="May 29, 2025"
          link="https://x.com/emmanuelchucks/status/1928036242454720676"
          avatar="/images/avatar-emmanuel.jpg"
        >
          <p>Bullish on RedwoodSDK</p>
        </SocialPost>
      </div>
      <div>
        <SocialPost
          name="Joseph Hurtado"
          where="x"
          company="Granata Consulting"
          title="Founder"
          publishDate="June 4, 2025"
          link="https://x.com/josephfounder/status/1930441273325813894"
          avatar="/images/avatar-joseph.jpg"
        >
          <p>
            @RedwoodJS is on the right path: a powerful framework TIGHTLY
            coupled to a modern edge ready network: CloudFlare is quite a
            powerful combination.
          </p>
          <p>Especially because Cloudflare delivers power at low prices.</p>
        </SocialPost>
        <SocialPost
          name="Robert"
          where="discord"
          company=""
          title=""
          publishDate="May 21, 2025"
        >
          <p>
            It's reassuring seeing how composable Redwood / Vite seem to be
            after using NextJS for so long.
          </p>
          <p>
            There are so many great tools to play with at the moment, it's nice
            knowing whatever tools I pick, I will be the problem.
          </p>
        </SocialPost>
      </div>
    </div>
  );
};

export { WallOfLove };
