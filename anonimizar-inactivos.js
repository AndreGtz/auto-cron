const axios = require('axios');
const SECRETS = require('./secrets');

const server = axios.create({
  baseURL: 'http://localhost:7000',
});

server.defaults.headers.common['Authorization'] = `Bearer ${SECRETS.token}`;

const work = async () => {
  try {
    const { data } = await server.patch('/prospects/mantenimiento/anonimizar-inactivos');
    console.log(`[${new Date()}] Prospectos anonimizados por retención: ${data.payload.anonimizados}`);
  } catch (error) {
    console.error(`[${new Date()}] Error anonimizando inactivos:`, error.message);
  }
};

work();
