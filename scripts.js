const input = document.getElementById('itemInput');
const button = document.querySelector('.adicionar');
const list = document.getElementById('listaDeCompras');

let notificationTimer;

function showNotification(message) {
    let notification = document.getElementById('notification');

    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'notification';
        notification.className = 'notification';
        notification.setAttribute('role', 'status');
        notification.setAttribute('aria-live', 'polite');
        document.body.appendChild(notification);
    }

    notification.textContent = message;
    notification.classList.add('show');

    clearTimeout(notificationTimer);
    notificationTimer = setTimeout(() => {
        notification.classList.remove('show');
    }, 2500);
}


list.addEventListener('click', (event) => {
    const deleteButton = event.target.closest('button.excluir');
    if (deleteButton) {
        deleteButton.closest('li').remove();
        showNotification('Item removido da lista!');
    }
});

list.addEventListener('change', (event) => {
    if (event.target.matches('input[type="checkbox"]')) {
        const listItem = event.target.closest('li');
        listItem.classList.toggle('completed', event.target.checked);
    }
});

button.addEventListener('click', () => {
    const itemText = input.value.trim();
    if (itemText) {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <input type="checkbox">
            <span>${itemText}</span>
            <button class="excluir">
                <img src="./assets/button.png" alt="Excluir Item">
            </button>
        `;
        list.appendChild(listItem);
        input.value = '';
        showNotification('Item adicionado à lista!');

    }else {
        showNotification('Por favor, digite um item para adicionar à lista.');
    }
   
    });
