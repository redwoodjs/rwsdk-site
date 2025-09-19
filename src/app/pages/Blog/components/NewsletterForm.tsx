"use client";

import { CONSTANTS } from "@/app/lib/constants";
import { addNewsletterSubscriber } from "../../actions";
import { useState } from "react";

const NewsletterForm = () => {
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
    <div className="mb-[72px] max-w-[650px]">
      {/* success message */}
      {formMessage.success && (
        <div className="bg-green-light/75 p-5 mb-5">
          <h2 className="font-tertiary mb-2 text-green-dark">
            {CONSTANTS.SUCCESS_HEADING}
          </h2>
          <p className="text-green-dark font-medium text-base">
            {CONSTANTS.SUCCESS_MESSAGE}
          </p>
        </div>
      )}

      {/* error message */}
      {formMessage.error && (
        <div className="bg-pink-light/75 p-5 mb-5">
          <h2 className="font-tertiary mb-2 text-pink-dark">
            {CONSTANTS.ERROR_HEADING}
          </h2>
          <p className="text-pink-dark font-medium text-base">
            {formMessage.error}
          </p>
        </div>
      )}

      {formMessage.success === "" && formMessage.error === "" && (
        <form action={handleSubmit}>
          <label htmlFor="email" className="cursor-pointer">
            SUBSCRIBE TO GET UPDATES IN YOUR INBOX
          </label>
          <div className="flex gap-3">
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Your Email"
              className="flex-1 bg-active text-white font-mono uppercase h-9 w-full px-2"
              required
            />
            <button
              type="submit"
              className="bg-yellow-mid text-active font-mono uppercase font-bold flex gap-3 items-center px-4 py-1 hover:bg-primary hover:text-white"
            >
              <img src="/images/triangle.svg" />
              Submit
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export { NewsletterForm };
