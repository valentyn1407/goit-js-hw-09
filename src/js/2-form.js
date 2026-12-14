const form = document.querySelector('.feedback-form');
const userEmail = document.querySelector('[name="email"]');
const userComment = document.querySelector('[name="message"]');
const localKey = 'feedback-form-state';

const formData = {
    email: '',
    message: '',
}

const savedState = localStorage.getItem(localKey);

if (savedState) {
    const state = JSON.parse(savedState)
    userEmail.value = state.email;
    userComment.value = state.message;
    
    Object.assign(formData, state);
    }

form.addEventListener('input', (e) => {
    formData[e.target.name] = e.target.value.trim()

    const json = JSON.stringify(formData)
    
    localStorage.setItem(localKey, json);
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (formData.email === '' || formData.message === '') {
        alert('Fill please all fields');
        return
    }

    console.log(formData);

    localStorage.removeItem(localKey);

    formData.email = '';
    formData.message = '';

    form.reset()
})