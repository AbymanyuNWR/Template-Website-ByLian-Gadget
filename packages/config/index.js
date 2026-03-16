const Joi = require('joi');
require('dotenv').config();

/**
 * ByLian Gadget - Shared Enterprise Config
 * Senior Architecture: Standardized Docker-safe networking
 */

const envVarsSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  PORT: Joi.number().default(4000),
  
  // DATABASES (Aligned with docker-compose service names)
  MONGO_URI: Joi.string().required().description('Mongo connection string'),
  REDIS_HOST: Joi.string().default('redis'),
  REDIS_PORT: Joi.number().default(6379),
  
  // AUTH
  JWT_ACCESS_SECRET: Joi.string().required(),
  JWT_REFRESH_SECRET: Joi.string().required(),
  JWT_ACCESS_EXPIRES: Joi.string().default('15m'),
  JWT_REFRESH_EXPIRES: Joi.string().default('7d'),

  // EXTERNAL SERVICES
  STRIPE_SECRET_KEY: Joi.string().default('sk_test_placeholder'),
  GOOGLE_MAPS_KEY: Joi.string().default('key_placeholder'),
  
  // SERVICE DISCOVERY (Super Logic: Internal networking)
  AUTH_SERVICE_URL: Joi.string().default('http://auth-service:4001'),
  PRODUCT_SERVICE_URL: Joi.string().default('http://product-service:4002'),
  BRANCH_SERVICE_URL: Joi.string().default('http://branch-service:4003'),
  ORDER_SERVICE_URL: Joi.string().default('http://order-service:4004'),
  NOTIFICATION_SERVICE_URL: Joi.string().default('http://notification-service:4005'),

}).unknown().allow('');

const { value: envVars, error } = envVarsSchema.validate(process.env);

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

module.exports = {
  env: envVars.NODE_ENV,
  port: envVars.PORT,
  db: {
    mongo: envVars.MONGO_URI,
    redis: {
      host: envVars.REDIS_HOST,
      port: envVars.REDIS_PORT,
    },
  },
  jwt: {
    accessSecret: envVars.JWT_ACCESS_SECRET,
    refreshSecret: envVars.JWT_REFRESH_SECRET,
    accessExpires: envVars.JWT_ACCESS_EXPIRES,
    refreshExpires: envVars.JWT_REFRESH_EXPIRES,
  },
  services: {
    auth: envVars.AUTH_SERVICE_URL,
    product: envVars.PRODUCT_SERVICE_URL,
    branch: envVars.BRANCH_SERVICE_URL,
    order: envVars.ORDER_SERVICE_URL,
    notification: envVars.NOTIFICATION_SERVICE_URL,
  },
  external: {
    stripe: envVars.STRIPE_SECRET_KEY,
    googleMaps: envVars.GOOGLE_MAPS_KEY,
  }
};
