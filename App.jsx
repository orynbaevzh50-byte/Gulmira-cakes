import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CakeSlice,
  Sparkles,
  ShieldCheck,
  Truck,
  Palette,
  HeartHandshake,
  Star,
  Check,
  ChevronDown,
  Menu,
  X,
  Github,
  Twitter,
  Linkedin,
  Instagram,
  Wand2,
  CalendarClock,
  Send,
} from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'Премиум декор',
    description:
      'Ручная работа с модным эстетичным оформлением — от минимализма до роскошных праздничных концепций.',
  },
  {
    icon: ShieldCheck,
    title: '100% натурально',
    description:
      'Только свежие ингредиенты, натуральные красители и строгий контроль качества на каждом этапе.',
  },
  {
    icon: Truck,
    title: 'Точная доставка',
    description:
      'Привозим в идеальном состоянии точно ко времени торжества по всему городу и области.',
  },
  {
    icon: Palette,
    title: 'Дизайн под вас',
    description:
      'Создаём десерты в вашем стиле: moodboard, цветовая палитра, детализация и индивидуальная упаковка.',
  },
  {
    icon: HeartHandshake,
    title: 'Сервис 5★',
    description:
      'Личный кондитер-менеджер сопровождает заказ от идеи до вручения, без стресса и форс-мажоров.',
  },
  {
    icon: CakeSlice,
    title: 'Вкус, который помнят',
    description:
      'Фирменные начинки и текстуры, которые становятся главным впечатлением любого праздника.',
  },
];

const steps = [
  {
    icon: Wand2,
    title: 'Обсуждение идеи',
    text: 'Вы делитесь событием, стилем и пожеланиями — мы превращаем это в сладкую концепцию.',
  },
  {
    icon: CalendarClock,
    title: 'Производство',
    text: 'Согласовываем макет, выпекаем, декорируем и проводим финальную проверку качества.',
  },
  {
    icon: Send,
    title: 'Доставка и wow-эффект',
    text: 'Доставляем точно в срок, красиво презентуем и дарим гостям вкусный вау-момент.',
  },
];

const testimonials = [
  {
    name: 'Алина К.',
    role: 'Event Manager',
    quote:
      'Торт от Gulmira cakes стал центром внимания на мероприятии. Все спрашивали, где мы нашли такую красоту.',
  },
  {
    name: 'Руслан М.',
    role: 'CEO, Bright Agency',
    quote:
      'Стабильное качество, точная доставка и потрясающий вкус. Это уже наш go-to партнер для корпоративных событий.',
  },
  {
    name: 'Динара С.',
    role: 'Bride',
    quote:
      'Свадебный торт выглядел как из Pinterest, а вкус превзошел ожидания. Настоящее искусство!',
  },
];

const pricing = {
  monthly: [
    {
      name: 'Базовый',
      price: '24K ₸',
      description: 'Для камерных праздников',
      features: ['До 2 кг торта', '1 дизайн-концепт', '2 вкуса на выбор', 'Стандартная упаковка'],
      popular: false,
    },
    {
      name: 'Про',
      price: '49K ₸',
      description: 'Оптимально для больших событий',
      features: [
        'До 5 кг торта',
        'Премиум декор',
        'До 4 вкусов',
        'Приоритетное производство',
        'Персональный менеджер',
      ],
      popular: true,
    },
    {
      name: 'Энтерпрайз',
      price: '89K ₸',
      description: 'Для брендов и масштабных ивентов',
      features: [
        'От 7 кг и выше',
        'Полностью кастомный дизайн',
        'Брендирование и кейтеринг-десерты',
        'Ночная доставка',
        'VIP сопровождение',
      ],
      popular: false,
    },
  ],
  yearly: [
    {
      name: 'Базовый',
      price: '245K ₸',
      description: 'Экономия 15% при 12 заказах',
      features: ['12 заказов/год', 'Базовый дизайн', 'Сезонные вкусы', 'Подарочная открытка'],
      popular: false,
    },
    {
      name: 'Про',
      price: '499K ₸',
      description: 'Экономия 20% + приоритет',
      features: [
        '12 заказов/год',
        'Премиум декор',
        'Индивидуальные вкусы',
        'Приоритетная линия',
        'Экспресс поддержка',
      ],
      popular: true,
    },
    {
      name: 'Энтерпрайз',
      price: '899K ₸',
      description: 'Экономия 25% для бизнеса',
      features: [
        'Индивидуальный график',
        'Event-пакеты',
        'Выездной десерт-бар',
        'Бренд-контент поддержка',
        'Личный менеджер 24/7',
      ],
      popular: false,
    },
  ],
};

