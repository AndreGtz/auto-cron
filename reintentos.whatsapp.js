const axios = require('axios');
const SECRETS = require('./secrets');

const server = axios.create({
  baseURL: 'http://localhost:7000',
});

server.defaults.headers.common['Authorization'] = `Bearer ${SECRETS.token}`;

const work = async () => {
  try {
    const { data } = await server.patch('/whatsapp/mantenimiento/reintentos');
    console.log(
      `[${new Date()}] Reintentos WhatsApp — 2dos: ${data.payload.segundosEnviados}, 3ros: ${data.payload.tercerosEnviados}, sin respuesta final: ${data.payload.marcadosSinRespuesta}`
    );
  } catch (error) {
    console.error(`[${new Date()}] Error en reintentos WhatsApp:`, error.message);
  }
};

work();