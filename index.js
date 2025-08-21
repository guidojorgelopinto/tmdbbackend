require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Habilitar CORS para permitir peticiones desde Ionic
app.use(cors());

// Ruta: Películas populares
app.get('/movies/popular', async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.themoviedb.org/3/movie/popular`,
      {
        params: {
          api_key: process.env.TMDB_API_KEY,
          language: 'es-ES',
          page: 1
        }
      }
    );
    res.json(response.data);
  } catch (error) {
    console.error('Error al obtener películas populares:', error.message);
    res.status(500).json({ error: 'Error al obtener películas populares' });
  }
});

// Ruta: Búsqueda por texto
app.get('/search', async (req, res) => {
  const query = req.query.q;
  const region = req.query.region || 'ES';

  if (!query || query.trim() === '') {
    return res.status(400).json({ error: 'Falta el parámetro de búsqueda "q"' });
  }

  try {
    const response = await axios.get(
      `https://api.themoviedb.org/3/search/multi`,
      {
        params: {
          api_key: process.env.TMDB_API_KEY,
          language: 'es-ES',
          query: query,
          region: region
        }
      }
    );
    res.json(response.data);
  } catch (error) {
    console.error('Error en búsqueda:', error.message);
    res.status(500).json({ error: 'Error en búsqueda' });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});
