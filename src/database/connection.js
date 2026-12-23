import sql from "mssql";
import dotenv from "dotenv";

dotenv.config();

const dbSetting = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  server: process.env.DB_SERVER,

  options: {
    instanceName: process.env.DB_INSTANCE,
    encrypt: false,
    trustServerCertificate: true,
  },

  connectionTimeout: 30000,
  requestTimeout: 30000,

  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
};

let pool;
let connectionPromise;

export const getConnection = async () => {

  if (pool && pool.connected) {
    return pool;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  const newPool = new sql.ConnectionPool(dbSetting);

  connectionPromise = newPool.connect()
    .then((connectedPool) => {

      pool = connectedPool;

      console.log("Conexión con SQL Server establecida.");

      pool.on("error", (error) => {
        console.error("Error en el pool SQL Server:", error);
      });

      return pool;
    })
    .catch(async (error) => { 

      console.error("Error al conectar con SQL Server:", error);

      pool = null;

      try {
        await newPool.close();
      } catch (_) {}

      throw error;
    })
    .finally(() => {
      connectionPromise = null;
    });

  return connectionPromise;
};

export { sql };