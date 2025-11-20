interface AppConfig {
  port: number;
  database: {
    host: string;
    port: number;
    username: string;
    password: string;
    database: string;
  };
  jwt: {
    secret: string;
    expiresIn: string;
  };
}

const getEnv = (key: string, defaultValue: string): string => {
  return process.env[key] ?? defaultValue;
};

const getEnvNumber = (key: string, defaultValue: number): number => {
  const value = process.env[key];
  return value ? parseInt(value, 10) : defaultValue;
};

export default (): AppConfig => ({
  port: getEnvNumber('PORT', 3000),
  database: {
    host: getEnv('DATABASE_HOST', 'localhost'),
    port: getEnvNumber('DATABASE_PORT', 5432),
    username: getEnv('DATABASE_USERNAME', 'postgres'),
    password: getEnv('DATABASE_PASSWORD', 'password'),
    database: getEnv('DATABASE_NAME', 'todo_app'),
  },
  jwt: {
    secret: getEnv('JWT_SECRET', 'superSecret'),
    expiresIn: getEnv('JWT_EXPIRES_IN', '1d'),
  },
});