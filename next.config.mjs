/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@langchain/langgraph",
    "@langchain/core",
    "@langchain/google-genai",
    "inngest",
  ],
};

export default nextConfig;
