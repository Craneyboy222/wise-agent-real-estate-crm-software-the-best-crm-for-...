import NextAuth from 'next-auth';
import EmailProvider from 'next-auth/providers/email';
import Google from 'next-auth/providers/google';
import GitHub from 'next-auth/providers/github';
export const authOptions = {
  providers: [
    EmailProvider({ server: process.env.EMAIL_SERVER, from: process.env.EMAIL_FROM }),
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET ? [Google({ clientId: process.env.GOOGLE_CLIENT_ID!, clientSecret: process.env.GOOGLE_CLIENT_SECRET! })] : []),
    ...(process.env.GITHUB_ID && process.env.GITHUB_SECRET ? [GitHub({ clientId: process.env.GITHUB_ID!, clientSecret: process.env.GITHUB_SECRET! })] : []),
  ],
  session: { strategy: 'jwt' as const },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token }) {
      // Inject default role if absent
      if (!('role' in token)) (token as any).role = 'Viewer';
      return token;
    },
    async session({ session, token }) {
      (session as any).role = (token as any).role || 'Viewer';
      return session;
    },
  },
};
const handler = NextAuth(authOptions as any);
export { handler as GET, handler as POST };
