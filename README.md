# Dabber

منصة تونسية للكراء بين الأشخاص: سكن، سيارات، معدات، أثاث، إلكترونيات وغيرها.

## ما تم تجهيزه
- واجهة متجاوبة بالعربية والفرنسية.
- بحث وتصنيفات وعرض إعلانات مشتركة.
- تسجيل حساب ودخول عبر Firebase Authentication.
- نشر الإعلانات في Cloud Firestore.
- نسخة PWA قابلة للتثبيت مع Service Worker.
- قواعد Firestore أولية لحماية النشر وملكية الإعلانات.

## ربط Firebase (يلزم مرة واحدة)
1. أنشئ مشروع Firebase مستقل باسم Dabber من https://console.firebase.google.com/
2. أضف تطبيق Web وانسخ إعدادات Firebase.
3. فعّل Authentication ثم طريقة Email/Password.
4. أنشئ Cloud Firestore Database.
5. افتح الملف `firebase-config.js` في GitHub، واستبدل القيم التجريبية بقيم تطبيق الويب الحقيقية.
6. انسخ محتوى `firestore.rules` إلى Firestore > Rules ثم اضغط Publish.

لا تضع Service Account JSON أو أي مفتاح إداري خاص داخل ملفات الموقع. إعدادات Firebase الخاصة بتطبيق الويب ليست بديلًا عن قواعد Firestore.

## الصور
حقل رابط الصورة موجود حاليًا. رفع الصور مباشرة من الهاتف يحتاج خدمة صور مثل Cloudinary أو إعداد تخزين منفصل. لا ترفع صور المستخدمين إلى Firestore كـ Base64.

## النشر وAPK
الموقع يمكن نشره عبر GitHub Pages وتثبيته كـ PWA من المتصفح. تحويله إلى APK يحتاج خطوة بناء Android إضافية (مثل Bubblewrap أو Capacitor) وإعداد توقيع التطبيق؛ لم يتم إنشاء APK في هذه المرحلة.

## التشغيل
افتح رابط GitHub Pages بعد تفعيل Pages على الفرع `main`. بعد تحديث الملفات قد تحتاج إلى تحديث الصفحة أو مسح بيانات الموقع لإزالة نسخة Service Worker القديمة.
