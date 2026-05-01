from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os
import sys
from datetime import datetime
import numpy as np
import pandas as pd
import re
from collections import Counter

app = Flask(__name__)
CORS(app)

# ======== النموذج المحسن ========
class SmartExpertSearch:
    def __init__(self):
        self.experts_data = []
        self.title_keywords_map = {}
        
    def load_experts(self, experts_list):
        """تحميل الخبراء مع تحسين العناوين"""
        self.experts_data = experts_list
        
        # خريطة الكلمات المفتاحية للعناوين
        self.title_keywords_map = {
            # محامي
            'محامي': ['محامي', 'قانون', 'قانوني', 'عقود', 'دعوى', 'محكمة', 'قضاء'],
            # محاسب
            'محاسب': ['محاسب', 'محاسبة', 'مالي', 'ضريبة', 'مراجع', 'دفتر', 'حسابات'],
            # مطور ويب
            'مطور ويب': ['مطور', 'مبرمج', 'برمجة', 'ويب', 'موقع', 'تطبيق', 'برمجيات', 'كود', 'سكريبت'],
            # مصمم
            'مصمم': ['مصمم', 'تصميم', 'جرافيك', 'شعار', 'هوية', 'واجهة', 'UI', 'UX', 'فوتوشوب'],
            # استشاري مالي
            'استشاري مالي': ['استشاري مالي', 'مالي', 'استثمار', 'تمويل', 'جدوى', 'اقتصاد', 'مستشار مالي'],
            # مستشار أعمال
            'مستشار أعمال': ['مستشار', 'استراتيجية', 'تسويق', 'إدارة', 'مشروع', 'أعمال', 'تطوير أعمال']
        }
        
        # إضافة كلمات بحث إضافية لكل خبير
        for expert in self.experts_data:
            expert['search_keywords'] = self.get_expert_keywords(expert)
        
        print(f"✅ تم تحميل {len(self.experts_data)} خبير مع تحسين البحث")
    
    def get_expert_keywords(self, expert):
        """استخراج كلمات مفتاحية للخبير"""
        keywords = set()
        
        # إضافة الاسم
        keywords.add(expert['name'])
        
        # إضافة العنوان ومرادفاته
        title = expert['title']
        keywords.add(title)
        
        # إضافة مرادفات العنوان حسب التخصص
        if 'محامي' in title:
            keywords.update(['محامي', 'قانون', 'قانوني', 'عقود', 'دعاوى'])
        elif 'محاسب' in title:
            keywords.update(['محاسب', 'محاسبة', 'مالي', 'ضريبة', 'مراجع'])
        elif 'مطور' in title:
            keywords.update(['مطور', 'مبرمج', 'برمجة', 'ويب', 'موقع', 'تطبيق'])
        elif 'مصمم' in title:
            keywords.update(['مصمم', 'تصميم', 'جرافيك', 'شعار', 'هوية'])
        elif 'استشاري مالي' in title:
            keywords.update(['استشاري مالي', 'مالي', 'استثمار', 'تمويل'])
        elif 'مستشار' in title:
            keywords.update(['مستشار', 'استراتيجية', 'تسويق', 'إدارة'])
        
        # إضافة التخصص
        spec_ar = {
            'lawyer': 'محامي قانون',
            'accountant': 'محاسب محاسبة',
            'programmer': 'مبرمج مطور برمجة',
            'designer': 'مصمم تصميم جرافيك',
            'financial': 'استشاري مالي استثمار',
            'consultant': 'مستشار أعمال استراتيجية'
        }
        if expert['specialization'] in spec_ar:
            keywords.update(spec_ar[expert['specialization']].split())
        
        # إضافة الولاية
        keywords.add(expert['wilaya'])
        
        # إضافة الخبرة
        if 'experience' in expert:
            years = re.findall(r'\d+', expert['experience'])
            if years:
                keywords.add(f"{years[0]} سنوات")
                keywords.add(f"خبرة {years[0]} سنوات")
        
        # إضافة السيرة الذاتية
        if 'bio' in expert:
            words = re.findall(r'\b\w+\b', expert['bio'])
            keywords.update(words)
        
        return list(keywords)
    
    def search(self, query, filters=None):
        """البحث الرئيسي"""
        if not query:
            return self.get_all_experts()
        
        query_lower = query.lower()
        results = []
        
        for expert in self.experts_data:
            score = 0
            reasons = []
            
            # البحث في العنوان
            title_score = self.match_title(query_lower, expert['title'], expert['specialization'])
            if title_score > 0:
                score += title_score
                reasons.append(f'💼 العنوان: {expert["title"]}')
            
            # البحث في الاسم
            if query_lower in expert['name'].lower():
                score += 80
                reasons.append('👤 الاسم مطابق')
            
            # البحث في الكلمات المفتاحية
            keyword_score = self.match_keywords(query_lower, expert['search_keywords'])
            if keyword_score > 0:
                score += keyword_score
                reasons.append('🔑 كلمات مفتاحية مطابقة')
            
            # البحث في التخصص
            spec_score = self.match_specialization(query_lower, expert['specialization'])
            if spec_score > 0:
                score += spec_score
                reasons.append('🎯 التخصص مطابق')
            
            # البحث في الولاية
            if expert['wilaya'].lower() in query_lower:
                score += 70
                reasons.append(f'📍 في {expert["wilaya"]}')
            
            # البحث في الخبرة
            exp_score = self.match_experience(query_lower, expert.get('experience', ''))
            if exp_score > 0:
                score += exp_score
                reasons.append(f'📅 {expert["experience"]}')
            
            # تعزيزات إضافية
            if expert.get('rating', 0) >= 4.5:
                score += 25
                reasons.append('⭐⭐⭐⭐⭐ تقييم ممتاز')
            
            if expert.get('verified', False):
                score += 20
                reasons.append('✓ موثوق')
            
            # إذا كانت النتيجة جيدة، أضف الخبير
            if score > 30:
                match_percentage = min(100, score)
                results.append({
                    'expert': expert,
                    'score': score,
                    'match_percentage': match_percentage,
                    'reasons': reasons[:3]
                })
        
        # ترتيب النتائج
        results.sort(key=lambda x: x['score'], reverse=True)
        
        # إضافة تقرير البحث
        print(f"\n🔍 بحث: '{query}'")
        print(f"📊 نتائج: {len(results)} خبير")
        if results:
            print(f"🏆 أفضل نتيجة: {results[0]['expert']['name']} ({results[0]['match_percentage']}%)")
        
        return results[:10]
    
    def match_title(self, query, title, specialization):
        """مطابقة العنوان مع الاستعلام"""
        query_words = set(re.findall(r'\b\w+\b', query))
        title_lower = title.lower()
        
        score = 0
        
        # مطابقة مباشرة
        if any(word in title_lower for word in query_words):
            score += 50
        
        # مطابقة حسب التخصص
        specialization_matches = {
            'lawyer': ['محامي', 'قانون'],
            'accountant': ['محاسب', 'محاسبة'],
            'programmer': ['مطور', 'مبرمج', 'برمجة', 'ويب'],
            'designer': ['مصمم', 'تصميم', 'جرافيك'],
            'financial': ['استشاري مالي', 'مالي', 'استثمار'],
            'consultant': ['مستشار', 'استراتيجية']
        }
        
        if specialization in specialization_matches:
            for keyword in specialization_matches[specialization]:
                if keyword in query:
                    score += 40
                    break
        
        return score
    
    def match_keywords(self, query, keywords):
        """مطابقة الكلمات المفتاحية"""
        score = 0
        query_words = set(re.findall(r'\b\w+\b', query))
        
        for keyword in keywords:
            keyword_lower = str(keyword).lower()
            for word in query_words:
                if word in keyword_lower:
                    score += 15
                    break
        
        return min(60, score)
    
    def match_specialization(self, query, specialization):
        """مطابقة التخصص"""
        spec_keywords = {
            'lawyer': ['محامي', 'قانون', 'عقود', 'دعوى'],
            'accountant': ['محاسب', 'حساب', 'ضريبة', 'ميزانية'],
            'programmer': ['مطور', 'مبرمج', 'برمجة', 'موقع', 'ويب', 'تطبيق'],
            'designer': ['مصمم', 'تصميم', 'جرافيك', 'شعار', 'هوية'],
            'financial': ['استشاري مالي', 'مالي', 'استثمار', 'تمويل', 'جدوى'],
            'consultant': ['مستشار', 'استراتيجية', 'تسويق', 'إدارة', 'مشروع']
        }
        
        if specialization in spec_keywords:
            for keyword in spec_keywords[specialization]:
                if keyword in query:
                    return 60
        
        return 0
    
    def match_experience(self, query, experience):
        """مطابقة الخبرة"""
        if not experience:
            return 0
        
        # استخراج سنوات الخبرة
        years_match = re.search(r'(\d+)', experience)
        if not years_match:
            return 0
        
        years = int(years_match.group(1))
        
        # البحث عن سنوات في الاستعلام
        query_years_match = re.search(r'(\d+)\s*سنة', query)
        if query_years_match:
            query_years = int(query_years_match.group(1))
            if years >= query_years:
                return 40
            else:
                return 10
        
        # إذا ذكر "خبرة سنوات" بدون رقم محدد
        if 'خبرة' in query and 'سنة' in query:
            return 30
        
        return 0
    
    def get_all_experts(self):
        """الحصول على جميع الخبراء"""
        results = []
        for expert in self.experts_data:
            results.append({
                'expert': expert,
                'score': 50,
                'match_percentage': 50,
                'reasons': ['🔍 عرض جميع الخبراء']
            })
        return results

