(function () {
  'use strict';

  var menuButton = document.querySelector('.menu-btn');
  var navigation = document.getElementById('nav');

  if (menuButton && navigation) {
    menuButton.addEventListener('click', function () {
      var isOpen = navigation.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    navigation.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navigation.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  var filterButtons = document.querySelectorAll('.filters button');
  var productCards = document.querySelectorAll('#grid .card');
  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      filterButtons.forEach(function (item) {
        item.classList.remove('on');
        item.setAttribute('aria-pressed', 'false');
      });
      button.classList.add('on');
      button.setAttribute('aria-pressed', 'true');
      var selectedGroup = button.dataset.f || 'all';
      productCards.forEach(function (card) {
        card.hidden = !(selectedGroup === 'all' || card.dataset.g === selectedGroup);
      });
    });
    button.setAttribute('aria-pressed', button.classList.contains('on') ? 'true' : 'false');
  });

  var orderForm = document.getElementById('orderForm');
  if (orderForm) {
    var itemSelect = document.getElementById('item');
    var queryItem = new URLSearchParams(window.location.search).get('item');
    if (queryItem && itemSelect) itemSelect.value = queryItem;

    orderForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!orderForm.reportValidity()) return;

      var formData = new FormData(orderForm);
      var selectedOption = itemSelect && itemSelect.options[itemSelect.selectedIndex];
      var message = [
        'New LuxMart order request',
        'Name: ' + (formData.get('name') || ''),
        'Phone: ' + (formData.get('phone') || ''),
        'Email: ' + (formData.get('email') || 'Not provided'),
        'Product: ' + (selectedOption ? selectedOption.text : ''),
        'Quantity: ' + (formData.get('qty') || '1'),
        'City: ' + (formData.get('city') || ''),
        'Address: ' + (formData.get('addr') || ''),
        'Payment: ' + (formData.get('pay') || ''),
        'Notes: ' + (formData.get('note') || 'None')
      ].join('\n');

      var whatsappNumber = String(window.LUXMART_WHATSAPP || window.WA || '').replace(/\D/g, '');
      if (!whatsappNumber) {
        var status = document.getElementById('orderStatus');
        if (status) status.textContent = 'WhatsApp number is not configured yet. Please use the Contact page to reach the store.';
        return;
      }
      window.open('https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
    });
  }
})();
