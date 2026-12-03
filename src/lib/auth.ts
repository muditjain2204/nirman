import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { genericOAuth } from "better-auth/plugins/generic-oauth";
import { getPool } from "@/lib/db";

const socialProviders: Record<
  string,
  { clientId: string; clientSecret: string }
> = {};

if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  socialProviders.github = {
    clientId: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
  };
}

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  socialProviders.google = {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  };
}

const hasInstagramOAuth = Boolean(
  process.env.INSTAGRAM_CLIENT_ID && process.env.INSTAGRAM_CLIENT_SECRET
);

const instagramPlugin = hasInstagramOAuth
  ? genericOAuth({
      config: [
        {
          providerId: "instagram",
          name: "Instagram",
          clientId: process.env.INSTAGRAM_CLIENT_ID!,
          clientSecret: process.env.INSTAGRAM_CLIENT_SECRET!,
          authorizationUrl: "https://www.instagram.com/oauth/authorize",
          tokenUrl: "https://api.instagram.com/oauth/access_token",
          scopes: ["instagram_business_basic"],
          pkce: false,
          getUserInfo: async (tokens) => {
            if (!tokens.accessToken) return null;
            const url = new URL("https://graph.instagram.com/v21.0/me");
            url.searchParams.set(
              "fields",
              "user_id,username,name,profile_picture_url"
            );
            url.searchParams.set("access_token", tokens.accessToken);
            const response = await fetch(url.toString());
            if (!response.ok) return null;

            const profile = (await response.json()) as {
              user_id?: string | number;
              id?: string | number;
              username?: string;
              name?: string;
              profile_picture_url?: string;
            };

            const id = String(profile.user_id ?? profile.id ?? "");
            if (!id) return null;

            const handle = profile.username || id;
            return {
              id,
              name: profile.name || profile.username || "Instagram User",
              email: `${handle.toLowerCase()}@instagram.nirmanstudio.app`,
              emailVerified: false,
              image: profile.profile_picture_url ?? undefined,
            };
          },
        },
      ],
    })
  : null;

export function getConfiguredAuthProviders() {
  return {
    google: Boolean(
      process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
    ),
    instagram: hasInstagramOAuth,
  };
}

export const auth = betterAuth({
  appName: "Nirman Studio",
  database: getPool(),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  ...(Object.keys(socialProviders).length > 0 ? { socialProviders } : {}),
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "client",
        input: false,
      },
      companyName: {
        type: "string",
        required: false,
        input: true,
      },
    },
  },
  session: {
    // Signed cookie cache prevents DB round-trips on hot Fluid Compute requests
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },
  trustedOrigins: [
    "http://localhost:3000",
    "https://nirmanstudio.vercel.app",
    "https://nirmanstudio.app",
    "https://www.nirmanstudio.app",
    "https://*.vercel.app",
    ...(process.env.NEXT_PUBLIC_SITE_URL
      ? [process.env.NEXT_PUBLIC_SITE_URL]
      : []),
  ],
  plugins: [
    ...(instagramPlugin ? [instagramPlugin] : []),
    nextCookies(),
  ],
});
