// generateExperts.js
function generateRandomExperts(count) {
    const firstNames = ["أحمد", "محمد", "يوسف", "خالد", "عمر", "مصطفى", 
                       "سارة", "فاطمة", "ليلى", "نور", "هدى", "آمنة"];
    const lastNames = ["الديب", "العمري", "الشريف", "بدر", "كريم", 
                      "حسين", "مبارك", "ناصر", "صبري", "رفاعي"];
    
    const wilayas = ["الجزائر", "وهران", "قسنطينة", "عنابة", "سطيف", 
                    "باتنة", "بجاية", "البليدة", "تيزي وزو", "تلمسان"];
    
    const specializations = [
        { id: "lawyer", titles: ["محامي تجاري", "محامي جنائي", "محامي عقارات"] },
        { id: "accountant", titles: ["محاسب معتمد", "مراجع حسابات", "محاسب ضرائب"] },
        { id: "programmer", titles: ["مبرمج ويب", "مطور تطبيقات", "مهندس برمجيات"] },
        { id: "designer", titles: ["مصمم واجهات", "مصمم جرافيك", "مصمم UI/UX"] },
        { id: "financial", titles: ["استشاري مالي", "محلل مالي", "مستشار استثمار"] },
        { id: "consultant", titles: ["مستشار أعمال", "مستشار تسويق", "مستشار إداري"] }
    ];
    
    const experts = [];
    
    for (let i = 0; i < count; i++) {
        const spec = specializations[Math.floor(Math.random() * specializations.length)];
        const title = spec.titles[Math.floor(Math.random() * spec.titles.length)];
        
        experts.push({
            id: 100 + i + 1, // نبدأ من 101 لتجنب التكرار مع البيانات الحالية
            name: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
            title: title,
            specialization: spec.id,
            subSpecialization: [],
            experience: `${Math.floor(Math.random() * 15) + 1} سنوات`,
            hourlyRate: Math.floor(Math.random() * 15000) + 3000,
            wilaya: wilayas[Math.floor(Math.random() * wilayas.length)],
            rating: parseFloat((3.5 + Math.random() * 1.5).toFixed(1)),
            reviews: Math.floor(Math.random() * 100) + 1,
            available: Math.random() > 0.3,
            verified: Math.random() > 0.5,
            image: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 100)}.jpg`,
            bio: `خبير ${spec.id === 'lawyer' ? 'قانوني' : 
                                spec.id === 'accountant' ? 'محاسبي' : 
                                spec.id === 'programmer' ? 'تقني' : 
                                spec.id === 'designer' ? 'تصميمي' : 
                                spec.id === 'financial' ? 'مالي' : 'استشاري'} محترف مع سنوات من الخبرة.`,
            education: [`بكالوريوس في ${spec.id} - جامعة ${wilayas[Math.floor(Math.random() * 5)]}`],
            languages: ["العربية", Math.random() > 0.5 ? "الفرنسية" : "الإنجليزية"],
            portfolio: [`${spec.id === 'lawyer' ? 'تمثيل' : 
                                   spec.id === 'accountant' ? 'مراجعة' : 
                                   spec.id === 'programmer' ? 'تطوير' : 
                                   spec.id === 'designer' ? 'تصميم' : 
                                   spec.id === 'financial' ? 'تحليل' : 'استشارة'} ${Math.floor(Math.random() * 30) + 10} ${spec.id === 'lawyer' ? 'قضية' : 
                                                                                                                                  spec.id === 'accountant' ? 'شركة' : 
                                                                                                                                  spec.id === 'programmer' ? 'مشروع' : 'عميل'}`]
        });
    }
    
    return experts;
}

// تصدير الدالة
window.generateRandomExperts = generateRandomExperts;