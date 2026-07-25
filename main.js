
document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header & Scroll Effects
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    // Update active nav link on scroll
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
  // 2. Mobile Menu Navigation Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });
    // Close menu when clicking link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (mobileToggle.querySelector('i')) {
          mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
        }
      });
    });
  }
  // 3. Menu Filter Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const menuCards = document.querySelectorAll('.menu-card');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      menuCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
  // 4. Menu Live Search
  const searchInput = document.getElementById('menu-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      menuCards.forEach(card => {
        const title = card.querySelector('.menu-item-title').textContent.toLowerCase();
        const desc = card.querySelector('.menu-item-desc').textContent.toLowerCase();
        if (title.includes(query) || desc.includes(query)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }
  // 5. Dish Modal Details View
  const dishModal = document.getElementById('dish-modal');
  const closeDishModal = document.getElementById('close-dish-modal');
  const viewDishBtns = document.querySelectorAll('.view-dish-btn');
  const modalDishImg = document.getElementById('modal-dish-img');
  const modalDishName = document.getElementById('modal-dish-name');
  const modalDishPrice = document.getElementById('modal-dish-price');
  const modalDishDesc = document.getElementById('modal-dish-desc');
  const modalDishBookBtn = document.getElementById('modal-dish-book-btn');
  viewDishBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-name');
      const price = btn.getAttribute('data-price');
      const desc = btn.getAttribute('data-desc');
      const img = btn.getAttribute('data-img');
      modalDishName.textContent = name;
      modalDishPrice.textContent = price;
      modalDishDesc.textContent = desc;
      modalDishImg.src = img;
      dishModal.classList.add('active');
    });
  });
  if (closeDishModal) {
    closeDishModal.addEventListener('click', () => {
      dishModal.classList.remove('active');
    });
  }
  if (modalDishBookBtn) {
    modalDishBookBtn.addEventListener('click', () => {
      dishModal.classList.remove('active');
    });
  }
  // 6. Gallery Lightbox Preview
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const imgSrc = item.getAttribute('data-src');
      lightboxImg.src = imgSrc;
      lightbox.classList.add('active');
    });
  });
  if (lightboxClose) {
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('active');
    });
  }
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
      }
    });
  }
  // 7. Customer Review Form Handling
  const reviewForm = document.getElementById('review-form');
  const reviewsGrid = document.getElementById('reviews-grid');
  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('review-name').value;
      const rating = document.getElementById('review-rating').value;
      const text = document.getElementById('review-text').value;
      const firstChar = name.charAt(0).toUpperCase();
      let starsHtml = '';
      for (let i = 0; i < rating; i++) {
        starsHtml += '<i class="fa-solid fa-star"></i> ';
      }
      const reviewCard = document.createElement('div');
      reviewCard.className = 'review-card';
      reviewCard.innerHTML = `
        <div class="review-stars">${starsHtml}</div>
        <p class="review-text">"${text}"</p>
        <div class="review-author">
          <div class="author-avatar" style="background: linear-gradient(135deg, #f59e0b, #d97706);">${firstChar}</div>
          <div class="author-info">
            <h4>${name}</h4>
            <span>New Guest</span>
          </div>
        </div>
      `;
      reviewsGrid.prepend(reviewCard);
      reviewForm.reset();
      showToast('Thank you! Your review has been published successfully.');
    });
  }
  // 8. Table Reservation Form Handling
  const reservationForm = document.getElementById('reservation-form');
  const reservationModal = document.getElementById('reservation-modal');
  const closeResModal = document.getElementById('close-res-modal');
  const ticketDetails = document.getElementById('modal-ticket-details');
  // Set default reservation date to tomorrow
  const dateInput = document.getElementById('res-date');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.value = tomorrow.toISOString().split('T')[0];
  }
  if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('res-name').value;
      const phone = document.getElementById('res-phone').value;
      const email = document.getElementById('res-email').value || 'N/A';
      const guests = document.getElementById('res-guests').options[document.getElementById('res-guests').selectedIndex].text;
      const date = document.getElementById('res-date').value;
      const time = document.getElementById('res-time').options[document.getElementById('res-time').selectedIndex].text;
      const notes = document.getElementById('res-notes').value || 'No special requests';
      // Generate random ticket code
      const ticketCode = 'DAR-' + Math.floor(100000 + Math.random() * 900000);
      ticketDetails.innerHTML = `
        <p><strong><i class="fa-solid fa-ticket"></i> Ticket Reference:</strong> <span style="color:var(--primary-gold); font-weight:800;">${ticketCode}</span></p>
        <p><strong><i class="fa-regular fa-user"></i> Guest Name:</strong> ${name}</p>
        <p><strong><i class="fa-solid fa-phone"></i> Phone Number:</strong> ${phone}</p>
        <p><strong><i class="fa-solid fa-users"></i> Guests Party:</strong> ${guests}</p>
        <p><strong><i class="fa-regular fa-calendar"></i> Date & Time:</strong> ${date} | ${time}</p>
        <p><strong><i class="fa-regular fa-comment"></i> Special Notes:</strong> ${notes}</p>
      `;
      reservationModal.classList.add('active');
      reservationForm.reset();
      showToast('Reservation confirmed! Ticket reference generated.');
    });
  }
  if (closeResModal) {
    closeResModal.addEventListener('click', () => {
      reservationModal.classList.remove('active');
    });
  }
  // 9. Contact Form & Newsletter Forms
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.reset();
      showToast('Thank you! Your message has been sent successfully.');
    });
  }
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      newsletterForm.reset();
      showToast('Subscribed successfully to Dar Al-Diyafa Newsletter!');
    });
  }
  // 10. Reusable Toast Notification System
  function showToast(message) {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-bell"></i> <span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.4s ease';
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  }
});

