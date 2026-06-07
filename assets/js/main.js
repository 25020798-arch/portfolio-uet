/*=============== MIXITUP FILTER PROJECTS ===============*/
let mixerProjects = mixitup('.projects__container', {
    selectors: {
        target: '.projects__card'
    },
    animation: {
        duration: 300
    }
});

/* Link hoạt động của bộ lọc (Active link) */
const linkProducts = document.querySelectorAll('.projects__item')

function activeProduct() {
    linkProducts.forEach(l => l.classList.remove('active-product'))
    this.classList.add('active-product')
}

linkProducts.forEach(l => l.addEventListener('click', activeProduct))