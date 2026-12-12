const Framework = require('./framework/Framework');
const bodyParser = require('./framework/bodyParser');
const registerCarRoutes = require('./routes/cars.routes');
const registerDealerRoutes = require('./routes/dealers.routes');

const app = new Framework();

app.use(bodyParser());

registerCarRoutes(app);
registerDealerRoutes(app);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});