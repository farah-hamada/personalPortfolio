// DOM Selection

const themtoggeler = document.getElementById("theme-toggle-button")
const htmlElement = document.documentElement;
const settingIcon = document.getElementById("settings-toggle")
const sideBar = document.getElementById("settings-sidebar")
const closeSetting = document.getElementById("close-settings")
const fontButtons = document.querySelectorAll(".font-option")
const colorsContainer = document.getElementById("theme-colors-grid")
const colorOptions = document.querySelectorAll(".color-option")
const resetBTN = document.getElementById("reset-settings")
const sections = document.querySelectorAll("section")
const navLinks = document.querySelectorAll(".nav-links a")
const heroSection = document.getElementById("hero-section")
const scrollToTopbutton =document.getElementById("scroll-to-top")
const filterButtons = document.getElementById("portfolio-filters")
const portfolioDIVS = document.querySelectorAll("#portfolio-grid .portfolio-item")
const filterContainer = document.querySelectorAll("#portfolio-filters button")
const carousel = document.getElementById("testimonials-carousel")
const cards = document.querySelectorAll("#testimonials-carousel .testimonial-card")
const NextBtn = document.getElementById("next-testimonial")
const PrevBtn = document.getElementById("prev-testimonial")
const carouselIndicator = document.querySelectorAll(".carousel-indicator")
const body = document.body

// site variables
let currentIndex = 0;

