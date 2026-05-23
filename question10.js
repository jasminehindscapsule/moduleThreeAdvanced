// run 'npm init' and accept all the defaults
// run 'npm install node-fetch'
// run 'npm pkg set type=module'
import fetch from 'node-fetch';
globalThis.fetch = fetch;

async function fetchURLDataAsync(url) {
  const response = await fetch(url);
  if (response.status === 200) {
    return await response.json();
  } else {
    throw new Error(
      `Request failed with status ${response.status}`
    );
  }
}

fetchURLDataAsync('https://jsonplaceholder.typicode.com/todos/1')
  .then(data => console.log(data))
  .catch(error => console.error(error.message));

fetchURLDataAsync('https://jsonplaceholder.typicode.com/badurl')
  .then(data => console.log(data))
  .catch(error => console.error(error.message));

async function fetchAllURLData(urls) {
  const fetchPromises = urls.map(async (url) => {
    const response = await fetch(url);
    if (response.status === 200) {
      return await response.json();
    } else {
      throw new Error(
        `Request failed with status ${response.status}`
      );
    }
  });
  return Promise.all(fetchPromises);
}

fetchAllURLData(['https://jsonplaceholder.typicode.com/todos/1', 'https://jsonplaceholder.typicode.com/todos/2'])
    .then(data => console.log(data))
    .catch(error => console.error(error.message));