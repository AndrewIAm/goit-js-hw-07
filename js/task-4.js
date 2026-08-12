const loginForm = document.querySelector('.login-form');
loginForm.addEventListener('submit', checkSubmit);
function checkSubmit(event) {
  event.preventDefault();
  const { email, password } = event.currentTarget.elements;
  const emailTrim = email.value.trim();
  const passwordTrim = password.value.trim();
  if (!emailTrim || !passwordTrim) {
    alert('Please fill in all the fields!');
    return;
  }
  const formData = {
    email: emailTrim,
    password: passwordTrim,
  };
  console.log(formData);
  event.currentTarget.reset();
}