# ======== بيانات الخبراء ========
SAMPLE_EXPERTS = [
    {
        "id": 1,
        "name": "أحمد بن عمر",
        "title": "محامي تجاري محترف",
        "specialization": "lawyer",
        "wilaya": "الجزائر",
        "hourlyRate": 8000,
        "rating": 4.8,
        "verified": True,
        "available": True,
        "experience": "8 سنوات",
        "bio": "محامي متخصص في القانون التجاري والشركات. خبرة 8 سنوات في صياغة العقود وحل النزاعات التجارية.",
        "image": "https://randomuser.me/api/portraits/men/32.jpg",
        "reviews": 47,
        "languages": ["العربية", "الفرنسية", "الإنجليزية"]
    },
    {
        "id": 2,
        "name": "سارة قاسم",
        "title": "محاسبة معتمدة ومتخصصة",
        "specialization": "accountant",
        "wilaya": "وهران",
        "hourlyRate": 6000,
        "rating": 4.9,
        "verified": True,
        "available": True,
        "experience": "6 سنوات",
        "bio": "محاسبة معتمدة متخصصة في النظام الضريبي والمراجعة المالية للشركات الناشئة.",
        "image": "https://randomuser.me/api/portraits/women/44.jpg",
        "reviews": 32,
        "languages": ["العربية", "الفرنسية"]
    },
    {
        "id": 3,
        "name": "محمد أمين",
        "title": "مطور ويب وتطبيقات ذكي",
        "specialization": "programmer",
        "wilaya": "الجزائر",
        "hourlyRate": 10000,
        "rating": 4.7,
        "verified": True,
        "available": True,
        "experience": "5 سنوات",
        "bio": "مطور ويب متخصص في إنشاء المواقع الإلكترونية والتطبيقات الذكية.",
        "image": "https://randomuser.me/api/portraits/men/65.jpg",
        "reviews": 28,
        "languages": ["العربية", "الإنجليزية"]
    },
    {
        "id": 4,
        "name": "فاطمة الزهراء",
        "title": "مصممة جرافيك وإبداع",
        "specialization": "designer",
        "wilaya": "قسنطينة",
        "hourlyRate": 7000,
        "rating": 4.6,
        "verified": True,
        "available": True,
        "experience": "6 سنوات",
        "bio": "مصممة جرافيك متخصصة في إنشاء الشعارات والهوية البصرية المميزة.",
        "image": "https://randomuser.me/api/portraits/women/33.jpg",
        "reviews": 41,
        "languages": ["العربية", "الفرنسية", "الإنجليزية"]
    },
    {
        "id": 5,
        "name": "يوسف خالد",
        "title": "استشاري مالي واستثماري",
        "specialization": "financial",
        "wilaya": "البليدة",
        "hourlyRate": 9000,
        "rating": 4.8,
        "verified": True,
        "available": True,
        "experience": "7 سنوات",
        "bio": "استشاري مالي متخصص في دراسات الجدوى والتمويل والاستثمارات.",
        "image": "https://randomuser.me/api/portraits/men/22.jpg",
        "reviews": 35,
        "languages": ["العربية", "الإنجليزية"]
    },
    {
        "id": 6,
        "name": "نور الهدى",
        "title": "مستشارة أعمال واستراتيجية",
        "specialization": "consultant",
        "wilaya": "الجزائر",
        "hourlyRate": 12000,
        "rating": 4.9,
        "verified": True,
        "available": True,
        "experience": "10 سنوات",
        "bio": "مستشارة أعمال متخصصة في التخطيط الاستراتيجي والتسويق الرقمي.",
        "image": "https://randomuser.me/api/portraits/women/55.jpg",
        "reviews": 52,
        "languages": ["العربية", "الفرنسية", "الإنجليزية"]
    }
]

