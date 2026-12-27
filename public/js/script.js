(() => {
  'use strict'

  document.querySelectorAll('.password-toggle').forEach(button => {
    button.addEventListener('click', () => {
      const passwordInput = button.previousElementSibling
      const isPasswordVisible = passwordInput.type === 'text'

      passwordInput.type = isPasswordVisible ? 'password' : 'text'
      button.setAttribute('aria-pressed', (!isPasswordVisible).toString())
      button.setAttribute('aria-label', isPasswordVisible ? 'Show password' : 'Hide password')
      button.innerHTML = isPasswordVisible
        ? '<i class="fa-solid fa-eye"></i>'
        : '<i class="fa-solid fa-eye-slash"></i>'
    })
  })

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()