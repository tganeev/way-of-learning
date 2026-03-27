import React, { useState, useEffect } from 'react';
import './App.css';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbzJ1iMiP5RSiqsYYeXHROXJ9UEzko2ALslC6mCME9AvHirTzy0qcWeubz9Hhrloq-Ty/exec';

// ===== ГЛАВНАЯ СТРАНИЦА =====
function HomePage({ scrollToSection }) {
    return (
        <>
            <section id="hero-section" className="hero">
                <div className="hero-content">
                    <div className="hero-badge">
                        <span className="kanji-large">守破離</span>
                        <span className="hero-sub">Shu Ha Ri</span>
                    </div>
                    <h1>Английский язык через философию пути</h1>
                    <p className="hero-description">
                        Индивидуальные онлайн-занятия по авторской методике.
                        Не просто изучение языка — путь мастера, где каждый этап приближает к совершенству.
                    </p>

                    <div className="cta-buttons">
                        <button
                            className="btn btn-primary"
                            onClick={() => scrollToSection('contact-section')}
                        >
                            <i className="fas fa-calendar-check"></i>
                            Записаться на пробный урок
                        </button>
                        <button
                            className="btn btn-secondary"
                            onClick={() => scrollToSection('pricing-section')}
                        >
                            <i className="fas fa-tag"></i>
                            Узнать стоимость
                        </button>
                    </div>
                </div>
            </section>

            <section className="section philosophy-preview">
                <div className="container">
                    <h2 className="section-title">Путь мастера</h2>
                    <div className="shuhari-mini">
                        <div className="shuhari-item">
                            <div className="shuhari-icon shu">守</div>
                            <h3>Shu — Следование</h3>
                            <p>Изучение базовых правил и структур языка. Фундамент, на котором строится всё остальное.</p>
                        </div>
                        <div className="shuhari-item">
                            <div className="shuhari-icon ha">破</div>
                            <h3>Ha — Отклонение</h3>
                            <p>Нарушение правил для выразительности. Начинаем играть с языком, находим свой стиль.</p>
                        </div>
                        <div className="shuhari-item">
                            <div className="shuhari-icon ri">離</div>
                            <h3>Ri — Освобождение</h3>
                            <p>Свободное владение. Язык становится частью мышления, правила — интуитивными.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

// ===== МЕТОД =====
function MethodPage() {
    return (
        <section id="method-section" className="section method-section">
            <div className="container">
                <div className="method-header">
                    <span className="section-subtitle">Японская философия обучения</span>
                    <h2 className="section-title">Путь познания</h2>
                </div>

                <div className="shuhari-cards">
                    {/* Shu карточка */}
                    <div className="shuhari-card shu-card">
                        <div className="shuhari-card-header">
                            <span className="shuhari-kanji">守</span>
                            <h3>Shu</h3>
                            <span className="shuhari-sub">Следование</span>
                        </div>
                        <div className="shuhari-card-body">
                            <p className="shuhari-desc">
                                Ученик точно следует правилам. Закладываем грамматический фундамент,
                                отрабатываем базовые конструкции, учимся слышать и повторять.
                            </p>
                            <div className="shuhari-practice">
                                <span className="practice-label">Практики с уклоном на:</span>
                                <span className="practice-text">Осмысленное восприятие языка через речь и текст</span>
                            </div>
                            <ul className="shuhari-skills">
                                <li><i className="fas fa-check-circle"></i> Четкое понимание грамматики</li>
                                <li><i className="fas fa-check-circle"></i> Базовая лексика (1000+ слов)</li>
                                <li><i className="fas fa-check-circle"></i> Правильное произношение</li>
                                <li><i className="fas fa-check-circle"></i> Структура предложений</li>
                            </ul>
                        </div>
                    </div>

                    {/* Ha карточка */}
                    <div className="shuhari-card ha-card">
                        <div className="shuhari-card-header">
                            <span className="shuhari-kanji">破</span>
                            <h3>Ha</h3>
                            <span className="shuhari-sub">Отклонение</span>
                        </div>
                        <div className="shuhari-card-body">
                            <p className="shuhari-desc">
                                Ученик начинает отходить от шаблонов. Учимся выражать мысли
                                нестандартно, использовать идиомы, играть с интонацией.
                            </p>
                            <div className="shuhari-practice">
                                <span className="practice-label">Практики с уклоном на:</span>
                                <span className="practice-text">Осмысленное выражение своих мыслей через речь и текст</span>
                            </div>
                            <ul className="shuhari-skills">
                                <li><i className="fas fa-check-circle"></i> Разрушение языковых барьеров</li>
                                <li><i className="fas fa-check-circle"></i> Идиомы и сленг</li>
                                <li><i className="fas fa-check-circle"></i> Эмоциональная окраска речи</li>
                                <li><i className="fas fa-check-circle"></i> Дискуссии и дебаты</li>
                            </ul>
                        </div>
                    </div>

                    {/* Ri карточка */}
                    <div className="shuhari-card ri-card">
                        <div className="shuhari-card-header">
                            <span className="shuhari-kanji">離</span>
                            <h3>Ri</h3>
                            <span className="shuhari-sub">Освобождение</span>
                        </div>
                        <div className="shuhari-card-body">
                            <p className="shuhari-desc">
                                Высший пилотаж. Язык становится естественной средой.
                                Вы думаете на английском, шутите, чувствуете контекст.
                            </p>
                            <div className="shuhari-practice">
                                <span className="practice-label">Практики с уклоном на:</span>
                                <span className="practice-text">Многогранное самовыражение через язык. Импровизация</span>
                            </div>
                            <ul className="shuhari-skills">
                                <li><i className="fas fa-check-circle"></i> Свободная речь на любые темы</li>
                                <li><i className="fas fa-check-circle"></i> Понимание культурных кодов</li>
                                <li><i className="fas fa-check-circle"></i> Интуитивная грамотность</li>
                                <li><i className="fas fa-check-circle"></i> Безакцентное произношение</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="method-quote">
                    <i className="fas fa-quote-right"></i>
                    <p>«Знай тысячу правил, но помни — каждое создано для того, чтобы его нарушить»</p>
                    <span>— Кодекс Бусидо</span>
                </div>
            </div>
        </section>
    );
}

// ===== СТОИМОСТЬ =====
function PricingPage() {
    return (
        <section id="pricing-section" className="section pricing-section">
            <div className="container">
                <h2 className="section-title">Путь к мастерству</h2>
                <div className="pricing-subtitle">Инвестиция в своё развитие</div>

                <div className="pricing-grid">
                    <div className="pricing-card">
                        <div className="pricing-card-header">
                            <div className="pricing-icon">
                                <i className="fas fa-seedling"></i>
                            </div>
                            <h3>Пробное занятие</h3>
                        </div>
                        <div className="price">Бесплатно</div>
                        <p className="pricing-period">60 минут знакомства</p>
                        <ul className="pricing-features">
                            <li><i className="fas fa-check"></i> Определение вашего уровня</li>
                            <li><i className="fas fa-check"></i> Диагностика пробелов</li>
                            <li><i className="fas fa-check"></i> Индивидуальный план развития</li>
                            <li><i className="fas fa-check"></i> Знакомство с методикой</li>
                        </ul>
                        <a href="#contact-section" className="btn-pricing">Записаться</a>
                    </div>

                    <div className="pricing-card featured">
                        <div className="pricing-badge">Путь воина</div>
                        <div className="pricing-card-header">
                            <div className="pricing-icon">
                                <i className="fas fa-dragon"></i>
                            </div>
                            <h3>Индивидуальные занятия</h3>
                        </div>
                        <div className="price">500 ₽</div>
                        <p className="pricing-period">за 60 минут</p>
                        <ul className="pricing-features">
                            <li><i className="fas fa-check"></i> Программа под ваш уровень</li>
                            <li><i className="fas fa-check"></i> Все материалы включены</li>
                            <li><i className="fas fa-check"></i> 80% разговорной практики</li>
                            <li><i className="fas fa-check"></i> Гибкий график</li>
                            <li><i className="fas fa-check"></i> Поддержка в мессенджерах</li>
                        </ul>
                        <a href="#contact-section" className="btn-pricing">Выбрать путь</a>
                    </div>

                    <div className="pricing-card">
                        <div className="pricing-card-header">
                            <div className="pricing-icon">
                                <i className="fas fa-torii-gate"></i>
                            </div>
                            <h3>Пакет 8 занятий</h3>
                        </div>
                        <div className="price">3 500 ₽</div>
                        <p className="pricing-period">экономия 500 ₽</p>
                        <ul className="pricing-features">
                            <li><i className="fas fa-check"></i> Все преимущества индивидуальных</li>
                            <li><i className="fas fa-check"></i> Фиксированное время</li>
                            <li><i className="fas fa-check"></i> Системный прогресс</li>
                            <li><i className="fas fa-check"></i> Скидка 12.5%</li>
                            <li><i className="fas fa-check"></i> Приоритетная запись</li>
                        </ul>
                        <a href="#contact-section" className="btn-pricing">Взять пакет</a>
                    </div>
                </div>

                <div className="dojo-rules">
                    <h3>Правила Додзё</h3>
                    <div className="rules-container">
                        <div className="rule-item">
                            <span className="rule-number">壱</span>
                            <p>Учитель не дает знание — он указывает путь</p>
                        </div>
                        <div className="rule-item">
                            <span className="rule-number">弐</span>
                            <p>Ошибка — это шаг к мастерству, а не поражение</p>
                        </div>
                        <div className="rule-item">
                            <span className="rule-number">参</span>
                            <p>Регулярность важнее интенсивности</p>
                        </div>
                        <div className="rule-item">
                            <span className="rule-number">四</span>
                            <p>Язык — это меч, который нужно точить каждый день</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ===== КОНТАКТЫ И ФОРМА =====
function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        level: 'beginner',
        goal: '',
        preferredTime: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const submitToGoogleSheets = async (data) => {
        try {
            const response = await fetch(GOOGLE_WEBHOOK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'application',
                    ...data,
                    timestamp: new Date().toISOString()
                })
            });
            return response.ok;
        } catch (error) {
            console.error('Ошибка отправки в Google Sheets:', error);
            return false;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.phone) {
            setSubmitStatus({
                type: 'error',
                message: 'Пожалуйста, заполните имя и телефон'
            });
            return;
        }

        setIsSubmitting(true);

        try {
            // Сохраняем в localStorage
            const applications = JSON.parse(localStorage.getItem('englishProApplications') || '[]');
            const newApplication = {
                ...formData,
                id: Date.now(),
                date: new Date().toISOString(),
                status: 'new'
            };
            applications.push(newApplication);
            localStorage.setItem('englishProApplications', JSON.stringify(applications));

            // Отправляем в Google Sheets
            await submitToGoogleSheets(formData);

            setSubmitStatus({
                type: 'success',
                message: `${formData.name}, ваша заявка принята! Я свяжусь с вами в течение 24 часов.`
            });

            setFormData({
                name: '', phone: '', email: '',
                level: 'beginner', goal: '', preferredTime: ''
            });

        } catch (error) {
            console.error('Ошибка:', error);
            setSubmitStatus({
                type: 'error',
                message: 'Ошибка отправки. Пожалуйста, попробуйте позже.'
            });
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setSubmitStatus(null), 5000);
        }
    };

    return (
        <section id="contact-section" className="section contact-section">
            <div className="container">
                <h2 className="section-title">Начать путь</h2>
                <p className="contact-intro">
                    Запишитесь на бесплатное пробное занятие и сделайте первый шаг к свободе владения языком
                </p>

                <div className="contact-container">
                    <div className="contact-info">
                        <div className="contact-info-card">
                            <h3><i className="fas fa-envelope"></i> Контакты</h3>
                            <ul className="contact-list">
                                <li><i className="fas fa-phone"></i><span>+7 966 994 79 29</span></li>
                                <li><i className="fas fa-envelope"></i><span>tganeev@mail.ru</span></li>
                                <li><i className="fab fa-telegram"></i><span>@tganeev</span></li>
                                <li><i className="fas fa-clock"></i><span>Пн-Пт: 08:00 - 21:00</span></li>
                                <li><i className="fas fa-clock"></i><span>Сб-Вс: 10:00 - 18:00</span></li>
                            </ul>
                        </div>

                        <div className="contact-quote">
                            <i className="fas fa-feather-alt"></i>
                            <p>«Даже путь в тысячу ри начинается с первого шага»</p>
                        </div>
                    </div>

                    <div className="contact-form-container">
                        {submitStatus && (
                            <div className={`alert alert-${submitStatus.type}`}>
                                <i className={`fas ${submitStatus.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
                                {submitStatus.message}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">Ваше имя *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="form-control"
                                    disabled={isSubmitting}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Телефон *</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="form-control"
                                    disabled={isSubmitting}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="form-control"
                                    disabled={isSubmitting}
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group half">
                                    <label className="form-label">Ваш уровень</label>
                                    <select
                                        name="level"
                                        value={formData.level}
                                        onChange={handleChange}
                                        className="form-control"
                                        disabled={isSubmitting}
                                    >
                                        <option value="beginner">Shu (Начинающий)</option>
                                        <option value="elementary">Shu (Элементарный)</option>
                                        <option value="pre-intermediate">Ha (Ниже среднего)</option>
                                        <option value="intermediate">Ha (Средний)</option>
                                        <option value="upper-intermediate">Ri (Выше среднего)</option>
                                    </select>
                                </div>

                                <div className="form-group half">
                                    <label className="form-label">Предпочтительное время</label>
                                    <input
                                        type="text"
                                        name="preferredTime"
                                        value={formData.preferredTime}
                                        onChange={handleChange}
                                        className="form-control"
                                        placeholder="Например: вечер"
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Ваша цель</label>
                                <textarea
                                    name="goal"
                                    value={formData.goal}
                                    onChange={handleChange}
                                    className="form-control"
                                    rows="3"
                                    placeholder="Что для вас английский? Работа, путешествия, переезд, развитие?"
                                    disabled={isSubmitting}
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="submit-btn"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <i className="fas fa-spinner fa-spin"></i>
                                        Отправка...
                                    </>
                                ) : (
                                    <>
                                        <i className="fas fa-paper-plane"></i>
                                        Сделать первый шаг
                                    </>
                                )}
                            </button>

                            <p className="form-agreement">
                                Нажимая кнопку, вы соглашаетесь на обработку персональных данных
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ===== ФУТЕР =====
function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3><span className="kanji">学</span> Way of learning</h3>
                        <p>
                            Индивидуальные занятия английским для школьников, студентов и взрослых.
                            Методика Shu Ha Ri — путь от ученика к мастерству.
                        </p>
                    </div>

                    <div className="footer-section">
                        <h3>Путь</h3>
                        <ul className="footer-links">
                            <li><a href="#hero-section"><i className="fas fa-chevron-right"></i> Главная</a></li>
                            <li><a href="#method-section"><i className="fas fa-chevron-right"></i> Метод</a></li>
                            <li><a href="#pricing-section"><i className="fas fa-chevron-right"></i> Стоимость</a></li>
                            <li><a href="#contact-section"><i className="fas fa-chevron-right"></i> Контакты</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h3>Связь</h3>
                        <ul className="footer-links">
                            <li><i className="fas fa-phone"></i> +7 966 994 79 29</li>
                            <li><i className="fas fa-envelope"></i> tganeev@mail.ru</li>
                            <li><i className="fab fa-telegram"></i> @tganeev</li>
                            <li><i className="fas fa-clock"></i> Пн-Пт: 08:00-21:00</li>
                        </ul>
                    </div>

                    <div className="contact-social">
                        <a href="https://t.me/tganeev" className="social-link" target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-telegram"></i>
                        </a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} Way of learning. Путь к свободе владения английским.</p>
                    <p className="footer-credits">Shu 守 • Ha 破 • Ri 離</p>
                </div>
            </div>
        </footer>
    );
}

// ===== ГЛАВНОЕ ПРИЛОЖЕНИЕ =====
function App() {
    const [currentPage, setCurrentPage] = useState('home');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const scrollToSection = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const pages = [
        { id: 'home', label: 'Главная', icon: 'fas fa-home', section: 'hero-section' },
        { id: 'method', label: 'Метод', icon: 'fas fa-dharmachakra', section: 'method-section' },
        { id: 'pricing', label: 'Стоимость', icon: 'fas fa-tag', section: 'pricing-section' },
        { id: 'contact', label: 'Контакты', icon: 'fas fa-calendar-check', section: 'contact-section' }
    ];

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const handleClickOutside = () => setIsMenuOpen(false);
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [isMenuOpen]);

    if (isLoading) {
        return (
            <div className="loading">
                <div className="spinner">
                    <i className="fas fa-spinner fa-spin"></i>
                </div>
                <p>Путь познания...</p>
            </div>
        );
    }

    return (
        <div className="App">
            <nav className="navbar">
                <div className="container nav-container">
                    <a
                        href="#"
                        className="logo"
                        onClick={(e) => {
                            e.preventDefault();
                            setCurrentPage('home');
                            scrollToSection('hero-section');
                            setIsMenuOpen(false);
                        }}
                    >
                        <span className="kanji">学</span>
                        <span>Way of learning</span>
                    </a>

                    <button
                        className="mobile-menu-btn"
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsMenuOpen(!isMenuOpen);
                        }}
                    >
                        <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
                    </button>

                    <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
                        {pages.map(page => (
                            <li key={page.id}>
                                <a
                                    href={`#${page.section}`}
                                    className={`nav-link ${currentPage === page.id ? 'active' : ''}`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setCurrentPage(page.id);
                                        scrollToSection(page.section);
                                        setIsMenuOpen(false);
                                    }}
                                >
                                    <i className={page.icon}></i>
                                    {page.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>

            <main>
                <HomePage scrollToSection={scrollToSection} />
                <MethodPage />
                <PricingPage />
                <ContactPage />
            </main>

            <Footer />
        </div>
    );
}

export default App;
