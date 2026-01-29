const url = 'https://linkedin-bulk-data-scraper.p.rapidapi.com/goat';

const options = {
  method: "GET",
  headers: {
    'X-API-Key': 'eb216ec461mshfa7a153c22de05ap11e9dfjsn18894f5e154b'
  }
};

fetch(url, options)
  .then((response) => 
    response.json().then((result) => {
      console.log(result.data); // Your API data
      console.log(`Cost: $${result.meta.cost}`);
      console.log(`Remaining: $${result.meta.remaining_budget}`);
    })
  )
  .catch((error) => {
    console.log(error);
  });
