import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { MongoClient } from "mongodb";

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error("MONGODB_URI is required");
}

const mongoClient = new MongoClient(mongoUri);

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(mongoClient.db('pizzahub'), {
    client: mongoClient,
    usePlural: true,
  }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  user: {
    additionalFields: {
      role: {
        type: ["customer", "vendor", "admin"],
        required: false,
        defaultValue: "customer",
      },
    },
  },

//   hooks: {
//     before: createAuthMiddleware(async (ctx) => {
//       if (ctx.path === "/sign-up/email") {
//         const role = ctx.body?.role ?? "customer";
//         const password = ctx.body?.password;

//         if (role !== "customer" && role !== "vendor") {
//           throw new APIError("BAD_REQUEST", {
//             message: "Choose a customer or vendor account.",
//           });
//         }

//         if (
//           typeof password !== "string" ||
//           password.length < 6 ||
//           !/[A-Z]/.test(password) ||
//           !/[a-z]/.test(password)
//         ) {
//           throw new APIError("BAD_REQUEST", {
//             message:
//               "Use at least 6 characters, including uppercase and lowercase letters.",
//           });
//         }
//       }

//       if (
//         ctx.path === "/update-user" &&
//         ctx.body &&
//         Object.hasOwn(ctx.body, "role")
//       ) {
//         throw new APIError("FORBIDDEN", {
//           message: "You cannot change your account role.",
//         });
//       }
//     }),
//   },
});