//functions
const handleThemeToggle = () => {
    htmlElement.classList.toggle("dark")
}
const openSideBar = () => {
    sideBar.classList.remove("translate-x-full")
    settingIcon.style.right = "20rem";
}
const closeSideBar = () => {
    sideBar.classList.add("translate-x-full")
    settingIcon.style.right = "0rem";
}
const handleFontButtonClick = (e) => {
    const button = e.target.closest("button")
    if (button !== null) {
        const fontName = button.dataset.font
        body.classList.remove("font-tajawal", "font-cairo", "font-alexandria")
        body.classList.add(`font-${fontName}`)
        for (let i = 0; i < fontButtons.length; i++) {
            fontButtons[i].classList.remove("active", 'border-primary', 'bg-slate-50', 'dark:bg-slate-800')
            fontButtons[i].classList.add("border-slate-200", "dark:border-slate-700")
        }
        button.classList.remove("border-slate-200", "dark:border-slate-700")
        button.classList.add("active", 'border-primary', 'bg-slate-50', 'dark:bg-slate-800')
    }
}
const colortheme = (e) => {
    const button = e.target.closest("button")
    if (button !== null) {
        const primary = button.dataset.primary;
        const secondary = button.dataset.secondary;
        htmlElement.style.setProperty("--color-primary", primary)
        htmlElement.style.setProperty("--color-secondary", secondary)
        htmlElement.style.setProperty("--color-accent", secondary)
        for (let i = 0; i < colorOptions.length; i++) {
            colorOptions[i].classList.remove("ring-2", "ring-primary", "ring-offset-2", 'ring-offset-white', "dark:ring-offset-slate-900")
        }
        button.classList.add("ring-2", "ring-primary", "ring-offset-2", 'ring-offset-white', "dark:ring-offset-slate-900")
    }
}
const resetSiteTheme = () => {
    closeSideBar()
    document.querySelector('button[data-font="tajawal"]').click();
    document.querySelector('button[title="Purple Blue"]').click();
}
const handleScrollSpy = () => {
    const scrollPosition = window.scrollY + 10;
    let currentSecId = "";
    for (let i = 0; i < sections.length; i++) {
        const sectionsoffsettop = sections[i].offsetTop;
        const sectionsoffsetHeight = sections[i].offsetHeight
        const sectionsoffsetButtom = sectionsoffsettop + sectionsoffsetHeight
        if (scrollPosition > sectionsoffsettop && scrollPosition < sectionsoffsetButtom) {
            currentSecId = sections[i].getAttribute("id");
        }
    }
    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].classList.remove("active");
        if (navLinks[i].getAttribute("href") === `#${currentSecId}`) {
            navLinks[i].classList.add("active");
        }
    }
}
const handleScrolltoTop = () => {
    const scrollPosition = window.scrollY
    const heroSectionHieght = heroSection.scrollHeight
    if (scrollPosition > heroSectionHieght){
        scrollToTopbutton.classList.remove("opacity-0" , "invisible")
        scrollToTopbutton.classList.add("opacity-100" , "visible")
    }
    else{
        scrollToTopbutton.classList.add("opacity-0" , "invisible")
        scrollToTopbutton.classList.remove("opacity-100" , "visible")
    }
}
const toTop = () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};
const handleFilterButtonClick = (e) => {
    const button = e.target.closest("button");
    if (button !== null) {
        const filter = button.dataset.filter;
        //Add Active Class to the Clicked Button
        filterContainer.forEach((btn) => {
            btn.classList.remove("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "shadow-primary/50");
            if (btn.dataset.filter === filter) {
                btn.classList.add("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "shadow-primary/50");
            }
        });

        //Switching Divs
        portfolioDIVS.forEach(function (item) {
            const category = item.dataset.category;
            item.style.opacity = 0;
            item.style.transform = 'scale(0.95)'; //Fade Out Effect
            setTimeout(function () {
                if (filter === "all" || category === filter) {
                    item.classList.remove("hidden");
                    setTimeout(function () {
                        item.style.opacity = 1;
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.classList.add("hidden");
                }
            }, 300);
        });
    }
};
const handleCarouselChange = () => {
    const offset = currentIndex * (100 / 3);
    console.log(offset);
    carousel.style.transform = `translateX(${offset}%)`;
}

// functions invoks
handleScrollSpy();

// event listner
themtoggeler.addEventListener("click", () => {
    handleThemeToggle()
})
settingIcon.addEventListener("click", () => {
    openSideBar()
})
closeSetting.addEventListener("click", () => {
    closeSideBar()
})
fontButtons.forEach(function (button) {
    button.addEventListener("click", (e) => {
        handleFontButtonClick(e)
    })
})
colorsContainer.addEventListener("click", (e) => {
    colortheme(e)
})
resetBTN.addEventListener("click", () => {
    resetSiteTheme()
})
scrollToTopbutton.addEventListener("click" , ()=>{
    toTop()
})
filterButtons.addEventListener("click" , (e)=>{
    handleFilterButtonClick(e)
})
NextBtn.addEventListener("click", () => {
    const maxIndex = cards.length - 3;
    if (currentIndex < maxIndex) {
        currentIndex++;
    }
    else {
        currentIndex = 0;
    }
    handleCarouselChange();
})
PrevBtn.addEventListener("click", () => {
    if (currentIndex <= 0) {
        currentIndex  = cards.length - 3;
    }
    else {
        currentIndex--;
    }
    handleCarouselChange();
})
carouselIndicator.forEach(function (indicator) {
    indicator.addEventListener("click", ()=>{
        const index = indicator.dataset.index;
        currentIndex = index;
        handleCarouselChange();        
    })
})

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector('form[aria-label="نموذج التواصل"]');
  const fullNameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const projectDetailsInput = document.getElementById("project-details");

  // Regex Patterns
  const nameRegex = /^[\u0600-\u06FFa-zA-Z\s]{3,}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^(\+20|0)?1[0125]\d{8}$/;

  // Helper: Show Message Only (Without Red Border)
  const showError = (element, message) => {
    const parent = element.closest('.custom-select-wrapper') || element.parentElement;
    let errorMsg = parent.querySelector('.error-message');

    if (!errorMsg) {
      errorMsg = document.createElement('p');
      errorMsg.className = 'error-message text-red-500 text-sm mt-1 font-medium';
      parent.appendChild(errorMsg);
    }

    errorMsg.textContent = message;
  };

  // Helper: Clear Error Message
  const clearError = (element) => {
    const parent = element.closest('.custom-select-wrapper') || element.parentElement;
    const errorMsg = parent.querySelector('.error-message');

    if (errorMsg) {
      errorMsg.remove();
    }
  };

  // Validation Handlers
  const validateFullName = () => {
    const value = fullNameInput.value.trim();
    if (value === "") {
      showError(fullNameInput, "يرجى إدخال الاسم الكامل");
      return false;
    } else if (!nameRegex.test(value)) {
      showError(fullNameInput, "الاسم يجب أن يحتوي على 3 حروف على الأقل بدون أرقام");
      return false;
    }
    clearError(fullNameInput);
    return true;
  };

  const validateEmail = () => {
    const value = emailInput.value.trim();
    if (value === "") {
      showError(emailInput, "يرجى إدخال البريد الإلكتروني");
      return false;
    } else if (!emailRegex.test(value)) {
      showError(emailInput, "بريد إلكتروني غير صحيح");
      return false;
    }
    clearError(emailInput);
    return true;
  };

  const validatePhone = () => {
    const value = phoneInput.value.trim();
    if (value !== "" && !phoneRegex.test(value)) {
      showError(phoneInput, "رقم الهاتف غير صحيح (مثال: 01012345678)");
      return false;
    }
    clearError(phoneInput);
    return true;
  };

  const validateProjectDetails = () => {
    const value = projectDetailsInput.value.trim();
    if (value === "") {
      showError(projectDetailsInput, "يرجى إدخال تفاصيل المشروع");
      return false;
    } else if (value.length < 10) {
      showError(projectDetailsInput, "يرجى كتابة تفاصيل أكثر (10 حروف على الأقل)");
      return false;
    }
    clearError(projectDetailsInput);
    return true;
  };

  

  // Custom Select Setup
  document.querySelectorAll('.custom-select-wrapper').forEach(wrapper => {
    const trigger = wrapper.querySelector('.custom-select');
    const optionsContainer = wrapper.querySelector('.custom-options');
    const options = wrapper.querySelectorAll('.custom-option');
    const selectedText = wrapper.querySelector('.selected-text');
    const icon = wrapper.querySelector('.fa-chevron-down');

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isHidden = optionsContainer.classList.contains('hidden');
      
      document.querySelectorAll('.custom-options').forEach(el => el.classList.add('hidden'));
      document.querySelectorAll('.fa-chevron-down').forEach(el => el.classList.remove('rotate-180'));

      if (isHidden) {
        optionsContainer.classList.remove('hidden');
        icon?.classList.add('rotate-180');
      }
    });

    options.forEach(option => {
      option.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedText.textContent = option.textContent.trim();
        selectedText.dataset.value = option.dataset.value;
        selectedText.classList.remove('text-slate-500', 'dark:text-slate-400');
        selectedText.classList.add('text-slate-800', 'dark:text-white');

        optionsContainer.classList.add('hidden');
        icon?.classList.remove('rotate-180');

        validateCustomSelect(wrapper);
      });
    });
  });

  // Close Custom Select when clicking outside
  document.addEventListener('click', () => {
    document.querySelectorAll('.custom-options').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.fa-chevron-down').forEach(el => el.classList.remove('rotate-180'));
  });

  // Real-time Inputs Event Listeners
  fullNameInput.addEventListener('input', validateFullName);
  emailInput.addEventListener('input', validateEmail);
  phoneInput.addEventListener('input', validatePhone);
  projectDetailsInput.addEventListener('input', validateProjectDetails);

  // Form Submit Validation
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const isNameValid = validateFullName();
      const isEmailValid = validateEmail();
      const isPhoneValid = validatePhone();
      const isDetailsValid = validateProjectDetails();

      let isSelectsValid = true;
      document.querySelectorAll('.custom-select-wrapper').forEach(wrapper => {
        if (!validateCustomSelect(wrapper)) {
          isSelectsValid = false;
        }
      });

      if (isNameValid && isEmailValid && isPhoneValid && isDetailsValid && isSelectsValid) {
        console.log("تم إرسال البيانات بنجاح!");
        form.reset();
        document.querySelectorAll('.selected-text').forEach(el => {
          delete el.dataset.value;
          el.classList.add('text-slate-500', 'dark:text-slate-400');
          el.classList.remove('text-slate-800', 'dark:text-white');
        });
        document.querySelectorAll('.custom-select-wrapper').forEach(wrapper => {
          const selectedText = wrapper.querySelector('.selected-text');
          const isProjectType = wrapper.querySelector('[data-name="project-type"]');
          selectedText.textContent = isProjectType ? "اختر نوع المشروع" : "اختر الميزانية";
        });
      }
    });
  }
});

// browser events
window.addEventListener("scroll", () => {
    handleScrollSpy()
    handleScrolltoTop()
})



