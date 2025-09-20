let habitacion = [
    { id: 1, noHabitacion: '101' },
    { id: 2, noHabitacion: '102' },
    { id: 3, noHabitacion: '201' }
];

let nextId = 4;

// Listar habitaciones
function list(req, res) {
    res.render('index56.ejs', { habitacion });
}

// Mostrar detalle de una habitación
function show(req, res) {
    const id = parseInt(req.params.id);
    const hab = habitacion.find(h => h.id === id);
    if (!hab) {
        return res.status(404).render('404.ejs', { message: 'Habitación no encontrada' });
    }
    res.render('show56.ejs', { hab });
}

// Mostrar formulario de creación
function createForm(req, res) {
    res.render('create56.ejs', { errors: [], old: {} });
}

// Guardar nueva habitación
function create(req, res) {
    const noHab = req.body.noHabitacion;

    let errors = [];
    if (!noHab || noHab.trim() === '') {
        errors.push({ msg: 'Debe ingresar un número de habitación' });
    }

    if (errors.length > 0) {
        return res.render('create56.ejs', { errors, old: req.body });
    }

    const nueva = { id: nextId++, noHabitacion: noHab };
    habitacion.push(nueva);

    res.redirect('/habitacion');
}

module.exports = {
    list,
    show,
    createForm,
    create
};
