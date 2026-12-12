const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const dataPath = path.join(__dirname, '../data/cars.json');

function readCars() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
}

function writeCars(cars) {
  fs.writeFileSync(dataPath, JSON.stringify(cars, null, 2));
}

function registerCarRoutes(app) {
  // GET /cars — список всех
  app.get('/cars', (req, res) => {
    const cars = readCars();
    res.status(200).json(cars);
  });

  // GET /cars/:id — один по id
  app.get('/cars/:id', (req, res) => {
    const cars = readCars();
    const car = cars.find((c) => c.id === req.params.id);
    if (!car) return res.status(404).json({ error: 'Car not found' });
    res.status(200).json(car);
  });

  // POST /cars — создать новый
  app.post('/cars', (req, res) => {
    const cars = readCars();
    const newCar = {
      id: crypto.randomUUID(),
      brand: req.body.brand,
      model: req.body.model,
      year: req.body.year,
      price: req.body.price,
      isAvailable: req.body.isAvailable,
      releaseDate: req.body.releaseDate || new Date().toISOString(),
      features: req.body.features || [],
    };
    cars.push(newCar);
    writeCars(cars);
    res.status(201).json(newCar);
  });

  // PUT /cars/:id — полностью заменить
  app.put('/cars/:id', (req, res) => {
    const cars = readCars();
    const index = cars.findIndex((c) => c.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Car not found' });

    cars[index] = { ...req.body, id: req.params.id };
    writeCars(cars);
    res.status(200).json(cars[index]);
  });

  // PATCH /cars/:id — частично обновить (неидемпотентно)
  app.patch('/cars/:id', (req, res) => {
    const cars = readCars();
    const index = cars.findIndex((c) => c.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Car not found' });

    const { priceDelta, ...rest } = req.body;
    if (priceDelta) {
      cars[index].price += priceDelta;
    }
    cars[index] = { ...cars[index], ...rest };
    writeCars(cars);
    res.status(200).json(cars[index]);
  });

  // DELETE /cars/:id — удалить
  app.delete('/cars/:id', (req, res) => {
    const cars = readCars();
    const index = cars.findIndex((c) => c.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Car not found' });

    const [removed] = cars.splice(index, 1);
    writeCars(cars);
    res.status(200).json(removed);
  });
}

module.exports = registerCarRoutes;