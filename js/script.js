const heading = document.querySelector('.heading');
const burger = document.querySelector('.hamburger');

burger.addEventListener('click', () => {
  heading.classList.toggle('active');
});

const links = document.querySelectorAll('.heading a:not(.toggle)');
links.forEach((a) => {
  a.addEventListener('click', () => {
    heading.classList.remove('active');
  });
});

const buttons = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.panel');

buttons.forEach((btn) => {
    btn.addEventListener('click',()=>{
        buttons.forEach((b)=>b.classList.remove('active'));
        panels.forEach((p)=>p.classList.remove('active'));

        btn.classList.add('active');

        const target = document.querySelector('#' + btn.dataset.tab);
        target.classList.add('active');
    })
})

const buttons2 = document.querySelectorAll('.tab-btn2');
const panels2 = document.querySelectorAll('.project');

buttons2.forEach((btn) => {
    btn.addEventListener('click',()=>{
        buttons2.forEach((b)=>b.classList.remove('active'));
        panels2.forEach((p)=>p.classList.remove('active'));

        btn.classList.add('active');

        const target = document.querySelector('#' + btn.dataset.tab2);
        target.classList.add('active');
    })
})

AOS.init({ duration: 800, once: false});