const express = require('express');
const router = express.Router();

const controller = require('../controllers/habitacion56.controller');

router.get("/", controller.list);

router.get('/create', controller.createForm);

router.post('/create', controller.create);

router.get('/:id', controller.show);

module.exports = router;
