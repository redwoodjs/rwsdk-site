const SeeRedwoodInAction = () => {
  return (
    <section className="border-1 border-primary m-[6px] p-9 grid lg:grid-cols-[1fr_1fr] xl:grid-cols-[1fr_2fr] gap-10 md:gap-20">
      <div>
        <h2 className="section-heading mb-5">See RedwoodSDK in Action.</h2>
        <h3 className="tertiary-heading mb-8 text-primary">
          Finally a React Framework that just works.&trade;
        </h3>
        <p>
          Tired of wrestling with build tools, deployment pipelines, and
          framework complexity?
        </p>
        <p>
          This 60-second demo shows how RedwoodSDK eliminates the busy work so
          you can focus on building your app. From local development to global
          deployment, everything just works.
        </p>
      </div>
      <div>
        <div className="relative w-full aspect-video">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/2egEM4qboEA?si=ayuCZDMKoGh6xuQO"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export { SeeRedwoodInAction };
