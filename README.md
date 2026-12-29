# JBC অ্যাপ — ধাপ ২ সেটআপ (Firebase Console)
1. Firestore Database তৈরি করুন (production mode, location: asia-south1)।
2. Firestore → Rules-এ firestore.rules-এর লেখা পেস্ট করে Publish করুন।
3. Authentication → Email/Password চালু করুন, Users-এ অ্যাডমিন যোগ করুন।
4. Firestore-এ `admins` কালেকশন খুলুন; Document ID = অ্যাডমিনের UID, যেকোনো একটি field দিন।
5. কম্পিউটারে এই ফোল্ডার থেকে: `npm i -g firebase-tools`, `firebase login`, `firebase deploy --project jbc-narsingdi`
6. অ্যাপ: https://jbc-narsingdi.web.app  অ্যাডমিন: https://jbc-narsingdi.web.app/admin.html

লোগো: logo.png (512x512) এই ফোল্ডারে রাখুন।
