import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

// Mock user database - replace with real database in production
const users = [
  {
    id: '1',
    email: 'demo@marketing.com',
    password: 'demo123', // Simplified for demo
    name: 'Rafael Bautista',
    company: 'Marketing Co',
  },
]

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        // Simple check for demo purposes
        if (credentials?.email === 'demo@marketing.com' && credentials?.password === 'demo123') {
          return {
            id: '1',
            email: 'demo@marketing.com',
            name: 'Rafael Bautista',
            company: 'Marketing Co',
          }
        }
        return null
      }
    })
  ],
  session: {
    strategy: 'jwt' as const,
  },
  pages: {
    signIn: '/login',
  },
  callbacks: {
    async jwt({ token, user }: any) {
      if (user) {
        token.company = user.company
      }
      return token
    },
    async session({ session, token }: any) {
      if (token) {
        session.user.id = token.sub
        session.user.company = token.company
      }
      return session
    },
  },
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
