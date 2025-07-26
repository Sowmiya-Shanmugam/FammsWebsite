function showDeal(dealNumber) {
    const deals = document.querySelectorAll('.deal');
    deals.forEach((deal, index) => {
        if (index === dealNumber - 1) {
            deal.classList.add('active');
        } else {
            deal.classList.remove('active');
        }
    });
}

  
function toggleMenu() {
  const sidebar = document.getElementById("sidebar");
  sidebar.classList.toggle("open");

}

const sideCloseBtn = document.getElementById('sideClose');

sideCloseBtn.addEventListener('click', ()=>{
  sidebar.classList.remove("open");

})


/*function toggleMenu() {
  const navItems = document.querySelector(".nav-items");
  navItems.classList.toggle("active");
}*/

  /*function toggleMenu() {
    document.getElementById('nav-links').classList.toggle('active');
  }*//*
  function toggleMenu() {
    const nav = document.getElementById('nav-links');
    if (nav.style.display === 'flex') {
        nav.style.display = 'none';
    } else {
        nav.style.display = 'flex';
    }
}*/




