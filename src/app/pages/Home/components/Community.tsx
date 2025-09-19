import { CONSTANTS } from "@/app/lib/constants";

const Community = () => {
  return (
    <section className="three-column">
      <h2 className="rectangle-heading">
        Join a Community that Wants to See You Succeed
      </h2>

      <div>
        <h2>Documentation</h2>
        <h3>Clear Guides Written for Humans.</h3>
        <a href={CONSTANTS.DOCS} className="button outline">
          Master the Framework
        </a>
      </div>

      <div>
        <h2>Discord Community</h2>
        <h3>Get Help from Friendly Developers.</h3>
        <a href={CONSTANTS.DISCORD} className="button outline">
          Connect with Builders
        </a>
      </div>

      <div>
        <h2>Tutorial Series</h2>
        <h3>Step-by-step Guide.</h3>
        <a href={CONSTANTS.LEARN} className="button outline">
          Learn Step-by-Step
        </a>
      </div>
    </section>
  );
};

export { Community };
