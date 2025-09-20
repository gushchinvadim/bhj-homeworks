document.addEventListener('DOMContentLoaded', function() {

    // Находим все контейнеры вкладок на странице
    const tabsContainers = document.querySelectorAll('.tabs');

    tabsContainers.forEach(container => {
        const tabs = container.querySelectorAll('.tab');
        const contents = container.querySelectorAll('.tab__content');

        tabs.forEach((tab, index) => {
            tab.addEventListener('click', () => {
                // Убираем активный класс у всех вкладок и контентов
                tabs.forEach(t => t.classList.remove('tab_active'));
                contents.forEach(c => c.classList.remove('tab__content_active'));

                // Добавляем активный класс текущей вкладке и соответствующему контенту
                tab.classList.add('tab_active');
                contents[index].classList.add('tab__content_active');
            });
        });
    });

});