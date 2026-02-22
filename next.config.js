/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    // Set the workspace root to this project directory to avoid lockfile warnings
    root: __dirname,
  },
};

module.exports = nextConfig;
