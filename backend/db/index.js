import sql from "mssql";

const isWindowsAuth = process.env.DB_USE_WINDOWS_AUTH === "true";
const isProd = process.env.NODE_ENV === "production";

const {
  DB_SERVER,
  DB_DATABASE,
  DB_USER,
  DB_PASSWORD,
  DB_PORT,
} = process.env;

if (!DB_SERVER || !DB_DATABASE) {
  throw new Error("Database environment variables are missing");
}

let config;

/* ================================
   WINDOWS AUTH (DEV ONLY)
================================ */
if (isWindowsAuth) {
  if (isProd) {
    throw new Error("Windows authentication is not supported in production");
  }

  if (!DB_USER || !DB_USER.includes("\\")) {
    throw new Error("DB_USER must be in DOMAIN\\username format for Windows auth");
  }

  const windowsUser = DB_USER.split("\\")[1];
  const domain = process.env.COMPUTERNAME;

  config = {
    server: DB_SERVER,
    database: DB_DATABASE,
    port: Number(DB_PORT),
    options: {
      encrypt: false,
      trustServerCertificate: true,
    },
    authentication: {
      type: "ntlm",
      options: {
        domain,
        userName: windowsUser,
        password: "",
      },
    },
  };
}

/* ================================
   SQL AUTH (PROD + DEV)
================================ */
else {
  if (!DB_USER || !DB_PASSWORD) {
    throw new Error("DB_USER and DB_PASSWORD are required for SQL authentication");
  }

  config = {
    user: DB_USER,
    password: DB_PASSWORD,
    server: DB_SERVER,
    database: DB_DATABASE,
    port: Number(DB_PORT),
    options: {
      encrypt: isProd,                  // true in production
      trustServerCertificate: !isProd,  // false in production
    },
    pool: {
      max: 10,
      min: 0,
      idleTimeoutMillis: 30000,
    },
  };
}

/* ================================
   CONNECTION POOL (SAFE)
================================ */
let pool;

export async function getPool() {
  if (pool) return pool;

  try {
    pool = await sql.connect(config);
    console.log("✅ MSSQL connected");
    return pool;
  } catch (err) {
    console.error("❌ MSSQL connection failed:", err);
    process.exit(1); // fail fast in prod
  }
}
