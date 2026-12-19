import { app } from './app.js'

const PORT = process.env.PORT || 3001

// Vercel invokes this module as a function handler; it must not open a port there.
if (process.env.VERCEL !== '1' && process.argv[1] && process.argv[1].endsWith('index.js')) {
  app.listen(PORT, () => {
    console.log(`🚀 Keyaan Events Standalone Server running on http://localhost:${PORT}`)
  })
}

export default app
export { app }
