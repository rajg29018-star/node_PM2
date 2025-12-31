const express = require('express');
const app = express();
require('./db');   // DB connection

const bodyParser = require('body-parser');
app.use(bodyParser.json());

const Person = require('./models/Person'); // filename exactly same hona chahiye

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.post('/person', async (req, res) => {
  try {
    const data = req.body;

    const newPerson = new Person(data);
    const response = await newPerson.save();

    console.log('data saved');
    res.status(200).json(response);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/person', async(req, res) =>{
    try{
        const data = await Person.find();
        console.log('data fetched');
        res.status(200).json(data);
    }catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'});
    }
    
})

app.listen(3000, () => {
  console.log('listening on port 3000');
});
