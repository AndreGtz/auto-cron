const axios = require('axios');
const SECRETS = require('./secrets');

const server = axios.create({
  baseURL: 'http://localhost:7000',
});

server.defaults.headers.common['Authorization'] = `Bearer ${SECRETS.token}`;

const work = async () => {
  try {
    const { data } = await server.patch('/prospects/mantenimiento/revisar-vencimientos');
    console.log(
      `[${new Date()}] Vencimientos revisados — activados: ${data.payload.activados}, desactivados: ${data.payload.desactivados}, recalculados: ${data.payload.recalculados}`
    );
  } catch (error) {
    console.error(`[${new Date()}] Error revisando vencimientos:`, error.message);
  }
};

work();