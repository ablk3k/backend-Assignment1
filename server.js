const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 3000;

app.use(express.json());

const DATA_FILE = 'data.json';

function readData() {
  const file = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(file);
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.get('/', (req, res) => {
  res.send('Server is running');
});

app.get('/hello', (req, res) => {
  res.json({ message: 'Hello from server!' });
});

app.get('/time', (req, res) => {
  res.json({ time: new Date().toLocaleString() });
});

app.get('/status', (req, res) => {
  res.send('OK');
});

app.get('/menu', (req, res) => {
  const data = readData();
  res.json(data.menu);
});

app.post('/menu', (req, res) => {
  const data = readData();

  let items;
  if (Array.isArray(req.body)) {
    items = req.body;
  } else {
    items = [req.body];
  }

  let addedItems = [];

  for (let i = 0; i < items.length; i++) {
    let item = items[i];

    if (!item.name) {
      continue;
    }

    let newItem = {
      id: Date.now() + i,
      name: item.name,
      description: item.description !== undefined ? item.description : '',
      price: item.price !== undefined ? item.price : 0
    };

    data.menu.push(newItem);
    addedItems.push(newItem);
  }

  writeData(data);
  res.json(addedItems);
});

app.put('/menu/:id', (req, res) => {
  const data = readData();
  const id = Number(req.params.id);

  let i = 0;
  let found = false;

  while (i < data.menu.length) {
    if (data.menu[i].id === id) {

      if (req.body.name !== undefined) {
        data.menu[i].name = req.body.name;
      }

      if (req.body.description !== undefined) {
        data.menu[i].description = req.body.description;
      }

      if (req.body.price !== undefined) {
        data.menu[i].price = req.body.price;
      }

      found = true;
      break;
    }
    i++;
  }

  if (!found) {
    return res.status(404).json({ error: 'Menu item not found' });
  }

  writeData(data);
  res.json({ message: 'Menu item updated' });
});

app.delete('/menu/:id', (req, res) => {
  const data = readData();
  const id = Number(req.params.id);

  let i = 0;

  while (i < data.menu.length) {
    if (data.menu[i].id === id) {
      data.menu.splice(i, 1);
      writeData(data);
      return res.json({ success: true });
    }
    i++;
  }

  res.status(404).json({ error: 'Menu item not found' });
});

app.listen(PORT, () => {
  console.log('Server is running on http://localhost:' + PORT);
});
