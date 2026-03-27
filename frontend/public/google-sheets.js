// ============================================
// GOOGLE SHEETS ИНТЕГРАЦИЯ - ПОЛНОСТЬЮ БЕЗОПАСНО
// Загружается после сайта, не ломает ничего
// ============================================

(function() {
    // URL вашего вебхука
    const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbzJ1iMiP5RSiqsYYeXHROXJ9UEzko2ALslC6mCME9AvHirTzy0qcWeubz9Hhrloq-Ty/exec';
    
    // Функция отправки заявок
    window.submitToGoogleSheets = function(formData) {
        try {
            const params = new URLSearchParams({
                action: 'application',
                name: formData.name || '',
                phone: formData.phone || '',
                email: formData.email || '',
                level: formData.level || '',
                goal: formData.goal || '',
                preferred_time: formData.preferredTime || '',
                page_url: window.location.pathname,
                referrer: document.referrer || 'direct',
                _: Date.now()
            });
            
            const url = `${GOOGLE_WEBHOOK_URL}?${params.toString()}`;
            
            // Отправка через Image (нет CORS)
            const img = new Image();
            img.src = url;
            img.style.display = 'none';
            document.body.appendChild(img);
            setTimeout(() => {
                if (document.body.contains(img)) document.body.removeChild(img);
            }, 500);
            
            console.log('✅ Отправлено в Google Sheets');
            return true;
        } catch (e) {
            console.warn('Ошибка Google Sheets:', e);
            return false;
        }
    };
    
    // Функция отправки посещений
    window.trackVisitToSheets = function() {
        try {
            const params = new URLSearchParams({
                action: 'visit',
                page_url: window.location.pathname,
                referrer: document.referrer || 'direct',
                user_agent: navigator.userAgent,
                screen_width: window.screen.width,
                screen_height: window.screen.height,
                _: Date.now()
            });
            
            const url = `${GOOGLE_WEBHOOK_URL}?${params.toString()}`;
            
            const img = new Image();
            img.src = url;
            img.style.display = 'none';
            document.body.appendChild(img);
            setTimeout(() => {
                if (document.body.contains(img)) document.body.removeChild(img);
            }, 500);
        } catch (e) {}
    };
    
    // Отправляем посещение через 3 секунды после загрузки
    window.addEventListener('load', function() {
        setTimeout(window.trackVisitToSheets, 3000);
    });
    
    console.log('📊 Google Sheets интеграция загружена');
})();