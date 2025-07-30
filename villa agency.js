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


 
 
  const menuToggle = document.getElementById('menuToggle');
  const menuClose = document.getElementById('menuClose');
  const navLinks = document.getElementById('navLinks');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.add('show');
    menuToggle.classList.add('hide');
    menuClose.classList.add('show');
  });

  menuClose.addEventListener('click', () => {
    navLinks.classList.remove('show');
    menuToggle.classList.remove('hide');
    menuClose.classList.remove('show');
  });

  

  


 
 


 