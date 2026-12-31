'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const toast = document.querySelector('.toast');
  let toastTimer;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2800);
  };

  document.querySelectorAll('[data-toast]').forEach((button) => {
    button.addEventListener('click', () => showToast(button.dataset.toast));
  });

  const menuToggle = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('#sidebar');
  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  document.querySelectorAll('[data-open-modal]').forEach((button) => {
    button.addEventListener('click', () => {
      const dialog = document.getElementById(button.dataset.openModal);
      if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
    });
  });

  const quickAddForm = document.querySelector('#quick-add-form');
  if (quickAddForm) {
    quickAddForm.addEventListener('submit', (event) => {
      if (event.submitter && event.submitter.value === 'cancel') return;
      const name = document.querySelector('#item-name');
      if (name && !name.reportValidity()) {
        event.preventDefault();
        return;
      }
      event.preventDefault();
      const dialog = document.querySelector('#quick-add-dialog');
      if (dialog) dialog.close();
      showToast(`“${name.value.trim()}” is ready to be added.`);
      quickAddForm.reset();
    });
  }

  const inviteForm = document.querySelector('#invite-form');
  if (inviteForm) {
    inviteForm.addEventListener('submit', (event) => {
      if (event.submitter && event.submitter.value === 'cancel') return;
      const email = document.querySelector('#invite-email');
      if (email && !email.reportValidity()) {
        event.preventDefault();
        return;
      }
      event.preventDefault();
      const dialog = document.querySelector('#invite-dialog');
      if (dialog) dialog.close();
      showToast(`Invitation prepared for ${email.value.trim()}.`);
      inviteForm.reset();
    });
  }

  const settingsForm = document.querySelector('#settings-form');
  if (settingsForm) {
    settingsForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (settingsForm.reportValidity()) showToast('Settings saved for this demo.');
    });
  }
});
