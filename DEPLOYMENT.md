# 🚀 دليل النشر السريع على Netlify

## خطوات النشر (5 دقائق فقط!)

### الطريقة 1️⃣: النشر بالسحب والإفلات (الأسرع)

1. **سجل دخول إلى Netlify**
   - اذهب إلى: https://app.netlify.com/
   - سجل دخول أو أنشئ حساب مجاني

2. **اسحب المجلد**
   - اسحب المجلد `classe MO01` بالكامل
   - أفلته في منطقة "Drag & Drop" في Netlify
   
3. **انتظر النشر**
   - سيبدأ النشر تلقائياً
   - انتظر 1-2 دقيقة

4. **احصل على الرابط!** 🎉
   - سيعطيك Netlify رابط مثل: `https://random-name.netlify.app`
   - يمكنك تغيير الاسم من Site Settings

---

### الطريقة 2️⃣: النشر عبر GitHub

1. **أنشئ Repository على GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **اربط مع Netlify**
   - في Netlify اضغط "New site from Git"
   - اختر GitHub
   - اختر Repository
   - اضغط "Deploy site"

3. **التحديثات التلقائية**
   - كل مرة تعمل `git push`، سيتم النشر تلقائياً!

---

## ⚙️ الإعدادات التلقائية

✅ **لا تحتاج لأي إعدادات إضافية!**

الملفات التالية تحتوي على كل الإعدادات:
- `netlify.toml` - إعدادات النشر والأمان
- `_redirects` - SPA routing
- `.gitignore` - ملفات مستبعدة من Git

---

## 🎨 تخصيص الدومين

### اسم مجاني من Netlify
1. اذهب إلى Site Settings → Domain Management
2. اضغط "Change site name"
3. اختر اسم مثل: `mo01-class.netlify.app`

### دومين خاص بك
1. Site Settings → Domain Management
2. Add custom domain
3. اتبع التعليمات لربط الدومين

---

## 🔐 لوحة التحكم

**مهم:** غيّر كلمة مرور المدير قبل النشر!

في ملف `admin.html` (السطر ~15):
```javascript
const ADMIN_PASSWORD = 'mo01admin';  // غيّر هذا!
```

---

## 📊 بعد النشر

### ✅ تحقق من:
- [ ] الموقع يفتح بشكل صحيح
- [ ] جميع اللغات تعمل
- [ ] لوحة التحكم محمية بكلمة مرور
- [ ] الصفحات الفرعية تعمل (Italiano, Math, إلخ)

### 🔄 التحديثات:
1. عدّل الملفات محلياً
2. إذا كنت تستخدم Git:
   ```bash
   git add .
   git commit -m "Update content"
   git push
   ```
3. إذا كنت تستخدم Drag & Drop:
   - اسحب المجلد مرة أخرى على Netlify

---

## 🆘 حل المشاكل

### المشكلة: الصفحة لا تفتح
**الحل:** تأكد من أن `index.html` موجود في الجذر

### المشكلة: الصفحات الفرعية تعطي 404
**الحل:** تأكد من وجود ملف `_redirects`

### المشكلة: الملفات القديمة تظهر
**الحل:** Ctrl+Shift+R لتحديث الصفحة بدون Cache

---

## 📞 دعم إضافي

- [Netlify Docs](https://docs.netlify.com/)
- [Netlify Community](https://answers.netlify.com/)

---

**🎉 مبروك! موقعك الآن على الإنترنت!**
