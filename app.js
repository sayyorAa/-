// addEventListener('submit') - todo list
// e.preventDefault() - todo list
// input.value - todo list
// addEventListener('change') - todo list

// classList - todo list
// innerHTML - todo list

const form = document.querySelector(".form");
const input = document.querySelector(".input");
const checkbox = document.querySelector(".checkbox");
const content = document.querySelector('.content')

form.addEventListener("submit", (e) => {
  // form tagi submit bo'lgan holat
  console.log("form submitted!!!!");
  e.preventDefault(); // qayta yuklanish hodisasini o'chiradi

  console.log(input.value); // input ichidagi qiymatni olish
});

checkbox.addEventListener("change", () => {
  console.log("checkbox is changed!!!");


  // classList.add - yangi class qo'shadi
  // classList.remove - mavjud class ni o'chiradi
  // classList.contains - classList da ma'lum bir class bor yoki yo'qligini tekshiradi
  // classList.toggle - classList da ma'lum bir class bor bo'lsa o'chiradi, yo'q bo'lsa qo'shadi

  // checkbox.classList.add('active')
  // checkbox.classList.remove('active')

  // Agar checkbox da active class bor bo'lsa, uni o'chirish kerak
 
  // Agar checkbox da active class yo'q bo'lsa, uni qo'shish kerak

  // if(checkbox.classList.contains('active')) {
  //   checkbox.classList.remove('active')
  // }else {
  //   checkbox.classList.add('active')
  // }

  checkbox.classList.toggle('active')

});


content.innerHTML = `
    <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quibusdam, libero!</p>
    <span>Lorem ipsum dolor sit amet.</span>
    <button>Start</button>
`