const faqs = [
  {
    q: 'За сколько дней нужно оформлять заказ?',
    a: 'Рекомендуем от 3 до 7 дней. Для сложных свадебных или брендовых заказов — за 2-3 недели.',
  },
  {
    q: 'Можно ли полностью кастомный дизайн?',
    a: 'Да, мы делаем торты по референсам, фирменному стилю и персональным пожеланиям.',
  },
  {
    q: 'Есть ли безлактозные или low-sugar варианты?',
    a: 'Да, доступны специальные рецептуры с индивидуальным подбором ингредиентов.',
  },
  {
    q: 'Как работает доставка?',
    a: 'Наш курьер доставляет в термобоксе, чтобы сохранить идеальный внешний вид и температуру.',
  },
  {
    q: 'Можно ли заказать дегустационный сет?',
    a: 'Конечно. Мы подготовим мини-набор популярных начинок перед крупным заказом.',
  },
  {
    q: 'Что если нужно срочно “на сегодня”?',
    a: 'Есть limited-линейка экспресс-десертов. Уточняйте наличие у менеджера в день обращения.',
  },
];

const statsMeta = [
  { label: 'Счастливых клиентов', value: 12, suffix: 'K+' },
  { label: 'Рейтинг сервиса', value: 98, suffix: '%' },
  { label: 'Тортов в месяц', value: 1.8, suffix: 'K' },
  { label: 'Постоянных партнёров', value: 350, suffix: '+' },
];

