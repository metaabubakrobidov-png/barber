/* =========================================================
   ROYAL BARBER — INTERACTIVE ENGINE & MULTILINGUAL LOGIC
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Preloader
    const preloader = document.getElementById("preloader");
    window.addEventListener("load", () => {
        setTimeout(() => {
            preloader.classList.add("hidden");
        }, 700);
    });

    // =========================================================
    // DATA: TRANSLATIONS (UZ / RU / EN)
    // =========================================================
    const translations = {
        uz: {
            nav_home: "Bosh sahifa",
            nav_about: "Biz haqimizda",
            nav_services: "Xizmatlar",
            nav_barbers: "Sartaroshlar",
            nav_gallery: "Galereya",
            nav_prices: "Narxlar",
            nav_contact: "Aloqa",
            nav_book: "Navbat olish",
            hero_badge: "PREMIUM BARBERSHOP & GROOMING LOUNGE",
            hero_title: "Uslubingiz — sizning obro‘yingiz",
            hero_desc: "Klassik an’analar va zamonaviy erkaklar uslubi uyg‘unlashgan makon. Har bir mijozga individual yondashuv, oliy darajadagi servis va mukammal natija.",
            hero_btn_book: "Navbat olish",
            hero_btn_services: "Xizmatlarni ko‘rish",
            stat_exp: "Yillik tajriba",
            stat_clients: "Mamnun mijozlar",
            stat_rating: "O‘rtacha reyting",
            hero_card_title: "VIP Xizmat",
            hero_card_sub: "100% Steril asboblar",
            about_sub: "BIZ HAQIMIZDA",
            about_title: "Erkaklar uchun haqiqiy qirollik muhiti",
            about_p1: "ROYAL BARBER — bu shunchaki sartaroshxona emas, balki zamonaviy jentlmenlar hordiq chiqaradigan, o‘z uslubini yangilaydigan va yuqori darajadagi parvarishga ega bo‘ladigan eksklyuziv klubdir.",
            about_p2: "Biz jahon standartlaridagi kosmetika vositalari, eng so‘nggi texnologiyali uskunalar va xalqaro tajribaga ega ustalar jamoasini bir joyga jamladik.",
            feat1_title: "Premium Kosmetika",
            feat1_desc: "Faqat original Yevropa va AQSH brendlari.",
            feat2_title: "Bepul Ichimliklar",
            feat2_desc: "Yangi damlangan qahva, choy va salqin ichimliklar.",
            serv_sub: "XIZMATLARIMIZ",
            serv_title: "Mukammal Ko‘rinish Uchun Xizmatlar",
            book_this: "Tanlash",
            barb_sub: "USTALAR JAMOASI",
            barb_title: "O‘z Ishining Haqiqiy Professionallari",
            gal_sub: "PORTFOLIO & GALEREYA",
            gal_title: "Ish Jarayoni va Natijalar",
            gal_all: "Barchasi",
            gal_hair: "Soch turmaklari",
            gal_proc: "Ish jarayoni",
            gal_ba: "Oldin / Keyin",
            price_sub: "NARXLAR JADVALI",
            price_title: "Shaffof va Hamyonbop Tariflar",
            price_std_title: "Asosiy Xizmatlar",
            price_prem_title: "Premium & Kompleks Xizmatlar",
            vip_badge: "PREMIUM VIP",
            book_sub: "ONLAYN BAND QILISH",
            book_title: "Vaqtingizni Tejang — Oldindan Navbat Oling",
            book_desc: "O‘zingizga ma’qul usta, xizmat turi va qulay vaqtni tanlang. Tizim band qilingan vaqtlarni avtomatik bloklaydi.",
            work_hours_title: "Ish vaqtimiz",
            days_mon_sat: "Dushanba — Shanba:",
            days_sun: "Yakshanba:",
            my_bookings: "Sizning faol navbatlaringiz",
            form_name: "Ismingiz *",
            form_phone: "Telefon raqamingiz *",
            form_barber: "Sartaroshni tanlang *",
            form_service: "Xizmatni tanlang *",
            form_date: "Sanani tanlang *",
            form_time: "Vaqtni tanlang *",
            form_submit: "Navbatni tasdiqlash",
            confirm_title: "Navbatingiz muvaffaqiyatli tasdiqlandi!",
            confirm_sub: "Quyidagi ma’lumotlar saqlandi. Sizni kutib qolamiz!",
            confirm_new: "Yana navbat olish",
            test_sub: "MIJOZLAR FIKRI",
            test_title: "Biz Haqimizda Nima Deyishadi?",
            cont_sub: "ALOQA VA MANZIL",
            cont_title: "Bizni Qanday Topish Mumkin?",
            cont_addr_label: "Manzilimiz",
            cont_addr_val: "Toshkent sh., Amir Temur shoh ko‘chasi, 108-uy (Minor metro yaqinida)",
            cont_phone_label: "Telefon raqam",
            cont_hours_label: "Ish tartibi",
            cont_hours_val: "Har kuni: 09:00 dan 22:00 gacha",
            call_now: "Qo‘ng‘iroq qilish",
            footer_desc: "Uslubingiz — sizning obro‘yingiz. Toshkentdagi eng nufuzli premium erkaklar sartaroshxonasi.",
            footer_nav: "Tezkor havolalar",
            footer_services: "Top xizmatlar",
            footer_contact: "Bog‘lanish",
            footer_rights: "Barcha huquqlar himoyalangan.",
            no_bookings: "Hozircha faol navbatlar yo‘q.",
            slot_booked_tag: "(Band)",
            err_slot_taken: "Kechirasiz! Ushbu sartaroshda tanlangan sana va vaqt allaqachon band qilingan. Boshqa vaqtni tanlang."
        },
        ru: {
            nav_home: "Главная",
            nav_about: "О нас",
            nav_services: "Услуги",
            nav_barbers: "Барберы",
            nav_gallery: "Галерея",
            nav_prices: "Цены",
            nav_contact: "Контакты",
            nav_book: "Записаться",
            hero_badge: "ПРЕМИУМ БАРБЕРШОП И МУЖСКОЙ КЛУБ",
            hero_title: "Ваш стиль — ваша репутация",
            hero_desc: "Пространство, где классические традиции сочетаются с современным мужским стилем. Индивидуальный подход, сервис высшего уровня и безупречный результат.",
            hero_btn_book: "Записаться онлайн",
            hero_btn_services: "Смотреть услуги",
            stat_exp: "Лет опыта",
            stat_clients: "Довольных клиентов",
            stat_rating: "Средний рейтинг",
            hero_card_title: "VIP Сервис",
            hero_card_sub: "100% Стерильность",
            about_sub: "О НАС",
            about_title: "Настоящая королевская атмосфера для мужчин",
            about_p1: "ROYAL BARBER — это не просто парикмахерская, а эксклюзивный клуб, где современные джентльмены отдыхают, обновляют свой образ и получают первоклассный уход.",
            about_p2: "Мы объединили косметику мировых стандартов, новейшее оборудование и команду мастеров с международным опытом.",
            feat1_title: "Премиум Косметика",
            feat1_desc: "Только оригинальные бренды Европы и США.",
            feat2_title: "Бесплатные Напитки",
            feat2_desc: "Свежесваренный кофе, элитный чай и напитки.",
            serv_sub: "НАШИ УСЛУГИ",
            serv_title: "Услуги Для Безупречного Образа",
            book_this: "Выбрать",
            barb_sub: "КОМАНДА МАСТЕРОВ",
            barb_title: "Настоящие Профессионалы Своего Дела",
            gal_sub: "ПОРТФОЛИО И ГАЛЕРЕЯ",
            gal_title: "Процесс Работы и Результаты",
            gal_all: "Все",
            gal_hair: "Стрижки",
            gal_proc: "Процесс работы",
            gal_ba: "До / После",
            price_sub: "ПРАЙС-ЛИСТ",
            price_title: "Прозрачные и Честные Тарифы",
            price_std_title: "Основные Услуги",
            price_prem_title: "Премиум и Комплексные Услуги",
            vip_badge: "ПРЕМИУМ VIP",
            book_sub: "ОНЛАЙН-ЗАПИСЬ",
            book_title: "Экономьте Время — Запишитесь Заранее",
            book_desc: "Выберите подходящего мастера, услугу и удобное время. Система автоматически блокирует занятые слоты.",
            work_hours_title: "График работы",
            days_mon_sat: "Понедельник — Суббота:",
            days_sun: "Воскресенье:",
            my_bookings: "Ваши активные записи",
            form_name: "Ваше имя *",
            form_phone: "Номер телефона *",
            form_barber: "Выберите барбера *",
            form_service: "Выберите услугу *",
            form_date: "Выберите дату *",
            form_time: "Выберите время *",
            form_submit: "Подтвердить запись",
            confirm_title: "Ваша запись успешно подтверждена!",
            confirm_sub: "Данные сохранены. Будем рады видеть вас!",
            confirm_new: "Создать новую запись",
            test_sub: "ОТЗЫВЫ КЛИЕНТОВ",
            test_title: "Что Говорят О Нас?",
            cont_sub: "КОНТАКТЫ И АДРЕС",
            cont_title: "Как Нас Найти?",
            cont_addr_label: "Наш адрес",
            cont_addr_val: "г. Ташкент, проспект Амира Темура, 108 (рядом с метро Минор)",
            cont_phone_label: "Телефон",
            cont_hours_label: "Режим работы",
            cont_hours_val: "Ежедневно: с 09:00 до 22:00",
            call_now: "Позвонить",
            footer_desc: "Ваш стиль — ваша репутация. Самый престижный премиум барбершоп в Ташкенте.",
            footer_nav: "Быстрые ссылки",
            footer_services: "Топ услуги",
            footer_contact: "Контакты",
            footer_rights: "Все права защищены.",
            no_bookings: "Активных записей пока нет.",
            slot_booked_tag: "(Занято)",
            err_slot_taken: "Извините! Это время у выбранного мастера уже занято. Пожалуйста, выберите другое время."
        },
        en: {
            nav_home: "Home",
            nav_about: "About Us",
            nav_services: "Services",
            nav_barbers: "Barbers",
            nav_gallery: "Gallery",
            nav_prices: "Pricing",
            nav_contact: "Contact",
            nav_book: "Book Now",
            hero_badge: "PREMIUM BARBERSHOP & GROOMING LOUNGE",
            hero_title: "Your Style — Your Reputation",
            hero_desc: "Where classic traditions meet modern gentleman style. Individual approach, top-tier hospitality, and immaculate results for every client.",
            hero_btn_book: "Book Appointment",
            hero_btn_services: "Explore Services",
            stat_exp: "Years Experience",
            stat_clients: "Happy Clients",
            stat_rating: "Average Rating",
            hero_card_title: "VIP Service",
            hero_card_sub: "100% Sterile Tools",
            about_sub: "ABOUT US",
            about_title: "A True Royal Atmosphere for Men",
            about_p1: "ROYAL BARBER is more than just a barbershop—it is an exclusive lounge where modern gentlemen relax, refine their look, and enjoy superior grooming.",
            about_p2: "We bring together world-class grooming cosmetics, cutting-edge equipment, and a team of master barbers with international experience.",
            feat1_title: "Premium Cosmetics",
            feat1_desc: "Only authentic European and US grooming brands.",
            feat2_title: "Complimentary Drinks",
            feat2_desc: "Freshly brewed espresso, fine tea, and refreshments.",
            serv_sub: "OUR SERVICES",
            serv_title: "Signature Grooming Services",
            book_this: "Select",
            barb_sub: "MASTER TEAM",
            barb_title: "True Professionals of Their Craft",
            gal_sub: "PORTFOLIO & GALLERY",
            gal_title: "Craftsmanship & Results",
            gal_all: "All",
            gal_hair: "Haircuts",
            gal_proc: "Work Process",
            gal_ba: "Before / After",
            price_sub: "PRICING MENU",
            price_title: "Transparent & Fair Rates",
            price_std_title: "Standard Services",
            price_prem_title: "Premium & Combo Packages",
            vip_badge: "PREMIUM VIP",
            book_sub: "ONLINE BOOKING",
            book_title: "Save Your Time — Reserve Your Chair",
            book_desc: "Choose your preferred master, service, and convenient time slot. Booked hours are automatically locked in real time.",
            work_hours_title: "Working Hours",
            days_mon_sat: "Monday — Saturday:",
            days_sun: "Sunday:",
            my_bookings: "Your Active Bookings",
            form_name: "Your Name *",
            form_phone: "Phone Number *",
            form_barber: "Select Barber *",
            form_service: "Select Service *",
            form_date: "Select Date *",
            form_time: "Select Time *",
            form_submit: "Confirm Appointment",
            confirm_title: "Your Appointment is Confirmed!",
            confirm_sub: "Your reservation details have been saved. We look forward to seeing you!",
            confirm_new: "Book Another Slot",
            test_sub: "CLIENT REVIEWS",
            test_title: "What Our Clients Say",
            cont_sub: "CONTACT & LOCATION",
            cont_title: "How to Find Us",
            cont_addr_label: "Address",
            cont_addr_val: "108 Amir Temur Avenue, Tashkent (Near Minor Metro)",
            cont_phone_label: "Phone Number",
            cont_hours_label: "Opening Hours",
            cont_hours_val: "Daily: 09:00 AM – 10:00 PM",
            call_now: "Call Now",
            footer_desc: "Your style — your reputation. The most prestigious luxury barbershop in Tashkent.",
            footer_nav: "Quick Links",
            footer_services: "Top Services",
            footer_contact: "Contact Info",
            footer_rights: "All rights reserved.",
            no_bookings: "No active appointments yet.",
            slot_booked_tag: "(Booked)",
            err_slot_taken: "Sorry! This time slot is already booked for the selected barber. Please pick another time."
        }
    };

    // =========================================================
    // DATA: 8 SERVICES
    // =========================================================
    const servicesData = [
        {
            id: "classic-haircut",
            name: "Classic Haircut",
            price: "120 000 so‘m",
            duration: "45 min",
            isPremium: false,
            image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=700&q=85",
            desc: {
                uz: "An’anaviy qaychi va mashinka yordamida yuz tuzilishiga mos klassik soch turmagi va yuvish.",
                ru: "Классическая стрижка ножницами и машинкой по форме лица с мытьем головы и укладкой.",
                en: "Traditional scissor and clipper haircut tailored to your face shape, including wash and styling."
            }
        },
        {
            id: "premium-haircut",
            name: "Premium Haircut",
            price: "180 000 so‘m",
            duration: "60 min",
            isPremium: true,
            image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=700&q=85",
            desc: {
                uz: "Top-barberdan eksklyuziv soch turmagi, bosh terisi pilingi, premium kosmetika va styling.",
                ru: "Эксклюзивная стрижка от топ-барбера, пилинг кожи головы, премиум косметика и укладка.",
                en: "Executive haircut by a master barber, scalp detox, luxury styling products, and hot towel finish."
            }
        },
        {
            id: "beard-styling",
            name: "Beard Styling",
            price: "90 000 so‘m",
            duration: "35 min",
            isPremium: false,
            image: "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=700&q=85",
            desc: {
                uz: "Soqol shaklini modellashtirish, issiq sochiq (Hot Towel) va qirollik ustarasi bilan kontur.",
                ru: "Моделирование формы бороды, распаривание горячим полотенцем и четкий контур опасной бритвой.",
                en: "Precision beard sculpting, hot towel steam treatment, straight razor edging, and nourishing beard oil."
            }
        },
        {
            id: "hair-beard-combo",
            name: "Hair & Beard Combo",
            price: "240 000 so‘m",
            duration: "80 min",
            isPremium: true,
            image: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=700&q=85",
            desc: {
                uz: "Soch turmagi + soqol modellashtirish + issiq kompress va yuz parvarishi to‘liq kompleksi.",
                ru: "Полный комплекс: стрижка + моделирование бороды + горячий компресс и уход за кожей лица.",
                en: "Complete royal transformation combining a signature haircut, hot towel beard trim, and facial refreshment."
            }
        },
        {
            id: "fade-haircut",
            name: "Fade Haircut",
            price: "140 000 so‘m",
            duration: "50 min",
            isPremium: false,
            image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=700&q=85",
            desc: {
                uz: "Skin Fade, Low/Mid/High Fade texnikasida silliq o‘tishli zamonaviy soch turmagi.",
                ru: "Современная стрижка с плавным переходом в технике Skin Fade, Low, Mid или High Fade.",
                en: "Sharp, seamless transition fade (Skin, Low, Mid, or High) crafted with precision foil shavers."
            }
        },
        {
            id: "kids-haircut",
            name: "Kids Haircut",
            price: "85 000 so‘m",
            duration: "40 min",
            isPremium: false,
            image: "https://images.unsplash.com/photo-1596728325488-58c87691e9af?auto=format&fit=crop&w=700&q=85",
            desc: {
                uz: "4 yoshdan 12 yoshgacha bo‘lgan yosh jentlmenlar uchun qulay va zamonaviy soch turmagi.",
                ru: "Стильная и аккуратная стрижка для юных джентльменов от 4 до 12 лет с особой заботой.",
                en: "Stylish, comfortable haircut for young gentlemen aged 4–12 in a friendly and relaxed atmosphere."
            }
        },
        {
            id: "hair-washing",
            name: "Hair Washing",
            price: "40 000 so‘m",
            duration: "20 min",
            isPremium: false,
            image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=700&q=85",
            desc: {
                uz: "Professional shampun va konditsionerlar bilan bosh yuvish hamda fen yordamida ukladka.",
                ru: "Мытье головы профессиональными шампунями и бальзамами с последующей укладкой феном.",
                en: "Deep cleansing hair wash with luxury salon shampoos, conditioning treatment, and blow-dry styling."
            }
        },
        {
            id: "head-massage",
            name: "Head Massage",
            price: "70 000 so‘m",
            duration: "25 min",
            isPremium: true,
            image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=700&q=85",
            desc: {
                uz: "Charchoqni oluvchi maxsus toniklar yordamida bosh va bo‘yin qismini relaksatsion massaj qilish.",
                ru: "Расслабляющий массаж головы и шеи с использованием освежающих тоников для снятия стресса.",
                en: "Revitalizing head and neck acupressure massage with cooling menthol tonics to relieve tension."
            }
        }
    ];

    // =========================================================
    // DATA: 4 PROFESSIONAL BARBERS
    // =========================================================
    const barbersData = [
        {
            id: "rustam-ali",
            name: "Rustam Alimov",
            rating: "5.0",
            instagram: "https://instagram.com/",
            image: "https://images.unsplash.com/photo-1534308143481-c55f00be8bd7?auto=format&fit=crop&w=700&q=85",
            exp: { uz: "9 yillik tajriba", ru: "9 лет опыта", en: "9 Years Experience" },
            spec: { uz: "Art-Direktor & Top Barber", ru: "Арт-директор и Топ-барбер", en: "Art Director & Master Barber" }
        },
        {
            id: "aziz-karimov",
            name: "Azizbek Karimov",
            rating: "4.9",
            instagram: "https://instagram.com/",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=85",
            exp: { uz: "7 yillik tajriba", ru: "7 лет опыта", en: "7 Years Experience" },
            spec: { uz: "Fade & Zamonaviy Turmaklar Ustasi", ru: "Мастер Fade и современных стрижек", en: "Fade & Modern Styling Specialist" }
        },
        {
            id: "temur-rashidov",
            name: "Temur Rashidov",
            rating: "4.9",
            instagram: "https://instagram.com/",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85",
            exp: { uz: "6 yillik tajriba", ru: "6 лет опыта", en: "6 Years Experience" },
            spec: { uz: "Beard Design & Qirollik Soqol Olish", ru: "Моделирование бороды и королевское бритье", en: "Beard Architect & Straight Razor Pro" }
        },
        {
            id: "jasur-umidov",
            name: "Jasur Umidov",
            rating: "4.8",
            instagram: "https://instagram.com/",
            image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=85",
            exp: { uz: "5 yillik tajriba", ru: "5 лет опыта", en: "5 Years Experience" },
            spec: { uz: "Klassik Usul & Soch Parvarishi", ru: "Классические стрижки и уход", en: "Classic Scissor Cut & Grooming Expert" }
        }
    ];

    // =========================================================
    // DATA: 8 UNIQUE GALLERY IMAGES
    // =========================================================
    const galleryData = [
        {
            category: "haircut",
            image: "https://images.unsplash.com/photo-1593702288056-7927b442d0fa?auto=format&fit=crop&w=800&q=85",
            title: { uz: "Zamonaviy Pompadour & Fade", ru: "Современный Помпадур и Фейд", en: "Modern Pompadour & Skin Fade" }
        },
        {
            category: "process",
            image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=85",
            title: { uz: "Qaychi bilan aniq ishlov berish", ru: "Точная работа ножницами", en: "Precision Scissor Detailing" }
        },
        {
            category: "before-after",
            image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=800&q=85",
            title: { uz: "To‘liq imidj o‘zgarishi (Natija)", ru: "Полное преображение (Результат)", en: "Full Image Transformation Result" }
        },
        {
            category: "process",
            image: "https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=800&q=85",
            title: { uz: "Qirollik ustarasi bilan konturlash", ru: "Окантовка опасной бритвой", en: "Straight Razor Beard Lineup" }
        },
        {
            category: "haircut",
            image: "https://images.unsplash.com/photo-1567894340315-735d7c361db0?auto=format&fit=crop&w=800&q=85",
            title: { uz: "Teksturali Crop uslubi", ru: "Текстурный Кроп", en: "Textured French Crop Style" }
        },
        {
            category: "before-after",
            image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=85",
            title: { uz: "Klassik biznes uslubi (Keyin)", ru: "Классический бизнес-стиль (После)", en: "Executive Business Look (After)" }
        },
        {
            category: "process",
            image: "https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?auto=format&fit=crop&w=800&q=85",
            title: { uz: "Issiq sochiq (Hot Towel) terapiyasi", ru: "Терапия горячим полотенцем", en: "Hot Towel Steam Therapy" }
        },
        {
            category: "haircut",
            image: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=800&q=85",
            title: { uz: "Soch va soqol uyg‘unligi", ru: "Идеальный баланс стрижки и бороды", en: "Signature Hair & Beard Harmony" }
        }
    ];

    // =========================================================
    // DATA: 4 CLIENT TESTIMONIALS
    // =========================================================
    const testimonialsData = [
        {
            name: "Jahongir Oripov",
            role: { uz: "Tadbirkor", ru: "Предприниматель", en: "Entrepreneur" },
            avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=85",
            text: {
                uz: "Toshkentdagi eng zo‘r barbershop! Muhit juda sokin va hashamatli, ustalar esa har bir detalga e’tibor berishadi. Rustam akaga alohida rahmat!",
                ru: "Лучший барбершоп в Ташкенте! Атмосфера роскошная и спокойная, мастера уделяют внимание каждой детали. Отдельное спасибо мастеру Рустаму!",
                en: "Hands down the best barbershop in Tashkent! Luxury atmosphere, spotless tools, and masters who truly care about every detail."
            }
        },
        {
            name: "Sardorbek Tursunov",
            role: { uz: "IT Loyihalar Menejeri", ru: "IT Проект-менеджер", en: "IT Project Manager" },
            avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=85",
            text: {
                uz: "Onlayn navbat olish tizimi juda qulay ekan. Kutib o‘tirmasdan o‘z vaqtimda kirdim. Hair & Beard Combo xizmatidan keyin o‘zimni yangidek his qildim.",
                ru: "Очень удобная онлайн-запись. Зашел ровно в свое время без ожидания. После комплекса Hair & Beard Combo чувствую себя на все сто!",
                en: "The online booking system is super convenient—zero waiting time. After the Hair & Beard Combo, I walked out feeling completely refreshed."
            }
        },
        {
            name: "Bekzod Nurmatov",
            role: { uz: "Arxitektor", ru: "Архитектор", en: "Architect" },
            avatar: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&w=300&q=85",
            text: {
                uz: "2 yildan beri faqat ROYAL BARBER mijoziman. Skin Fade va soqol konturini bu yerdagidek aniq qiladigan joyni topmadim.",
                ru: "Уже 2 года являюсь постоянным клиентом ROYAL BARBER. Нигде не делают Skin Fade и контур бороды так четко, как здесь.",
                en: "I have been a loyal client of ROYAL BARBER for over 2 years. Nowhere else delivers a cleaner Skin Fade and beard lineup."
            }
        },
        {
            name: "Davron Xolmatov",
            role: { uz: "Bank mutaxassisi", ru: "Банковский специалист", en: "Banking Specialist" },
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=85",
            text: {
                uz: "O‘g‘lim bilan birga kelamiz. Kids Haircut va o‘zim uchun Premium Haircut olaman. Xizmat sifati va mehmondo‘stlik yuqori darajada.",
                ru: "Приходим вместе с сыном. Берем Kids Haircut и Premium Haircut. Качество сервиса и гостеприимство на высшем уровне.",
                en: "I always bring my son here with me. Great service, complimentary espresso, and top-notch hospitality every single visit."
            }
        }
    ];

    // =========================================================
    // STATE MANAGEMENT
    // =========================================================
    let currentLang = localStorage.getItem("royal_barber_lang") || "uz";
    let currentTheme = localStorage.getItem("royal_barber_theme") || "dark";
    let currentLightboxIndex = 0;
    let filteredGallery = [...galleryData];
    let currentSlide = 0;

    const timeSlots = [
        "09:00", "10:00", "11:00", "12:00", "13:00",
        "14:00", "15:00", "16:00", "17:00", "18:00",
        "19:00", "20:00", "21:00"
    ];

    // =========================================================
    // THEME (DARK / LIGHT MODE)
    // =========================================================
    const themeToggle = document.getElementById("themeToggle");
    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("royal_barber_theme", theme);
        themeToggle.innerHTML = theme === "dark"
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';
    }
    applyTheme(currentTheme);

    themeToggle.addEventListener("click", () => {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        applyTheme(currentTheme);
    });

    // =========================================================
    // NAVBAR SCROLL, ACTIVE LINK & MOBILE MENU
    // =========================================================
    const navbar = document.getElementById("navbar");
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");
    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
            backToTop.classList.add("visible");
        } else {
            navbar.classList.remove("scrolled");
            backToTop.classList.remove("visible");
        }

        // Active section highlight
        let currentSection = "";
        document.querySelectorAll("section[id]").forEach(section => {
            const sectionTop = section.offsetTop - 130;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active");
            }
        });
    });

    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("open");
    });

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
        });
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // =========================================================
    // DYNAMIC RENDERING FUNCTIONS
    // =========================================================
    function renderServices() {
        const grid = document.getElementById("servicesGrid");
        grid.innerHTML = servicesData.map(service => `
            <div class="service-card reveal active">
                <div class="service-img-box">
                    <img src="${service.image}" alt="${service.name}" loading="lazy">
                    <span class="service-duration"><i class="fa-regular fa-clock"></i> ${service.duration}</span>
                </div>
                <div class="service-body">
                    <h3>${service.name}</h3>
                    <p>${service.desc[currentLang]}</p>
                    <div class="service-footer">
                        <span class="service-price">${service.price}</span>
                        <a href="#booking" class="service-book-link" data-service="${service.name}">
                            <span>${translations[currentLang].book_this}</span>
                            <i class="fa-solid fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>
        `).join("");

        // Auto-select service when clicking card CTA
        document.querySelectorAll(".service-book-link").forEach(btn => {
            btn.addEventListener("click", () => {
                const serviceName = btn.getAttribute("data-service");
                const select = document.getElementById("serviceSelect");
                if (select) select.value = serviceName;
            });
        });
    }

    function renderBarbers() {
        const grid = document.getElementById("barbersGrid");
        grid.innerHTML = barbersData.map(barber => `
            <div class="barber-card reveal active">
                <div class="barber-photo">
                    <img src="${barber.image}" alt="${barber.name}" loading="lazy">
                    <div class="barber-rating"><i class="fa-solid fa-star"></i> ${barber.rating}</div>
                    <a href="${barber.instagram}" target="_blank" rel="noopener" class="barber-social" aria-label="Instagram">
                        <i class="fa-brands fa-instagram"></i>
                    </a>
                </div>
                <div class="barber-info">
                    <h3>${barber.name}</h3>
                    <div class="barber-spec">${barber.spec[currentLang]}</div>
                    <div class="barber-exp"><i class="fa-solid fa-award gold-text"></i> ${barber.exp[currentLang]}</div>
                </div>
            </div>
        `).join("");
    }

    function renderPricing() {
        const stdList = document.getElementById("standardPriceList");
        const premList = document.getElementById("premiumPriceList");

        stdList.innerHTML = servicesData
            .filter(s => !s.isPremium)
            .map(s => `
                <li>
                    <div>
                        <span class="p-name">${s.name}</span>
                        <span class="p-meta">${s.duration}</span>
                    </div>
                    <span class="p-amount">${s.price}</span>
                </li>
            `).join("");

        premList.innerHTML = servicesData
            .filter(s => s.isPremium)
            .map(s => `
                <li>
                    <div>
                        <span class="p-name">${s.name}</span>
                        <span class="p-meta">${s.duration} • VIP Care</span>
                    </div>
                    <span class="p-amount">${s.price}</span>
                </li>
            `).join("");
    }

    function renderGallery(filter = "all") {
        const grid = document.getElementById("galleryGrid");
        filteredGallery = filter === "all"
            ? [...galleryData]
            : galleryData.filter(item => item.category === filter);

        grid.innerHTML = filteredGallery.map((item, idx) => `
            <div class="gallery-item" data-index="${idx}">
                <img src="${item.image}" alt="${item.title[currentLang]}" loading="lazy">
                <div class="gallery-zoom"><i class="fa-solid fa-magnifying-glass-plus"></i></div>
                <div class="gallery-overlay">
                    <span class="gallery-tag">ROYAL BARBER</span>
                    <h4>${item.title[currentLang]}</h4>
                </div>
            </div>
        `).join("");

        document.querySelectorAll(".gallery-item").forEach(el => {
            el.addEventListener("click", () => {
                openLightbox(parseInt(el.getAttribute("data-index"), 10));
            });
        });
    }

    // Gallery Filter Buttons
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderGallery(btn.getAttribute("data-filter"));
        });
    });

    // =========================================================
    // LIGHTBOX FUNCTIONALITY
    // =========================================================
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");

    function openLightbox(index) {
        currentLightboxIndex = index;
        updateLightbox();
        lightbox.classList.add("active");
    }

    function updateLightbox() {
        const item = filteredGallery[currentLightboxIndex];
        lightboxImg.src = item.image;
        lightboxCaption.textContent = item.title[currentLang];
    }

    document.getElementById("lightboxClose").addEventListener("click", () => {
        lightbox.classList.remove("active");
    });

    document.getElementById("lightboxPrev").addEventListener("click", () => {
        currentLightboxIndex = (currentLightboxIndex - 1 + filteredGallery.length) % filteredGallery.length;
        updateLightbox();
    });

    document.getElementById("lightboxNext").addEventListener("click", () => {
        currentLightboxIndex = (currentLightboxIndex + 1) % filteredGallery.length;
        updateLightbox();
    });

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) lightbox.classList.remove("active");
    });

    // =========================================================
    // TESTIMONIALS SLIDER
    // =========================================================
    function renderTestimonials() {
        const track = document.getElementById("testimonialTrack");
        const dots = document.getElementById("sliderDots");

        track.innerHTML = testimonialsData.map(item => `
            <div class="testimonial-card">
                <img src="${item.avatar}" alt="${item.name}" class="client-avatar">
                <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                </div>
                <p class="review-text">"${item.text[currentLang]}"</p>
                <h4 class="client-name">${item.name}</h4>
                <span class="client-role">${item.role[currentLang]}</span>
            </div>
        `).join("");

        dots.innerHTML = testimonialsData.map((_, idx) => `
            <span class="dot ${idx === currentSlide ? "active" : ""}" data-slide="${idx}"></span>
        `).join("");

        document.querySelectorAll(".dot").forEach(dot => {
            dot.addEventListener("click", () => {
                goToSlide(parseInt(dot.getAttribute("data-slide"), 10));
            });
        });

        updateSliderPosition();
    }

    function goToSlide(index) {
        currentSlide = (index + testimonialsData.length) % testimonialsData.length;
        updateSliderPosition();
    }

    function updateSliderPosition() {
        const track = document.getElementById("testimonialTrack");
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        document.querySelectorAll(".dot").forEach((dot, idx) => {
            dot.classList.toggle("active", idx === currentSlide);
        });
    }

    document.getElementById("prevReview").addEventListener("click", () => goToSlide(currentSlide - 1));
    document.getElementById("nextReview").addEventListener("click", () => goToSlide(currentSlide + 1));

    // =========================================================
    // ONLINE BOOKING SYSTEM (LOCALSTORAGE & DOUBLE-BOOKING LOCK)
    // =========================================================
    const bookingForm = document.getElementById("bookingForm");
    const barberSelect = document.getElementById("barberSelect");
    const serviceSelect = document.getElementById("serviceSelect");
    const bookingDateInput = document.getElementById("bookingDate");
    const bookingTimeSelect = document.getElementById("bookingTime");
    const bookingAlert = document.getElementById("bookingAlert");
    const bookingConfirmation = document.getElementById("bookingConfirmation");
    const receiptDetails = document.getElementById("receiptDetails");

    function getSavedBookings() {
        return JSON.parse(localStorage.getItem("royal_barber_bookings") || "[]");
    }

    function saveBookings(list) {
        localStorage.setItem("royal_barber_bookings", JSON.stringify(list));
    }

    function initBookingSelects() {
        // Set min date to today
        const today = new Date().toISOString().split("T")[0];
        bookingDateInput.min = today;
        if (!bookingDateInput.value) bookingDateInput.value = today;

        barberSelect.innerHTML = barbersData.map(b =>
            `<option value="${b.name}">${b.name}</option>`
        ).join("");

        serviceSelect.innerHTML = servicesData.map(s =>
            `<option value="${s.name}">${s.name} — ${s.price}</option>`
        ).join("");

        updateAvailableTimeSlots();
        renderBookingsHistory();
    }

    function updateAvailableTimeSlots() {
        const selectedBarber = barberSelect.value;
        const selectedDate = bookingDateInput.value;
        const bookings = getSavedBookings();

        bookingTimeSelect.innerHTML = timeSlots.map(slot => {
            const isBooked = bookings.some(
                b => b.barber === selectedBarber && b.date === selectedDate && b.time === slot
            );
            return `<option value="${slot}" ${isBooked ? "disabled" : ""}>
                ${slot} ${isBooked ? translations[currentLang].slot_booked_tag : ""}
            </option>`;
        }).join("");

        // Auto-select first available slot
        const firstAvailable = Array.from(bookingTimeSelect.options).find(opt => !opt.disabled);
        if (firstAvailable) bookingTimeSelect.value = firstAvailable.value;
    }

    barberSelect.addEventListener("change", updateAvailableTimeSlots);
    bookingDateInput.addEventListener("change", updateAvailableTimeSlots);

    bookingForm.addEventListener("submit", (e) => {
        e.preventDefault();
        bookingAlert.style.display = "none";

        const name = document.getElementById("clientName").value.trim();
        const phone = document.getElementById("clientPhone").value.trim();
        const barber = barberSelect.value;
        const service = serviceSelect.value;
        const date = bookingDateInput.value;
        const time = bookingTimeSelect.value;

        const bookings = getSavedBookings();

        // Prevent double booking for same barber, date, and time
        const conflict = bookings.some(
            b => b.barber === barber && b.date === date && b.time === time
        );

        if (conflict || !time) {
            bookingAlert.textContent = translations[currentLang].err_slot_taken;
            bookingAlert.style.display = "block";
            return;
        }

        const newBooking = {
            id: Date.now(),
            name,
            phone,
            barber,
            service,
            date,
            time
        };

        bookings.push(newBooking);
        saveBookings(bookings);
        updateAvailableTimeSlots();
        renderBookingsHistory();

        // Show visual confirmation card
        receiptDetails.innerHTML = `
            <p><span>${translations[currentLang].form_name.replace(" *", "")}:</span> <strong>${name}</strong></p>
            <p><span>${translations[currentLang].form_phone.replace(" *", "")}:</span> <strong>${phone}</strong></p>
            <p><span>${translations[currentLang].form_barber.replace(" *", "")}:</span> <strong>${barber}</strong></p>
            <p><span>${translations[currentLang].form_service.replace(" *", "")}:</span> <strong>${service}</strong></p>
            <p><span>${translations[currentLang].form_date.replace(" *", "")}:</span> <strong>${date}</strong></p>
            <p><span>${translations[currentLang].form_time.replace(" *", "")}:</span> <strong class="gold-text">${time}</strong></p>
        `;

        bookingForm.style.display = "none";
        bookingConfirmation.style.display = "block";
    });

    document.getElementById("newBookingBtn").addEventListener("click", () => {
        bookingConfirmation.style.display = "none";
        bookingForm.style.display = "block";
        bookingForm.reset();
        const today = new Date().toISOString().split("T")[0];
        bookingDateInput.value = today;
        updateAvailableTimeSlots();
    });

    function renderBookingsHistory() {
        const listEl = document.getElementById("bookingsHistoryList");
        const bookings = getSavedBookings();

        if (bookings.length === 0) {
            listEl.innerHTML = `<p style="font-size:0.85rem; color:var(--text-secondary);">${translations[currentLang].no_bookings}</p>`;
            return;
        }

        listEl.innerHTML = bookings.map(b => `
            <div class="history-item">
                <div>
                    <strong>${b.service}</strong> — <span class="gold-text">${b.barber}</span><br>
                    <span><i class="fa-regular fa-calendar"></i> ${b.date} | <i class="fa-regular fa-clock"></i> ${b.time} (${b.name})</span>
                </div>
                <button type="button" class="cancel-booking-btn" data-id="${b.id}" title="Bekor qilish">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `).join("");

        document.querySelectorAll(".cancel-booking-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const id = Number(btn.getAttribute("data-id"));
                const updated = getSavedBookings().filter(item => item.id !== id);
                saveBookings(updated);
                updateAvailableTimeSlots();
                renderBookingsHistory();
            });
        });
    }

    // =========================================================
    // MULTILINGUAL SWITCHER (UZ / RU / EN)
    // =========================================================
    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem("royal_barber_lang", lang);
        document.documentElement.lang = lang;

        // Update active button state
        document.querySelectorAll(".lang-btn").forEach(btn => {
            btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
        });

        // Update static text nodes
        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        // Re-render dynamic components in selected language
        renderServices();
        renderBarbers();
        renderPricing();
        const activeFilter = document.querySelector(".filter-btn.active")?.getAttribute("data-filter") || "all";
        renderGallery(activeFilter);
        renderTestimonials();
        updateAvailableTimeSlots();
        renderBookingsHistory();
    }

    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            applyLanguage(btn.getAttribute("data-lang"));
        });
    });

    // =========================================================
    // SCROLL REVEAL OBSERVER
    // =========================================================
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

    // =========================================================
    // INITIALIZE APPLICATION
    // =========================================================
    initBookingSelects();
    applyLanguage(currentLang);
});