document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const header = document.getElementById('main-header');
  const navItems = document.querySelectorAll('.nav-item');
  const panels = document.querySelectorAll('.megamenu-panel');
  const switchButtons = document.querySelectorAll('.btn-switch');
  const statusText = document.getElementById('current-status-text');

  // Lock State tracker ('none', 'conditions', 'treatments', 'doctors', 'patients', 'about')
  let currentLockState = 'none';

  // Helper: Clear all active panel classes
  function clearActivePanels() {
    panels.forEach(panel => panel.classList.remove('active'));
  }

  // Helper: Clear active navigation link items
  function clearActiveNavItems() {
    navItems.forEach(item => item.classList.remove('active'));
    navItems.forEach(item => {
      const link = item.querySelector('.nav-link');
      if (link) link.setAttribute('aria-expanded', 'false');
    });
  }

  // Set specific panel as active
  function activatePanel(panelName) {
    clearActivePanels();
    clearActiveNavItems();

    const targetPanel = document.querySelector(`.megamenu-panel[data-panel="${panelName}"]`);
    const targetNavItem = document.querySelector(`.nav-item[data-menu="${panelName}"]`);

    if (targetPanel && targetNavItem) {
      targetPanel.classList.add('active');
      targetNavItem.classList.add('active');
      const link = targetNavItem.querySelector('.nav-link');
      if (link) link.setAttribute('aria-expanded', 'true');
      header.classList.add('megamenu-open');
    }
  }

  // Deactivate all panels and close menu
  function closeMegamenu() {
    if (currentLockState !== 'none') return; // Skip if a state is locked open
    header.classList.remove('megamenu-open');
    clearActivePanels();
    clearActiveNavItems();
  }

  /* ==========================================================================
     Interactive Hover Mode Event Listeners
     ========================================================================== */
  navItems.forEach(item => {
    const menuName = item.getAttribute('data-menu');

    // On hover enter
    item.addEventListener('mouseenter', () => {
      if (currentLockState !== 'none') return; // Bypass in locked mode
      activatePanel(menuName);
    });

    // Keyboard focus support
    const button = item.querySelector('.nav-link');
    if (button) {
      button.addEventListener('focus', () => {
        if (currentLockState !== 'none') return; // Bypass in locked mode
        activatePanel(menuName);
      });
    }
  });

  // Close megamenu when mouse leaves header entirely
  header.addEventListener('mouseleave', () => {
    if (currentLockState !== 'none') return; // Bypass in locked mode
    closeMegamenu();
  });

  // Close megamenu when keyboard focus leaves header
  header.addEventListener('focusout', (e) => {
    if (currentLockState !== 'none') return; // Bypass in locked mode
    // Wait for the next tick to check if activeElement is still inside header
    setTimeout(() => {
      if (!header.contains(document.activeElement)) {
        closeMegamenu();
      }
    }, 10);
  });


  /* ==========================================================================
     Visual Review Switcher Dashboard Actions
     ========================================================================== */
  switchButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const lockState = btn.getAttribute('data-lock');

      // Update button styling
      switchButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update Lock State Tracker
      currentLockState = lockState;

      if (lockState === 'none') {
        // Return to normal hover mode
        statusText.textContent = "Interactive Hover Mode Active";
        statusText.style.color = "var(--color-gold-dark)";
        closeMegamenu();
      } else {
        // Lock chosen panel open
        statusText.textContent = `LOCKED STATE: ${lockState.toUpperCase()}`;
        statusText.style.color = "#d9534f"; // Soft highlight color for lock state
        activatePanel(lockState);
      }
    });
  });

});
