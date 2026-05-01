import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import json
from datetime import datetime
import pickle
import os

class ExpertRecommendationAI:
    def __init__(self):
        self.experts_data = None
        self.vectorizer = TfidfVectorizer(stop_words=None, max_features=1000)
        self.feature_matrix = None
        self.is_trained = False
        
    def load_experts_data(self, experts_list):
        """تحميل بيانات الخبراء"""
        self.experts_data = pd.DataFrame(experts_list)
        print(f"✅ تم تحميل {len(self.experts_data)} خبير")
        
    def prepare_features(self):
        """تحضير الميزات للبحث"""
        if self.experts_data is None or len(self.experts_data) == 0:
            raise ValueError("لا توجد بيانات خبراء")
        
        # إنشاء نص كامل لكل خبير للبحث
        self.experts_data['search_text'] = (
            self.experts_data['name'] + ' ' +
            self.experts_data['title'] + ' ' +
            self.experts_data.get('bio', '') + ' ' +
            self.experts_data['wilaya'] + ' ' +
            self.experts_data['specialization']
        )
        
        # تحويل النصوص إلى أرقام
        self.feature_matrix = self.vectorizer.fit_transform(self.experts_data['search_text'])
        self.is_trained = True
        print("✅ تم تدريب نموذج الذكاء الاصطناعي")
        
    def intelligent_search(self, query, filters=None):
        """بحث ذكي مع فلترة"""
        if not self.is_trained:
            self.prepare_features()
        
        if filters is None:
            filters = {}
        
        # تحويل الاستعلام إلى ميزات
        query_vector = self.vectorizer.transform([query])
        
        # حساب التشابه مع جميع الخبراء
        similarities = cosine_similarity(query_vector, self.feature_matrix).flatten()
        
        # إضافة النقاط بناءً على التشابه
        results = []
        for idx, expert in self.experts_data.iterrows():
            score = similarities[idx] * 100  # التشابه الأساسي
            
            # تطبيق الفلاتر الإضافية
            if filters.get('specialization') and expert['specialization'] != filters['specialization']:
                score *= 0.3  # تقليل النقاط إذا لم يتطابق التخصص
            
            if filters.get('wilaya') and expert['wilaya'] != filters['wilaya']:
                score *= 0.5  # تقليل النقاط إذا لم تتطابق الولاية
            
            if filters.get('max_price'):
                max_price = float(filters['max_price'])
                if expert['hourlyRate'] > max_price:
                    score *= 0.4  # تقليل النقاط إذا كان السعر أعلى
            
            # نقاط إضافية للجودة
            if expert.get('rating', 0) >= 4.5:
                score += 20
            if expert.get('verified', False):
                score += 15
            if expert.get('available', True):
                score += 10
            
            # خبرة
            experience_years = self.extract_years(expert.get('experience', '0 سنة'))
            if experience_years >= 5:
                score += experience_years * 2
            
            results.append({
                'expert': expert.to_dict(),
                'score': min(100, score),  # التأكد من عدم تجاوز 100%
                'match_percentage': min(100, round(score)),
                'reasons': self.generate_match_reasons(expert, query, filters)
            })
        
        # ترتيب النتائج
        results.sort(key=lambda x: x['score'], reverse=True)
        return results
    
    def extract_years(self, experience_text):
        """استخراج عدد السنوات من النص"""
        if isinstance(experience_text, str):
            import re
            match = re.search(r'(\d+)', experience_text)
            if match:
                return int(match.group(1))
        return 0
    
    def generate_match_reasons(self, expert, query, filters):
        """إنشاء أسباب التطابق"""
        reasons = []
        query_lower = query.lower()
        expert_name = expert['name'].lower()
        expert_title = expert['title'].lower()
        expert_bio = expert.get('bio', '').lower()
        
        # أسباب البحث النصي
        if query and (query_lower in expert_name or 
                      query_lower in expert_title or 
                      query_lower in expert_bio):
            reasons.append('👤 تطابق في البحث النصي')
        
        # أسباب التخصص
        if filters.get('specialization') and expert['specialization'] == filters['specialization']:
            reasons.append('✅ التخصص المطلوب')
        
        # أسباب الموقع
        if filters.get('wilaya') and expert['wilaya'] == filters['wilaya']:
            reasons.append('📍 نفس الولاية')
        
        # أسباب السعر
        if filters.get('max_price') and expert['hourlyRate'] <= float(filters['max_price']):
            reasons.append('💰 سعر مناسب')
        
        # أسباب الجودة
        if expert.get('rating', 0) >= 4.5:
            reasons.append('⭐⭐⭐⭐⭐ تقييم ممتاز')
        elif expert.get('rating', 0) >= 4.0:
            reasons.append('⭐⭐⭐⭐ تقييم جيد')
        
        if expert.get('verified', False):
            reasons.append('✓ خبير موثوق')
        
        return reasons[:3]  # إرجاع أول 3 أسباب فقط
    
    def save_model(self, filepath='ai_model.pkl'):
        """حفظ النموذج"""
        with open(filepath, 'wb') as f:
            pickle.dump({
                'vectorizer': self.vectorizer,
                'feature_matrix': self.feature_matrix,
                'experts_data': self.experts_data
            }, f)
        print(f"💾 تم حفظ النموذج في {filepath}")
    
    def load_model(self, filepath='ai_model.pkl'):
        """تحميل النموذج"""
        if os.path.exists(filepath):
            with open(filepath, 'rb') as f:
                data = pickle.load(f)
                self.vectorizer = data['vectorizer']
                self.feature_matrix = data['feature_matrix']
                self.experts_data = data['experts_data']
                self.is_trained = True
            print(f"📂 تم تحميل النموذج من {filepath}")
        else:
            print("⚠️ ملف النموذج غير موجود")

# ======== مثال للاستخدام ========
if __name__ == "__main__":
    # بيانات وهمية للاختبار
    sample_experts = [
        {
            "id": 1,
            "name": "أحمد بن عمر",
            "title": "محامي تجاري",
            "specialization": "lawyer",
            "wilaya": "الجزائر",
            "hourlyRate": 8000,
            "rating": 4.8,
            "verified": True,
            "available": True,
            "experience": "8 سنوات",
            "bio": "محامي متخصص في القانون التجاري والشركات"
        },
        {
            "id": 2,
            "name": "سارة قاسم",
            "title": "محاسبة معتمدة",
            "specialization": "accountant",
            "wilaya": "وهران",
            "hourlyRate": 6000,
            "rating": 4.9,
            "verified": True,
            "available": True,
            "experience": "6 سنوات",
            "bio": "محاسبة معتمدة متخصصة في النظام الضريبي"
        }
    ]
    
    # إنشاء وتدريب النموذج
    ai_model = ExpertRecommendationAI()
    ai_model.load_experts_data(sample_experts)
    
    # البحث
    query = "محامي تجاري في الجزائر"
    filters = {
        'specialization': 'lawyer',
        'wilaya': 'الجزائر',
        'max_price': '10000'
    }
    
    results = ai_model.intelligent_search(query, filters)
    
    print(f"\n🔍 نتائج البحث عن: '{query}'")
    print(f"📊 عدد النتائج: {len(results)}")
    
    for i, result in enumerate(results[:3], 1):
        print(f"\n{i}. {result['expert']['name']}")
        print(f"   التخصص: {result['expert']['title']}")
        print(f"   الولاية: {result['expert']['wilaya']}")
        print(f"   نسبة التطابق: {result['match_percentage']}%")
        print(f"   الأسباب: {', '.join(result['reasons'])}")
    
    # حفظ النموذج
    ai_model.save_model()