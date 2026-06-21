/* Smart Study Planner application script */
(function () {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  const themeBtn = $('#themeBtn');
  const menuBtn = $('#menuBtn');
  const navMenu = $('#navMenu');
  const topBtn = $('#topBtn');
  const scrollProgress = $('#scrollProgress');
  const modal = $('#modal');
  const closeModalBtn = $('.modal-close');
  const openModalButtons = $$('.open-modal');
  const tabButtons = $$('.tab-btn');
  const counterValues = $$('.counter-value');
  const accordionItems = $$('.accordion-item');

  const taskInput = $('#taskInput');
  const taskAddBtn = $('#addTaskBtn');
  const taskList = $('#taskList');
  const searchInput = $('#searchInput');
  const taskCountEl = $('#taskCount');
  const completedCountEl = $('#completedCount');
  const taskMessage = $('#taskMessage');

  const expenseAmount = $('#expenseAmount');
  const expenseNote = $('#expenseNote');
  const addExpenseBtn = $('#addExpenseBtn');
  const expenseList = $('#expenseList');
  const totalExpense = $('#totalExpense');

  const notesArea = $('#notesArea');
  const saveNotesBtn = $('#saveNotesBtn');
  const notesMessage = $('#notesMessage');

  const quoteBtn = $('#quoteBtn');
  const quoteText = $('#quoteText');

  const sliderImage = $('#sliderImage');
  const prevBtn = $('#prevBtn');
  const nextBtn = $('#nextBtn');

  const startTimerBtn = $('#startTimerBtn');
  const pauseTimerBtn = $('#pauseTimerBtn');
  const resetTimerBtn = $('#resetTimerBtn');
  const timerDisplay = $('#timeDisplay') || $('#time');
  const timerStatus = $('#timerStatus');
  const sessionCountEl = $('#sessionCount');

  const contactForm = $('#contactForm');
  const nameInput = $('#nameInput');
  const emailInput = $('#emailInput');
  const phoneInput = $('#phoneInput');
  const passwordInput = $('#passwordInput');
  const messageInput = $('#messageInput');
  const nameFeedback = $('#nameFeedback');
  const emailFeedback = $('#emailFeedback');
  const phoneFeedback = $('#phoneFeedback');
  const passwordFeedback = $('#passwordFeedback');
  const contactMsg = $('#contactMsg');

  const TASKS_STORAGE = 'ssp_tasks';
  const NOTES_STORAGE = 'ssp_notes';
  const EXPENSES_STORAGE = 'ssp_expenses';
  const SESSION_STORAGE = 'ssp_sessions';
  const THEME_STORAGE = 'ssp_theme';

  let tasks = JSON.parse(localStorage.getItem(TASKS_STORAGE) || '[]');
  let expenses = JSON.parse(localStorage.getItem(EXPENSES_STORAGE) || '[]');
  let timerId = null;
  let seconds = 25 * 60;
  let sessionCount = Number(localStorage.getItem(SESSION_STORAGE) || '0');
  let sliderIndex = 0;
  let sliderInterval = null;

  const quotes = [
    { text: 'Success is the sum of small efforts repeated daily.', author: 'Robert Collier' },
    { text: 'Learning never exhausts the mind.', author: 'Leonardo da Vinci' },
    { text: 'The expert in anything was once a beginner.', author: 'Helen Hayes' },
    { text: 'Focus on being productive instead of busy.', author: 'Tim Ferriss' },
    { text: 'The future belongs to those who prepare today.', author: 'Malcolm X' }
  ];

  const sliderImages = [
    'images/study1.svg',
    'images/study2.svg',
    'images/study3.svg'
  ];

  const settings = {
    timerLength: 25 * 60,
    slideDelay: 3000
  };

  const isEmailValid = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const applyTheme = (theme) => {
    document.body.classList.toggle('dark', theme === 'dark');
    localStorage.setItem(THEME_STORAGE, theme);
    if (themeBtn) {
      themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
  };

  const initTheme = () => {
    const storedTheme = localStorage.getItem(THEME_STORAGE) || 'light';
    applyTheme(storedTheme);

    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const activeTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
        applyTheme(activeTheme);
      });
    }
  };

  const initMobileMenu = () => {
    if (menuBtn && navMenu) {
      menuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('show');
      });
    }
  };

  const initClock = () => {
    const clockElement = $('#clock');
    if (!clockElement) return;
    const update = () => {
      const now = new Date();
      clockElement.textContent = now.toLocaleTimeString([], { hour12: false });
    };
    update();
    setInterval(update, 1000);
  };

  const toggleTopButton = () => {
    if (!topBtn) return;
    if (window.scrollY > 240) {
      topBtn.style.display = 'grid';
    } else {
      topBtn.style.display = 'none';
    }
  };

  const initTopButton = () => {
    if (!topBtn) return;
    window.addEventListener('scroll', toggleTopButton);
    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const updateScrollProgress = () => {
    if (!scrollProgress) return;
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop;
    const scrollHeight = doc.scrollHeight - doc.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;
  };

  const initScrollProgress = () => {
    if (!scrollProgress) return;
    window.addEventListener('scroll', updateScrollProgress);
    updateScrollProgress();
  };

  const initTabs = () => {
    if (!tabButtons.length) return;
    tabButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const selectedTab = button.dataset.tab;
        tabButtons.forEach((btn) => btn.classList.toggle('active', btn === button));
        $$('.tab-panel').forEach((panel) => {
          panel.classList.toggle('active', panel.dataset.panel === selectedTab);
        });
      });
    });
  };

  const animateCounters = () => {
    if (!counterValues.length) return;
    counterValues.forEach((counter) => {
      const target = Number(counter.dataset.target) || 0;
      let current = 0;
      const duration = 1200;
      const stepTime = Math.max(Math.floor(duration / Math.max(target, 1)), 15);
      const counterInterval = setInterval(() => {
        current += 1;
        counter.textContent = String(current);
        if (current >= target) {
          clearInterval(counterInterval);
          counter.textContent = String(target);
        }
      }, stepTime);
    });
  };

  const initAccordion = () => {
    if (!accordionItems.length) return;
    accordionItems.forEach((item) => {
      item.addEventListener('click', () => {
        item.classList.toggle('active');
      });
    });
  };

  const initModal = () => {
    if (!modal || !closeModalBtn) return;

    const closeModal = () => {
      modal.classList.remove('show');
      modal.setAttribute('aria-hidden', 'true');
    };

    if (openModalButtons.length) {
      openModalButtons.forEach((button) => {
        button.addEventListener('click', () => {
          modal.classList.add('show');
          modal.setAttribute('aria-hidden', 'false');
        });
      });
    }

    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal.classList.contains('show')) {
        closeModal();
      }
    });
  };

  const updateActiveLink = () => {
    const currentPage = document.body.dataset.page;
    if (!currentPage) return;
    $$('.site-nav a').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `${currentPage}.html` || (currentPage === 'home' && link.getAttribute('href') === 'index.html'));
    });
  };

  const saveTasks = () => {
    localStorage.setItem(TASKS_STORAGE, JSON.stringify(tasks));
  };

  const findTask = (id) => tasks.find((task) => task.id === id);

  const updateTaskSummary = () => {
    if (taskCountEl) {
      taskCountEl.textContent = String(tasks.length);
    }
    if (completedCountEl) {
      completedCountEl.textContent = String(tasks.filter((task) => task.completed).length);
    }
  };

  const renderTasks = (filterText = '') => {
    if (!taskList) return;

    const normalizedFilter = filterText.trim().toLowerCase();
    const filteredTasks = tasks.filter((task) => task.text.toLowerCase().includes(normalizedFilter));

    taskList.innerHTML = filteredTasks
      .map(({ id, text, completed }) => {
        return `
          <li class="task-item ${completed ? 'completed' : ''}" draggable="true" data-id="${id}">
            <div class="task-text">${text}</div>
            <div class="task-actions">
              <button type="button" class="complete-btn" aria-label="Toggle complete">✓</button>
              <button type="button" class="delete-btn" aria-label="Delete task">✕</button>
            </div>
          </li>
        `;
      })
      .join('');

    if (taskMessage) {
      if (!tasks.length) {
        taskMessage.textContent = 'No tasks yet. Add your first study item.';
      } else if (!filteredTasks.length) {
        taskMessage.textContent = 'No tasks match your search.';
      } else {
        taskMessage.textContent = 'Tasks are saved automatically in your browser.';
      }
    }

    updateTaskSummary();
  };

  const addTask = () => {
    if (!taskInput) return;
    const text = taskInput.value.trim();
    if (!text) {
      if (taskMessage) {
        taskMessage.textContent = 'Please enter a task before adding.';
      }
      return;
    }

    const newTask = {
      id: Date.now(),
      text,
      completed: false
    };

    tasks = [...tasks, newTask];
    saveTasks();
    renderTasks(searchInput?.value || '');
    taskInput.value = '';
  };

  const handleTaskListClick = (event) => {
    const target = event.target;
    const listItem = target.closest('.task-item');
    if (!listItem) return;
    const id = Number(listItem.dataset.id);

    if (target.classList.contains('delete-btn')) {
      tasks = tasks.filter((task) => task.id !== id);
      saveTasks();
      renderTasks(searchInput?.value || '');
      return;
    }

    const clickedAction = target.closest('.task-actions');
    if (target.classList.contains('complete-btn')) {
      tasks = tasks.map((task) => {
        if (task.id !== id) return task;
        return { ...task, completed: !task.completed };
      });
      saveTasks();
      renderTasks(searchInput?.value || '');
      return;
    }

    if (!clickedAction) {
      const task = findTask(id);
      if (!task) return;
      tasks = tasks.map((item) => {
        if (item.id !== id) return item;
        return { ...item, completed: !item.completed };
      });
      saveTasks();
      renderTasks(searchInput?.value || '');
    }
  };

  const handleTaskDragStart = (event) => {
    const listItem = event.target.closest('.task-item');
    if (!listItem) return;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', listItem.dataset.id);
    listItem.classList.add('dragging');
  };

  const handleTaskDragOver = (event) => {
    event.preventDefault();
    const listItem = event.target.closest('.task-item');
    if (!listItem || listItem.classList.contains('dragging')) return;
    listItem.classList.add('drag-over');
  };

  const handleTaskDragLeave = (event) => {
    const listItem = event.target.closest('.task-item');
    if (!listItem) return;
    listItem.classList.remove('drag-over');
  };

  const handleTaskDrop = (event) => {
    event.preventDefault();
    const draggedId = Number(event.dataTransfer.getData('text/plain'));
    const droppedItem = event.target.closest('.task-item');
    if (!droppedItem || Number(droppedItem.dataset.id) === draggedId) return;

    const dropId = Number(droppedItem.dataset.id);
    const draggedIndex = tasks.findIndex((task) => task.id === draggedId);
    const dropIndex = tasks.findIndex((task) => task.id === dropId);
    if (draggedIndex < 0 || dropIndex < 0) return;

    const [movedTask] = tasks.splice(draggedIndex, 1);
    tasks.splice(dropIndex, 0, movedTask);
    saveTasks();
    renderTasks();
  };

  const initTaskDragDrop = () => {
    if (!taskList) return;
    taskList.addEventListener('dragstart', handleTaskDragStart);
    taskList.addEventListener('dragover', handleTaskDragOver);
    taskList.addEventListener('dragleave', handleTaskDragLeave);
    taskList.addEventListener('drop', handleTaskDrop);
    taskList.addEventListener('dragend', (event) => {
      const listItem = event.target.closest('.task-item');
      if (listItem) {
        listItem.classList.remove('dragging', 'drag-over');
      }
    });
  };

  const initTasks = () => {
    if (!taskList || !taskInput) return;
    renderTasks();
    taskAddBtn?.addEventListener('click', addTask);
    taskInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        addTask();
      }
    });
    searchInput?.addEventListener('input', () => renderTasks(searchInput.value));
    taskList.addEventListener('click', handleTaskListClick);
    initTaskDragDrop();
  };

  const saveNotes = () => {
    if (!notesArea) return;
    localStorage.setItem(NOTES_STORAGE, notesArea.value);
    if (notesMessage) {
      notesMessage.textContent = 'Notes saved successfully.';
      setTimeout(() => {
        notesMessage.textContent = '';
      }, 1800);
    }
  };

  const initNotes = () => {
    if (!notesArea) return;
    notesArea.value = localStorage.getItem(NOTES_STORAGE) || '';
    saveNotesBtn?.addEventListener('click', saveNotes);
  };

  const renderExpenses = () => {
    if (!expenseList || !totalExpense) return;

    expenseList.innerHTML = expenses
      .map(({ id, amount, note }) => {
        return `
          <li class="expense-item" data-id="${id}">
            <div class="expense-text">₹${amount} • ${note}</div>
            <div class="expense-actions">
              <button type="button" class="expense-delete" aria-label="Delete expense">✕</button>
            </div>
          </li>
        `;
      })
      .join('');

    const total = expenses.reduce((sum, item) => sum + item.amount, 0);
    totalExpense.textContent = `₹${total}`;
  };

  const addExpense = () => {
    if (!expenseAmount || !expenseNote) return;
    const amount = Number(expenseAmount.value);
    const note = expenseNote.value.trim();

    if (Number.isNaN(amount) || amount <= 0 || !note) return;

    const expense = {
      id: Date.now(),
      amount,
      note
    };

    expenses = [...expenses, expense];
    localStorage.setItem(EXPENSES_STORAGE, JSON.stringify(expenses));
    renderExpenses();
    expenseAmount.value = '';
    expenseNote.value = '';
  };

  const handleExpenseClick = (event) => {
    const target = event.target;
    const item = target.closest('.expense-item');
    if (!item || !target.classList.contains('expense-delete')) return;
    const id = Number(item.dataset.id);
    expenses = expenses.filter((expense) => expense.id !== id);
    localStorage.setItem(EXPENSES_STORAGE, JSON.stringify(expenses));
    renderExpenses();
  };

  const initExpenses = () => {
    if (!expenseList) return;
    renderExpenses();
    addExpenseBtn?.addEventListener('click', addExpense);
    expenseList.addEventListener('click', handleExpenseClick);
  };

  const displayQuote = () => {
    if (!quoteText) return;
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const { text, author } = quotes[randomIndex];
    quoteText.textContent = `“${text}” — ${author}`;
  };

  const initQuotes = () => {
    if (!quoteBtn || !quoteText) return;
    quoteBtn.addEventListener('click', displayQuote);
    displayQuote();
  };

  const showSliderImage = () => {
    if (!sliderImage) return;
    sliderImage.src = sliderImages[sliderIndex];
  };

  const prevSlide = () => {
    sliderIndex = (sliderIndex - 1 + sliderImages.length) % sliderImages.length;
    showSliderImage();
  };

  const nextSlide = () => {
    sliderIndex = (sliderIndex + 1) % sliderImages.length;
    showSliderImage();
  };

  const initSlider = () => {
    if (!sliderImage) return;
    showSliderImage();
    prevBtn?.addEventListener('click', prevSlide);
    nextBtn?.addEventListener('click', nextSlide);
    sliderInterval = setInterval(nextSlide, settings.slideDelay);
    sliderImage.addEventListener('mouseenter', () => clearInterval(sliderInterval));
    sliderImage.addEventListener('mouseleave', () => {
      sliderInterval = setInterval(nextSlide, settings.slideDelay);
    });
  };

  const formatTime = (value) => String(value).padStart(2, '0');

  const updateTimerDisplay = () => {
    if (!timerDisplay || !timerStatus) return;
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    timerDisplay.textContent = `${formatTime(minutes)}:${formatTime(remainder)}`;
    timerStatus.textContent = timerId ? 'Study session in progress' : 'Ready to focus';
    sessionCountEl?.textContent = String(sessionCount);
  };

  const startTimer = () => {
    if (!timerDisplay) return;
    if (timerId) return;

    timerId = setInterval(() => {
      if (seconds <= 0) {
        clearInterval(timerId);
        timerId = null;
        sessionCount += 1;
        localStorage.setItem(SESSION_STORAGE, String(sessionCount));
        seconds = settings.timerLength;
        updateTimerDisplay();
        return;
      }

      seconds -= 1;
      updateTimerDisplay();
    }, 1000);

    updateTimerDisplay();
  };

  const pauseTimer = () => {
    if (!timerId) return;
    clearInterval(timerId);
    timerId = null;
    updateTimerDisplay();
  };

  const resetTimer = () => {
    clearInterval(timerId);
    timerId = null;
    seconds = settings.timerLength;
    updateTimerDisplay();
  };

  const initTimer = () => {
    if (!timerDisplay) return;
    updateTimerDisplay();
    startTimerBtn?.addEventListener('click', startTimer);
    pauseTimerBtn?.addEventListener('click', pauseTimer);
    resetTimerBtn?.addEventListener('click', resetTimer);
  };

  const updateContactFeedback = (element, message, type) => {
    if (!element) return;
    element.textContent = message;
    element.classList.toggle('error', type === 'error');
    element.classList.toggle('success', type === 'success');
  };

  const validateContactFields = () => {
    if (!nameInput || !emailInput || !messageInput) return false;

    let valid = true;
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput?.value.trim() ?? '';
    const password = passwordInput?.value.trim() ?? '';
    const message = messageInput.value.trim();

    if (!name) {
      updateContactFeedback(nameFeedback, 'Please enter your name.', 'error');
      valid = false;
    } else {
      updateContactFeedback(nameFeedback, 'Looks good.', 'success');
    }

    if (!email) {
      updateContactFeedback(emailFeedback, 'Please enter your email.', 'error');
      valid = false;
    } else if (!isEmailValid(email)) {
      updateContactFeedback(emailFeedback, 'This email address is not valid.', 'error');
      valid = false;
    } else {
      updateContactFeedback(emailFeedback, 'Email looks good.', 'success');
    }

    if (phoneInput) {
      if (!phone) {
        updateContactFeedback(phoneFeedback, 'Please add a phone number.', 'error');
        valid = false;
      } else if (!/^\+?[0-9]{7,15}$/.test(phone)) {
        updateContactFeedback(phoneFeedback, 'Enter a valid phone number.', 'error');
        valid = false;
      } else {
        updateContactFeedback(phoneFeedback, 'Phone number looks good.', 'success');
      }
    }

    if (passwordInput) {
      if (!password) {
        updateContactFeedback(passwordFeedback, 'Please set a password.', 'error');
        valid = false;
      } else if (password.length < 6) {
        updateContactFeedback(passwordFeedback, 'Password should be at least 6 characters.', 'error');
        valid = false;
      } else {
        updateContactFeedback(passwordFeedback, 'Password looks good.', 'success');
      }
    }

    if (!message) {
      updateContactFeedback(contactMsg, 'Please add a message.', 'error');
      valid = false;
    }

    return valid;
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
    if (!contactForm || !contactMsg) return;

    if (!validateContactFields()) {
      contactMsg.style.color = '#f43f5e';
      return;
    }

    contactMsg.textContent = 'Message sent successfully!';
    contactMsg.style.color = '#22c55e';
    nameInput.value = '';
    emailInput.value = '';
    phoneInput.value = '';
    passwordInput.value = '';
    messageInput.value = '';
  };

  const initContact = () => {
    if (!contactForm) return;
    contactForm.addEventListener('submit', handleContactSubmit);

    const inputs = [nameInput, emailInput, phoneInput, passwordInput, messageInput];
    inputs.forEach((input) => {
      if (!input) return;
      input.addEventListener('input', () => {
        if (contactMsg) {
          contactMsg.textContent = '';
        }
      });
    });
  };

  const initHeroCta = () => {
    const exploreFeaturesBtn = $('#exploreFeaturesBtn');
    if (!exploreFeaturesBtn) return;

    exploreFeaturesBtn.addEventListener('click', () => {
      const featuresSection = document.querySelector('#features');
      if (featuresSection) {
        featuresSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const initPage = () => {
    initTheme();
    initMobileMenu();
    initClock();
    initTopButton();
    initScrollProgress();
    initModal();
    updateActiveLink();
    initTabs();
    animateCounters();
    initAccordion();
    initTasks();
    initNotes();
    initExpenses();
    initQuotes();
    initSlider();
    initTimer();
    initContact();
    initHeroCta();
  };

  document.addEventListener('DOMContentLoaded', initPage);
})();