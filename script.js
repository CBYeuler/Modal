'use strict';

const closeModal = function(){
        modal.classList.add('hidden');
        overlay.classList.add('hidden');
}

const openModal = function(){
        console.log('button clicked');
        //removing the hidden property if it exists
        if (modal.classList.contains('hidden')){
            modal.classList.remove('hidden');
            overlay.classList.remove('hidden');
        }
} 

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.close-modal'); 
//select all show-modal buttons
const btnShowModal = document.querySelectorAll('.show-modal');


//
for (let i = 0; i<btnShowModal.length; i++)
    btnShowModal[i].addEventListener('click',openModal);

btnCloseModal.addEventListener('click',closeModal);
overlay.addEventListener('click',closeModal);

document.addEventListener('keydown', function(event){
    if (event.key === 'Escape' && !modal.classList.contains('hidden')){
        closeModal();
    }
    //console.log('a key was pressed')
});