# ======== تهيئة محرك البحث ========
search_engine = SmartExpertSearch()
search_engine.load_experts(SAMPLE_EXPERTS)

# ======== مسارات API ========
@app.route('/api/search', methods=['POST'])
def search():
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                "success": False,
                "error": "يجب إرسال استعلام بحث"
            }), 400
        
        query = data.get('query', '')
        filters = data.get('filters', {})
        
        print(f"\n🔍 استعلام: '{query}'")
        
        # البحث
        results = search_engine.search(query, filters)
        
        # تنسيق النتائج
        formatted_results = []
        for result in results:
            expert = result['expert']
            formatted_results.append({
                "expert": {
                    "id": expert.get("id"),
                    "name": expert.get("name"),
                    "title": expert.get("title"),
                    "specialization": expert.get("specialization"),
                    "wilaya": expert.get("wilaya"),
                    "hourlyRate": expert.get("hourlyRate"),
                    "rating": expert.get("rating", 4.0),
                    "verified": expert.get("verified", False),
                    "available": expert.get("available", True),
                    "experience": expert.get("experience", "غير محدد"),
                    "bio": expert.get("bio", ""),
                    "image": expert.get("image", "https://randomuser.me/api/portraits/men/1.jpg"),
                    "reviews": expert.get("reviews", 0),
                    "languages": expert.get("languages", [])
                },
                "match_percentage": result["match_percentage"],
                "reasons": result["reasons"]
            })
        
        return jsonify({
            "success": True,
            "query": query,
            "count": len(formatted_results),
            "results": formatted_results
        })
        
    except Exception as e:
        print(f"❌ خطأ: {str(e)}")
        return jsonify({
            "success": False,
            "error": str(e),
            "results": []
        }), 500

