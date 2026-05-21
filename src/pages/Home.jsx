import React from 'react';
import { Bell, UserCircle, Star, ArrowRight, BookOpen, LineChart, Target, Shield, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container animate-fade-in">
      {/* Header */}
      <header className="home-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ display: 'inline-flex', justifyContent: 'center', alignItems: 'center', width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(67, 56, 202, 0.1)', color: 'var(--primary)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <circle cx="12" cy="12" r="4"></circle>
              <line x1="21.17" y1="8" x2="12" y2="8"></line>
              <line x1="3.95" y1="6.06" x2="8.54" y2="14"></line>
              <line x1="10.88" y1="21.94" x2="15.46" y2="14"></line>
            </svg>
          </div>
          <span style={{ fontWeight: '700', fontSize: '1.2rem', color: 'var(--text-main)' }}>PathFinder</span>
        </div>
        
        <nav className="home-header-nav">
          <Link to="/home" className="active">Home</Link>
          <a href="#">Catalog</a>
          <a href="#">Test</a>
          <a href="#">Profile</a>
        </nav>
        
        <div className="home-header-actions">
          <Bell className="action-icon" size={20} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
            <UserCircle size={24} />
            <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>Profile</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Найдите свое призвание и постройте путь к успеху</h1>
          <p className="hero-desc">
            PathFinder — это интеллектуальная платформа для профориентации, которая поможет вам раскрыть свой потенциал, подобрать идеальную карьеру и составить план профессионального роста.
          </p>
          <div className="hero-actions">
            <Button variant="primary" style={{ backgroundColor: '#1e3a8a' }}>Начать тест</Button>
            <Button variant="outline" style={{ backgroundColor: 'white' }}>Узнать больше</Button>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="hero-image-bg">
            <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Professional working" />
          </div>
          <div className="hero-badge animate-fade-in delay-300">
            <div className="badge-icon">
              <Shield size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Рекомендация</div>
              <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>UX Designer</div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section">
        <h2 className="section-title">Как это работает</h2>
        <p className="section-subtitle">Три простых шага к вашей новой карьере</p>
        
        <div className="steps-grid">
          <div className="step-item animate-fade-in delay-100">
            <div className="step-icon">
              <CheckCircle size={28} />
            </div>
            <h3 className="step-title">Test</h3>
            <p className="step-desc">Пройдите комплексное тестирование ваших навыков, интересов и психологического профиля.</p>
          </div>
          <div className="step-item animate-fade-in delay-200">
            <div className="step-icon" style={{ background: '#f3e8ff', color: '#7e22ce' }}>
              <Target size={28} />
            </div>
            <h3 className="step-title">Analyze</h3>
            <p className="step-desc">Наши алгоритмы проанализируют результаты и сопоставят их с актуальными требованиями рынка.</p>
          </div>
          <div className="step-item animate-fade-in delay-300">
            <div className="step-icon" style={{ background: '#dcfce7', color: '#15803d' }}>
              <LineChart size={28} />
            </div>
            <h3 className="step-title">Grow</h3>
            <p className="step-desc">Получите персональный план обучения и список подходящих вакансий для старта.</p>
          </div>
        </div>
      </section>

      {/* Popular Professions */}
      <section className="section">
        <div className="professions-header">
          <div>
            <h2 className="section-title">Популярные профессии</h2>
            <p className="section-subtitle">Направления с самым высоким спросом в этом году</p>
          </div>
          <a href="#" className="prof-link">Все профессии &gt;</a>
        </div>
        
        <div className="prof-grid">
          <div className="prof-card large animate-fade-in delay-100">
            <div className="prof-card-bg-shape"></div>
            <span className="badge badge-blue">High Demand</span>
            <h3 className="prof-title">Data Scientist</h3>
            <p className="prof-desc">
              Анализ больших данных, машинное обучение и создание прогнозирующих моделей для бизнеса.
            </p>
            <div className="prof-tags">
              <span className="tag">Python</span>
              <span className="tag">AI</span>
            </div>
            <div className="prof-arrow">
              <ArrowRight size={20} />
            </div>
          </div>
          
          <div className="prof-col animate-fade-in delay-200">
            <div className="prof-card">
              <span className="badge badge-orange" style={{ alignSelf: 'flex-end', position: 'absolute', top: '2rem', right: '2rem' }}>Trending</span>
              <h3 className="prof-title" style={{ fontSize: '1.25rem' }}>UX Designer</h3>
              <p className="prof-desc" style={{ fontSize: '0.85rem' }}>
                Проектирование удобных и эстетичных интерфейсов, исследование пользовательского опыта.
              </p>
              <div className="prof-tags">
                <span className="tag">Figma</span>
                <span className="tag">Research</span>
              </div>
            </div>
            
            <div className="prof-card">
              <span className="badge badge-purple" style={{ alignSelf: 'flex-end', position: 'absolute', top: '2rem', right: '2rem' }}>Leadership</span>
              <h3 className="prof-title" style={{ fontSize: '1.25rem' }}>Product Manager</h3>
              <p className="prof-desc" style={{ fontSize: '0.85rem' }}>
                Управление жизненным циклом продукта, координация команд и стратегия развития.
              </p>
              <div className="prof-tags">
                <span className="tag">Agile</span>
                <span className="tag">Strategy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section">
        <h2 className="section-title">Отзывы</h2>
        <p className="section-subtitle">Истории успеха наших выпускников</p>
        
        <div className="reviews-grid">
          <div className="review-card animate-fade-in delay-100">
            <div className="stars">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="review-text">"Тест PathFinder открыл мне глаза на то, что мои навыки в аналитике идеально подходят для UX-исследований. Спустя 3 месяца я нашел свою первую работу!"</p>
            <div className="reviewer">
              <div className="reviewer-avatar reviewer-avatar-1">АО</div>
              <div className="reviewer-info">
                <h4>Антон О.</h4>
                <p>UX Researcher</p>
              </div>
            </div>
          </div>
          
          <div className="review-card animate-fade-in delay-200">
            <div className="stars">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="review-text">"Очень профессиональный подход. Система не просто выдает список профессий, а объясняет ПОЧЕМУ они подходят и какие навыки нужно дотянуть."</p>
            <div className="reviewer">
              <div className="reviewer-avatar reviewer-avatar-2">ЕК</div>
              <div className="reviewer-info">
                <h4>Елена К.</h4>
                <p>Product Manager</p>
              </div>
            </div>
          </div>
          
          <div className="review-card animate-fade-in delay-300">
            <div className="stars">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="review-text">"Лучший инструмент для смены карьеры во взрослом возрасте. Понятные шаги и четкая структура. Рекомендую всем, кто чувствует выгорание."</p>
            <div className="reviewer">
              <div className="reviewer-avatar reviewer-avatar-3">МП</div>
              <div className="reviewer-info">
                <h4>Михаил П.</h4>
                <p>Data Analyst</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section animate-fade-in">
        <h2 className="cta-title">Готовы изменить свою жизнь?</h2>
        <p className="cta-desc">Пройдите бесплатный 15-минутный тест и получите подробный отчет о ваших карьерных перспективах.</p>
        <Button style={{ backgroundColor: 'white', color: '#1e3a8a', padding: '1rem 2rem', fontWeight: '600' }}>Начать тест сейчас</Button>
      </section>
    </div>
  );
};

export default Home;
