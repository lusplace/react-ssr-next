/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
    env: {
        customKey: 'my-value',
        'REACT_APP_TMDB_KEY': '258d931d683968f60efdc9c9f405fe4c',
        'REACT_APP_TMDB_READ_TOKEN': 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyNThkOTMxZDY4Mzk2OGY2MGVmZGM5YzlmNDA1ZmU0YyIsIm5iZiI6MTc3NzU0Njk5OS42OTgsInN1YiI6IjY5ZjMzNmY3NjFkMjU3ZGJlMzg0MmY0ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.7qw3bS-AqDLysqq7rsQZTTsh6RKUdXwAq-XpCEnrThI'

    },
    reactCompiler: true,
  async redirects() {
      return [
          // Basic redirect
          {
              source: '/home',
              destination: '/',
              permanent: true,
          },
          // Wildcard path matching

      ]
  }
};

/*module.exports = {
    basePath: '/docs',
}*/

export default nextConfig;
