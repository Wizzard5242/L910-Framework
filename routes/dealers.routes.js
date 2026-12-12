const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const dataPath = path.join(__dirname, '../data/dealers.json');

function readDealers() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
}

function writeDealers(dealers) {
  fs.writeFileSync(dataPath, JSON.stringify(dealers, null, 2));
}

function registerDealerRoutes(app) {
  // GET /dealers — список всех
  app.get('/dealers', (req, res) => {
    const dealers = readDealers();
    res.status(200).json(dealers);
  });

  // GET /dealers/:id — один по id
  app.get('/dealers/:id', (req, res) => {
    const dealers = readDealers();
    const dealer = dealers.find((d) => d.id === req.params.id);
    if (!dealer) return res.status(404).json({ error: 'Dealer not found' });
    res.status(200).json(dealer);
  });

  // POST /dealers — создать нового
  app.post('/dealers', (req, res) => {
    const dealers = readDealers();
    const newDealer = {
      id: crypto.randomUUID(),
      name: req.body.name,
      rating: req.body.rating,
      isOpen: req.body.isOpen,
      openedDate: req.body.openedDate || new Date().toISOString(),
      locations: req.body.locations || [],
    };
    dealers.push(newDealer);
    writeDealers(dealers);
    res.status(201).json(newDealer);
  });

  // PUT /dealers/:id — полностью заменить
  app.put('/dealers/:id', (req, res) => {
    const dealers = readDealers();
    const index = dealers.findIndex((d) => d.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Dealer not found' });

    dealers[index] = { ...req.body, id: req.params.id };
    writeDealers(dealers);
    res.status(200).json(dealers[index]);
  });

  // PATCH /dealers/:id — частично обновить (неидемпотентно)
  app.patch('/dealers/:id', (req, res) => {
    const dealers = readDealers();
    const index = dealers.findIndex((d) => d.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Dealer not found' });

    const { ratingDelta, ...rest } = req.body;
    if (ratingDelta) {
      dealers[index].rating += ratingDelta;
    }
    dealers[index] = { ...dealers[index], ...rest };
    writeDealers(dealers);
    res.status(200).json(dealers[index]);
  });

  // DELETE /dealers/:id — удалить
  app.delete('/dealers/:id', (req, res) => {
    const dealers = readDealers();
    const index = dealers.findIndex((d) => d.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Dealer not found' });

    const [removed] = dealers.splice(index, 1);
    writeDealers(dealers);
    res.status(200).json(removed);
  });
}

module.exports = registerDealerRoutes;