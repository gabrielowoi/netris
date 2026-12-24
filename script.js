const navbarElement = document.querySelector('.navbar');
const hamburgarBtn = document.querySelector('.hamburgar');
window.addEventListener('scroll', () => {
    if(window.scrollY > 50){
        navbarElement.classList.remove('bg-black', 'text-white/75');
        navbarElement.classList.add('bg-neutral-200', 'text-black/75');
        hamburgarBtn.classList.remove('text-white');
        hamburgarBtn.classList.add('text-black/75', 'font-semibold');
    }else{
        navbarElement.classList.add('bg-black', 'text-white/75');
        navbarElement.classList.remove('bg-neutral-200', 'text-black/75');
        hamburgarBtn.classList.add('text-white');
        hamburgarBtn.classList.remove('text-black/75', 'font-semibold');
    }
});