console.log('Hello dunia');

// 1. Akses DOM
/**
 * -. document.getElementById()
 * -. document.getElementsByClassName()
 * -. document.getElementsByTagName()
 * -. document.querySelector()
 * -. document.querySelectorAll()
 */

// -. document.getElementById()
const judul = document.getElementById('judul');
console.log(judul.textContent);

// -. document.getElementsByClassName()
const container = document.getElementsByClassName('container');
console.log(container);

// -. document.getElementsByTagName()
const paragraph = document.getElementsByTagName('p');
console.log(paragraph);

// -. document.querySelector()
const container2 = document.querySelector('.container');
console.log(container2);

// -. document.querySelector()
const container3 = document.querySelectorAll('.container');
console.log(container3);

// 2. Manipulasi DOM
// -. Mengubah Konten
judul.textContent = 'Hello abangkuhhh..';
console.log(judul.textContent);

judul.innerText = 'Hello maskuhh..';
judul.innerHTML = '<p>Hello brokuhh..</p>';

console.log(judul.textContent);

// -. Manipulasi Atribut
const span = document.getElementById('text');
span.setAttribute('class', 'dark');
console.log(span);

console.log(span.getAttribute('class'));

span.removeAttribute('class');
console.log(span);

// -. Manipulasi Gaya CSS
span.style.color = 'red';
span.style.textAlign = 'center';
span.style.fontSize = '20px';
span.style.backgroundColor = 'black';
span.style.fontWeight = '900';
span.style.display = 'block';
span.style.padding = '20px';
