/* =========================================================
   SAMSA FAMILY BAKERS — Vue 3 (CDN) application
   ========================================================= */
(function () {
  const { createApp, ref, reactive, computed, onMounted, onBeforeUnmount, nextTick } = Vue;

  const navLinks = [
    { href: "#about", label: "О нас" },
    { href: "#advantages", label: "Преимущества" },
    { href: "#calculator", label: "Калькулятор" },
    { href: "#partnership", label: "Партнёрство" },
    { href: "#faq", label: "FAQ" },
  ];

  const tickerWords = ["Самса", "Лепёшки", "Самса", "Слойки"];
  const marqueeWords = Array.from({ length: 5 }, () => tickerWords).flat();

  const stats = [
    { icon: "shop", number: "50+", label: "пекарен открыто" },
    { icon: "users", number: "10 000+", label: "довольных клиентов ежедневно" },
    { icon: "pie", number: "от 30%", label: "средняя рентабельность" },
    { icon: "history", number: "12–18 мес.", label: "срок окупаемости инвестиций" },
    { icon: "award", number: "2–4", label: "месяца до открытия" },
  ];

  const investmentOptions = [
    { value: 50000, label: "€50 000", revenue: 9200, expenses: 5908, payback: 12 },
    { value: 70000, label: "€70 000", revenue: 12800, expenses: 8220, payback: 14 },
    { value: 100000, label: "€100 000", revenue: 17400, expenses: 11170, payback: 15 },
    { value: 150000, label: "€150 000", revenue: 25600, expenses: 16435, payback: 17 },
    { value: 200000, label: "€200 000", revenue: 33200, expenses: 21315, payback: 18 },
  ];

  const benefits = [
    {
      icon: "growth",
      title: "Готовая бизнес-модель",
      desc: "Проверенная модель с отлаженными процессами",
    },
    {
      icon: "chef",
      title: "Обучение и поддержка",
      desc: "Обучаем вас и вашу команду на всех этапах",
    },
    {
      icon: "book",
      title: "Технологии и рецептуры",
      desc: "Уникальные рецепты и стандарты качества",
    },
    {
      icon: "truck",
      title: "Поставки и логистика",
      desc: "Надёжные поставщики и бесперебойные поставки",
    },
    {
      icon: "megaphone",
      title: "Маркетинг и бренд",
      desc: "Готовые материалы и поддержка продвижения",
    },
    {
      icon: "key",
      title: "Запуск под ключ",
      desc: "Помогаем открыть пекарню быстро и без ошибок",
    },
  ];

  const advantageItems = [
    { icon: "leaf", label: "Натуральные ингредиенты" },
    { icon: "heart", label: "Высокий спрос" },
    { icon: "star", label: "Сильный бренд" },
    { icon: "shield", label: "Полное сопровождение" },
  ];

  const faqItems = [
    {
      q: "Сколько нужно инвестиций для открытия?",
      a: "Инвестиции зависят от формата и локации пекарни. Минимальная сумма инвестиций — от €50 000. Точная сумма рассчитывается индивидуально.",
    },
    {
      q: "Сколько времени занимает открытие пекарни?",
      a: "От подписания договора до открытия обычно проходит 2–4 месяца — это время уходит на поиск помещения, ремонт, обучение персонала и поставку оборудования.",
    },
    {
      q: "Какая поддержка оказывается партнёрам?",
      a: "Мы сопровождаем партнёра на всех этапах: помогаем с выбором локации, обучаем команду, передаём рецептуры и стандарты, оказываем маркетинговую и операционную поддержку после открытия.",
    },
    {
      q: "Нужен ли опыт в ресторанном бизнесе?",
      a: "Нет, опыт необязателен. Мы обучаем партнёров и их команды всем процессам — от выпечки до управления пекарней.",
    },
    {
      q: "Какие требования к помещению?",
      a: "Оптимальная площадь — от 40 м². Важны проходимость локации, возможность вентиляции и удобный доступ для поставок.",
    },
    {
      q: "Можно ли открыть пекарню в торговом центре?",
      a: "Да, формат SAMSA FAMILY BAKERS подходит и для стрит-ритейла, и для торговых центров. Перед подписанием договора мы помогаем оценить конкретную локацию.",
    },
    {
      q: "Как устроены платежи франшизы?",
      a: "Партнёр платит паушальный взнос при подписании договора и ежемесячное роялти в процентах от выручки. Точные условия обсуждаются индивидуально.",
    },
  ];

  const cities = ["Amsterdam", "Rotterdam", "Utrecht", "Den Haag", "Eindhoven", "Groningen"];

  const socials = [
    { icon: "instagram", href: "#" },
    { icon: "facebook", href: "#" },
    { icon: "telegram", href: "#" },
    { icon: "pinterest", href: "#" },
  ];

  const revealDirective = {
    mounted(el, binding) {
      el.classList.add("reveal");
      if (binding.value && binding.value.delay) {
        el.style.transitionDelay = binding.value.delay + "ms";
      }
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              el.classList.add("is-visible");
              io.unobserve(el);
            }
          });
        },
        { threshold: 0.15 }
      );
      io.observe(el);
      el.__revealObserver = io;
    },
    unmounted(el) {
      if (el.__revealObserver) el.__revealObserver.disconnect();
    },
  };

  const app = createApp({
    setup() {
      const isMobileNavOpen = ref(false);
      const isLangOpen = ref(false);
      const currentLang = ref("RU");
      const isHeaderSolid = ref(false);

      const selectedInvestment = ref(70000);
      const activeInvestment = ref(70000);

      const activeFaq = ref(0);
      const showAllFaq = ref(false);

      // Align the contact card top with the first FAQ item (2-column layout only)
      const faqCol = ref(null);
      const faqAccordion = ref(null);
      const contactOffset = ref("0px");

      function updateContactOffset() {
        const col = faqCol.value;
        const acc = faqAccordion.value;
        if (!col || !acc) return;
        if (window.innerWidth > 960) {
          const offset = acc.getBoundingClientRect().top - col.getBoundingClientRect().top;
          contactOffset.value = Math.max(0, Math.round(offset)) + "px";
        } else {
          contactOffset.value = "0px";
        }
      }

      const form = reactive({
        name: "",
        phone: "",
        email: "",
        city: "",
        agree: false,
      });
      const formSubmitted = ref(false);

      const activeResult = computed(() => {
        const found = investmentOptions.find((o) => o.value === activeInvestment.value);
        return found || investmentOptions[1];
      });

      const profit = computed(() => activeResult.value.revenue - activeResult.value.expenses);
      const margin = computed(() => ((profit.value / activeResult.value.revenue) * 100).toFixed(1).replace(".", ","));

      const visibleFaqItems = computed(() => (showAllFaq.value ? faqItems : faqItems.slice(0, 5)));

      function formatEuro(n) {
        return "€" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
      }

      function calculate() {
        activeInvestment.value = selectedInvestment.value;
      }

      function toggleMobileNav() {
        isMobileNavOpen.value = !isMobileNavOpen.value;
      }

      function closeMobileNav() {
        isMobileNavOpen.value = false;
      }

      function toggleLang() {
        isLangOpen.value = !isLangOpen.value;
      }

      function setLang(lang) {
        currentLang.value = lang;
        isLangOpen.value = false;
      }

      function toggleFaq(index) {
        activeFaq.value = activeFaq.value === index ? -1 : index;
      }

      function revealAllFaq() {
        showAllFaq.value = true;
      }

      function toggleAgree() {
        form.agree = !form.agree;
      }

      function submitForm() {
        if (!form.agree) return;
        formSubmitted.value = true;
      }

      function onDocClick(e) {
        if (!e.target.closest(".lang-switch")) isLangOpen.value = false;
      }

      function onScroll() {
        isHeaderSolid.value = window.scrollY > 12;
      }

      onMounted(() => {
        document.addEventListener("click", onDocClick);
        window.addEventListener("scroll", onScroll);
        window.addEventListener("resize", updateContactOffset);
        nextTick(updateContactOffset);
        // Recompute once webfonts settle (heading height can shift)
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => nextTick(updateContactOffset));
        }
      });
      onBeforeUnmount(() => {
        document.removeEventListener("click", onDocClick);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", updateContactOffset);
      });

      return {
        navLinks,
        tickerWords,
        marqueeWords,
        stats,
        investmentOptions,
        benefits,
        advantageItems,
        faqItems,
        cities,
        socials,
        isMobileNavOpen,
        isLangOpen,
        currentLang,
        isHeaderSolid,
        selectedInvestment,
        activeResult,
        profit,
        margin,
        visibleFaqItems,
        formatEuro,
        calculate,
        toggleMobileNav,
        closeMobileNav,
        toggleLang,
        setLang,
        activeFaq,
        showAllFaq,
        toggleFaq,
        revealAllFaq,
        faqCol,
        faqAccordion,
        contactOffset,
        form,
        toggleAgree,
        formSubmitted,
        submitForm,
      };
    },
  });

  app.component("icon", SamsaIcons.IconBase);
  app.directive("reveal", revealDirective);
  app.mount("#app");
})();
