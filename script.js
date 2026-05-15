const links = document.querySelectorAll('nav ul li a');
const pill  = document.getElementById('pill');
const nav   = document.querySelector('nav');

function movePill(el) {
    const navRect = nav.getBoundingClientRect();
    const elRect  = el.getBoundingClientRect();
    pill.style.left  = (elRect.left - navRect.left) + 'px';
    pill.style.width = elRect.width + 'px';
}

links.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        movePill(link);
    });
});

// ustaw pill na starcie
window.addEventListener('load', () => {
    movePill(document.querySelector('nav ul li a.active'));
});