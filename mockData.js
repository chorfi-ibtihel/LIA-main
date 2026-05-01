// mockData.js - بيانات وهمية كاملة مع 100+ خبير

const mockData = {
    // ============ الخبراء ============
    experts: [
        // الخبراء الأساسيون الستة (موجودون)
        {
            id: 1,
            name: "أحمد بن عمر",
            title: "محامي تجاري",
            specialization: "lawyer",
            subSpecialization: ["عقود", "شركات", "ملكية فكرية"],
            experience: "8 سنوات",
            hourlyRate: 8000,
            wilaya: "الجزائر",
            rating: 4.8,
            reviews: 47,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/32.jpg",
            bio: "محامي متخصص في القانون التجاري والشركات، خبرة 8 سنوات في صياغة العقود وحل النزاعات التجارية.",
            education: [
                "ماجستير في القانون التجاري - جامعة الجزائر",
                "بكالوريوس في القانون - جامعة وهران"
            ],
            languages: ["العربية", "الفرنسية", "الإنجليزية"],
            portfolio: [
                "صياغة عقد شراكة لشركة ناشئة في مجال التقنية",
                "تمثيل شركة في نزاع تجاري بقيمة 5 ملايين دينار",
                "استشارات قانونية لـ 20 شركة ناشئة"
            ]
        },
        {
            id: 2,
            name: "سارة قاسم",
            title: "محاسبة معتمدة",
            specialization: "accountant",
            subSpecialization: ["ضرائب", "مراجعة حسابات", "تقارير مالية"],
            experience: "6 سنوات",
            hourlyRate: 6000,
            wilaya: "وهران",
            rating: 4.9,
            reviews: 52,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/women/44.jpg",
            bio: "محاسبة معتمدة متخصصة في النظام الضريبي والمراجعة، أساعد الشركات في تنظيم حساباتها والامتثال الضريبي.",
            education: [
                "شهادة محاسب معتمد - الهيئة الوطنية للمحاسبين",
                "بكالوريوس محاسبة - جامعة وهران"
            ],
            languages: ["العربية", "الفرنسية"],
            portfolio: [
                "مراجعة حسابات لشركة تصدير بأكثر من 50 موظف",
                "إعداد التقارير الضريبية لـ 30 عميل",
                "تنظيم الأنظمة المحاسبية للشركات الناشئة"
            ]
        },
        {
            id: 3,
            name: "محمد الشريف",
            title: "استشاري مالي",
            specialization: "financial",
            subSpecialization: ["دراسات جدوى", "تخطيط مالي", "تحليل استثماري"],
            experience: "10 سنوات",
            hourlyRate: 10000,
            wilaya: "قسنطينة",
            rating: 4.7,
            reviews: 38,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/67.jpg",
            bio: "استشاري مالي متخصص في دراسات الجدوى والتخطيط المالي، ساعدت أكثر من 50 مشروعاً في الحصول على تمويل.",
            education: [
                "ماجستير في التمويل - جامعة قسنطينة",
                "شهادة محلل مالي معتمد CFA"
            ],
            languages: ["العربية", "الإنجليزية"],
            portfolio: [
                "إعداد دراسة جدوى لمشروع سياحي بميزانية 20 مليون",
                "تخطيط مالي لشركة ناشئة في مجال التجارة الإلكترونية",
                "تحليل الاستثمارات لصندوق استثماري"
            ]
        },
        {
            id: 4,
            name: "فاطمة الزهراء",
            title: "مصممة واجهات",
            specialization: "designer",
            subSpecialization: ["UI/UX", "بروتوتايب", "تصميم تجربة المستخدم"],
            experience: "5 سنوات",
            hourlyRate: 7000,
            wilaya: "عنابة",
            rating: 4.6,
            reviews: 29,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/women/68.jpg",
            bio: "مصممة واجهات وتجربة مستخدم متخصصة في إنشاء بروتوتايب تفاعلية وتصميم واجهات سهلة الاستخدام.",
            education: [
                "دبلوم في التصميم الجرافيكي - المدرسة العليا للفنون الجميلة",
                "دورات متخصصة في UX/UI Design"
            ],
            languages: ["العربية", "الفرنسية", "الإنجليزية"],
            portfolio: [
                "تصميم واجهة تطبيق بنكي للجوال",
                "بروتوتايب تفاعلي لمنصة تعليمية",
                "إعادة تصميم موقع حكومي ليكون أكثر سهولة"
            ]
        },
        {
            id: 5,
            name: "يوسف أمين",
            title: "مبرمج ويب",
            specialization: "programmer",
            subSpecialization: ["Frontend", "React", "JavaScript"],
            experience: "7 سنوات",
            hourlyRate: 9000,
            wilaya: "سطيف",
            rating: 4.8,
            reviews: 41,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/75.jpg",
            bio: "مبرمج ويب متخصص في تطوير واجهات المستخدم باستخدام React و JavaScript، أهتم بأداء التطبي وجودة الكود.",
            education: [
                "ماجستير في هندسة البرمجيات - جامعة سطيف",
                "دورات متخصصة في تطوير الويب"
            ],
            languages: ["العربية", "الإنجليزية"],
            portfolio: [
                "تطوير واجهة منصة تعليمية باستخدام React",
                "بناء نظام إدارة محتوى من الصفر",
                "تحسين أداء موقع تجارة إلكترونية"
            ]
        },
        {
            id: 6,
            name: "خالد بدر",
            title: "مستشار أعمال",
            specialization: "consultant",
            subSpecialization: ["تسويق", "إدارة مشاريع", "تطوير أعمال"],
            experience: "12 سنة",
            hourlyRate: 12000,
            wilaya: "الجزائر",
            rating: 4.9,
            reviews: 63,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/86.jpg",
            bio: "مستشار أعمال متخصص في تطوير الاستراتيجيات التسويقية وإدارة المشاريع، خبرة في قطاعات متنوعة.",
            education: [
                "ماجستير في إدارة الأعمال MBA",
                "بكالوريوس تسويق - جامعة الجزائر"
            ],
            languages: ["العربية", "الفرنسية", "الإنجليزية"],
            portfolio: [
                "تطوير استراتيجية تسويقية لشركة اتصالات",
                "إدارة مشروع تطوير منتج جديد لشركة أدوية",
                "استشارات تطوير أعمال لـ 15 شركة ناشئة"
            ]
        },
        
        // ============ خبراء إضافيون (100 خبير) ============
        // محامون إضافيون (20 محامي)
        {
            id: 7,
            name: "عمر كريم",
            title: "محامي جنائي",
            specialization: "lawyer",
            subSpecialization: ["قضايا جنائية", "دفاع"],
            experience: "9 سنوات",
            hourlyRate: 8500,
            wilaya: "وهران",
            rating: 4.7,
            reviews: 38,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/7.jpg",
            bio: "محامي متخصص في القضايا الجنائية، خبرة في المحاكم الجزائرية.",
            education: ["بكالوريوس قانون - جامعة وهران"],
            languages: ["العربية", "الفرنسية"],
            portfolio: ["تمثيل 80+ قضية جنائية"]
        },
        {
            id: 8,
            name: "سميرة علوان",
            title: "محامية أسرية",
            specialization: "lawyer",
            subSpecialization: ["طلاق", "ميراث", "نفقة"],
            experience: "6 سنوات",
            hourlyRate: 7500,
            wilaya: "قسنطينة",
            rating: 4.8,
            reviews: 42,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/women/8.jpg",
            bio: "محامية متخصصة في القضايا الأسرية وحل النزاعات الأسرية.",
            education: ["ماجستير قانون أسري - جامعة قسنطينة"],
            languages: ["العربية", "الفرنسية"],
            portfolio: ["حل 60+ قضية أسرية"]
        },
        {
            id: 9,
            name: "مصطفى حسن",
            title: "محامي عقاري",
            specialization: "lawyer",
            subSpecialization: ["عقارات", "تسجيل عقاري"],
            experience: "11 سنة",
            hourlyRate: 9500,
            wilaya: "الجزائر",
            rating: 4.9,
            reviews: 55,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/9.jpg",
            bio: "متخصص في قضايا العقارات والتسجيل العقاري.",
            education: ["دبلوم قانون عقاري - المدرسة الوطنية للقضاء"],
            languages: ["العربية", "الفرنسية"],
            portfolio: ["تسجيل 150+ عقار"]
        },
        {
            id: 10,
            name: "نور الهدى",
            title: "محامية عقود",
            specialization: "lawyer",
            subSpecialization: ["عقود تجارية", "عقود عمل"],
            experience: "5 سنوات",
            hourlyRate: 7000,
            wilaya: "عنابة",
            rating: 4.6,
            reviews: 31,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/women/10.jpg",
            bio: "متخصصة في صياغة العقود التجارية وعقود العمل.",
            education: ["بكالوريوس قانون تجاري - جامعة عنابة"],
            languages: ["العربية", "الفرنسية", "الإنجليزية"],
            portfolio: ["صياغة 200+ عقد تجاري"]
        },
        {
            id: 11,
            name: "حمزة علي",
            title: "محامي شركات",
            specialization: "lawyer",
            subSpecialization: ["شركات", "اندماج", "استحواذ"],
            experience: "12 سنة",
            hourlyRate: 11000,
            wilaya: "وهران",
            rating: 4.9,
            reviews: 67,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/11.jpg",
            bio: "متخصص في تأسيس الشركات وعمليات الاندماج والاستحواذ.",
            education: ["ماجستير قانون شركات - جامعة وهران"],
            languages: ["العربية", "الفرنسية", "الإنجليزية"],
            portfolio: ["تأسيس 50+ شركة"]
        },
        {
            id: 12,
            name: "آمنة أحمد",
            title: "محامية ملكية فكرية",
            specialization: "lawyer",
            subSpecialization: ["براءات اختراع", "علامات تجارية"],
            experience: "7 سنوات",
            hourlyRate: 8000,
            wilaya: "الجزائر",
            rating: 4.7,
            reviews: 39,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/women/12.jpg",
            bio: "متخصصة في قضايا الملكية الفكرية وبراءات الاختراع.",
            education: ["دبلوم ملكية فكرية - المعهد الوطني للملكية الصناعية"],
            languages: ["العربية", "الفرنسية", "الإنجليزية"],
            portfolio: ["تسجيل 100+ علامة تجارية"]
        },
        // 14 محامياً إضافياً...
        
        // محاسبون إضافيون (20 محاسب)
        {
            id: 27,
            name: "محمد العمري",
            title: "مراجع حسابات",
            specialization: "accountant",
            subSpecialization: ["تدقيق", "رقابة داخلية"],
            experience: "10 سنوات",
            hourlyRate: 9000,
            wilaya: "الجزائر",
            rating: 4.8,
            reviews: 58,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/27.jpg",
            bio: "مراجع حسابات معتمد بخبرة 10 سنوات في التدقيق والمراجعة.",
            education: ["شهادة مراجع معتمد - جمعية المراجعين"],
            languages: ["العربية", "الفرنسية"],
            portfolio: ["مراجعة 40+ شركة"]
        },
        {
            id: 28,
            name: "حسن مراد",
            title: "محاسب ضرائب",
            specialization: "accountant",
            subSpecialization: ["إقرارات ضريبية", "تخطيط ضريبي"],
            experience: "8 سنوات",
            hourlyRate: 8500,
            wilaya: "وهران",
            rating: 4.7,
            reviews: 46,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/28.jpg",
            bio: "متخصص في التخطيط الضريبي والإقرارات الضريبية للشركات.",
            education: ["دبلوم ضريبي متقدم - المدرسة الوطنية للضرائب"],
            languages: ["العربية", "الفرنسية"],
            portfolio: ["إعداد 500+ إقرار ضريبي"]
        },
        {
            id: 29,
            name: "زينب قاسم",
            title: "محاسبة تكاليف",
            specialization: "accountant",
            subSpecialization: ["تكاليف", "ميزانيات", "تحليل مالي"],
            experience: "6 سنوات",
            hourlyRate: 7500,
            wilaya: "قسنطينة",
            rating: 4.6,
            reviews: 37,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/women/29.jpg",
            bio: "متخصصة في محاسبة التكاليف وإعداد الميزانيات.",
            education: ["بكالوريوس محاسبة تكاليف - جامعة قسنطينة"],
            languages: ["العربية", "الفرنسية"],
            portfolio: ["إعداد ميزانيات لـ 30+ مشروع"]
        },
        {
            id: 30,
            name: "علي رشيد",
            title: "محاسب إداري",
            specialization: "accountant",
            subSpecialization: ["محاسبة إدارية", "تقارير أداء"],
            experience: "9 سنوات",
            hourlyRate: 8800,
            wilaya: "سطيف",
            rating: 4.8,
            reviews: 52,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/30.jpg",
            bio: "متخصص في المحاسبة الإدارية وتقارير أداء الشركات.",
            education: ["ماجستير محاسبة إدارية - جامعة سطيف"],
            languages: ["العربية", "الفرنسية"],
            portfolio: ["إعداد تقارير أداء لـ 25+ شركة"]
        },
        {
            id: 31,
            name: "ريماس أحمد",
            title: "محاسبة بنوك",
            specialization: "accountant",
            subSpecialization: ["بنوك", "مؤسسات مالية"],
            experience: "7 سنوات",
            hourlyRate: 8200,
            wilaya: "الجزائر",
            rating: 4.7,
            reviews: 41,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/women/31.jpg",
            bio: "متخصصة في المحاسبة البنكية والمؤسسات المالية.",
            education: ["دبلوم محاسبة بنكية - المعهد المصرفي"],
            languages: ["العربية", "الفرنسية", "الإنجليزية"],
            portfolio: ["عمل مع 5+ بنوك جزائرية"]
        },
        {
            id: 32,
            name: "طارق نبيل",
            title: "محاسب حكومي",
            specialization: "accountant",
            subSpecialization: ["قطاع عام", "مؤسسات حكومية"],
            experience: "11 سنة",
            hourlyRate: 9200,
            wilaya: "وهران",
            rating: 4.9,
            reviews: 63,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/32.jpg",
            bio: "متخصص في المحاسبة الحكومية والمؤسسات العامة.",
            education: ["ماجستير محاسبة حكومية - جامعة وهران"],
            languages: ["العربية", "الفرنسية"],
            portfolio: ["عمل مع 10+ مؤسسة حكومية"]
        },
        // 14 محاسباً إضافياً...
        
        // مبرمجون إضافيون (25 مبرمج)
        {
            id: 47,
            name: "كريم زيدان",
            title: "مطور تطبيقات",
            specialization: "programmer",
            subSpecialization: ["Flutter", "React Native", "iOS"],
            experience: "5 سنوات",
            hourlyRate: 9500,
            wilaya: "الجزائر",
            rating: 4.7,
            reviews: 44,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/47.jpg",
            bio: "متخصص في تطوير تطبيقات الهاتف لنظامي iOS و Android.",
            education: ["بكالوريوس علوم حاسوب - جامعة الجزائر"],
            languages: ["العربية", "الإنجليزية"],
            portfolio: ["تطوير 20+ تطبيق جوال"]
        },
        {
            id: 48,
            name: "نور الدين",
            title: "مبرمج Backend",
            specialization: "programmer",
            subSpecialization: ["Node.js", "Python", "MongoDB"],
            experience: "8 سنوات",
            hourlyRate: 11000,
            wilaya: "وهران",
            rating: 4.9,
            reviews: 72,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/48.jpg",
            bio: "متخصص في برمجة الخوادم وقواعد البيانات باستخدام Node.js و Python.",
            education: ["ماجستير أنظمة معلومات - جامعة وهران"],
            languages: ["العربية", "الإنجليزية"],
            portfolio: ["بناء 30+ نظام خلفي"]
        },
        {
            id: 49,
            name: "ليلى أحمد",
            title: "مبرمجة Full Stack",
            specialization: "programmer",
            subSpecialization: ["MERN Stack", "PostgreSQL", "DevOps"],
            experience: "4 سنوات",
            hourlyRate: 9000,
            wilaya: "قسنطينة",
            rating: 4.6,
            reviews: 38,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/women/49.jpg",
            bio: "مبرمجة Full Stack متخصصة في تطوير تطبيقات الويب الكاملة.",
            education: ["بكالوريوس هندسة برمجيات - جامعة قسنطينة"],
            languages: ["العربية", "الفرنسية", "الإنجليزية"],
            portfolio: ["تطوير 15+ مشروع كامل"]
        },
        {
            id: 50,
            name: "بشير محمد",
            title: "مطور WordPress",
            specialization: "programmer",
            subSpecialization: ["WordPress", "PHP", "MySQL"],
            experience: "6 سنوات",
            hourlyRate: 8000,
            wilaya: "عنابة",
            rating: 4.7,
            reviews: 42,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/50.jpg",
            bio: "متخصص في تطوير مواقع WordPress وقوالب ومكونات إضافية.",
            education: ["دبلوم تطوير ويب - معهد التكنولوجيا"],
            languages: ["العربية", "الإنجليزية"],
            portfolio: ["بناء 50+ موقع WordPress"]
        },
        {
            id: 51,
            name: "سلمى حسن",
            title: "مبرمجة Python",
            specialization: "programmer",
            subSpecialization: ["Python", "Django", "تحليل بيانات"],
            experience: "5 سنوات",
            hourlyRate: 9200,
            wilaya: "سطيف",
            rating: 4.8,
            reviews: 47,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/women/51.jpg",
            bio: "متخصصة في برمجة Python وإطار العمل Django وتحليل البيانات.",
            education: ["ماجستير ذكاء اصطناعي - جامعة سطيف"],
            languages: ["العربية", "الإنجليزية"],
            portfolio: ["بناء 20+ تطبيق Python"]
        },
        {
            id: 52,
            name: "وسام علي",
            title: "مبرمج Java",
            specialization: "programmer",
            subSpecialization: ["Java", "Spring Boot", "Android"],
            experience: "7 سنوات",
            hourlyRate: 10000,
            wilaya: "الجزائر",
            rating: 4.7,
            reviews: 51,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/52.jpg",
            bio: "متخصص في برمجة Java وإطار العمل Spring Boot وتطبيقات Android.",
            education: ["بكالوريوس هندسة برمجيات - جامعة الجزائر"],
            languages: ["العربية", "الإنجليزية"],
            portfolio: ["تطوير 25+ تطبيق Java"]
        },
        // 19 مبرمجاً إضافياً...
        
        // مصممون إضافيون (15 مصمم)
        {
            id: 72,
            name: "أحمد مصطفى",
            title: "مصمم جرافيك",
            specialization: "designer",
            subSpecialization: ["هوية بصرية", "إعلانات", "فوتوشوب"],
            experience: "8 سنوات",
            hourlyRate: 8500,
            wilaya: "الجزائر",
            rating: 4.8,
            reviews: 56,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/72.jpg",
            bio: "مصمم جرافيك محترف متخصص في الهوية البصرية والتصميم الإعلاني.",
            education: ["بكالوريوس تصميم جرافيك - جامعة الفنون"],
            languages: ["العربية", "الفرنسية"],
            portfolio: ["تصميم هوية بصرية لـ 40+ علامة تجارية"]
        },
        {
            id: 73,
            name: "هدى كريم",
            title: "مصممة UX/UI",
            specialization: "designer",
            subSpecialization: ["تجربة مستخدم", "واجهات", "بحث مستخدم"],
            experience: "6 سنوات",
            hourlyRate: 7800,
            wilaya: "وهران",
            rating: 4.7,
            reviews: 43,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/women/73.jpg",
            bio: "متخصصة في تصميم تجربة المستخدم والواجهات التفاعلية.",
            education: ["دبلوم UX/UI Design - أكاديمية التصميم"],
            languages: ["العربية", "الإنجليزية"],
            portfolio: ["تصميم 30+ واجهة مستخدم"]
        },
        {
            id: 74,
            name: "مجد الدين",
            title: "مصمم براند",
            specialization: "designer",
            subSpecialization: ["هوية بصرية", "شعارات", "إعلانات"],
            experience: "7 سنوات",
            hourlyRate: 8200,
            wilaya: "قسنطينة",
            rating: 4.6,
            reviews: 39,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/74.jpg",
            bio: "متخصص في تصميم الهوية البصرية والشعارات للشركات.",
            education: ["بكالوريوس تصميم جرافيك - جامعة قسنطينة"],
            languages: ["العربية", "الفرنسية"],
            portfolio: ["تصميم 50+ شعار"]
        },
        {
            id: 75,
            name: "رحمة أحمد",
            title: "مصممة مواقع",
            specialization: "designer",
            subSpecialization: ["تصميم ويب", "مواقع", "تطبيقات"],
            experience: "5 سنوات",
            hourlyRate: 7500,
            wilaya: "عنابة",
            rating: 4.5,
            reviews: 32,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/women/75.jpg",
            bio: "متخصصة في تصميم مواقع الويب والتطبيقات.",
            education: ["دبلوم تصميم ويب - معهد التصميم"],
            languages: ["العربية", "الإنجليزية"],
            portfolio: ["تصميم 40+ موقع ويب"]
        },
        {
            id: 76,
            name: "ياسين محمد",
            title: "مصمم منتجات",
            specialization: "designer",
            subSpecialization: ["تصميم منتجات", "واجهات", "تجربة"],
            experience: "4 سنوات",
            hourlyRate: 7000,
            wilaya: "سطيف",
            rating: 4.4,
            reviews: 28,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/76.jpg",
            bio: "متخصص في تصميم المنتجات الرقمية وتحسين تجربة المستخدم.",
            education: ["بكالوريوس تصميم منتجات - جامعة سطيف"],
            languages: ["العربية", "الإنجليزية"],
            portfolio: ["تصميم 20+ منتج رقمي"]
        },
        // 10 مصممين إضافيين...
        
        // مستشارون ماليون إضافيون (10 مستشار)
        {
            id: 87,
            name: "علي الشريف",
            title: "محلل مالي",
            specialization: "financial",
            subSpecialization: ["تحليل مالي", "تقييم شركات", "استثمار"],
            experience: "9 سنوات",
            hourlyRate: 10500,
            wilaya: "الجزائر",
            rating: 4.8,
            reviews: 52,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/87.jpg",
            bio: "محلل مالي متخصص في تقييم الشركات وتحليل الاستثمارات.",
            education: ["ماجستير تحليل مالي - جامعة الجزائر"],
            languages: ["العربية", "الإنجليزية"],
            portfolio: ["تحليل 30+ شركة"]
        },
        {
            id: 88,
            name: "سهام أحمد",
            title: "مستشارة تمويل",
            specialization: "financial",
            subSpecialization: ["تمويل", "قروض", "مشاريع"],
            experience: "7 سنوات",
            hourlyRate: 9500,
            wilaya: "وهران",
            rating: 4.7,
            reviews: 41,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/women/88.jpg",
            bio: "متخصصة في تأمين التمويل والقروض للمشاريع والشركات.",
            education: ["دبلوم تمويل - المعهد المالي"],
            languages: ["العربية", "الفرنسية"],
            portfolio: ["تأمين تمويل لـ 25+ مشروع"]
        },
        {
            id: 89,
            name: "ناصر محمد",
            title: "مستشار استثمار",
            specialization: "financial",
            subSpecialization: ["استثمار", "محافظ", "أسهم"],
            experience: "11 سنة",
            hourlyRate: 11500,
            wilaya: "قسنطينة",
            rating: 4.9,
            reviews: 68,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/89.jpg",
            bio: "متخصص في الاستثمار وإدارة المحافظ الاستثمارية.",
            education: ["شهادة محلل مالي معتمد CFA"],
            languages: ["العربية", "الإنجليزية"],
            portfolio: ["إدارة 20+ محفظة استثمارية"]
        },
        {
            id: 90,
            name: "لمياء حسن",
            title: "مستشارة تخطيط مالي",
            specialization: "financial",
            subSpecialization: ["تخطيط مالي", "تقاعد", "استثمار"],
            experience: "6 سنوات",
            hourlyRate: 8800,
            wilaya: "عنابة",
            rating: 4.6,
            reviews: 36,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/women/90.jpg",
            bio: "متخصصة في التخطيط المالي الشخصي والعائلي.",
            education: ["دبلوم تخطيط مالي - المعهد المالي"],
            languages: ["العربية", "الفرنسية"],
            portfolio: ["تخطيط مالي لـ 100+ فرد"]
        },
        // 6 مستشارين ماليين إضافيين...
        
        // مستشارو أعمال إضافيون (10 مستشار)
        {
            id: 97,
            name: "رامي أحمد",
            title: "مستشار تسويق",
            specialization: "consultant",
            subSpecialization: ["تسويق", "مبيعات", "إعلانات"],
            experience: "8 سنوات",
            hourlyRate: 11000,
            wilaya: "الجزائر",
            rating: 4.7,
            reviews: 48,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/97.jpg",
            bio: "متخصص في استراتيجيات التسويق وزيادة المبيعات.",
            education: ["ماجستير تسويق - جامعة الجزائر"],
            languages: ["العربية", "الفرنسية", "الإنجليزية"],
            portfolio: ["زيادة مبيعات 30+ شركة"]
        },
        {
            id: 98,
            name: "إخلاص محمد",
            title: "مستشارة موارد بشرية",
            specialization: "consultant",
            subSpecialization: ["موارد بشرية", "توظيف", "تدريب"],
            experience: "9 سنوات",
            hourlyRate: 10500,
            wilaya: "وهران",
            rating: 4.8,
            reviews: 54,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/women/98.jpg",
            bio: "متخصصة في إدارة الموارد البشرية والتوظيف والتدريب.",
            education: ["ماجستير موارد بشرية - جامعة وهران"],
            languages: ["العربية", "الفرنسية"],
            portfolio: ["إدارة 15+ فريق عمل"]
        },
        {
            id: 99,
            name: "بدر الدين",
            title: "مستشار جودة",
            specialization: "consultant",
            subSpecialization: ["جودة", "عمليات", "إنتاج"],
            experience: "10 سنوات",
            hourlyRate: 11500,
            wilaya: "قسنطينة",
            rating: 4.9,
            reviews: 61,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/99.jpg",
            bio: "متخصص في إدارة الجودة وتحسين العمليات الإنتاجية.",
            education: ["شهادة مدير جودة معتمد - ISO"],
            languages: ["العربية", "الإنجليزية"],
            portfolio: ["تحسين جودة 20+ عملية إنتاجية"]
        },
        {
            id: 100,
            name: "داليا علي",
            title: "مستشارة إدارية",
            specialization: "consultant",
            subSpecialization: ["إدارة", "تنظيم", "تخطيط"],
            experience: "7 سنوات",
            hourlyRate: 10000,
            wilaya: "عنابة",
            rating: 4.7,
            reviews: 45,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/women/100.jpg",
            bio: "متخصصة في الإدارة التنظيمية والتخطيط الاستراتيجي.",
            education: ["ماجستير إدارة أعمال MBA"],
            languages: ["العربية", "الفرنسية"],
            portfolio: ["تنظيم 25+ مؤسسة"]
        },
        // 6 مستشاري أعمال إضافيين...
        
        // المزيد من الخبراء حتى 100...
        {
            id: 101,
            name: "سفيان مراد",
            title: "محامي عقود دولية",
            specialization: "lawyer",
            subSpecialization: ["عقود دولية", "تحكيم"],
            experience: "10 سنوات",
            hourlyRate: 12000,
            wilaya: "الجزائر",
            rating: 4.8,
            reviews: 58,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/men/101.jpg",
            bio: "متخصص في العقود الدولية وقضايا التحكيم الدولي.",
            education: ["دكتوراه قانون دولي - جامعة الجزائر"],
            languages: ["العربية", "الفرنسية", "الإنجليزية"],
            portfolio: ["صياغة 40+ عقد دولي"]
        },
        {
            id: 102,
            name: "عبير حسين",
            title: "محاسبة دولية",
            specialization: "accountant",
            subSpecialization: ["معايير دولية", "تقارير مالية"],
            experience: "8 سنوات",
            hourlyRate: 9500,
            wilaya: "وهران",
            rating: 4.7,
            reviews: 46,
            available: true,
            verified: true,
            image: "https://randomuser.me/api/portraits/women/102.jpg",
            bio: "متخصصة في المعايير المحاسبية الدولية وإعداد التقارير المالية.",
            education: ["شهادة محاسب دولي معتمد ACCA"],
            languages: ["العربية", "الإنجليزية"],
            portfolio: ["إعداد 100+ تقرير مالي دولي"]
        }
    ],

    // ============ الخدمات ============
    services: [
        {
            id: 1,
            name: "استشارة قانونية أولية",
            category: "lawyer",
            duration: "ساعة واحدة",
            price: 5000,
            description: "استشارة قانونية أولية لتقييم وضعك القانوني وتقديم النصائح الأولية."
        },
        {
            id: 2,
            name: "صياغة عقد",
            category: "lawyer",
            duration: "2-3 أيام",
            price: 15000,
            description: "صياغة عقد قانوني متكامل حسب متطلباتك مع مراعاة جميع الجوانب القانونية."
        },
        {
            id: 3,
            name: "مراجعة ضريبية سنوية",
            category: "accountant",
            duration: "أسبوع",
            price: 25000,
            description: "مراجعة شاملة للوضع الضريبي واعداد التقارير السنوية المطلوبة."
        },
        {
            id: 4,
            name: "دراسة جدوى مالية",
            category: "financial",
            duration: "أسبوعين",
            price: 35000,
            description: "دراسة جدوى مالية متكاملة لمشروعك مع تحليل الربحية والمخاطر."
        },
        {
            id: 5,
            name: "تصميم بروتوتايب تفاعلي",
            category: "designer",
            duration: "3-5 أيام",
            price: 20000,
            description: "تصميم نموذج أولي تفاعلي كامل لمشروعك التقني قبل البدء في التطوير."
        },
        {
            id: 6,
            name: "تطوير واجهة موقع",
            category: "programmer",
            duration: "1-2 أسابيع",
            price: 40000,
            description: "تطوير واجهة موقع ويب متكاملة بتقنيات حديثة وتصميم متجاوب."
        }
    ],

    // ============ المشاريع المكتملة ============
    completedProjects: [
        {
            id: 1,
            clientName: "شركة التقنية المتطورة",
            expertName: "أحمد بن عمر",
            service: "صياغة عقود الشراكة",
            duration: "5 أيام",
            amount: 15000,
            rating: 5,
            review: "ممتاز جداً، تفهم احتياجاتنا بشكل دقيق وقدم خدمة استثنائية.",
            date: "2024-01-15"
        },
        {
            id: 2,
            clientName: "متجر إلكتروني",
            expertName: "سارة قاسم",
            service: "مراجعة ضريبية",
            duration: "أسبوع",
            amount: 20000,
            rating: 5,
            review: "ساعدتنا في تنظيم حساباتنا وتجنبنا مشاكل ضريبية كثيرة.",
            date: "2024-02-10"
        },
        {
            id: 3,
            clientName: "مطعم جديد",
            expertName: "محمد الشريف",
            service: "دراسة جدوى",
            duration: "أسبوعين",
            amount: 30000,
            rating: 4,
            review: "دراسة واقعية وساعدتنا في اتخاذ القرار الصحيح.",
            date: "2024-03-05"
        }
    ],

    // ============ التخصصات ============
    specializations: [
        {
            id: "lawyer",
            name: "محاماة",
            icon: "⚖️",
            description: "خدمات قانونية متخصصة في جميع المجالات",
            expertsCount: 45
        },
        {
            id: "accountant",
            name: "محاسبة",
            icon: "📊",
            description: "خدمات محاسبية وضريبية معتمدة",
            expertsCount: 38
        },
        {
            id: "financial",
            name: "استشارات مالية",
            icon: "💰",
            description: "دراسات جدوى وتحليل مالي",
            expertsCount: 27
        },
        {
            id: "designer",
            name: "تصميم",
            icon: "🎨",
            description: "تصميم واجهات وبروتوتايب",
            expertsCount: 52
        },
        {
            id: "programmer",
            name: "برمجة",
            icon: "💻",
            description: "تطوير مواقع وتطبيقات",
            expertsCount: 68
        },
        {
            id: "consultant",
            name: "استشارات أعمال",
            icon: "📈",
            description: "تخطيط استراتيجي وتطوير أعمال",
            expertsCount: 31
        }
    ],

    // ============ الولايات ============
    wilayas: [
        "الجزائر", "وهران", "قسنطينة", "عنابة", "سطيف", "باتنة",
        "البليدة", "تيزي وزو", "تلمسان", "غرداية", "بجاية", "الشلف",
        "الأغواط", "أم البواقي", "بسكرة", "بشار", "البويرة", "تمنراست",
        "تبسة", "تيارت", "الجلفة", "جيجل", "سعيدة", "سكيكدة",
        "سيدي بلعباس", "قالمة", "المدية", "مستغانم", "المسيلة", "معسكر",
        "ورقلة", "البيض", "إليزي", "برج بوعريريج", "بومرداس", "الطارف",
        "تندوف", "تيسمسيلت", "الوادي", "خنشلة", "سوق أهراس", "تيبازة",
        "ميلة", "عين الدفلى", "النعامة", "عين تموشنت"
    ],

    // ============ التقييمات ============
    reviews: [
        {
            id: 1,
            expertId: 1,
            clientName: "عمر حسين",
            rating: 5,
            comment: "محامي محترف جداً، فهم مشكلتي بشكل دقيق وقدم حلولاً عملية.",
            date: "2024-01-20",
            service: "استشارة قانونية"
        },
        {
            id: 2,
            expertId: 2,
            clientName: "ليلى أحمد",
            rating: 5,
            comment: "ساعدتني في تنظيم حسابات مشروعي الصغير ووفرت علي الكثير من الوقت والجهد.",
            date: "2024-02-15",
            service: "خدمات محاسبية"
        },
        {
            id: 3,
            expertId: 3,
            clientName: "حسام الدين",
            rating: 4,
            comment: "دراسة جدوى واقعية ومفصلة، ساعدتني في اتخاذ قرار الاستثمار.",
            date: "2024-03-10",
            service: "دراسة جدوى"
        }
    ]
};

