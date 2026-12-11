/** @type {import('next').NextConfig} */
const nextConfig = {
  // Development only: lets you open the dev site from other devices on your home/office
  // network (e.g. http://192.168.18.194:3000 on your phone). Has no effect on the live site.
  allowedDevOrigins: ["192.168.*.*"],
};

export default nextConfig;
