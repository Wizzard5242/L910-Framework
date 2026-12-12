const crypto = require('crypto');

function randomCar() {
  const brands = ['Toyota', 'BMW', 'Lada', 'Kia', 'Audi'];
  return {
    id: crypto.randomUUID(),
    brand: brands[Math.floor(Math.random() * brands.length)],
    model: 'Model-' + Math.floor(Math.random() * 1000),
    price: Math.floor(Math.random() * 50000) + 5000,
    isAvailable: Math.random() > 0.5,
    releaseDate: new Date(Date.now() - Math.random() * 1e11).toISOString(),
    features: ['ABS', 'Climate Control', 'Bluetooth'].slice(0, Math.ceil(Math.random() * 3)),
  };
}

module.exports = { randomCar };