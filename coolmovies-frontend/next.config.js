/** @type {import('next').NextConfig} */
module.exports = {
  compiler: {
    emotion: true,
  },
  async rewrites() {
    return [
      {
        source: process.env.NEXT_PUBLIC_GRAPHQL_URI,
        destination: process.env.CODEGEN_SCHEMA_PATH,
      },
    ];
  },
  reactStrictMode: true,
};
