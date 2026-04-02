import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import { prisma } from "@/lib/prisma"

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      // Store user in database if not exists
      if (user.email) {
        const existingUser = await prisma.user.findUnique({
          where: { email: user.email },
        })

        if (!existingUser) {
          await prisma.user.create({
            data: {
              email: user.email,
              name: user.name || profile?.name,
              image: user.image,
            },
          })
        } else {
          // Update user if needed
          await prisma.user.update({
            where: { email: user.email },
            data: {
              name: user.name || profile?.name,
              image: user.image,
            },
          })
        }
      }
      return true
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        const user = await prisma.user.findUnique({
          where: { email: session.user.email! },
        })
        if (user) {
          session.user.id = user.id
        }
      }
      return session
    },
  },
})