const navLinks = [
  { label: 'Преимущества', href: '#features' },
  { label: 'Этапы', href: '#how' },
  { label: 'Отзывы', href: '#testimonials' },
  { label: 'Цены', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [billingMode, setBillingMode] = useState('monthly');
  const [openFaq, setOpenFaq] = useState(0);
  const [statsStarted, setStatsStarted] = useState(false);
  const [counts, setCounts] = useState(statsMeta.map(() => 0));

  const statsRef = useRef(null);
  const revealRef = useRef([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealRef.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!statsStarted) return;

    const duration = 2000;
    const stepsCount = 60;
    const intervalMs = duration / stepsCount;

    const timer = setInterval(() => {
      setCounts((prev) => {
        const next = prev.map((val, i) => {
          const target = statsMeta[i].value;
          const increment = target / stepsCount;
          const updated = val + increment;
          return updated >= target ? target : updated;
        });

        const done = next.every((val, i) => val >= statsMeta[i].value);
        if (done) clearInterval(timer);
        return next;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [statsStarted]);

  const plans = useMemo(() => pricing[billingMode], [billingMode]);

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#08080f] text-white selection:bg-fuchsia-500/40" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <style>{`
        :root {
          --bg-primary: #08080f;
          --accent-from: #ff4ecd;
          --accent-to: #8a5cff;
          --card-bg: rgba(255,255,255,0.06);
          --border: rgba(255,255,255,0.14);
        }
        html { scroll-behavior: smooth; }
        .fade-in-up { animation: fadeInUp .9s ease forwards; opacity: 0; }
        .fade-in-up.delay-1 { animation-delay: .12s; }
        .fade-in-up.delay-2 { animation-delay: .24s; }
        .fade-in-up.delay-3 { animation-delay: .36s; }
        .reveal { opacity: 0; transform: translateY(38px); transition: opacity .8s ease, transform .8s ease; }
        .reveal.revealed { opacity: 1; transform: translateY(0); }
        .blob { animation: floatBlob 8s ease-in-out infinite; }
        .blob.b2 { animation-delay: 1.2s; animation-duration: 10s; }
        .blob.b3 { animation-delay: .6s; animation-duration: 12s; }
        .glow-hover:hover { transform: scale(1.05); box-shadow: 0 0 28px rgba(255, 78, 205, .45); }
        .card-hover:hover { transform: scale(1.03) translateY(-4px); border-color: rgba(255, 92, 222, .65); box-shadow: 0 16px 40px rgba(162, 92, 255, .2); }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(36px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatBlob {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-22px) scale(1.04); }
        }
      `}</style>

      <header className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-[#090914]/70 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
          <button onClick={() => scrollTo('#hero')} className="flex items-center gap-2">
            <CakeSlice className="h-7 w-7 text-fuchsia-400" />
            <span className="text-lg font-bold">Gulmira cakes</span>
          </button>

          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((item) => (
              <button key={item.href} onClick={() => scrollTo(item.href)} className="text-sm text-white/80 transition hover:text-white">
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden lg:block">
            <button onClick={() => scrollTo('#cta')} className="glow-hover min-h-[44px] rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-500 px-5 py-2.5 text-sm font-semibold transition duration-300">
              Заказать торт
            </button>
          </div>

          <button className="min-h-[44px] min-w-[44px] rounded-lg border border-white/15 p-2 lg:hidden" onClick={() => setMenuOpen((s) => !s)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        <div className={`overflow-hidden border-t border-white/10 bg-[#0d0d18]/95 transition-all duration-300 lg:hidden ${menuOpen ? 'max-h-80' : 'max-h-0'}`}>
          <div className="flex flex-col gap-2 px-4 py-4">
            {navLinks.map((item) => (
              <button key={item.href} onClick={() => scrollTo(item.href)} className="min-h-[44px] rounded-lg px-3 text-left text-white/85 hover:bg-white/5">
                {item.label}
              </button>
            ))}
            <button onClick={() => scrollTo('#cta')} className="mt-1 min-h-[44px] rounded-lg bg-gradient-to-r from-fuchsia-500 to-violet-500 px-3 text-sm font-semibold">
              Заказать торт
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="hero" className="relative overflow-hidden px-4 pb-20 pt-32 md:px-8 md:pt-36">
          <div className="blob absolute left-[8%] top-28 h-44 w-44 rounded-full bg-fuchsia-500/30 blur-3xl" />
          <div className="blob b2 absolute right-[10%] top-14 h-52 w-52 rounded-full bg-violet-500/30 blur-3xl" />
          <div className="blob b3 absolute bottom-6 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-pink-500/20 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,78,205,0.2),transparent_40%)]" />

          <div className="relative mx-auto max-w-6xl text-center">
            <p className="fade-in-up inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.24em] text-fuchsia-200">Designer pastry studio</p>
            <h1 className="fade-in-up delay-1 mx-auto mt-6 max-w-5xl text-4xl font-black leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Торты, которые выглядят
              <span className="bg-gradient-to-r from-fuchsia-400 via-pink-300 to-violet-400 bg-clip-text text-transparent"> как искусство </span>
              и запоминаются вкусом
            </h1>
            <p className="fade-in-up delay-2 mx-auto mt-6 max-w-2xl text-sm text-white/75 sm:text-base md:text-lg">
              Gulmira cakes создаёт премиальные десерты для свадеб, дней рождения и бренд-событий — с безупречным дизайном, натуральным составом и wow-подачей.
            </p>
            <div className="fade-in-up delay-3 mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button onClick={() => scrollTo('#pricing')} className="glow-hover min-h-[44px] w-full rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-500 px-6 py-3 text-sm font-semibold transition sm:w-auto">
                Выбрать пакет
              </button>
              <button onClick={() => scrollTo('#testimonials')} className="glow-hover min-h-[44px] w-full rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold transition sm:w-auto">
                Смотреть отзывы
              </button>
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
          <div ref={(el) => (revealRef.current[0] = el)} className="reveal mb-10 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Почему выбирают Gulmira cakes</h2>
            <p className="mx-auto mt-3 max-w-2xl text-white/70">Премиальный сервис, который сочетает эстетику Dribbble-уровня и идеальную технологию приготовления.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {features.map((item, idx) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  ref={(el) => (revealRef.current[idx + 1] = el)}
                  className="reveal card-hover rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl transition duration-300"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                >
                  <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-fuchsia-500/30 to-violet-500/30 p-3">
                    <Icon className="h-6 w-6 text-fuchsia-200" />
                  </div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/72">{item.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section ref={statsRef} className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
          <div className="mb-8 h-px w-full bg-gradient-to-r from-transparent via-fuchsia-400/70 to-transparent" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statsMeta.map((item, idx) => (
              <div key={item.label} className="rounded-2xl border border-white/15 bg-white/5 p-6 text-center backdrop-blur-xl">
                <div className="text-3xl font-black md:text-4xl">
                  {item.value % 1 === 0 ? Math.floor(counts[idx]) : counts[idx].toFixed(1)}
                  {item.suffix}
                </div>
                <p className="mt-2 text-sm text-white/70">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how" className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
          <div ref={(el) => (revealRef.current[8] = el)} className="reveal mb-10 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Как это работает</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={step.title} ref={(el) => (revealRef.current[9 + idx] = el)} className="reveal relative rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl">
                  <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 text-sm font-bold">{idx + 1}</span>
                  <div className="mb-3 flex items-center gap-2">
                    <Icon className="h-5 w-5 text-fuchsia-300" />
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                  </div>
                  <p className="text-sm text-white/72">{step.text}</p>
                  {idx < 2 && <span className="absolute -right-3 top-1/2 hidden h-px w-6 bg-gradient-to-r from-fuchsia-400 to-violet-400 lg:block" />}
                </div>
              );
            })}
          </div>
        </section>

        <section id="testimonials" className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
          <div ref={(el) => (revealRef.current[12] = el)} className="reveal mb-10 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Отзывы клиентов</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((item, idx) => (
              <article key={item.name} ref={(el) => (revealRef.current[13 + idx] = el)} className="reveal card-hover rounded-2xl border border-white/15 bg-white/5 p-6 transition duration-300 backdrop-blur-xl">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-violet-500 font-semibold">
                    {item.name
                      .split(' ')
                      .map((x) => x[0])
                      .join('')}
                  </div>
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-xs text-white/65">{item.role}</p>
                  </div>
                </div>
                <div className="mb-4 flex gap-1 text-amber-300">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-white/78">“{item.quote}”</p>
              </article>
            ))}
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
          <div ref={(el) => (revealRef.current[16] = el)} className="reveal mb-10 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Тарифы</h2>
            <div className="mx-auto mt-5 inline-flex rounded-full border border-white/15 bg-white/5 p-1">
              <button className={`min-h-[44px] rounded-full px-4 text-sm ${billingMode === 'monthly' ? 'bg-gradient-to-r from-fuchsia-500 to-violet-500' : 'text-white/75'}`} onClick={() => setBillingMode('monthly')}>
                Месяц
              </button>
              <button className={`min-h-[44px] rounded-full px-4 text-sm ${billingMode === 'yearly' ? 'bg-gradient-to-r from-fuchsia-500 to-violet-500' : 'text-white/75'}`} onClick={() => setBillingMode('yearly')}>
                Год <span className="ml-1 text-xs text-emerald-300">-20%</span>
              </button>
            </div>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {plans.map((plan, idx) => (
              <article
                key={plan.name}
                ref={(el) => (revealRef.current[17 + idx] = el)}
                className={`reveal card-hover relative rounded-2xl border p-6 backdrop-blur-xl transition duration-300 ${plan.popular ? 'scale-[1.02] border-fuchsia-400/60 bg-gradient-to-b from-fuchsia-500/15 to-violet-500/10' : 'border-white/15 bg-white/5'}`}
              >
                {plan.popular && <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-3 py-1 text-xs font-semibold">Популярный</span>}
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="mt-1 text-sm text-white/70">{plan.description}</p>
                <div className="mt-4 text-4xl font-black">{plan.price}</div>
                <ul className="mt-5 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-white/80">
                      <Check className="mt-0.5 h-4 w-4 text-emerald-300" /> {f}
                    </li>
                  ))}
                </ul>
                <button className="glow-hover mt-6 min-h-[44px] w-full rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-500 px-4 py-2.5 text-sm font-semibold transition">Выбрать</button>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
          <div ref={(el) => (revealRef.current[20] = el)} className="reveal mb-10 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">FAQ</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} ref={(el) => (revealRef.current[21 + idx] = el)} className="reveal rounded-xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur-xl">
                  <button onClick={() => setOpenFaq(isOpen ? -1 : idx)} className="flex min-h-[44px] w-full items-center justify-between gap-3 text-left">
                    <span className="font-medium">{item.q}</span>
                    <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <div className="overflow-hidden transition-all duration-300" style={{ maxHeight: isOpen ? '150px' : '0px', opacity: isOpen ? 1 : 0 }}>
                    <p className="pb-2 pt-1 text-sm text-white/72">{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="cta" className="mx-auto max-w-7xl px-4 pb-16 md:px-8 md:pb-24">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-fuchsia-600 to-violet-600 p-8 md:p-12">
            <div className="absolute -left-8 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full bg-white/20 blur-2xl" />
            <div className="absolute -right-8 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full bg-pink-200/20 blur-2xl" />
            <div className="relative grid items-center gap-5 lg:grid-cols-2">
              <div>
                <h2 className="text-3xl font-black md:text-4xl">Готовы удивить гостей десертом мечты?</h2>
                <p className="mt-3 text-white/90">Оставьте email — пришлём каталог трендовых дизайнов и персональное предложение за 15 минут.</p>
              </div>
              <form className="flex flex-col gap-3 sm:flex-row">
                <input type="email" placeholder="Ваш email" className="min-h-[44px] w-full rounded-xl border border-white/30 bg-white/15 px-4 text-white placeholder:text-white/70 outline-none backdrop-blur" />
                <button type="button" className="glow-hover min-h-[44px] rounded-xl bg-[#0b0b16] px-6 font-semibold text-white transition">
                  Подписаться
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#07070d] px-4 pb-8 pt-10 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <CakeSlice className="h-6 w-6 text-fuchsia-400" />
              <span className="text-lg font-bold">Gulmira cakes</span>
            </div>
            <p className="mt-3 max-w-md text-sm text-white/70">Студия авторских тортов и десертов премиум-класса. Создаём сладкие впечатления, которые хочется пережить снова.</p>
            <div className="mt-4 flex gap-3 text-white/80">
              {[Github, Twitter, Linkedin, Instagram].map((Icon, idx) => (
                <a key={idx} href="#" className="rounded-lg border border-white/15 bg-white/5 p-2 transition hover:border-fuchsia-300/70 hover:text-fuchsia-200">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: 'Продукт', links: ['Торты', 'Десерты', 'Подарочные боксы', 'Дегустация'] },
            { title: 'Компания', links: ['О нас', 'Портфолио', 'Блог', 'Контакты'] },
            { title: 'Ресурсы', links: ['FAQ', 'Доставка', 'Оплата', 'Политика'] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 font-semibold">{col.title}</h4>
              <ul className="space-y-2 text-sm text-white/70">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="transition hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-5 text-sm text-white/50">
          © {new Date().getFullYear()} Gulmira cakes. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
