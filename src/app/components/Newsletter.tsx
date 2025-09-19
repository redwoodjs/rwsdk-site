"use client";

import { useState } from "react";
import { addNewsletterSubscriber } from "../pages/actions";
import { CONSTANTS } from "../lib/constants";

const Newsletter = () => {
  const [formMessage, setFormMessage] = useState<{
    success: string;
    error: string;
  }>({ success: "", error: "" });

  const handleSubmit = async (formData: FormData) => {
    // reset the form message
    setFormMessage({ success: "", error: "" });

    // add the newsletter subscriber
    const res = await addNewsletterSubscriber(formData);

    // display the form message
    if (res.error) {
      setFormMessage({ success: "", error: res.error });
    } else {
      setFormMessage({ success: res.success || "", error: "" });
    }
  };

  return (
    <div className="newsletter-wrapper pb-12 pt-9">
      <div
        className="border-3 border-yellow-mid max-w-[760px] mx-auto bg-background
    "
      >
        <div className="pt-12 px-10 pb-10 border-b-3 border-yellow-mid text-active relative">
          <h2 className="bg-yellow-mid text-active uppercase font-mono px-4 leading-loose font-bold inline-block absolute -top-4 left-1/2 -translate-x-1/2">
            Be the First to Know
          </h2>
          <p>
            Sign up for our newsletter to receive exclusive updates on our
            progress, early access opportunities, and comprehensive guides as we
            approach launch. Be among the first to try RedwoodSDK and see how it
            makes your development workflow faster and more enjoyable.
          </p>
        </div>

        {formMessage.success && (
          <div className="relative bg-[var(--var-myrtle)] text-white leading-loose font-bold border-b-3 border-yellow-mid pt-12 px-10 pb-10">
            <h2 className="bg-yellow-mid text-active uppercase font-mono px-4 leading-loose font-bold inline-block absolute -top-4 left-1/2 -translate-x-1/2">
              {CONSTANTS.SUCCESS_HEADING}
            </h2>
            <p className="text-white mb-0 font-medium text-md">
              {CONSTANTS.SUCCESS_MESSAGE}
            </p>
          </div>
        )}

        {formMessage.error && (
          <div className="relative bg-[var(--var-siren)] text-white leading-loose font-bold border-b-3 border-yellow-mid pt-12 px-10 pb-10">
            <h2 className="bg-yellow-mid text-active uppercase font-mono px-4 leading-loose font-bold inline-block absolute -top-4 left-1/2 -translate-x-1/2">
              {CONSTANTS.ERROR_HEADING}
            </h2>
            <p className="text-white mb-0 font-medium text-md">
              {formMessage.error}
            </p>
          </div>
        )}

        <form action={handleSubmit}>
          <div className="flex gap-20 px-10">
            <div
              className="field flex-1 flex flex-col gap-3
            before:content-[''] before:block before:h-5 before:w-[2px] before:bg-yellow-mid
            after:content-[''] after:block after:h-5 after:w-[2px] after:bg-yellow-mid
            "
            >
              <div>
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="bg-active text-white font-mono uppercase h-9 w-full px-2"
                  required
                />
              </div>
            </div>

            <div
              className="field flex-1 flex flex-col gap-3
            before:content-[''] before:block before:h-5 before:w-[2px] before:bg-yellow-mid
            after:content-[''] after:block after:h-5 after:w-[2px] after:bg-yellow-mid
            "
            >
              <div>
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="bg-active text-white font-mono uppercase h-9 w-full px-2"
                  required
                />
              </div>
            </div>
          </div>

          <div className="bg-[#af7b3c] border-t-3 border-yellow-mid flex justify-end">
            <button
              type="submit"
              className="bg-yellow-mid font-mono uppercase font-bold text-active flex items-center gap-3 px-4 py-1"
            >
              <img src="/images/triangle.svg" />
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export { Newsletter };
