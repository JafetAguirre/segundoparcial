const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const habitacionRouter = require('./routes/habitacion56.router');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Static files
app.use('/public', express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Home route
app.get('/', (req, res) => {
    res.redirect('/habitacion');
});

// Use habitacion routes
app.use('/habitacion', habitacionRouter);

// 404
app.use((req, res) => {
    res.status(404).render('404.ejs', { message: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
