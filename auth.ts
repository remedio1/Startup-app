import NextAuth from "next-auth";
import GitHubProvider, { GitHubProfile } from "next-auth/providers/github";
import { client } from "@/sanity/lib/client";
import { AUTHOR_BY_GITHUB_ID_QUERY } from "@/sanity/lib/queries";
import { writeClient } from "@/sanity/lib/write-client";
import { JWT } from "@auth/core/jwt";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    GitHubProvider({
      profile(profile: GitHubProfile) {
        return {
          id: profile.id.toString(),
          name: profile.name,
          email: profile.email,
          image: profile.avatar_url,
          login: profile.login,
          bio: profile.bio,
        };
      },
    }),
  ],
  callbacks: {
    async signIn({ user, profile }) {
      const ghProfile = profile as unknown as GitHubProfile;

      const existingUser = await client
        .withConfig({ useCdn: false })
        .fetch(AUTHOR_BY_GITHUB_ID_QUERY, {
          id: ghProfile.id,
        });

      if (!existingUser) {
        await writeClient.create({
          _type: "author",
          id: ghProfile.id.toString(),
          name: user.name,
          username: ghProfile.login,
          email: user.email,
          image: user.image,
          bio: ghProfile.bio || "",
        });
      }
      return true;
    },

    async jwt({ token, account, profile }): Promise<JWT> {
      const ghProfile = profile as GitHubProfile | undefined;

      if (account && ghProfile) {
        const user = await client
          .withConfig({ useCdn: false })
          .fetch(AUTHOR_BY_GITHUB_ID_QUERY, {
            id: ghProfile.id,
          });

        if (user) {
          token.id = user._id;
        }
      }
      return token;
    },

    async session({ session, token }) {
      Object.assign(session, { id: token.id });
      return session;
    },
  },
});
