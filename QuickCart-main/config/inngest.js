import { Inngest } from "inngest";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "quickcart-next" });import { inngest } from "../config/inngest.js";



import dbConnect from "../config/db.js";
import User from "../models/User.js";
import { connect } from "mongoose";
import connectDB from "../config/db.js";

// Define an Inngest function to save user data
export const syncUserCreation = inngest.createFunction(
  { id: "sync-user-from-clerk" },
  { event: "clerk/user.created" },


  async ({ event }) => {
    await dbConnect();
    const { id, first_name, last_name, email_addresses, image_url } = event.data;

    // Create or update the user
    const userData = {
        _id: id,
        email: email_addresses[0].email_address,
        name: first_name + ' ' + last_name,
        imageUrl: image_url
    }

    await connectDB()
    await User.create(userData)

  }
);