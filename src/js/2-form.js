const form = document.querySelector('.feedback-form');
const userEmail = document.querySelector('[name="email"]');
const userComment = document.querySelector('[name="message"]');
const localKey = 'feedback-form-state';

const formState = {
    email: '',
    message: '',
}

const savedState = localStorage.getItem(localKey);

if (savedState) {
        const state = JSON.parse(savedState)
        userEmail.value = state.email;
        userComment.value = state.message;
    }

form.addEventListener('input', (e) => {
    formState[e.target.name] = e.target.value.trim()

    const json = JSON.stringify(formState)
    
    localStorage.setItem(localKey, json);
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (formState.email === '' || formState.message === '') {
        alert('Fill please all fields');
        return
    }

    console.log(formState);

    localStorage.removeItem(localKey);

    formState.email = '';
    formState.message = '';

    form.reset()
})