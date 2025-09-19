"use server";

import { db } from "@/db";
import { env } from "cloudflare:workers";

export const addNewsletterSubscriber = async (formData: FormData) => {
  try {
    // get the data from the form data
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;

    // validate the data
    if (!email) {
      return { error: "Email is required" };
    }

    // add the user to the database
    await db.newsletter.create({
      data: {
        name,
        email,
      },
    });

    // add the user to Brevo
    const options = {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": env.BREVO,
      },
      body: JSON.stringify({
        updateEnabled: false,
        email,
        attributes: { name },
      }),
    };

    fetch("https://api.brevo.com/v3/contacts", options)
      .then((res) => res.json())
      .then((res) => {
        console.log(res);
        return { success: "Newsletter subscriber added" };
      })
      .catch((err) => {
        console.error(err);
        throw new Error("Failed to add newsletter subscriber");
      });

    return { success: "Newsletter subscriber added" };
  } catch (error) {
    console.error(error);
    return { error: "Failed to add newsletter subscriber" };
  }
};
