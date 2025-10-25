//Huitian Gao 10-22-2025
/* Adapted from https://javascript30.com/ */

const factBox = document.getElementById('fact-box');
const button = document.querySelector('button');

async function getCountryFact() {
  factBox.textContent = "Loading...";
  try {
    const country = document.querySelector('input').value.trim();
    const countryURL = `https://api.api-ninjas.com/v1/country?name=${encodeURIComponent(country)}`;
    const response = await fetch(
      countryURL, {
        headers:{'X-Api-Key': 'E0EzZn3s3yN/c8dZzFzHSA==Tu0LrbGmwr5ZP3eg'}
      }
    );
    const data = await response.json();
    factBox.innerHTML = `
      <p>Capital: ${data[0].capital}</p>
      <p>Currency: ${data[0].currency.code}/${data[0].currency.name}</p>
      <p>Telephone Code:${data[0].telephone_country_codes}</p>`;
  } catch (error) {
    factBox.innerHTML = "Something went wrong!";
    console.error(error);
  }
}

button.addEventListener('click', getCountryFact)