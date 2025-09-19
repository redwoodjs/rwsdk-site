import Icon from "@/app/components/Icon";
import { CONSTANTS } from "@/app/lib/constants";

const PerfectForYou = () => {
  return (
    <div className="perfect-for-you">
      <h2 className="section-heading px-6 pt-4 pb-2 m-0">Perfect for You</h2>

      <div>
        {/* column 1 */}
        <div>
          <button className="flex items-start gap-2 text-left">
            {/* <div className="text-yellow-mid">
              <Icon id="chevron-right" />
            </div> */}
            <h3 className="flex-1">New to Development</h3>
          </button>
          <h4 className="text-primary">
            Start building real apps while you learn
          </h4>
          <p>
            RedwoodSDK teaches you web standards and browser APIs, not
            framework-specific tricks. The skills you learn transfer to any
            React framework.
          </p>
          <a
            href={CONSTANTS.LEARN}
            className="button outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Start Learning
          </a>
        </div>

        {/* column 2 */}
        <div>
          <button className="flex items-start gap-2 text-left">
            {/* <div className="text-yellow-mid">
              <Icon id="chevron-right" />
            </div> */}
            <h3 className="flex-1">Indie Builder</h3>
          </button>
          <h4 className="text-primary">
            Launch your side project without the complexity
          </h4>
          <p>
            Ship your MVP in a weekend. RedwoodSDK eliminates infrastructure
            headaches so you can focus on what makes your idea unique.
          </p>
          <a href="#" className="button outline">
            Build Your MVP
          </a>
        </div>

        {/* column 3 */}
        <div>
          <button className="flex items-start gap-2 text-left">
            {/* <div className="text-yellow-mid">
              <Icon id="chevron-right" />
            </div> */}
            <h3 className="flex-1">Professional Team?</h3>
          </button>
          <h4 className="text-primary">
            Focus on features, not infrastructure
          </h4>
          <p>
            Your team's expertise should build great products, not fight
            configuration files. RedwoodSDK uses browser APIs and web standards
            your team already knows.
          </p>
          <a href="#" className="button outline">
            Try with Your Team
          </a>
        </div>
      </div>
    </div>
  );
};

export { PerfectForYou };
