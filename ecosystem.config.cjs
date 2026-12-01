module.exports = {
  apps: [
    {
      name: "hambre",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3000",
      env: { NODE_ENV: "production" },
      instances: 1,
      autorestart: true,
      max_memory_restart: "400M",
    },
  ],
};
