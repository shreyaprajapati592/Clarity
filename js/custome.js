var collectionSwiper = new Swiper(".collection-swiper", {
  slidesPerView: 4,
  spaceBetween: 50,
  loop: true,
  speed: 800,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  breakpoints: {
    1440: {
      slidesPerView: 4,
      spaceBetween: 50,
    },
    1300: {
      spaceBetween: 45,
    },
    1200: {
      spaceBetween: 30,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 25,
    },
    900: {
      slidesPerView: 3,
    },
    767: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    600: {
      slidesPerView: 2,
    },
    479: {
      slidesPerView: 2,
      spaceBetween: 15,
    },
    375: {
      slidesPerView: 2,
      spaceBetween: 10,
    },
     0: {
      slidesPerView: 1,
      spaceBetween: 10,
    },
  },
});

document.addEventListener("DOMContentLoaded", () => {
  const swipers = [];
  const tabSwipers = document.querySelectorAll(".tab-swiper");
  const tabs = document.querySelectorAll(".tab-btn");

  // INIT SWIPERS
  tabSwipers.forEach((el, index) => {
    swipers[index] = new Swiper(el, {
      slidesPerView: 4,
      spaceBetween: 50,
      loop: true,
      speed: 800,
      autoplay: { delay: 2500, disableOnInteraction: false },
      breakpoints: {
        1440: { slidesPerView: 4, spaceBetween: 50 },
        1300: { slidesPerView: 4, spaceBetween: 40 },
        1200: { slidesPerView: 4, spaceBetween: 30 },
        1024: { slidesPerView: 3, spaceBetween: 25 },
        900: { slidesPerView: 3 },
        767: { slidesPerView: 2.8, spaceBetween: 20 },
        600: { slidesPerView: 2 },
        479: { slidesPerView: 2, spaceBetween: 15 },
        0: { slidesPerView: 1, spaceBetween: 10 },
      },
    });
  });

  let activeIndex = 0;
  tabs[0].classList.add("active");
  tabSwipers[0].classList.add("active");
  swipers[0].autoplay.start();

  function activateSwiper(index) {
  if (index === activeIndex) return;

  const current = tabSwipers[activeIndex];
  const next = tabSwipers[index];

  // tabs active
  tabs.forEach(t => t.classList.remove("active"));
  tabs[index].classList.add("active");

  // stop all autoplay
  swipers.forEach(s => s.autoplay.stop());

  // hide current
  current.classList.remove("active");

  // show next (NO JERK)
  next.classList.add("active");

  // 🔥 IMPORTANT — force reflow
  next.offsetHeight;

  requestAnimationFrame(() => {
    swipers[index].update();
    swipers[index].slideToLoop(0, 0);
    swipers[index].autoplay.start();
  });

  if (dropdown) dropdown.value = index;
  activeIndex = index;
}

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      activateSwiper(Number(tab.dataset.index));
    });
  });

  // DROPDOWN
  const dropdown = document.createElement("select");
  dropdown.className = "tab-dropdown";

  tabs.forEach((tab, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = tab.querySelector("p").textContent;
    dropdown.appendChild(opt);
  });

  document
    .querySelector(".tab-btn-container")
    .parentNode.insertBefore(dropdown, document.querySelector(".tab-btn-container"));

  dropdown.addEventListener("change", e => {
    activateSwiper(Number(e.target.value));
  });
});

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".navbar-link");
const headerIcon = document.querySelector(".header-icon");
const cartInfo = document.querySelector(".cart-info");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");

  if (navMenu.classList.contains("active")) {
    document.body.classList.add("no-scroll");
    navMenu.appendChild(headerIcon);
    headerIcon.style.display = "flex";
  } else {
    document.body.classList.remove("no-scroll");
    cartInfo.appendChild(headerIcon);
    headerIcon.style.display = "none";
  }
});

$(document).ready(function () {
  // Open / toggle search
  $(".search_toggle").on("click", function (e) {
    e.preventDefault();
    e.stopPropagation();

    $(".search-icon form").addClass("active");
    $(".search-icon input[type='search']").focus();
  });

  // Close ONLY when close button is clicked
  $(".search_close_btn").on("click", function (e) {
    e.preventDefault();
    e.stopPropagation();

    $(".search-icon form").removeClass("active");
    $(".search-icon input[type='search']").val("");
  });
});
