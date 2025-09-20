document.addEventListener('DOMContentLoaded', function() {
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(dropdown => {
        const value = dropdown.querySelector('.dropdown__value');
        const list = dropdown.querySelector('.dropdown__list');
        const items = dropdown.querySelectorAll('.dropdown__item');

        // Открытие/закрытие списка по клику на кнопку
        value.addEventListener('click', function(event) {
            event.preventDefault();
            list.classList.toggle('dropdown__list_active');
        });

        // Обработка клика по элементам списка
        items.forEach(item => {
            item.addEventListener('click', function(event) {
                event.preventDefault();
                // Устанавливаем текст выбранного пункта как новое значение
                value.textContent = this.textContent.trim();
                // Закрываем список
                list.classList.remove('dropdown__list_active');
            });
        });
    });
});