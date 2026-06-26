const express = require('express');
const cors = require('cors');
const app = express();

const { quotes } = require('./data');
const { getRandomElement } = require('./utils');

app.use(cors());
app.use(express.static('public'));

app.get('/api/quotes/random', (req, res) => {
 const randomQuote = getRandomElement(quotes);
 res.send({ quote: randomQuote });
});

app.get('/api/quotes', (req, res) => {
   if (req.query.person){
    const filteredQuotes = quotes.filter(quote => {
      return quote.person === req.query.person
    })
    res.send({quotes: filteredQuotes});
   } else {
    res.send({quotes: quotes})
   }
  });

  app.post('/api/quotes', (req, res) => {
    if(req.query.quote && req.query.person){
      
      const newQuote = {
      quote: req.query.quote,
      person: req.query.person
      };
      quotes.push(newQuote); 
      res.send({quote: newQuote}); 
    } else {
      res.status(400).send();
    }
  })





// export app for use in main.js and for testing
module.exports = {
  app
};

