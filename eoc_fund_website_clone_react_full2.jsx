// NEXT.JS + TAILWIND + FRAMER MOTION READY
// Установка:
// npm install framer-motion lucide-react
// TailwindCSS должен быть подключен

import { motion, useScroll, useTransform } from 'framer-motion';
import { useState } from 'react';
import {
  Leaf,
  Globe,
  Brain,
  Scale,
  Handshake,
  Building2,
  Menu,
} from 'lucide-react';

// DEPLOY READY FOR:
// - Vercel
// - Netlify
// - GitHub
// DOMAIN:
// eocfond.com
//
// INSTALL:
// npm install
// npm install framer-motion lucide-react
// npm run dev
// npm run build
//
// PUBLIC FILES:
// /public/logo_sait.jpg
//
// DEPLOY:
// 1. Upload to GitHub
// 2. Import project in Vercel
// 3. Connect eocfond.com
//
// EMAIL:
// info@eocfond.com
//
// PHONES:
// +34 614093265
// +371 27557544

export default function EOCFundWebsite() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0.3]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent('E.O.C Contact Request');
    const body = encodeURIComponent(
      `Имя: ${formData.name}
Email: ${formData.email}

Сообщение:
${formData.message}`
    );

    window.location.href = `mailto:info@eocfond.com?subject=${subject}&body=${body}`;
  };
  const directions = [
    {
      title: 'Семинары, тренинги и лекции',
      text: 'Повышение квалификации и просвещение в области охраны окружающей среды и развития гармоничной ноосферы на основе древних и современных знаний.',
      tag: 'Программа по всему ЕС',
      icon: '📚',
    },
    {
      title: 'Информация и публикации',
      text: 'Издание брошюр, газет, книг и цифровых материалов для широкого доступа — создание глобальной научной информационной сети и повышение экологической грамотности.',
      tag: 'Открытый доступ',
      icon: '📡',
    },
    {
      title: 'Центры гармоничного консалтинга',
      text: 'Практические рекомендации государственным и общественным организациям по поддержанию экологического баланса в регионах и участие в волонтёрских экологических мероприятиях.',
      tag: 'Государство и НКО',
      icon: '🏛️',
    },
    {
      title: 'Международное взаимодействие',
      text: 'Формирование глобальной сети через разнообразных международных участников — обеспечение обмена передовым опытом, наукой и информацией между культурами и правительствами.',
      tag: 'Многонациональный',
      icon: '🌐',
    },
    {
      title: 'Экотуризм и семейные сборы',
      text: 'Поддержка здорового образа жизни в гармонии с природой — через экотуризм, семейные лагерные сборы с детьми и создание экологических родовых поселений.',
      tag: 'Сообщество',
      icon: '🏕️',
    },
    {
      title: 'Экологичная промышленность',
      text: 'Сотрудничество с Австрийским институтом IHL — производство экологически чистых жизнеподдерживающих продуктов для здоровья человека и животных из сертифицированного природного сырья.',
      tag: 'Партнёрство с Австрией',
      icon: '🌾',
    },
  ];

  const projects = [
    'Научно-исследовательский центр Е.О.С.',
    'Семинары по экологической культуре в ЕС',
    'Представительства в странах',
    'Специализированные учебные центры',
    'Воздух · Вода · Лес · Чистая энергия',
    '«Оазис Добра и Радости» — Тенерифе',
  ];

  const partners = [
    'Институт здоровой жизни (IHL)',
    'Корпорация МКВ INVEST AG',
    'Международное общество Древней Культуры «SVAGA»',
    'Научный Центр Исследования Информации',
    'Центр развития Человека',
    'Golden Gates Edelmetalle AG',
  ];

  return (
    <div className="bg-[#F4F1E8] text-[#2D4F2B] min-h-screen font-serif scroll-smooth selection:bg-[#D8B146] selection:text-black">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1 }}
        className="fixed top-0 left-0 right-0 z-50 bg-[#F4F1E8]/80 backdrop-blur-2xl border-b border-[#d7d2c7]/50 shadow-lg shadow-black/5"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="lg:hidden w-12 h-12 rounded-xl bg-[#ece7db] flex items-center justify-center"
            >
              <Menu className="w-6 h-6" />
            </button>
            <img
              src="logo_sait.jpg"
              alt="E.O.C Logo"
              className="w-[90px] h-[90px] object-contain drop-shadow-lg"
            />
            <div>
              <h1 className="font-bold text-xl tracking-wide">E.O.C.</h1>
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#c5a74c] mt-1">E.O.C. Logo</p>
              <p className="text-sm text-[#6e7467]">Environmental Organization of Consulting</p>
            </div>
          </div>

          <nav className="hidden lg:flex gap-10 text-[15px] font-medium">
            <a href="#about" className="hover:text-[#b8962f] transition">О нас</a>
            <a href="#mission" className="hover:text-[#b8962f] transition">Миссия</a>
            <a href="#programs" className="hover:text-[#b8962f] transition">Программы</a>
            <a href="#projects" className="hover:text-[#b8962f] transition">Проекты</a>
            <a href="#countries" className="hover:text-[#b8962f] transition">Страны</a>
            <a href="#partners" className="hover:text-[#b8962f] transition">Партнёры</a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-[#ece7db] rounded-full p-1 text-xs">
              <span className="px-3 py-1">EN</span>
              <span className="px-3 py-1">ES</span>
              <span className="px-3 py-1 bg-[#2F5B2E] text-white rounded-full">RU</span>
              <span className="px-3 py-1">DE</span>
            </div>

            <button className="bg-[#D8B146] hover:bg-[#c59d31] transition text-[#2c2c2c] px-7 py-3 rounded-full font-semibold shadow-xl shadow-yellow-200/30">
              Присоединиться
            </button>
          </div>
        </div>
      {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-[#F4F1E8] border-b border-[#d7d2c7] shadow-2xl"
          >
            <div className="flex flex-col p-6 gap-5 text-lg font-medium">
              <a href="#about">О нас</a>
              <a href="#mission">Миссия</a>
              <a href="#programs">Программы</a>
              <a href="#projects">Проекты</a>
              <a href="#countries">Страны</a>
              <a href="#partners">Партнёры</a>
              <a href="#contact">Contact Us</a>
            </div>
          </motion.div>
        )}
      </motion.header>

      {/* Hero */}
      <section className="relative overflow-hidden min-h-screen flex items-center justify-center px-6 pt-32 bg-black">
        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="absolute inset-0 bg-gradient-to-br from-[#123B17] via-[#1B5A35] to-[#0F5F7A]"
        />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_40%)]" />

        <motion.div
          animate={{ opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className="relative z-10 text-center max-w-5xl text-white"
        >
          <div className="inline-flex items-center gap-2 border border-[#d8b146]/50 rounded-full px-8 py-3 text-[#d8b146] tracking-[0.25em] uppercase text-sm mb-10 bg-white/5 backdrop-blur-sm">
            ● Некоммерческий международный фонд
          </div>

          <h2 className="text-5xl md:text-7xl leading-tight font-light mb-8">
            Восстановление <span className="italic opacity-80">Гармонии</span>
            <br />
            Земли и Человечества
          </h2>

          <p className="uppercase tracking-[0.25em] text-[#d8d8d8] text-sm mb-8">
            Е.О.С. — Фонд Экологических Социальных Проектов
          </p>

          <p className="max-w-3xl mx-auto text-xl leading-10 text-[#e8e8e8]/90 italic">
            Содействие сохранению окружающей среды, экологии ноосферы и гармоничному устойчивому развитию — создание чистой и осознанной жизни на Земле для всех живых существ.
          </p>

          <div className="flex flex-wrap justify-center gap-10 mt-16 text-[#d5d5d5] text-lg">
            <span>Основан 20 октября 2010 года</span>
            <span>Зальцбург, Австрия</span>
            <span>Активен в 9+ странах</span>
          </div>

          <div className="flex flex-wrap justify-center gap-6 mt-14">
            <button className="bg-[#D8B146] hover:bg-[#c59d31] hover:scale-105 transition duration-300 text-[#2c2c2c] px-12 py-5 rounded-full font-semibold text-lg shadow-2xl shadow-yellow-300/30">
              Наши проекты
            </button>

            <button className="border border-white/40 hover:bg-white/10 hover:scale-105 transition duration-300 px-12 py-5 rounded-full text-lg backdrop-blur-sm">
              Сотрудничество
            </button>
          </div>
        </motion.div>
      </section>

      {/* About */}
      <section id="about" className="max-w-7xl mx-auto px-8 py-32 grid lg:grid-cols-2 gap-20 items-start">
        <div>
          <p className="uppercase tracking-[0.3em] text-sm text-[#5e8a49] mb-6 font-bold">О фонде</p>
          <h3 className="text-5xl leading-tight mb-10">
            Глобальная сила
            <br />
            ради экологической
            <br />
            гармонии
          </h3>

          <div className="space-y-8 text-[#6b6b6b] leading-10 text-xl">
            <p>
              Фонд E.O.C. — некоммерческая международная организация, созданная для реализации социальных экологических проектов по всему миру, основанная на принципе совместного гармоничного развития человечества и природы.
            </p>

            <p>
              С 2010 года мы содействуем сохранению окружающей среды, реализации Киотского протокола и конвенций ООН, а также формированию глобальной научной сети для обмена знаниями и экологических действий.
            </p>
          </div>

          <div className="mt-12 border-l-4 border-[#D8B146] bg-white/50 p-8 rounded-r-3xl shadow-sm">
            <p className="italic text-[#6e7467] text-xl leading-9">
              «Человеческий разум и организованная деятельность должны преобразовать нашу Землю через осознанное и гармоничное развитие.»
            </p>
            <p className="mt-5 text-[#8b8b8b]">— Миссия Фонда E.O.C.</p>
          </div>
        </div>

        <div className="bg-white rounded-[40px] p-10 shadow-xl border border-[#ece7db] space-y-8">
          <h4 className="uppercase tracking-[0.25em] text-sm font-bold text-[#5e8a49]">
            Ключевые принципы
          </h4>

          {[
            ['🌱', 'Охрана окружающей среды'],
            ['🔬', 'Научная сеть'],
            ['🤝', 'Многосекторное партнёрство'],
            ['🌍', 'Глобальный охват'],
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-5 border-t border-[#ece7db] pt-6"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2F7B2E] to-[#67a54d] text-white flex items-center justify-center text-2xl shadow-lg">
                {item[0]}
              </div>
              <div>
                <h5 className="font-semibold text-xl mb-2">{item[1]}</h5>
                <p className="text-[#7b7b7b] leading-8">
                  Международные инициативы и совместная работа для устойчивого развития.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Noosphere */}
      <section
        id="mission"
        className="relative overflow-hidden py-32 bg-gradient-to-br from-[#16491C] via-[#165330] to-[#0E5977] text-white"
      >
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-[#9cd67b] mb-6 font-bold">
              Концепция ноосферы
            </p>

            <h3 className="text-6xl leading-tight mb-10">
              Разум Человека
              <br />
              встречает Природу
            </h3>

            <p className="text-[#d3d9d8] text-xl leading-10 mb-12">
              Ноосфера — это сфера взаимодействия общества и природы, в которой разумная человеческая деятельность становится определяющим фактором развития. Не разрушение. Гармония.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                ['🌿', 'Природа как Дом'],
                ['🧠', 'Осознанный прогресс'],
                ['⚖️', 'Устойчивый баланс'],
                ['🌐', 'Глобальное сознание'],
              ].map((card, index) => (
                <div
                  key={index}
                  className="bg-white/10 border border-white/10 backdrop-blur-xl rounded-3xl p-8"
                >
                  <div className="text-3xl mb-4">{card[0]}</div>
                  <h4 className="text-2xl mb-4 font-semibold">{card[1]}</h4>
                  <p className="text-[#cfd8d5] leading-8">
                    Гармоничное развитие общества и природы на основе знаний и осознанности.
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative w-[450px] h-[450px] rounded-full border border-white/10 flex items-center justify-center">
              <div className="absolute w-[320px] h-[320px] rounded-full border border-white/10" />
              <div className="absolute w-[190px] h-[190px] rounded-full border border-[#d8b146] flex items-center justify-center text-center">
                <div>
                  <div className="text-[#d8b146] tracking-[0.2em] uppercase text-sm mb-2">
                    Ноосфера
                  </div>
                  <div className="text-[#cfd8d5]">Гармония</div>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            id="contact-form"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[40px] p-10 md:p-16 text-left"
          >
            <h4 className="text-4xl font-light mb-10 text-center">
              Contact Us
            </h4>

            <div className="grid md:grid-cols-3 gap-6 mb-12 text-center">
              <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
                <div className="text-[#d8b146] uppercase tracking-[0.2em] text-sm mb-3">
                  Email
                </div>
                <a href="mailto:info@eocfond.com" className="text-white text-lg hover:text-[#d8b146] transition">
                  info@eocfond.com
                </a>
              </div>

              <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
                <div className="text-[#d8b146] uppercase tracking-[0.2em] text-sm mb-3">
                  Spain
                </div>
                <a href="tel:+34614093265" className="text-white text-lg hover:text-[#d8b146] transition">
                  +34 614093265
                </a>
              </div>

              <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
                <div className="text-[#d8b146] uppercase tracking-[0.2em] text-sm mb-3">
                  Latvia
                </div>
                <a href="tel:+37127557544" className="text-white text-lg hover:text-[#d8b146] transition">
                  +371 27557544
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Ваше имя"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-white/10 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder:text-white/50 outline-none focus:border-[#d8b146]"
                />

                <input
                  type="email"
                  placeholder="Ваш Email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-white/10 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder:text-white/50 outline-none focus:border-[#d8b146]"
                />
              </div>

              <textarea
                rows="6"
                placeholder="Ваше сообщение"
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-white/10 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder:text-white/50 outline-none focus:border-[#d8b146]"
              />

              <button
                type="submit"
                className="w-full bg-[#D8B146] hover:bg-[#c59d31] transition text-[#2c2c2c] py-5 rounded-2xl font-semibold text-lg shadow-2xl shadow-yellow-300/20"
              >
                Отправить сообщение
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Programs */}
      <section id="programs" className="max-w-7xl mx-auto px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-10 items-end mb-20">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-[#5e8a49] mb-6 font-bold">
              Ключевые направления
            </p>
            <h3 className="text-6xl">Что мы делаем</h3>
          </div>

          <p className="text-[#777] text-xl leading-10">
            Six pillars guide our global mission — from education and scientific research to consulting, healthy living, and clean production.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {directions.map((item, index) => (
            <div
              key={index}
              className="bg-white/90 backdrop-blur-xl rounded-[30px] overflow-hidden border border-[#ebe6db] shadow-sm hover:-translate-y-4 hover:shadow-2xl hover:shadow-[#2f5b2e]/10 transition duration-500"
            >
              <div className="h-1 bg-gradient-to-r from-[#2F7B2E] to-[#4DA7D8]" />

              <div className="p-10">
                <p className="uppercase tracking-[0.2em] text-xs text-[#7ea46c] font-bold mb-6">
                  0{index + 1} — направление
                </p>

                <div className="text-4xl mb-6">{item.icon}</div>

                <h4 className="text-3xl mb-6">{item.title}</h4>

                <p className="text-[#737373] leading-9 text-lg">{item.text}</p>
              </div>

              <div className="px-10 py-5 bg-[#f8f5ef] text-[#6d9d54] font-semibold text-sm">
                {item.tag}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="bg-[#F8F6EF] py-32">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-12 mb-24">
            <div>
              <p className="uppercase tracking-[0.3em] text-sm text-[#5e8a49] mb-6 font-bold">
                Проекты 2025–2029
              </p>
              <h3 className="text-6xl leading-tight">Наш план перемен</h3>
            </div>

            <p className="text-[#777] text-xl leading-10">
              Пятилетняя программа, охватывающая исследования, образование,
              восстановление окружающей среды и гуманитарную поддержку.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-[#8cb772] hidden lg:block" />

            <div className="grid lg:grid-cols-2 gap-x-20 gap-y-20">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className={`relative ${index % 2 === 0 ? 'lg:text-right' : ''}`}
                >
                  <div className="absolute hidden lg:block top-4 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full border-4 border-[#8cb772] bg-[#F8F6EF]" />

                  <p className="uppercase tracking-[0.25em] text-xs text-[#d0a63a] font-bold mb-4">
                    Проект 0{index + 1}
                  </p>

                  <h4 className="text-3xl mb-6 text-[#466344]">{project}</h4>

                  <p className="text-[#737373] leading-9 text-lg">
                    Реализация масштабных инициатив, направленных на экологическую гармонию и устойчивое развитие.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Countries */}
      <section id="countries" className="max-w-7xl mx-auto px-8 py-32 grid lg:grid-cols-2 gap-20 items-start">
        <div>
          <p className="uppercase tracking-[0.3em] text-sm text-[#5e8a49] mb-6 font-bold">
            Где мы работаем
          </p>

          <h3 className="text-6xl leading-tight mb-16">
            Активны по всей
            <br />
            Европе и Миру
          </h3>

          <div className="space-y-10">
            {[
              ['Штаб-квартира', ['Austria — Salzburg']],
              ['Балтийский регион', ['Latvia', 'Lithuania', 'Estonia']],
              ['Северный регион', ['Sweden', 'Norway']],
              ['Южная Европа', ['Spain', 'Tenerife', 'Italy', 'Portugal']],
            ].map((group, index) => (
              <div key={index}>
                <h4 className="uppercase tracking-[0.25em] text-xs text-[#6d9d54] font-bold mb-5">
                  {group[0]}
                </h4>

                <div className="flex flex-wrap gap-4">
                  {group[1].map((country, i) => (
                    <span
                      key={i}
                      className={`px-6 py-3 rounded-full shadow-sm border ${
                        index === 0
                          ? 'bg-[#2F5B2E] text-white border-[#2F5B2E]'
                          : 'bg-white border-[#ece7db]'
                      }`}
                    >
                      {country}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-xl rounded-[35px] p-12 shadow-2xl border border-[#ebe6db] hover:shadow-[#2f5b2e]/10 transition duration-500">
          <div className="inline-block px-4 py-2 rounded-xl bg-[#eef4fb] text-[#6a8dab] uppercase tracking-[0.2em] text-xs font-bold mb-8">
            Ключевой партнёр
          </div>

          <h4 className="text-4xl mb-8 text-[#466344]">
            Институт здоровой жизни, Австрия
          </h4>

          <p className="text-[#777] leading-10 text-xl">
            ZVR: 1465077511 — Производство экологически чистых жизнеподдерживающих продуктов для здоровья человека и животных из сертифицированного природного сырья.
          </p>
        </div>
      </section>

      {/* Partners */}
      <section id="partners" className="bg-[#F8F6EF] py-32">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-20 max-w-4xl">
            <p className="uppercase tracking-[0.3em] text-sm text-[#5e8a49] mb-6 font-bold">
              Стратегические партнёры
            </p>

            <h3 className="text-6xl mb-10">Наши ключевые партнёры</h3>

            <p className="text-[#777] text-xl leading-10">
              E.O.C. сотрудничает с ведущими научными, культурными и коммерческими организациями Европы.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="bg-white/90 backdrop-blur-xl rounded-[30px] p-10 border border-[#ebe6db] shadow-sm hover:-translate-y-3 hover:shadow-2xl hover:shadow-[#2f5b2e]/10 transition duration-500"
              >
                <div className="h-1 w-full rounded-full bg-gradient-to-r from-[#7ab15d] to-[#d8b146] mb-8" />

                <div className="text-4xl mb-6">🌿</div>

                <div className="inline-block px-4 py-2 rounded-lg bg-[#edf5ea] text-[#6d9d54] uppercase tracking-[0.2em] text-xs font-bold mb-6">
                  Активный партнёр
                </div>

                <h4 className="text-3xl leading-tight mb-6">{partner}</h4>

                <p className="text-[#777] leading-9 text-lg">
                  Совместные экологические инициативы, образовательные программы и международное развитие.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="relative overflow-hidden py-32 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[#16491C] via-[#165330] to-[#0E5977]" />

        <div className="relative z-10 max-w-7xl mx-auto px-8 text-center">
          <p className="uppercase tracking-[0.3em] text-sm text-[#9cd67b] mb-6 font-bold">
            Присоединиться
          </p>

          <h3 className="text-6xl leading-tight mb-10">
            Станьте частью нашей миссии
          </h3>

          <p className="max-w-4xl mx-auto text-[#d2d8d6] text-xl leading-10 mb-20">
            Мы приглашаем к сотрудничеству частных лиц, организации и инвесторов
            для построения более чистого и гармоничного мира.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              ['🏛️', 'Инвестировать'],
              ['🤝', 'Организации-партнёры'],
              ['🙋', 'Волонтёрство'],
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[35px] p-10 text-left hover:bg-white/15 hover:-translate-y-3 transition duration-500 shadow-2xl shadow-black/10"
              >
                <div className="text-5xl mb-8">{item[0]}</div>
                <h4 className="text-3xl mb-6">{item[1]}</h4>
                <p className="text-[#d0d7d5] leading-9 text-lg">
                  Присоединяйтесь к нашим международным экологическим инициативам.
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-6 mb-20">
            <a
              href="#contact-form"
              className="bg-[#D8B146] hover:bg-[#c59d31] transition text-[#2c2c2c] px-12 py-5 rounded-full font-semibold text-lg shadow-2xl shadow-yellow-300/30"
            >
              Связаться с Фондом
            </a>

            <button className="border border-white/30 hover:bg-white/10 transition px-12 py-5 rounded-full text-lg">
              Узнать больше
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative overflow-hidden bg-gradient-to-r from-[#102E12] to-[#0E3A4E] text-white py-20">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 xl:grid-cols-4 gap-16">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <img
                src="logo_sait.jpg"
                alt="E.O.C Logo"
                className="w-[70px] h-[70px] object-contain drop-shadow-lg"
              />

              <div>
                <h4 className="text-2xl font-bold">E.O.C. Fund</h4>
              </div>
            </div>

            <p className="text-[#c5cecb] leading-9 mb-8">
              Фонд экологических социальных проектов — содействие гармонии между человечеством и природой с 2010 года.
            </p>

            <p className="text-[#d8b146] uppercase tracking-[0.2em] text-sm font-bold mb-3">
              Штаб-квартира
            </p>

            <p className="text-[#c5cecb]">
              Зальцбург, Австрия · Основан: 20 октября 2010 г.
            </p>
          </div>

          <div>
            <h5 className="uppercase tracking-[0.2em] text-sm text-[#9cd67b] mb-8 font-bold">
              Организация
            </h5>

            <ul className="space-y-5 text-[#c5cecb]">
              <li>About E.O.C.</li>
              <li>Миссия</li>
              <li>Программы</li>
              <li>Проекты</li>
            </ul>
          </div>

          <div>
            <h5 className="uppercase tracking-[0.2em] text-sm text-[#9cd67b] mb-8 font-bold">
              Страны
            </h5>

            <ul className="space-y-5 text-[#c5cecb]">
              <li>Austria</li>
              <li>Latvia & Baltic</li>
              <li>Scandinavia</li>
              <li>Southern Europe</li>
            </ul>
          </div>

          <div>
            <h5 className="uppercase tracking-[0.2em] text-sm text-[#9cd67b] mb-8 font-bold">
              Сотрудничество
            </h5>

            <ul className="space-y-5 text-[#c5cecb]">
              <li>Invest in Projects</li>
              <li>Partner With Us</li>
              <li>Volunteer</li>
              <li>Contact Us</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-8 border-t border-white/10 mt-20 pt-10 flex flex-col md:flex-row justify-between gap-6 text-[#9aa6a3]">
          <p>© 2025 E.O.C. Фонд экологических социальных проектов.</p>

          <div className="flex gap-8">
            <span>Privacy Policy</span>
            <span>Imprint</span>
            <span>Sitemap</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
