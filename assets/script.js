function closeModal(){
    const modal = document.getElementById('thankYouModal');
    if(modal){
        modal.classList.remove('modal-show');
        document.body.classList.remove('modal-open');
    }
}

document.addEventListener('click', function(e){
    const modal = document.gotElementById('thankYouModal');
    if (modal && e.target === modal){
        closeModal();
    }
});


document.addEventListener('keydown', function(e){
    if (e.key === 'Escape') {
        closeModal();
    }
})

