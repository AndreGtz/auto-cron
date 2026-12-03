const axios = require('axios');
const SECRETS = require('./secrets');

const server = axios.create({
  baseURL: 'http://localhost:7000',
});

server.defaults.headers.common['Authorization'] = `Bearer ${SECRETS.token}`;

const work = async () => {
  try {
    const { data } = await server.patch('/prospects/mantenimiento/revisar-inactividad');
    console.log(
      `[${new Date()}] Inactividad revisada — dormidos nuevos: ${data.payload.marcados_dormidos}, reactivados: ${data.payload.reactivados}, con decaimiento: ${data.payload.con_decaimiento}`
    );
  } catch (error) {
    console.error(`[${new Date()}] Error revisando inactividad:`, error.message);
  }
};

work();
