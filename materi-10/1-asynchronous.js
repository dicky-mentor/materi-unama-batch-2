// Callback
function getData(callback) {
  setTimeout(() => {
    callback('data dari server');
  }, 3000);
}

getData(function (result) {
  console.log(result);
});

// Promise
/**
 * Promise adalah object yang merepresentasikan **janji** akan ada hasil di masa depan:
- `pending` → proses masih jalan
- `fulfilled` → berhasil
- `rejected` → gagal
 */
const getPromiseData = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('Data berhasil didapatkan');
  }, 2000);
});

getPromiseData
  .then((res) => console.log(res))
  .catch((err) => console.log(err))
  .finally(() => console.log('Clean up, akan jalan teruss'));

// 1. then() -> handle yang berhasil
// 2. catch() -> handle yang gagal
// 3. finally() -> clean up / yang akan jalan teruss

// Async/Await

function getAllData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('Data berhasil didapatkan!');
    }, 2000);
  });
}

async function showData() {
  try {
    const result = await getAllData();
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}
showData();

// Contoh project
const BASE_URL = 'https://jsonplaceholder.typicode.com/users';

async function getAllUsers() {
  try {
    const response = await fetch(BASE_URL);
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error.message);
  }
}

getAllUsers();
