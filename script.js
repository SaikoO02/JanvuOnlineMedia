// Открытие выпадающего меню формата при наведении
document.addEventListener('DOMContentLoaded', function() {
    const formatLink = document.querySelector('.menu__format-link');
    const formatModal = document.getElementById('formatModal');
    let hideTimeout;
    
    if (formatLink && formatModal) {
        // Функция для показа меню
        function showModal() {
            clearTimeout(hideTimeout);
            formatModal.style.display = 'block';
        }
        
        // Функция для скрытия меню с задержкой
        function hideModal() {
            clearTimeout(hideTimeout);
            hideTimeout = setTimeout(function() {
                formatModal.style.display = 'none';
            }, 300); // Задержка для плавного перехода между ссылкой и меню
        }
        
        // Показываем меню при наведении на ссылку
        formatLink.addEventListener('mouseenter', showModal);
        
        // При уходе со ссылки запускаем таймер скрытия
        // Задержка позволит курсору добраться до меню
        formatLink.addEventListener('mouseleave', hideModal);
        
        // Отменяем скрытие при наведении на меню
        formatModal.addEventListener('mouseenter', showModal);
        
        // Скрываем меню при уходе с меню
        formatModal.addEventListener('mouseleave', hideModal);
    }
    
    // Кнопка "смотреть еще" для показа дополнительных блоков
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const moreBlocks = document.querySelectorAll('.legend-images--hidden');
    
    if (loadMoreBtn && moreBlocks.length > 0) {
        loadMoreBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Показываем все скрытые блоки
            moreBlocks.forEach(function(block) {
                block.classList.remove('legend-images--hidden');
                block.style.display = 'block';
            });
            loadMoreBtn.style.display = 'none'; // Скрываем кнопку после показа
        });
    }
});
