// Pas besoin de dotenv ici — Docker Compose injecte déjà les variables
const { defineConfig } = require('prisma/config');

module.exports = defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    // process.env.DATABASE_URL est déjà disponible grâce à Docker Compose
    url: process.env.DATABASE_URL,
  },
});
