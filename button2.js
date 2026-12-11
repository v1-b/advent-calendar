const button = document.getElementById('myButton');
const revealDate = new Date('2026-12-18T23:59:59');

if (new Date() >= revealDate) {
    button.style.display = 'flex';
}