@app.route('/api/test-search', methods=['GET'])
def test_search():
    """اختبار البحث مع الأمثلة المطلوبة"""
    test_queries = [
        ("محامي", ["أحمد بن عمر"]),
        ("محامي في الجزائر", ["أحمد بن عمر"]),
        ("محامي تجاري", ["أحمد بن عمر"]),
        
        ("محاسب", ["سارة قاسم"]),
        ("محاسبة", ["سارة قاسم"]),
        ("محاسب في وهران", ["سارة قاسم"]),
        
        ("مطور ويب", ["محمد أمين"]),
        ("مطور", ["محمد أمين"]),
        ("مبرمج", ["محمد أمين"]),
        ("برمجة", ["محمد أمين"]),
        ("موقع ويب", ["محمد أمين"]),
        
        ("تصميم", ["فاطمة الزهراء"]),
        ("مصمم", ["فاطمة الزهراء"]),
        ("جرافيك", ["فاطمة الزهراء"]),
        ("تصميم جرافيك", ["فاطمة الزهراء"]),
        ("مصممة غرافيك", ["فاطمة الزهراء"]),
        
        ("استشارات مالية", ["يوسف خالد"]),
        ("استشاري مالي", ["يوسف خالد"]),
        ("مالي", ["يوسف خالد"]),
        ("استثمار", ["يوسف خالد"]),
        ("تمويل", ["يوسف خالد"]),
        
        ("مستشار أعمال", ["نور الهدى"]),
        ("استراتيجية", ["نور الهدى"]),
        ("تسويق", ["نور الهدى"]),
        ("إدارة مشاريع", ["نور الهدى"])
    ]
    
    test_results = []
    
    for query, expected_names in test_queries:
        results = search_engine.search(query, {})
        
        if results:
            found_names = [r['expert']['name'] for r in results[:3]]
            matches = any(name in expected_names for name in found_names)
            
            test_results.append({
                "query": query,
                "expected": expected_names,
                "found": found_names,
                "match_percentage": results[0]['match_percentage'] if results else 0,
                "correct": matches,
                "reasons": results[0]['reasons'] if results else []
            })
    
    # حساب الدقة
    correct_count = sum(1 for t in test_results if t['correct'])
    accuracy = (correct_count / len(test_results)) * 100
    
    return jsonify({
        "success": True,
        "tests": test_results,
        "accuracy": f"{accuracy:.1f}%",
        "summary": {
            "total_tests": len(test_results),
            "correct_tests": correct_count,
            "failed_tests": len(test_results) - correct_count
        }
    })

if __name__ == '__main__':
    print("=" * 70)
    print("🤖 محرك البحث الذكي يعمل!")
    print("🌐 http://localhost:5000")
    print("\n🔍 اختبر البحث بالأمثلة:")
    print("   http://localhost:5000/api/test-search")
    print("\n📝 أمثلة للبحث (POST إلى /api/search):")
    print('   {"query": "مطور ويب"}')
    print('   {"query": "تصميم"}')
    print('   {"query": "استشارات مالية"}')
    print('   {"query": "محاسب"}')
    print('   {"query": "محامي"}')
    print("=" * 70)
    
    app.run(debug=True, host='0.0.0.0', port=5000)