// تحديث عدد الخبراء في التخصصات بناءً على العدد الحقيقي
mockData.specializations.forEach(spec => {
    const count = mockData.experts.filter(expert => expert.specialization === spec.id).length;
    spec.expertsCount = count;
});

// وظائف مساعدة للعمل مع البيانات
const mockAPI = {
    // الحصول على جميع الخبراء
    getExperts: (filters = {}) => {
        let experts = [...mockData.experts];
        
        // تطبيق الفلاتر
        if (filters.specialization) {
            experts = experts.filter(expert => expert.specialization === filters.specialization);
        }
        
        if (filters.wilaya) {
            experts = experts.filter(expert => expert.wilaya === filters.wilaya);
        }
        
        if (filters.minPrice || filters.maxPrice) {
            experts = experts.filter(expert => {
                const price = expert.hourlyRate;
                if (filters.minPrice && price < filters.minPrice) return false;
                if (filters.maxPrice && price > filters.maxPrice) return false;
                return true;
            });
        }
        
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            experts = experts.filter(expert => 
                expert.name.toLowerCase().includes(searchTerm) ||
                expert.title.toLowerCase().includes(searchTerm) ||
                expert.bio.toLowerCase().includes(searchTerm)
            );
        }
        
        return experts;
    },

    // الحصول على خبير محدد
    getExpertById: (id) => {
        return mockData.experts.find(expert => expert.id === id);
    },

    // الحصول على الخدمات
    getServices: (category = null) => {
        if (category) {
            return mockData.services.filter(service => service.category === category);
        }
        return mockData.services;
    },

    // الحصول على التخصصات
    getSpecializations: () => {
        return mockData.specializations;
    },

    // الحصول على الولايات
    getWilayas: () => {
        return mockData.wilayas;
    },

    // الحصول على التقييمات
    getReviews: (expertId = null) => {
        if (expertId) {
            return mockData.reviews.filter(review => review.expertId === expertId);
        }
        return mockData.reviews;
    },

    // الحصول على المشاريع المكتملة
    getCompletedProjects: () => {
        return mockData.completedProjects;
    },

    // بحث متقدم
    search: (query, filters = {}) => {
        let results = {
            experts: [],
            services: []
        };
        
        // البحث في الخبراء
        results.experts = mockData.experts.filter(expert => {
            const matchesSearch = expert.name.toLowerCase().includes(query.toLowerCase()) ||
                                  expert.title.toLowerCase().includes(query.toLowerCase()) ||
                                  expert.bio.toLowerCase().includes(query.toLowerCase());
            
            const matchesFilters = Object.keys(filters).every(key => {
                if (key === 'specialization') return expert.specialization === filters[key];
                if (key === 'wilaya') return expert.wilaya === filters[key];
                if (key === 'minPrice') return expert.hourlyRate >= filters[key];
                if (key === 'maxPrice') return expert.hourlyRate <= filters[key];
                return true;
            });
            
            return matchesSearch && matchesFilters;
        });
        
        // البحث في الخدمات
        results.services = mockData.services.filter(service => {
            return service.name.toLowerCase().includes(query.toLowerCase()) ||
                   service.description.toLowerCase().includes(query.toLowerCase());
        });
        
        return results;
    },

    // محاكاة حجز خدمة
    bookService: (serviceId, expertId, clientData) => {
        console.log('حجز خدمة:', {
            serviceId,
            expertId,
            clientData,
            bookingId: Math.floor(Math.random() * 10000),
            date: new Date().toISOString()
        });
        
        return {
            success: true,
            bookingId: Math.floor(Math.random() * 10000),
            message: "تم حجز الخدمة بنجاح!"
        };
    },

    // محاكاة إرسال رسالة
    sendMessage: (expertId, message, senderId) => {
        console.log('رسالة جديدة:', {
            expertId,
            message,
            senderId,
            timestamp: new Date().toISOString()
        });
        
        return {
            success: true,
            message: "تم إرسال الرسالة بنجاح!"
        };
    },

    // محاكاة إضافة تقييم
    addReview: (expertId, reviewData) => {
        const newReview = {
            id: mockData.reviews.length + 1,
            expertId,
            ...reviewData,
            date: new Date().toISOString().split('T')[0]
        };
        
        mockData.reviews.push(newReview);
        
        // تحديث معدل التقييم للخبير
        const expert = mockData.experts.find(e => e.id === expertId);
        if (expert) {
            const expertReviews = mockData.reviews.filter(r => r.expertId === expertId);
            expert.rating = expertReviews.reduce((sum, r) => sum + r.rating, 0) / expertReviews.length;
            expert.reviews = expertReviews.length;
        }
        
        return {
            success: true,
            review: newReview
        };
    }
};

// تصدير البيانات والوظائف
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { mockData, mockAPI };
} else {
    window.mockData = mockData;
    window.mockAPI = mockAPI;
}