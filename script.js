document.querySelectorAll(".butterfly").forEach(function (el) {
    el.addEventListener('mouseover', function() {
        el.style.left = `${Math.random() * (window.innerWidth - el.offsetWidth)}px`;
        el.style.top = `${Math.random() * (window.innerHeight - el.offsetHeight)}px`;
    })
});

document.querySelectorAll(".foo").forEach(function (el) {
    el.addEventListener('mouseover', function() {
        el.style.left = `${Math.random() * (window.innerWidth - el.offsetWidth)}px`;
        el.style.top = `${Math.random() * (window.innerHeight - el.offsetHeight)}px`;
    })
});