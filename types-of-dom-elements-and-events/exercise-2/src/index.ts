function handleInputChange(event: Event) {
  const target = event.target as HTMLInputElement;
  if (target && target.type === 'text') {
      console.log(`Значение поля ввода: ${target.value}`);
  }
  console.log(`Значение поля ввода: ${target.value}`);
}

// Найти поле ввода с id "my-input" и сохранить его в переменную myInput
const myInput = document.querySelector('#my-input');
if (myInput) {
  myInput.addEventListener('input', handleInputChange);
}