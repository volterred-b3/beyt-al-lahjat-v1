import React, { useState, useMemo, useEffect, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Speech from 'expo-speech';
import {
  SafeAreaView, View, Text as RNText, ScrollView, TouchableOpacity, TextInput as RNTextInput,
  StyleSheet, StatusBar, Modal, KeyboardAvoidingView, Platform, Animated, Easing, Image
} from 'react-native';


/* ───────────── Arabic interface ─────────────
   Shown only when someone picks "أتعلّم الإنجليزية" (learning English). Every piece of app text goes through the
   Text component below, which swaps it for the Arabic version when this is on. Lessons are never touched.
   AR_EXACT = whole sentences. AR_PATTERNS = sentences with numbers or names in them ({0}, {1} are the blanks). */
const AR_EXACT = {
  "English → Arabic": "الإنجليزية ← العربية",
  "Arabic → English": "العربية ← الإنجليزية",
  "Conversation replies": "ردود المحادثة",
  "What does this mean?": "ما معنى هذا؟",
  "I’m not sure": "لست متأكدًا",
  "Learning Arabic or English": "تعلّم العربية أو الإنجليزية",
  "Reconnecting with my heritage language": "أعيد التواصل مع لغة أجدادي",
  "Native speaker, happy to help others": "متحدث أصلي وسعيد بمساعدة الآخرين",
  "Teacher or tutor": "معلم أو مدرّس",
  "Something else": "شيء آخر",
  "Lessons": "الدروس",
  "Voices & listening": "الأصوات والاستماع",
  "Streaks & daily goal": "السلاسل اليومية والهدف اليومي",
  "Community & chat": "المجتمع والدردشة",
  "Language exchange": "التبادل اللغوي",
  "English courses": "دورات الإنجليزية",
  "Beginner": "مبتدئ",
  "Elementary": "أساسي",
  "Intermediate": "متوسط",
  "Advanced": "متقدم",
  "General Arabic Chat": "دردشة عربية عامة",
  "All dialects": "كل اللهجات",
  "Meet learners and speakers from across the Arabic-speaking world.": "تعرّف على المتعلمين والمتحدثين من أنحاء العالم العربي.",
  "Egyptian Arabic": "العربية المصرية",
  "Discuss Egyptian expressions, culture and everyday conversation.": "ناقش التعبيرات المصرية والثقافة والمحادثة اليومية.",
  "Levantine Arabic": "العربية الشامية",
  "Practise Levantine and share regional expressions.": "تدرّب على اللهجة الشامية وشارك التعبيرات المحلية.",
  "Moroccan Darija": "الدارجة المغربية",
  "Connect through Moroccan Darija.": "تواصل عبر الدارجة المغربية.",
  "Iraqi Arabic": "العربية العراقية",
  "Talk about Iraqi vocabulary and culture.": "تحدث عن المفردات والثقافة العراقية.",
  "Gulf Arabic": "العربية الخليجية",
  "Explore Khaleeji expressions and differences.": "اكتشف التعبيرات الخليجية والاختلافات بينها.",
  "Algerian Darija": "الدارجة الجزائرية",
  "Share Algerian Darija and regional expressions.": "شارك الدارجة الجزائرية والتعبيرات المحلية.",
  "English for Arabic speakers": "الإنجليزية للناطقين بالعربية",
  "English": "الإنجليزية",
  "Practise English with learners and native speakers.": "تدرّب على الإنجليزية مع المتعلمين والمتحدثين الأصليين.",
  "Home": "الرئيسية",
  "Learn": "تعلّم",
  "Community": "المجتمع",
  "Exchange": "التبادل",
  "Profile": "الملف الشخصي",
  "What does this word mean?": "ما معنى هذه الكلمة؟",
  "Discussion": "نقاش",
  "Question": "سؤال",
  "Expression": "تعبير",
  "Culture": "ثقافة",
  "Spam": "رسائل مزعجة",
  "Harassment": "مضايقة",
  "Inappropriate content": "محتوى غير لائق",
  "Other": "أخرى",
  "Casual": "عادي",
  "Regular": "منتظم",
  "Serious": "جاد",
  "Gold": "ذهبي",
  "Teal": "فيروزي",
  "Coral": "مرجاني",
  "Violet": "بنفسجي",
  "Emerald": "زمردي",
  "Rose": "وردي",
  "Tent": "خيمة",
  "Beyt": "بيت",
  "Dallah": "دلة",
  "Palm": "نخلة",
  "Camel": "جمل",
  "Moon": "قمر",
  "Palace": "قصر",
  "Star": "نجمة",
  "Crown": "تاج",
  "Fanous": "فانوس",
  "Reader": "قارئ",
  "Speaker": "متحدث",
  "Scholar": "عالم",
  "Master": "خبير",
  "7-day streak": "سلسلة 7 أيام",
  "30-day streak": "سلسلة 30 يومًا",
  "Founding tester": "مختبِر مؤسس",
  "LEVEL UP": "ارتقيت مستوى",
  "See your reward →": "شاهد مكافأتك ←",
  "Keep going": "واصل",
  "NEW UNLOCK": "فتحت جديدًا",
  "Wear it now →": "البسه الآن ←",
  "LOOKING GOOD": "تبدو رائعًا",
  "Customize more": "خصّص المزيد",
  "How others will see you": "هكذا يراك الآخرون",
  "A reward is waiting for you": "مكافأة في انتظارك",
  "Tap to wear it now": "اضغط لتلبسه الآن",
  "Wear": "ألبس",
  "WINS": "فوز",
  "LOSSES": "خسارة",
  "WIN STREAK": "سلسلة الفوز",
  "⚔️ Challenge someone": "⚔️ تحدَّ شخصًا",
  "Your turn": "دورك",
  "YOUR TURN": "دورك الآن",
  "VS": "ضد",
  "Play now ▶": "العب الآن ▶",
  "VICTORY": "انتصار",
  "DRAW": "تعادل",
  "SO CLOSE": "قريب جدًا",
  "Win streak": "سلسلة الفوز",
  "⚔️ Duelist badge unlocked": "⚔️ فُتحت شارة المبارز",
  "Earned": "المكتسب",
  "‹ All lessons": "‹ كل الدروس",
  "▶ Continue": "▶ تابع",
  "START HERE": "ابدأ من هنا",
  "LESSONS DONE": "دروس مكتملة",
  "TESTS TAKEN": "اختبارات",
  "WORD SETS": "مجموعات كلمات",
  "START": "ابدأ",
  "NEW": "جديد",
  "Test": "اختبار",
  "Speed": "سرعة",
  "⚡ Speed": "⚡ سرعة",
  "📚 Words": "📚 كلمات",
  "📝 Test": "📝 اختبار",
  "Learn › Listen › Build › Match › Check": "تعلّم › استمع › ابنِ › طابق › تحقق",
  "About 3 minutes · +10 XP · +5 for no mistakes": "حوالي 3 دقائق · ‎+10 نقاط · ‎+5 بدون أخطاء",
  "New to Arabic script?": "جديد على الخط العربي؟",
  "Every phrase shows Latin letters for how to say it. Learn the 28 letters when you’re ready.": "كل عبارة معها حروف لاتينية للنطق. تعلّم الحروف الـ28 عندما تكون مستعدًا.",
  "Listen to the reply": "استمع إلى الرد",
  "Never miss a challenge": "لا تفوّت أي تحدٍّ",
  "Get a buzz on your phone the moment someone challenges you.": "سيصلك تنبيه على هاتفك فور أن يتحداك أحد.",
  "Turn on challenge alerts": "فعّل تنبيهات التحدي",
  "Search by name": "ابحث بالاسم",
  "📲 Tell them on WhatsApp": "📲 أخبرهم عبر واتساب",
  "📲 Nudge them": "📲 ذكّرهم",
  "See": "عرض",
  "You won! 🏆": "فزت! 🏆",
  "It’s a draw": "تعادل",
  "So close, see the result": "قريب جدًا، شاهد النتيجة",
  "Who do you want to challenge?": "من تريد أن تتحدى؟",
  "Pick a friend, then choose a dialect. They have 24 hours to play.": "اختر صديقًا ثم اللهجة. أمامه 24 ساعة للعب.",
  "Nobody found with that name.": "لا أحد بهذا الاسم.",
  "No one is here yet. Invite a friend to join, then challenge them.": "لا أحد هنا بعد. ادعُ صديقًا للانضمام ثم تحدَّه.",
  "No battles yet": "لا معارك بعد",
  "Tap “Challenge someone” to pick a friend and play a 5-question duel.": "اضغط «تحدَّ شخصًا» لاختيار صديق وخوض مبارزة من 5 أسئلة.",
  "⚔️ Challenge ›": "⚔️ تحدَّ ›",
  "Well played! You both did great.": "أحسنتما! لعبتما بشكل رائع.",
  "Evenly matched. Good game!": "تكافؤ تام. مباراة جميلة!",
  "Same score, so it’s a draw.": "النتيجة نفسها، فهو تعادل.",
  "EARNED": "مكتسبة",
  "FOR PLAYING": "للمشاركة",
  "FASTER": "أسرع",
  "HOW LONG IT TOOK": "كم استغرق كل منكما",
  "You scored higher.": "حصلت على نتيجة أعلى.",
  "Same score and the same time. It’s a draw.": "نفس النتيجة ونفس الوقت. تعادل.",
  "⚔️ Rematch": "⚔️ مباراة ثانية",
  "⚔️ Play again": "⚔️ العب مجددًا",
  "Review answers": "راجع الإجابات",
  "Hide answers": "أخفِ الإجابات",
  "Practise with a speed round": "تدرّب بجولة سريعة",
  "COURSE COMPLETE": "اكتملت الدورة",
  "LESSONS": "دروس",
  "BEST TEST": "أفضل اختبار",
  "CERTIFICATE OF COMPLETION": "شهادة إتمام",
  "WHAT NEXT?": "ماذا بعد؟",
  "Now use what you’ve learnt": "استخدم الآن ما تعلمته",
  "You learn fastest by using the phrases. Games keep them fresh, and real conversations make them stick.": "تتعلم أسرع عندما تستخدم العبارات. الألعاب تُبقيها حاضرة، والمحادثات الحقيقية تثبّتها.",
  "Play the games": "العب الألعاب",
  "Speed rounds and matching keep your words sharp.": "الجولات السريعة والمطابقة تُبقي كلماتك حاضرة.",
  "Talk with native speakers": "تحدّث مع متحدثين أصليين",
  "Ask a native speaker for a language exchange. Don’t worry about mistakes, people love helping.": "اطلب تبادلًا لغويًا مع متحدث أصلي. لا تقلق من الأخطاء، فالناس يحبون المساعدة.",
  "Find": "ابحث",
  "Test each other in a friendly quiz battle.": "اختبرا بعضكما في مبارزة أسئلة ودية.",
  "NEW REWARDS": "مكافآت جديدة",
  "BONUS": "مكافأة",
  "GRADUATE BADGE": "شارة الخريج",
  "SCROLL AVATAR": "صورة المخطوطة",
  "Wear your new rewards": "البس مكافآتك الجديدة",
  "Put your Graduate badge and Scroll avatar on your profile.": "ضع شارة الخريج وصورة المخطوطة على ملفك.",
  "Finish a whole course": "أنهِ دورة كاملة",
  "course": "دورة",
  "Graduate": "خريج",
  "Scroll": "مخطوطة",
  "Duelist": "المبارز",
  "Ambassador": "السفير",
  "Community builder": "بنّاء المجتمع",
  "Take the survey": "أجب عن الاستبيان",
  "Please enter at least 2 characters.": "الرجاء إدخال حرفين على الأقل.",
  "Please keep it to 30 characters or fewer.": "الرجاء ألا يزيد الاسم عن 30 حرفًا.",
  "That name is reserved. Please choose another.": "هذا الاسم محجوز. الرجاء اختيار اسم آخر.",
  "Daily goal reached!": "تحقق الهدف اليومي!",
  "Learn it": "تعلّمها",
  "Match the pairs": "طابق الأزواج",
  "Listen and choose": "استمع واختر",
  "Build the sentence": "ركّب الجملة",
  "Quick check": "فحص سريع",
  "YOUR PHRASE": "عبارتك",
  "A POSSIBLE REPLY": "رد محتمل",
  "🔊 Listen": "🔊 استمع",
  "Slow": "ببطء",
  "Got it ›": "فهمت ›",
  "Tap a phrase and its meaning, in either order.": "اضغط على العبارة ومعناها بأي ترتيب.",
  "Perfect! Continue ›": "رائع! تابع ›",
  "Continue ›": "تابع ›",
  "Listen, then choose what it means.": "استمع ثم اختر المعنى الصحيح.",
  "🔊 Play": "🔊 تشغيل",
  "✓ Correct!": "✓ صحيح!",
  "✕ Not quite": "✕ ليس تمامًا",
  "Build this sentence:": "ركّب هذه الجملة:",
  "Tap the words below in order": "اضغط على الكلمات أدناه بالترتيب",
  "↺ Reset": "↺ إعادة",
  "✓ Perfect!": "✓ ممتاز!",
  "LEVEL PROGRESS": "تقدّم المستوى",
  "Next level unlocks": "المكافأة التالية",
  "You’ve unlocked every level reward.": "لقد فتحت كل مكافآت المستويات.",
  "End-of-unit test →": "اختبار نهاية الوحدة ←",
  "OK": "حسنًا",
  "Feed": "المنشورات",
  "All": "الكل",
  "General": "عام",
  "Guest learner": "متعلّم ضيف",
  "Learning Arabic dialects and connecting with speakers.": "أتعلم اللهجات العربية وأتواصل مع المتحدثين.",
  "None": "بلا",
  "No voice found": "لا يوجد صوت",
  "This phone doesn’t have an Arabic voice installed yet. Open Settings › System › Languages & input › Text-to-speech output › Google (⚙) › Install voice data, download Arabic, then reload this page. Tip: use Chrome.": "لا يحتوي هاتفك على صوت عربي مثبّت بعد. افتح الإعدادات ‹ النظام ‹ اللغات والإدخال ‹ إخراج تحويل النص إلى كلام ‹ Google (⚙) ‹ تثبيت بيانات الصوت، نزّل العربية، ثم أعد تحميل هذه الصفحة. نصيحة: استخدم Chrome.",
  "This device doesn’t have a voice for this language installed. On iPhone, open Settings › Accessibility › Spoken Content › Voices and add it. On a computer, add the language in your system’s text-to-speech settings.": "لا يحتوي جهازك على صوت لهذه اللغة. على iPhone افتح الإعدادات ‹ تسهيلات الاستخدام ‹ المحتوى المنطوق ‹ الأصوات وأضفه. وعلى الحاسوب أضف اللغة من إعدادات تحويل النص إلى كلام في نظامك.",
  "Voices not supported here": "الأصوات غير مدعومة هنا",
  "This window can’t play the voice. Open the app in Chrome to hear it.": "هذه النافذة لا تستطيع تشغيل الصوت. افتح التطبيق في Chrome لتسمعه.",
  "Open in Chrome": "افتح في Chrome",
  "Can’t listen right now": "لا أستطيع الاستماع الآن",
  "Can’t listen right now?": "لا تستطيع الاستماع الآن؟",
  "🔇 Can’t listen right now": "🔇 لا أستطيع الاستماع الآن",
  "🎧 Listening is off · tap to turn on": "🎧 الاستماع متوقف · اضغط لتشغيله",
  "🎧 Listening is off": "🎧 الاستماع متوقف",
  "READ AND CHOOSE": "اقرأ واختر",
  "Read it, then choose what it means.": "اقرأ ثم اختر المعنى الصحيح.",
  "Listening off": "إيقاف الاستماع",
  "Listening on": "تشغيل الاستماع",
  "Turn this on if you’re somewhere quiet or your sound isn’t working. Listening games become reading games and voices stop playing by themselves. You can turn it off any time.": "فعّل هذا إن كنت في مكان هادئ أو كان الصوت لا يعمل. تتحول ألعاب الاستماع إلى ألعاب قراءة وتتوقف الأصوات عن العمل تلقائيًا. يمكنك إيقافه في أي وقت.",
  "Open in Chrome?": "هل تريد الفتح في Chrome؟",
  "You’re viewing Beyt Al-Lahjat inside another app. Voices and reminders work best in Chrome. Chrome starts fresh, so if you already have progress here, tap “Copy my backup code” in Profile first.": "أنت تشاهد بيت اللهجات داخل تطبيق آخر. تعمل الأصوات والتذكيرات بشكل أفضل في Chrome. سيبدأ Chrome من جديد، فإن كان لديك تقدّم هنا فاضغط «انسخ رمز النسخ الاحتياطي» في الملف الشخصي أولًا.",
  "This browser can’t read text aloud. Try Chrome or Safari.": "هذا المتصفح لا يستطيع القراءة بصوت عالٍ. جرّب Chrome أو Safari.",
  "Could not play audio": "تعذّر تشغيل الصوت",
  "Please try again.": "الرجاء المحاولة مرة أخرى.",
  "The server is not connected yet.": "الخادم غير متصل بعد.",
  "Could not reach the server. Check your connection and try again.": "تعذّر الوصول إلى الخادم. تحقق من اتصالك وحاول مرة أخرى.",
  "Something went wrong. Please try again.": "حدث خطأ ما. الرجاء المحاولة مرة أخرى.",
  "On iPhone or iPad: 1. Open this page in Safari. 2. Tap the Share button (the square with an arrow). 3. Scroll down and tap “Add to Home Screen”. 4. Tap Add. Then open Beyt Al-Lahjat from your home screen. You can also turn on reminders from there.": "على iPhone أو iPad: 1. افتح هذه الصفحة في Safari. 2. اضغط على زر المشاركة (المربع الذي فيه سهم). 3. مرّر للأسفل واضغط «إضافة إلى الشاشة الرئيسية». 4. اضغط «إضافة». ثم افتح بيت اللهجات من الشاشة الرئيسية. ويمكنك تشغيل التذكيرات من هناك.",
  "Open your browser’s menu (the ⋮ or ⋯ button) and tap “Install app” or “Add to Home screen”.": "افتح قائمة المتصفح (زر ⋮ أو ⋯) واضغط «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».",
  "Add to your home screen": "أضف إلى الشاشة الرئيسية",
  "Thanks for sharing": "شكرًا على المشاركة",
  "One moment": "لحظة من فضلك",
  "Your invite link is getting ready. Try again in a few seconds.": "رابط الدعوة قيد التجهيز. حاول مرة أخرى بعد ثوانٍ.",
  "I’m learning Arabic dialects on Beyt Al-Lahjat. It’s free and needs no sign-up. Join with my link and we both earn bonus XP.": "أتعلم اللهجات العربية في بيت اللهجات. التطبيق مجاني ولا يحتاج إلى تسجيل. انضم عبر رابطي ونحصل كلانا على XP إضافية.",
  "Link copied": "تم نسخ الرابط",
  "Paste it anywhere to invite a friend.": "الصقه في أي مكان لدعوة صديق.",
  "Share this link": "شارك هذا الرابط",
  "Paste it in a message to a friend.": "الصقه في رسالة إلى صديق.",
  "A friend joined you": "انضم إليك صديق",
  "Welcome bonus": "مكافأة ترحيب",
  "Notifications need the installed app": "الإشعارات تحتاج إلى التطبيق المثبّت",
  "On iPhone, notifications work once Beyt Al-Lahjat is added to your home screen.": "على iPhone تعمل الإشعارات بعد إضافة بيت اللهجات إلى الشاشة الرئيسية.",
  "This browser can’t show notifications from here. Try Chrome on Android, or add the app to your home screen.": "لا يستطيع هذا المتصفح إظهار الإشعارات من هنا. جرّب Chrome على أندرويد، أو أضف التطبيق إلى شاشتك الرئيسية.",
  "Notifications are off": "الإشعارات متوقفة",
  "No problem. You can turn them on any time in Profile. If you tapped Block by mistake, allow notifications for this site in your browser settings.": "لا بأس. يمكنك تشغيلها في أي وقت من الملف الشخصي. وإذا ضغطت على «حظر» بالخطأ، فاسمح بالإشعارات لهذا الموقع من إعدادات المتصفح.",
  "Couldn’t turn on notifications": "تعذّر تشغيل الإشعارات",
  "Please try again in a moment.": "الرجاء المحاولة بعد قليل.",
  "Not switched on": "غير مفعّلة",
  "Turn notifications on first.": "فعّل الإشعارات أولًا.",
  "Sent": "تم الإرسال",
  "Didn’t arrive": "لم يصل",
  "A test notification is on its way. It can take a few seconds.": "إشعار تجريبي في طريقه إليك. قد يستغرق بضع ثوانٍ.",
  "Your device didn’t accept it. Try turning notifications off and on again.": "لم يقبل جهازك الإشعار. جرّب إيقاف الإشعارات ثم تشغيلها من جديد.",
  "Couldn’t send": "تعذّر الإرسال",
  "Server not connected": "الخادم غير متصل",
  "Could not reach the community server. Check your connection and pull to refresh.": "تعذّر الوصول إلى خادم المجتمع. تحقق من اتصالك واسحب للتحديث.",
  "You’ve unlocked everything.": "لقد فتحت كل شيء.",
  "Later": "لاحقًا",
  "Preview it": "جرّبه",
  "Customize": "خصّص",
  "Customize now →": "خصّص الآن ←",
  "App language": "لغة التطبيق",
  "Choose English if you understand the lessons in English. Your courses stay the same.": "اختر الإنجليزية إذا كنت تفهم الدروس بالإنجليزية. دوراتك تبقى كما هي.",
  "WEEKLY SPEED ROUND": "سباق السرعة الأسبوعي",
  "Be the first on the board this week.": "كن الأول في اللوحة هذا الأسبوع.",
  "Play a speed round": "العب جولة سرعة",
  "You’re hidden from the board. Change this in Settings.": "أنت مخفي من اللوحة. يمكنك التغيير من الإعدادات.",
  "Weekly leaderboard": "لوحة المتصدرين الأسبوعية",
  "You are hidden from the weekly speed-round leaderboard.": "أنت مخفي من لوحة المتصدرين الأسبوعية.",
  "Your name and best score can appear on the weekly speed-round leaderboard.": "قد يظهر اسمك وأفضل نتيجة لك في لوحة المتصدرين الأسبوعية.",
  "Show me on the leaderboard": "أظهرني في اللوحة",
  "Hide me from the leaderboard": "أخفني من اللوحة",
  "Challenge a friend": "تحدَّ صديقًا",
  "Ask about this phrase": "اسأل عن هذه العبارة",
  "Ask the community": "اسأل المجتمع",
  "This posts a question in Community. Edit it first if you like. Your lesson stays where it is.": "سيُنشر سؤالك في المجتمع. يمكنك تعديله أولًا. درسك يبقى كما هو.",
  "Post question": "انشر السؤال",
  "Posting…": "جارٍ النشر…",
  "Question posted": "تم نشر السؤال",
  "Members can answer it in Community. You can carry on with your lesson.": "يمكن للأعضاء الإجابة عنه في المجتمع. تابع درسك.",
  "QUESTION OF THE DAY": "سؤال اليوم",
  "Share your answer": "شارك إجابتك",
  "Ask, share and learn from native speakers": "اسأل وشارك وتعلّم من الناطقين الأصليين",
  "Battles": "التحديات",
  "Ask a question or share a phrase…": "اطرح سؤالًا أو شارك عبارة…",
  "Phrase": "عبارة",
  "NEEDS AN ANSWER": "يحتاج إجابة",
  "Post options": "خيارات المنشور",
  "Comment options": "خيارات التعليق",
  "New post": "منشور جديد",
  "Type": "النوع",
  "Write an answer…": "اكتب إجابة…",
  "Write a comment…": "اكتب تعليقًا…",
  "No answers yet. Be the first to help.": "لا إجابات بعد. كن أول من يساعد.",
  "Practise with real speakers": "تدرّب مع متحدثين حقيقيين",
  "Find people": "ابحث عن أشخاص",
  "My partners": "شركائي",
  "SUGGESTED FOR YOU": "مقترحون لك",
  "Say hi": "قل مرحبًا",
  "Be one of the first": "كن من الأوائل",
  "Send request": "أرسل الطلب",
  "START WITH A QUESTION": "ابدأ بسؤال",
  "View full profile": "عرض الملف الكامل",
  "COMPLETE YOUR PROFILE": "أكمل ملفك الشخصي",
  "Edit profile": "تعديل الملف",
  "Customize look": "خصّص مظهرك",
  "BADGES": "الشارات",
  "Settings": "الإعدادات",
  "DAY STREAK": "يوم متتالي",
  "3 DAYS IN A ROW": "٣ أيام متتالية",
  "A WEEK IN A ROW": "أسبوع كامل متتالٍ",
  "TWO WEEKS IN A ROW": "أسبوعان متتاليان",
  "30 DAYS": "٣٠ يومًا",
  "60 DAYS": "٦٠ يومًا",
  "100 DAYS": "١٠٠ يوم",
  "You came back. Nice one.": "عدتَ. أحسنت.",
  "Three days. The habit is starting.": "ثلاثة أيام. العادة بدأت.",
  "7 days of learning. That is a real habit.": "٧ أيام من التعلّم. هذه عادة حقيقية.",
  "Two weeks of learning. That is serious.": "أسبوعان من التعلّم. هذا جاد.",
  "Most people never get here. You did, one day at a time.": "معظم الناس لا يصلون إلى هنا. وصلتَ، يومًا بعد يوم.",
  "Two months of showing up. That is a real habit.": "شهران من الالتزام. هذه عادة حقيقية.",
  "Very few people get here. You did it one day at a time.": "قليلون يصلون إلى هنا. فعلتَها يومًا بعد يوم.",
  "Streak freeze earned": "كسبتَ تجميدًا للسلسلة",
  "Miss one day and your streak stays safe. You can hold 2.": "إن فاتك يوم تبقى سلسلتك بأمان. يمكنك الاحتفاظ بتجميدين.",
  "Medal added to your profile": "أُضيفت ميدالية إلى ملفك الشخصي",
  "A freeze saved your streak": "تجميد السلسلة أنقذ سلسلتك",
  "It happens to everyone. Start a new one today. A lesson takes about 3 minutes.": "يحدث هذا للجميع. ابدأ سلسلة جديدة اليوم. الدرس يستغرق نحو 3 دقائق.",
  "I already know this": "أعرف هذا بالفعل",
  "Almost there": "اقتربت",
  "Keep my streak going": "حافظ على تتابعك",
  "Keep your streak going": "حافظ على تتابعك",
  "Remind me": "ذكّرني",
  "Not now": "ليس الآن",
  "Skip for now": "تخطَّ الآن",
  "Maybe later": "ربما لاحقًا",
  "About you": "عنك",
  "Where are you from?": "من أي بلد أنت؟",
  "Search any country": "ابحث عن أي بلد",
  "I speak": "أتكلم",
  "Build sentences": "ركّب جملًا",
  "Friend battle": "تحدٍّ مع صديق",
  "What do you want to learn?": "ماذا تريد أن تتعلم؟",
  "LEARNING": "التعلّم",
  "SOUND": "الصوت",
  "REMINDERS": "التذكيرات",
  "YOUR DATA": "بياناتك",
  "HELP": "المساعدة",
  "This is how others see you": "هكذا يراك الآخرون",
  "Ring": "الإطار",
  "Your choice saves automatically. Other members see it next to your name.": "يُحفظ اختيارك تلقائيًا. يراه الأعضاء بجانب اسمك.",
  "Nicely done!": "أحسنت!",
  "Great job!": "عمل رائع!",
  "Awesome!": "رائع!",
  "Correct!": "صحيح!",
  "Well done!": "أحسنت!",
  "Nice one!": "جميل!",
  "Not quite": "ليس تمامًا",
  "All matched!": "تمت المطابقة!",
  "All matched! No mistakes": "تمت المطابقة بلا أخطاء!",
  "LAST ONE": "الأخيرة",
  "TOTAL XP": "إجمالي XP",
  "COMBO": "سلسلة",
  "TIME": "الوقت",
  "Continue lesson →": "تابع الدرس ←",
  "CONTINUE": "تابع",
  "Play": "العب",
  "Quiz battle": "تحدي الأسئلة",
  "Group battle": "تحدي المجموعة",
  "Challenge a member": "تحدَّ عضوًا",
  "60 seconds": "٦٠ ثانية",
  "Practice": "تدرّب",
  "Play with friends": "العب مع الأصدقاء",
  "No mistakes.": "بلا أخطاء.",
  "Nice one!": "أحسنت!",
  "Leave practice?": "هل تريد ترك التدريب؟",
  "You’ll lose the progress on this lesson.": "ستفقد تقدمك في هذا الدرس.",
  "Stay": "ابقَ",
  "Leave": "غادر",
  "Post to the community?": "هل تريد النشر في المجتمع؟",
  "Cancel": "إلغاء",
  "Post": "نشر",
  "Posted!": "تم النشر!",
  "Your post is now in the Community feed.": "أصبح منشورك الآن في صفحة المجتمع.",
  "Stay here": "ابقَ هنا",
  "See it": "شاهده",
  "Could not post": "تعذّر النشر",
  "Write something first": "اكتب شيئًا أولًا",
  "Add a message before publishing.": "أضف رسالة قبل النشر.",
  "Could not publish": "تعذّر النشر",
  "Could not comment": "تعذّر إضافة التعليق",
  "Why are you reporting this?": "لماذا تبلّغ عن هذا؟",
  "Report this post": "الإبلاغ عن هذا المنشور",
  "Report sent": "تم إرسال البلاغ",
  "Thank you. A moderator will review this post.": "شكرًا لك. سيراجع المشرف هذا المنشور.",
  "Could not report": "تعذّر إرسال البلاغ",
  "Thank you. A moderator will review it. Would you also like to block them so you don’t see their posts or messages?": "شكرًا لك. سيراجع المشرف البلاغ. هل تريد أيضًا حظره حتى لا ترى منشوراته أو رسائله؟",
  "Not now": "ليس الآن",
  "Block them": "احظره",
  "It will be removed for everyone and can’t be undone.": "سيُحذف للجميع ولا يمكن التراجع عن ذلك.",
  "Delete": "حذف",
  "Could not delete": "تعذّر الحذف",
  "Delete this chat?": "حذف هذه المحادثة؟",
  "It will be removed from your messages. The other person keeps their copy.": "ستُحذف من رسائلك. يحتفظ الطرف الآخر بنسخته.",
  "Could not delete chat": "تعذّر حذف المحادثة",
  "Message not sent": "لم تُرسل الرسالة",
  "Check your name": "تحقق من اسمك",
  "Profile saved": "تم حفظ الملف الشخصي",
  "Saved on this device. Connect the server to share your profile in Language exchange.": "تم الحفظ على هذا الجهاز. اتصل بالخادم لتشارك ملفك في التبادل اللغوي.",
  "Your profile is now visible in Language exchange.": "أصبح ملفك الشخصي ظاهرًا الآن في التبادل اللغوي.",
  "Saved on this device only": "تم الحفظ على هذا الجهاز فقط",
  "Survey": "الاستبيان",
  "Almost there": "أوشكت على الانتهاء",
  "Please answer the first three questions: your rating, how likely you are to recommend us, and which best describes you.": "الرجاء الإجابة عن الأسئلة الثلاثة الأولى: تقييمك، ومدى احتمال أن توصي بنا، وأي وصف يناسبك أكثر.",
  "Add a contact": "أضف وسيلة تواصل",
  "Add an email or social handle, or switch off the testers list.": "أضف بريدًا إلكترونيًا أو حسابًا اجتماعيًا، أو أوقف قائمة المختبِرين.",
  "Could not send": "تعذّر الإرسال",
  "Remove my answers?": "حذف إجاباتي؟",
  "Your survey answers and any contact details will be deleted from the server. You’ll keep your reward.": "ستُحذف إجاباتك عن الاستبيان وأي بيانات تواصل من الخادم. ستحتفظ بمكافأتك.",
  "Removed": "تم الحذف",
  "Your answers and contact details have been deleted.": "تم حذف إجاباتك وبيانات التواصل.",
  "Voice check": "فحص الأصوات",
  "installed app": "تطبيق مثبّت",
  "browser tab": "تبويب متصفح",
  "On Android: Settings › System › Languages & input › Text-to-speech output › Google (⚙) › Install voice data › Arabic. Then reload this page.": "على أندرويد: الإعدادات ‹ النظام ‹ اللغات والإدخال ‹ إخراج تحويل النص إلى كلام ‹ Google (⚙) ‹ تثبيت بيانات الصوت ‹ العربية. ثم أعد تحميل هذه الصفحة.",
  "Add an Arabic voice in your device’s text-to-speech settings, then reload this page.": "أضف صوتًا عربيًا من إعدادات تحويل النص إلى كلام في جهازك، ثم أعد تحميل هذه الصفحة.",
  "Play a test": "تشغيل تجريبي",
  "Close": "إغلاق",
  "You won’t see their posts, comments or messages, and they won’t be able to message you. You can unblock them any time in Profile.": "لن ترى منشوراته أو تعليقاته أو رسائله، ولن يتمكن من مراسلتك. يمكنك إلغاء الحظر في أي وقت من الملف الشخصي.",
  "Block": "حظر",
  "Could not block": "تعذّر الحظر",
  "Could not unblock": "تعذّر إلغاء الحظر",
  "Could not update request": "تعذّر تحديث الطلب",
  "Private messages are paused on your account while the moderators review reports.": "الرسائل الخاصة متوقفة في حسابك بينما يراجع المشرفون البلاغات.",
  "24 hours": "24 ساعة",
  "7 days": "7 أيام",
  "30 days": "30 يومًا",
  "Permanent": "دائم",
  "Can’t message this profile": "لا يمكن مراسلة هذا الملف",
  "This member can’t be messaged right now.": "لا يمكن مراسلة هذا العضو الآن.",
  "That’s you": "هذا أنت",
  "You can’t send a private message to yourself.": "لا يمكنك إرسال رسالة خاصة إلى نفسك.",
  "Private messages are locked for now": "الرسائل الخاصة مقفلة حاليًا",
  "What should we call you?": "بماذا نناديك؟",
  "Free. No email, password or phone number needed.": "مجاني. لا يحتاج بريدًا إلكترونيًا ولا كلمة مرور ولا رقم هاتف.",
  "I’m learning Arabic": "أتعلّم العربية · Arabic",
  "أتعلّم الإنجليزية · English": "أتعلّم الإنجليزية · English",
  "Pick a name for your posts and chats. You can change it any time in Profile.": "اختر اسمًا لمنشوراتك ودردشاتك. يمكنك تغييره في أي وقت من الملف الشخصي.",
  "Your name": "اسمك",
  "Suggest a name": "اقترح اسمًا",
  "Start learning →": "ابدأ التعلم ←",
  "Posts and chats are public, so please be kind and keep private details private.": "المنشورات والدردشات عامة، فكن لطيفًا واحتفظ بتفاصيلك الخاصة لنفسك.",
  "Offline. Community posts will appear when you reconnect.": "غير متصل. ستظهر منشورات المجتمع عند عودة الاتصال.",
  "Retry": "إعادة المحاولة",
  "Goal reached. Come back tomorrow to keep your streak growing.": "تحقق الهدف. عد غدًا لتواصل سلسلتك.",
  "Finish a lesson to start your streak.": "أنهِ درسًا لتبدأ سلسلتك.",
  "A lesson is worth 10 XP and a test 15–25 XP.": "الدرس يساوي 10 XP والاختبار 15–25 XP.",
  "Welcome": "أهلًا",
  "Great work today.": "عمل رائع اليوم.",
  "Ready for today’s lesson?": "هل أنت جاهز لدرس اليوم؟",
  "day streak": "يوم متتالٍ",
  "Keep going →": "واصل ←",
  "Do today’s lesson →": "ابدأ درس اليوم ←",
  "Hide details ▴": "إخفاء التفاصيل ▴",
  "This week ▾": "هذا الأسبوع ▾",
  "QUIZ BATTLE": "مباراة أسئلة",
  "You have a challenge waiting.": "لديك تحدٍّ في الانتظار.",
  "See challenges": "شاهد التحديات",
  "OPEN IN YOUR BROWSER": "افتح في المتصفح",
  "Safari": "Safari",
  "Chrome": "Chrome",
  "Copy link": "انسخ الرابط",
  "Got it": "فهمت",
  "SHARE & EARN": "شارك واربح",
  "See rewards": "شاهد المكافآت",
  "GET THE APP": "احصل على التطبيق",
  "Reminders work once it’s installed.": "تعمل التذكيرات بعد التثبيت.",
  "Installing doesn’t give us access to your phone, contacts, camera or microphone.": "التثبيت لا يمنحنا الوصول إلى هاتفك أو جهات اتصالك أو الكاميرا أو الميكروفون.",
  "Install": "تثبيت",
  "How to install": "كيفية التثبيت",
  "Privacy and safety": "الخصوصية والأمان",
  "Privacy": "الخصوصية",
  "DAILY REMINDER": "تذكير يومي",
  "Want a gentle nudge to keep your streak? We’ll send at most one reminder a day, and tell you when someone messages you. You can turn it off any time in Profile.": "هل تريد تذكيرًا لطيفًا للحفاظ على سلسلتك؟ سنرسل تذكيرًا واحدًا كحد أقصى في اليوم، ونخبرك عندما يراسلك أحد. يمكنك إيقافه في أي وقت من الملف الشخصي.",
  "Turning on…": "جارٍ التشغيل…",
  "Turn on": "تشغيل",
  "YOUR LOOK · LOCKED": "مظهرك · مقفل",
  "Earn avatars, ring colours and badges as you level up. Other members see them next to your name.": "اكسب صورًا رمزية وألوان إطارات وشارات كلما ارتقيت. يراها الأعضاء الآخرون بجانب اسمك.",
  "Preview what you’ll get": "شاهد ما ستحصل عليه",
  "NEW · YOUR LOOK": "جديد · مظهرك",
  "You’ve unlocked profile customizing! Pick an avatar, ring colour and badge.": "لقد فتحت تخصيص الملف الشخصي! اختر صورة رمزية ولون إطار وشارة.",
  "Pick your look →": "اختر مظهرك ←",
  "PHRASE OF THE DAY": "عبارة اليوم",
  "Choose a dialect to start this feature!": "اختر لهجة لبدء هذه الميزة!",
  "Every day you’ll get a real idiom or native expression from the dialects you’re learning.": "كل يوم ستحصل على تعبير أصيل أو عبارة محلية من اللهجات التي تتعلمها.",
  "Choose a dialect →": "اختر لهجة ←",
  "✓ Learned today": "✓ تعلمتها اليوم",
  "✓ Got it · +5 XP": "✓ فهمت · +5 XP",
  "HELP SHAPE THE APP · 1 MINUTE": "ساعدنا في تطوير التطبيق · دقيقة واحدة",
  "Take the survey →": "أجب عن الاستبيان ←",
  "Maybe later": "ربما لاحقًا",
  "From the community": "من المجتمع",
  "See all ›": "عرض الكل ›",
  "No posts yet. Be the first to share something in Community.": "لا توجد منشورات بعد. كن أول من يشارك شيئًا في المجتمع.",
  "Choose a course to learn English.": "اختر دورة لتتعلم الإنجليزية.",
  "Choose a dialect and start learning.": "اختر لهجة وابدأ التعلم.",
  "Your progress": "تقدمك",
  "Available dialects": "اللهجات المتاحة",
  "‹ Back to dialects": "‹ العودة إلى اللهجات",
  "🔊 Auto-play voice: on": "🔊 التشغيل التلقائي للصوت: مفعّل",
  "🔇 Auto-play voice: off": "🔇 التشغيل التلقائي للصوت: متوقف",
  "ABOUT THIS COURSE": "عن هذه الدورة",
  "ABOUT THIS DIALECT": "عن هذه اللهجة",
  "THE SITUATION": "الموقف",
  "Imagine yourself in this everyday situation and learn what to say.": "تخيّل نفسك في هذا الموقف اليومي وتعلّم ما يُقال.",
  "🔊 Listen to the reply": "🔊 استمع إلى الرد",
  "PLAY THE LESSON": "العب الدرس",
  "Learn a phrase, play a game on it, learn the reply, play more. XP pops up as you go.": "تعلّم عبارة، والعب لعبة عليها، ثم تعلّم الرد، وتابع اللعب. تظهر نقاط XP أثناء تقدمك.",
  "Finish with no mistakes for a +5 XP bonus.": "أنهِ الدرس بلا أخطاء لتحصل على +5 XP إضافية.",
  "Speed round": "جولة السرعة",
  "Take the end-of-unit test →": "ابدأ اختبار نهاية الوحدة ←",
  "‹ Previous": "‹ السابق",
  "Next lesson ›": "الدرس التالي ›",
  "▶ Play this lesson": "▶ العب هذا الدرس",
  "UNIT COMPLETED": "اكتملت الوحدة",
  "LESSON COMPLETED": "اكتمل الدرس",
  "Perfect!": "ممتاز!",
  "Well done!": "أحسنت!",
  "No mistakes.": "بلا أخطاء.",
  "You finished every lesson here. Try the end-of-unit test next.": "أنهيت كل الدروس هنا. جرّب اختبار نهاية الوحدة.",
  "Your progress is saved.": "تم حفظ تقدمك.",
  "(includes +5 for no mistakes)": "(تشمل +5 لعدم وجود أخطاء)",
  "Finish for now": "إنهاء الآن",
  "Back to courses": "العودة إلى الدورات",
  "Connect": "تواصل",
  "Share how it went, or ask native speakers if you’re saying it right.": "شارك كيف سار الأمر، أو اسأل المتحدثين الأصليين إن كنت تقولها صحيحة.",
  "Share my result": "شارك نتيجتي",
  "Finished": "أنهيت",
  "Completed": "أكملت",
  "with no mistakes": "بلا أخطاء",
  "Ask a native about this phrase": "اسأل متحدثًا أصليًا عن هذه العبارة",
  "Invite a friend, you both earn XP": "ادعُ صديقًا ويكسب كلاكما XP",
  "Try the speed round": "جرّب جولة السرعة",
  "Review the lesson": "راجع الدرس",
  "‹ Leave practice": "‹ اترك التدريب",
  "‹ Back to courses": "‹ العودة إلى الدورات",
  "· New personal best!": "· رقم قياسي جديد!",
  "Play again": "العب مرة أخرى",
  "Share my score": "شارك نتيجتي",
  "Leave the speed round?": "هل تريد ترك جولة السرعة؟",
  "Your score for this round will be lost.": "ستضيع نتيجتك في هذه الجولة.",
  "‹ Leave": "‹ غادر",
  "3 right in a row = bonus points. Wrong answers reset your combo.": "3 إجابات صحيحة متتالية = نقاط إضافية. الإجابات الخاطئة تعيد السلسلة.",
  "‹ Back": "‹ رجوع",
  "Thank you!": "شكرًا لك!",
  "Your answers help decide what we build next.": "إجاباتك تساعدنا في تحديد ما سنبنيه بعد ذلك.",
  "YOUR REWARD": "مكافأتك",
  "Founding tester badge added to your profile": "أُضيفت شارة المختبِر المؤسس إلى ملفك الشخصي",
  "We’ll be in touch about testing new features. You can remove your contact details any time in Profile.": "سنتواصل معك بخصوص اختبار الميزات الجديدة. يمكنك حذف بيانات التواصل في أي وقت من الملف الشخصي.",
  "Back to learning": "العودة إلى التعلم",
  "Help shape the app": "ساعدنا في تطوير التطبيق",
  "One minute. Be honest, the reward is the same however you answer.": "دقيقة واحدة. كن صريحًا، فالمكافأة نفسها مهما كانت إجابتك.",
  "1. Overall, how do you find Beyt Al-Lahjat? *": "1. بشكل عام، كيف تجد بيت اللهجات؟ *",
  "1 = not good · 5 = excellent": "1 = ليس جيدًا · 5 = ممتاز",
  "2. How likely are you to recommend it to a friend? *": "2. ما مدى احتمال أن توصي به لصديق؟ *",
  "0 = not at all · 10 = definitely": "0 = إطلاقًا · 10 = بالتأكيد",
  "3. Which best describes you? *": "3. أي وصف يناسبك أكثر؟ *",
  "4. What do you like most? (choose any)": "4. ما أكثر ما يعجبك؟ (اختر ما تشاء)",
  "5. What’s one thing we should add or fix?": "5. ما الشيء الذي ينبغي أن نضيفه أو نصلحه؟",
  "Anything at all: features, bugs, dialects, expressions…": "أي شيء: ميزات، أخطاء، لهجات، تعبيرات…",
  "Join the Founding testers list? (optional)": "هل تنضم إلى قائمة المختبِرين المؤسسين؟ (اختياري)",
  "Get invited to try new features first and help shape the app.": "احصل على دعوة لتجربة الميزات الجديدة أولًا وساعد في تشكيل التطبيق.",
  "✓ Yes, contact me": "✓ نعم، تواصلوا معي",
  "Yes, contact me": "نعم، تواصلوا معي",
  "Email or social handle": "البريد الإلكتروني أو حساب التواصل",
  "We’ll only use this to invite you to test features and ask for feedback. We’ll never sell or share it, and you can delete it any time in Profile.": "سنستخدم هذا فقط لدعوتك لاختبار الميزات وطلب رأيك. لن نبيعه ولن نشاركه أبدًا، ويمكنك حذفه في أي وقت من الملف الشخصي.",
  "Sending…": "جارٍ الإرسال…",
  "Your answers are stored with an anonymous app ID, not your name. Contact details, if you add them, are seen only by the app’s creator.": "تُحفظ إجاباتك مع معرّف مجهول للتطبيق وليس باسمك. بيانات التواصل، إن أضفتها، لا يراها إلا صانع التطبيق.",
  "Test your level": "اختبر مستواك",
  "Answer 6 quick questions and we’ll start you at the right lesson. It takes about a minute and nothing is lost if you get them wrong.": "أجب عن 6 أسئلة سريعة ونبدأ بك من الدرس المناسب. يستغرق نحو دقيقة ولا تخسر شيئًا إذا أخطأت.",
  "Test my level →": "اختبر مستواي ←",
  "I’m a beginner — start from lesson 1": "أنا مبتدئ، ابدأ من الدرس 1",
  "Your level": "مستواك",
  "YOUR LEVEL": "مستواك",
  "We’ll start from the very first lesson.": "سنبدأ من الدرس الأول.",
  "Start from lesson 1 instead": "ابدأ من الدرس 1 بدلًا من ذلك",
  "Skip — I’m a beginner ›": "تخطَّ، أنا مبتدئ ›",
  "See my level": "اعرض مستواي",
  "Next →": "التالي ←",
  "End-of-unit test": "اختبار نهاية الوحدة",
  "Choose a dialect course before starting your test.": "اختر دورة لهجة قبل بدء الاختبار.",
  "Choose a dialect": "اختر لهجة",
  "Test results": "نتائج الاختبار",
  "END-OF-UNIT ASSESSMENT": "تقييم نهاية الوحدة",
  "(includes +10 bonus for 80%+)": "(تشمل +10 مكافأة لتحقيق 80% أو أكثر)",
  "Excellent work. You have demonstrated a strong understanding of this unit.": "عمل ممتاز. لقد أظهرت فهمًا قويًا لهذه الوحدة.",
  "Good effort. Review the questions below to strengthen your understanding.": "جهد جيد. راجع الأسئلة أدناه لتقوي فهمك.",
  "Keep practising. Use the answer review to revisit the lessons and try again.": "واصل التدرب. استخدم مراجعة الإجابات لتعود إلى الدروس وتحاول من جديد.",
  "Your answer review": "مراجعة إجاباتك",
  "No answer": "لا توجد إجابة",
  "Retake test": "أعد الاختبار",
  "Leave test?": "هل تريد ترك الاختبار؟",
  "Your current attempt will be lost.": "ستضيع محاولتك الحالية.",
  "‹ Leave test": "‹ اترك الاختبار",
  "✓ CORRECT": "✓ صحيح",
  "✕ NOT QUITE": "✕ ليس تمامًا",
  "Well done. Your answer is correct.": "أحسنت. إجابتك صحيحة.",
  "Finish test": "أنهِ الاختبار",
  "Next question →": "السؤال التالي ←",
  "The test covers the main expressions, meanings and replies from all eight lessons.": "يغطي الاختبار أهم التعبيرات والمعاني والردود من الدروس الثمانية كلها.",
  "Challenges": "التحديات",
  "Can’t start this one": "لا يمكن بدء هذا",
  "Not enough questions": "لا توجد أسئلة كافية",
  "This dialect doesn’t have enough questions for a battle yet.": "لا تحتوي هذه اللهجة على أسئلة كافية لمباراة بعد.",
  "Learner": "متعلّم",
  "Couldn’t send the challenge": "تعذّر إرسال التحدي",
  "Couldn’t save your answers": "تعذّر حفظ إجاباتك",
  "Couldn’t open it": "تعذّر فتحه",
  "Someone": "شخص ما",
  "No feedback until the end. Your time counts if scores tie.": "لا تظهر النتيجة حتى النهاية. يُحتسب وقتك إذا تعادلت النتائج.",
  "Your answers are in": "تم تسجيل إجاباتك",
  "You won!": "فزت!",
  "A draw": "تعادل",
  "So close!": "اقتربت جدًا!",
  "Tied on score, so the faster player wins.": "تعادلتما في النتيجة، لذا يفوز الأسرع.",
  "REVIEW": "المراجعة",
  "Rematch": "مباراة إعادة",
  "‹ Back to challenges": "‹ العودة إلى التحديات",
  "Pick a dialect. You both get the same 5 questions. You play now, and they have 24 hours to answer.": "اختر لهجة. ستحصلان على الأسئلة الخمسة نفسها. تلعب أنت الآن ولديه 24 ساعة للإجابة.",
  "QUIZ BATTLES": "مباريات الأسئلة",
  "· Duelist badge unlocked": "· فُتحت شارة المبارز",
  "· win 3 to unlock the Duelist badge": "· افز 3 مرات لتفتح شارة المبارز",
  "Loading…": "جارٍ التحميل…",
  "Waiting for you": "في انتظارك",
  "Play ▶": "العب ▶",
  "Decline": "ارفض",
  "Waiting for them": "في انتظارهم",
  "Waiting for them to play": "في انتظار أن يلعب",
  "You haven’t played yet": "لم تلعب بعد",
  "Results": "النتائج",
  "Won": "فوز",
  "Draw": "تعادل",
  "Lost": "خسارة",
  "· NEW": "· جديد",
  "Start a battle": "ابدأ مباراة",
  "Members will appear here. You can also open anyone’s profile and tap Challenge.": "سيظهر الأعضاء هنا. ويمكنك أيضًا فتح ملف أي عضو والضغط على تحدَّ.",
  "Beyt Al-Lahjat member": "عضو في بيت اللهجات",
  "Challenge": "تحدَّ",
  "Words": "الكلمات",
  "· no mistakes!": "· بلا أخطاء!",
  "Match the words": "طابق الكلمات",
  "‹ All word sets": "‹ كل مجموعات الكلمات",
  "TIP": "نصيحة",
  "+1 XP": "+1 XP",
  "+5 XP": "+5 XP",
  "Search words…": "ابحث عن كلمات…",
  "Badge": "شارة",
  "Ring colour": "لون الإطار",
  "Avatar": "صورة رمزية",
  "Invite a friend": "ادعُ صديقًا",
  "You both earn rewards.": "تحصلان كلاكما على مكافآت.",
  "friend has": "صديق",
  "friends have": "أصدقاء",
  "Share my link": "شارك رابطي",
  "Rewards": "المكافآت",
  "Unlocked": "مفتوح",
  "← Back": "→ رجوع",
  "Plain words, no small print.": "كلمات بسيطة، دون بنود صغيرة.",
  "You don’t sign up with an email, phone number or password. Your progress is saved on this device. We never ask for your contacts, camera, microphone or location.": "لا تسجّل ببريد إلكتروني أو رقم هاتف أو كلمة مرور. يُحفظ تقدمك على هذا الجهاز. لا نطلب أبدًا جهات اتصالك أو الكاميرا أو الميكروفون أو موقعك.",
  "No account needed": "لا حاجة إلى حساب",
  "Only what you choose to share: your display name, bio and dialect, your posts, comments and chat messages, your private messages, and the look you picked. They are linked to a random anonymous ID made on your device, not to your real identity.": "فقط ما تختار مشاركته: اسم العرض والنبذة واللهجة، ومنشوراتك وتعليقاتك ورسائل الدردشة، ورسائلك الخاصة، والمظهر الذي اخترته. وهي مرتبطة بمعرّف مجهول عشوائي أُنشئ على جهازك، وليس بهويتك الحقيقية.",
  "What we store": "ما الذي نحفظه",
  "We count how the app is used so we can make it better: how many people open it each day, roughly how long it’s open on screen, which features get used, and which link or app brought you here (for example Instagram). If you join through a friend’s invite link, we note which friend’s anonymous ID invited you so they can be thanked. This is tied to the same random anonymous ID, with no name, email or network address, and we only look at it as totals.": "نحصي كيف يُستخدم التطبيق لنحسّنه: كم شخصًا يفتحه كل يوم، وكم من الوقت يبقى مفتوحًا على الشاشة تقريبًا، وأي الميزات تُستخدم، وأي رابط أو تطبيق أوصلك إلينا (مثل Instagram). وإذا انضممت عبر رابط دعوة من صديق، فنسجّل المعرّف المجهول للصديق الذي دعاك حتى نشكره. وهذا مرتبط بالمعرّف المجهول العشوائي نفسه، دون اسم أو بريد إلكتروني أو عنوان شبكة، ولا ننظر إليه إلا كمجاميع.",
  "Simple usage counts": "إحصاءات استخدام بسيطة",
  "To stop abuse, we keep a scrambled version of your network address (it can’t be turned back into your address). If someone is suspended for harassment, that scrambled address is remembered for about 30 days so they can’t just return under a new name.": "لمنع الإساءة نحتفظ بنسخة مشفّرة من عنوان شبكتك (لا يمكن تحويلها إلى عنوانك). وإذا أُوقف شخص بسبب المضايقة، يُحتفظ بذلك العنوان المشفّر نحو 30 يومًا حتى لا يعود باسم جديد.",
  "Being honest about one thing": "أمر نكون فيه صريحين",
  "If you answer the feedback survey, your answers are saved. Your contact details are only kept if you tick the box that allows it, and you can delete your survey from the Feedback section in Profile.": "إذا أجبت عن استبيان الملاحظات تُحفظ إجاباتك. ولا تُحفظ بيانات التواصل إلا إذا حددت الخانة التي تسمح بذلك، ويمكنك حذف استبيانك من قسم الملاحظات في الملف الشخصي.",
  "Surveys": "الاستبيانات",
  "They’re optional and off until you turn them on. Notifications never contain the text of your messages, and you get at most one reminder a day.": "هي اختيارية ومتوقفة حتى تشغّلها. لا تحتوي الإشعارات على نص رسائلك أبدًا، وتصلك تذكيرة واحدة كحد أقصى في اليوم.",
  "Notifications": "الإشعارات",
  "There are no ads, and we don’t sell or share your information. The app and its data are hosted on Cloudflare.": "لا توجد إعلانات، ولا نبيع معلوماتك ولا نشاركها. التطبيق وبياناته مستضافان على Cloudflare.",
  "No ads, no selling": "بلا إعلانات ولا بيع",
  "New members can’t send private messages for their first day. Anyone can report or block a member, and message requests let you decide who can write to you. Moderators review reports and remove people who break the rules. Nobody can see your private messages except you and the person you’re writing to, unless a message is reported.": "لا يستطيع الأعضاء الجدد إرسال رسائل خاصة في يومهم الأول. يمكن لأي شخص الإبلاغ عن عضو أو حظره، وتتيح لك طلبات الرسائل أن تقرر من يراسلك. يراجع المشرفون البلاغات ويزيلون من يخالف القواعد. لا يستطيع أحد رؤية رسائلك الخاصة غيرك وغير من تراسله، إلا إذا تم الإبلاغ عن رسالة.",
  "Staying safe": "البقاء آمنًا",
  "Delete your data": "احذف بياناتك",
  "ask us how to find it": "اسألنا كيف تجده",
  "Contact": "تواصل معنا",
  "✉ Email us": "✉️ راسلنا",
  "Your profile": "ملفك الشخصي",
  "Saved on this device. Press Save to share it in Language exchange.": "تم الحفظ على هذا الجهاز. اضغط حفظ لمشاركته في التبادل اللغوي.",
  "Display name": "اسم العرض",
  "About you": "نبذة عنك",
  "Tell the community about yourself": "حدّث المجتمع عن نفسك",
  "Dialect you speak or are learning": "اللهجة التي تتحدثها أو تتعلمها",
  "Save profile": "احفظ الملف الشخصي",
  "Customize your look": "خصّص مظهرك",
  "Stop previewing": "أوقف المعاينة",
  "Level up, or invite friends, to unlock avatars, ring colours and badges that other members see next to your name.": "ارتقِ في المستويات أو ادعُ أصدقاءك لتفتح صورًا رمزية وألوان إطارات وشارات يراها الأعضاء الآخرون بجانب اسمك.",
  "Badge next to your name": "الشارة بجانب اسمك",
  "App and notifications": "التطبيق والإشعارات",
  "Add Beyt Al-Lahjat to your home screen so it opens like an app.": "أضف بيت اللهجات إلى شاشتك الرئيسية ليفتح كأي تطبيق.",
  "Installed on this device.": "مثبّت على هذا الجهاز.",
  "On. At most one reminder a day.": "مفعّل. تذكيرة واحدة كحد أقصى في اليوم.",
  "✓ Daily reminder": "✓ التذكير اليومي",
  "Daily reminder": "التذكير اليومي",
  "✓ Messages and challenges": "✓ الرسائل والتحديات",
  "Messages and challenges": "الرسائل والتحديات",
  "Remind me around": "ذكّرني قرابة",
  "8 am": "8 صباحًا",
  "12 pm": "12 ظهرًا",
  "5 pm": "5 مساءً",
  "7 pm": "7 مساءً",
  "9 pm": "9 مساءً",
  "Send a test": "أرسل إشعارًا تجريبيًا",
  "Turn off": "إيقاف",
  "Get a daily reminder to keep your streak, and a heads-up when someone messages you.": "احصل على تذكير يومي للحفاظ على سلسلتك، وتنبيه عندما يراسلك أحد.",
  "On iPhone, notifications work once the app is on your home screen.": "على iPhone تعمل الإشعارات بعد إضافة التطبيق إلى الشاشة الرئيسية.",
  "This browser can’t show notifications.": "لا يستطيع هذا المتصفح إظهار الإشعارات.",
  "Turn on notifications": "شغّل الإشعارات",
  "Share the app, earn XP": "شارك التطبيق واربح XP",
  "What we keep, what we don’t, and how to reach us.": "ما نحتفظ به وما لا نحتفظ به وكيف تتواصل معنا.",
  "Read more": "اقرأ المزيد",
  "Voices": "الأصوات",
  "Not hearing the Arabic voice? See what your device has installed.": "لا تسمع الصوت العربي؟ اطّلع على ما هو مثبّت في جهازك.",
  "🔊 Check voices": "🔊 افحص الأصوات",
  "Feedback": "الملاحظات",
  "Founding tester — thank you for helping shape the app.": "مختبِر مؤسس، شكرًا لمساعدتك في تطوير التطبيق.",
  "Remove my answers and contact details": "احذف إجاباتي وبيانات التواصل",
  "Blocked people": "الأشخاص المحظورون",
  "You haven’t blocked anyone. You can block someone from their profile, a chat or a post.": "لم تحظر أحدًا. يمكنك حظر شخص من ملفه الشخصي أو من دردشة أو منشور.",
  "Member": "عضو",
  "Unblock": "إلغاء الحظر",
  "I’m learning": "أنا أتعلّم",
  "Arabic": "العربية",
  "English · الإنجليزية": "English · الإنجليزية",
  "Switching only changes the courses you see. Community stays the same for everyone.": "التبديل يغيّر الدورات التي تراها فقط. يبقى المجتمع كما هو للجميع.",
  "🔥 Streak": "🔥 السلسلة",
  "Level": "المستوى",
  "Daily goal": "الهدف اليومي",
  "Achievements": "الإنجازات",
  "Beyt Al-Lahjat · Learn. Connect. Share.": "بيت اللهجات · تعلّم. تواصل. شارك.",
  "Community member sharing language and culture.": "عضو في المجتمع يشارك اللغة والثقافة.",
  "Member profile": "ملف العضو",
  "Open community profile": "افتح ملف المجتمع",
  "Profiles are open to community members.": "الملفات الشخصية مفتوحة لأعضاء المجتمع.",
  "✉ Send a private message": "✉ أرسل رسالة خاصة",
  "Challenge to a quiz battle": "تحدَّه في مباراة أسئلة",
  "⚑ Report this user": "⚑ أبلغ عن هذا المستخدم",
  "No recent posts.": "لا توجد منشورات حديثة.",
  "A place to share, discuss and connect.": "مكان للمشاركة والنقاش والتواصل.",
  "Chat rooms": "غرف الدردشة",
  "Search conversations...": "ابحث في المحادثات...",
  "Close composer": "أغلق المحرر",
  "＋ Create a post": "＋ أنشئ منشورًا",
  "↻ Refresh": "↻ تحديث",
  "Create a post": "أنشئ منشورًا",
  "Posts are public to everyone using the app. Share a question, expression, discussion or cultural insight.": "المنشورات عامة لكل مستخدمي التطبيق. شارك سؤالًا أو تعبيرًا أو نقاشًا أو معلومة ثقافية.",
  "What would you like to share?": "ماذا تريد أن تشارك؟",
  "Post type": "نوع المنشور",
  "Dialect": "اللهجة",
  "Publishing…": "جارٍ النشر…",
  "Publish post": "انشر المنشور",
  "Explore discussions": "استكشف النقاشات",
  "Delete my post": "احذف منشوري",
  "Report": "إبلاغ",
  "Remove post": "أزل المنشور",
  "Delete my comment": "احذف تعليقي",
  "Remove comment": "أزل التعليق",
  "Write a comment...": "اكتب تعليقًا...",
  "Add comment": "أضف تعليقًا",
  "No posts found. Try another filter or search.": "لا توجد منشورات. جرّب مرشحًا آخر أو ابحث.",
  "Community chat rooms": "غرف دردشة المجتمع",
  "Join a room to discuss a dialect, ask questions and chat with other learners in real time.": "انضم إلى غرفة لتناقش لهجة أو تسأل أو تدردش مع متعلمين آخرين في الوقت الحقيقي.",
  "‹ Back to chat rooms": "‹ العودة إلى غرف الدردشة",
  "Welcome to the room. Start the conversation!": "أهلًا بك في الغرفة. ابدأ المحادثة!",
  "Delete my message": "احذف رسالتي",
  "⚑ Report": "⚑ إبلاغ",
  "Remove message": "أزل الرسالة",
  "Write a message...": "اكتب رسالة...",
  "Send": "إرسال",
  "Meet speakers and learn through conversation.": "تعرّف على متحدثين وتعلّم عبر المحادثة.",
  "Search speakers or dialects...": "ابحث عن متحدثين أو لهجات...",
  "Find a conversation partner": "ابحث عن شريك محادثة",
  "Community members": "أعضاء المجتمع",
  "No members match yet. Save your own profile to appear here, and bring a friend along: you both earn XP.": "لا يوجد أعضاء مطابقون بعد. احفظ ملفك الشخصي لتظهر هنا، وادعُ صديقًا ويكسب كلاكما XP.",
  "Dialect not set": "اللهجة غير محددة",
  "View open profile": "عرض الملف المفتوح",
  "One-to-one chats. To start one, open someone’s profile and tap Send a private message.": "محادثات فردية. للبدء بواحدة افتح ملف شخص واضغط «أرسل رسالة خاصة».",
  "MESSAGES PAUSED": "الرسائل متوقفة",
  "NEW MEMBER": "عضو جديد",
  "People you haven’t chatted with yet. Nothing is shared with them until you accept.": "أشخاص لم تتحدث معهم بعد. لا يُشارَك معهم شيء حتى تقبل.",
  "Accept": "قبول",
  "Ignore": "تجاهل",
  "Chats": "المحادثات",
  "No private messages yet.": "لا توجد رسائل خاصة بعد.",
  "You:": "أنت:",
  "Request sent — waiting for them to accept": "أُرسل الطلب، في انتظار قبولهم",
  "Delete chat": "احذف المحادثة",
  "Messages are stored on the app’s server so they can be delivered. Please don’t share passwords or private details. If someone bothers you, use Block or Report on their profile or in the chat.": "تُخزَّن الرسائل على خادم التطبيق ليتم تسليمها. الرجاء ألا تشارك كلمات المرور أو التفاصيل الخاصة. إذا أزعجك أحد فاستخدم «حظر» أو «إبلاغ» من ملفه الشخصي أو من الدردشة.",
  "‹ Back to messages": "‹ العودة إلى الرسائل",
  "Private conversation. Only the two of you can see it.": "محادثة خاصة. لا يراها غيركما.",
  "⚑ Report user": "⚑ أبلغ عن المستخدم",
  "Accept to start chatting, or ignore if you don’t know them.": "اقبل لتبدأ الدردشة، أو تجاهل إن كنت لا تعرفه.",
  "This person isn’t accepting messages from you.": "هذا الشخص لا يقبل رسائل منك.",
  "Message request sent. You can send more once they accept.": "أُرسل طلب الرسالة. يمكنك إرسال المزيد بعد أن يقبل.",
  "Write a private message...": "اكتب رسالة خاصة...",
  "American English": "الإنجليزية الأمريكية",
  "British English": "الإنجليزية البريطانية",
  "Egyptian": "المصرية",
  "Levantine": "الشامية",
  "Moroccan": "المغربية",
  "Iraqi": "العراقية",
  "Gulf": "الخليجية",
  "Algerian": "الجزائرية",
  "American": "الأمريكية",
  "British": "البريطانية",
  "Messages": "الرسائل",
  "Chat": "الدردشة",
  "GET READY": "استعد",
  "GO!": "انطلق!",
  "QUESTION": "السؤال",
  "FINAL QUESTION": "السؤال الأخير",
  "LOCKED IN!": "تم تسجيل إجاباتك!",
  "See the results →": "شاهد النتائج ←",
  "Sending your answers…": "جارٍ إرسال إجاباتك…",
  "Not quite": "ليس تمامًا",
  "Time’s up!": "انتهى الوقت!",
  "+1": "+1",
  "NICE!": "أحسنت!",
  "BRILLIANT!": "رائع!",
  "HAT-TRICK!": "ثلاثية!",
  "ON FIRE! 🔥": "مشتعل! 🔥",
  "UNSTOPPABLE!": "لا يمكن إيقافك!",
  "Perfect round!": "جولة مثالية!",
  "Great answering!": "إجابات رائعة!",
  "Every battle makes you sharper.": "كل معركة تجعلك أمهر.",
  "GROUP BATTLE": "معركة جماعية",
  "Leave the battle?": "هل تريد ترك المعركة؟",
  "Keep playing": "تابع اللعب",
  "Answers you have already locked in stay locked. You can come back and finish it before it expires.": "الإجابات التي سجّلتها تبقى كما هي. يمكنك العودة وإنهاؤها قبل انتهاء الوقت.",
  "The community is waiting for you": "المجتمع بانتظارك",
  "How quiz battles work": "كيف تعمل معارك الاختبارات",
  "Pick an opponent, or start a group of 3 to 10": "اختر خصمًا، أو ابدأ مجموعة من 3 إلى 10",
  "Everyone gets the same 5 questions": "يحصل الجميع على الأسئلة الخمسة نفسها",
  "You have 24 hours. No answers shown until the end": "لديك 24 ساعة. لا تظهر الإجابات حتى النهاية",
  "Highest score wins. A tie? The faster player wins": "الأعلى نتيجة يفوز. تعادل؟ يفوز الأسرع",
  "+5 XP for playing, +10 for a 1 v 1 win, +15 for winning a group": "+5 نقاط خبرة للمشاركة، +10 للفوز في مواجهة فردية، +15 للفوز في مجموعة",
  "EXAMPLE LEADERBOARD": "مثال على لوحة الصدارة",
  "Let’s play": "هيا نلعب",
  "1 v 1": "فردي",
  "Group": "مجموعة",
  "How it works": "كيف تعمل",
  "GROUP BATTLES": "معارك المجموعات",
  "Start a group battle": "ابدأ معركة جماعية",
  "Open to join": "متاحة للانضمام",
  "Your battles": "معاركك",
  "Join and play ▶": "انضم والعب ▶",
  "Leaderboard": "لوحة الصدارة",
  "LEADERBOARD": "لوحة الصدارة",
  "Open seat": "مقعد شاغر",
  "Not played yet": "لم يلعب بعد",
  "SCORE, THEN TIME": "النتيجة ثم الوقت",
  "WON ON TIME": "فاز بالوقت",
  "AHEAD ON TIME": "متقدّم بالوقت",
  "SAME SCORE": "نفس النتيجة",
  "Ranked by score first. Same score? The faster time ranks higher.": "الترتيب حسب النتيجة أولًا. تساوت النتيجة؟ الأسرع يتقدّم.",
  "Scores appear once you have played.": "تظهر النتائج بعد أن تلعب.",
  "End the battle now": "أنهِ المعركة الآن",
  "‹ Back to battles": "‹ العودة إلى المعارك",
  "HOW MANY PLAYERS?": "كم عدد اللاعبين؟",
  "TELL SOME MEMBERS (OPTIONAL)": "أخبر بعض الأعضاء (اختياري)",
  "PICK A DIALECT TO START": "اختر لهجة لتبدأ",
  "COMMUNITY · LIVE": "المجتمع · مباشر",
  "Quiz battles": "معارك الاختبارات",
  "Say hello": "قل مرحبًا",
  "More expressions": "تعبيرات إضافية",
  "Words and expressions people use around this topic. Tap one to hear it.": "كلمات وتعبيرات يستخدمها الناس حول هذا الموضوع. اضغط على واحدة لتسمعها.",
  "No battles to join right now. Start one and let others come to you!": "لا توجد معارك للانضمام الآن. ابدأ واحدة ودع الآخرين ينضمون إليك!",
  "Well played": "لعبٌ جميل",
  "Everyone gets the same 5 questions. You play first, then others have 24 hours to join and play.": "يحصل الجميع على الأسئلة الخمسة نفسها. تلعب أنت أولًا، ثم أمام الآخرين 24 ساعة للانضمام واللعب.",
  "They get a notification. The battle is also listed for every member to join.": "سيصلهم إشعار. وتظهر المعركة أيضًا لكل الأعضاء للانضمام.",
  "Play to see where everyone stands.": "العب لترى أين يقف الجميع.",
  "3 to 10 people, the same 5 questions, one winner.": "من 3 إلى 10 أشخاص، الأسئلة الخمسة نفسها، وفائز واحد.",
  "NATIVE SPEAKER": "متحدّث أصلي",
  "Post, ask natives, challenge friends. Example shown.": "انشر واسأل المتحدثين الأصليين وتحدَّ أصدقاءك. هذا مثال توضيحي.",
  "Find speakers of your dialect": "اعثر على متحدثين بلهجتك",
  "Send a message to start a chat": "أرسل رسالة لتبدأ محادثة",
  "Practise together, both earn XP": "تدرّبا معًا واكسبا نقاط الخبرة",
  "First conversations": "أولى المحادثات",
  "Introducing yourself": "تقديم نفسك",
  "Where are you from?": "من أين أنت؟",
  "Ordering something": "طلب شيء",
  "Finding your way": "السؤال عن الطريق",
  "Shopping and prices": "التسوق والأسعار",
  "Everyday conversation": "محادثة يومية",
  "Making plans": "وضع الخطط",
  "Add to your home screen for one-tap access": "أضف التطبيق إلى شاشتك الرئيسية للوصول بنقرة واحدة",
  "More ▾": "المزيد ▾",
  "Less ▴": "أقل ▴",
  "SAY IT TO THE COMMUNITY": "قلها للمجتمع",
  "Post it": "انشرها",
  "Share how it went.": "شارك كيف سار الدرس.",
  "Posts are public. Please be kind and keep private details private.": "المنشورات عامة. من فضلك كن لطيفًا ولا تشارك تفاصيل خاصة.",
  "We’ll alert you when someone replies.": "سننبهك عندما يردّ أحدهم.",
  "Turn on notifications in Profile to hear when someone replies.": "فعّل الإشعارات من الملف الشخصي لتعرف عندما يردّ أحدهم.",
  "YOUR FIRST LESSON": "درسك الأول",
  "Start lesson ›": "ابدأ الدرس ›",
  "Look around first": "تجوّل أولًا",
  "Tap to skip": "اضغط للتخطي",
  "Ready?": "جاهز؟",
  "Let’s go! →": "هيا بنا! ←",
  "No sound played": "لم يُسمع أي صوت",
  "Your phone didn’t start the voice. Check the volume and the side silent switch, then try the sound check.": "لم يبدأ هاتفك تشغيل الصوت. تحقق من مستوى الصوت ومفتاح الصامت الجانبي، ثم جرّب فحص الصوت.",
  "Sound check": "فحص الصوت",
  "Play a beep": "شغّل صوت تنبيه",
  "Did you hear the beep?": "هل سمعت صوت التنبيه؟",
  "Did you hear the Arabic voice?": "هل سمعت الصوت العربي؟",
  "Yes": "نعم",
  "No": "لا",
  "All good": "كل شيء بخير",
  "The voice works on this phone.": "الصوت يعمل على هذا الهاتف.",
  "Your phone is muted": "هاتفك صامت",
  "The phone isn’t playing any web sound. Turn off silent mode (the side switch), raise the volume, and make sure Bluetooth isn’t sending sound to another device. Then try again.": "لا يشغّل الهاتف أي صوت من المواقع. أوقف وضع الصامت (المفتاح الجانبي)، وارفع مستوى الصوت، وتأكد من أن البلوتوث لا يرسل الصوت إلى جهاز آخر. ثم حاول مرة أخرى.",
  "Continue →": "متابعة ←",
  "Which dialect do you want to learn?": "أي لهجة تريد أن تتعلّم؟",
  "Which English do you want to learn?": "أي إنجليزية تريد أن تتعلّم؟",
  "Tap one to hear it. You can add more later.": "اضغط على واحدة لتسمعها. يمكنك إضافة المزيد لاحقًا.",
  "How much do you know already?": "كم تعرف حتى الآن؟",
  "I’m new": "أنا مبتدئ",
  "Start from the very beginning": "ابدأ من البداية تمامًا",
  "I know a little": "أعرف القليل",
  "Take a quick check to find your level": "أجرِ فحصًا سريعًا لتعرف مستواك",
  "How much each day?": "كم تريد كل يوم؟",
  "You can change this any time in Profile.": "يمكنك تغيير هذا في أي وقت من الملف الشخصي.",
  "Setting up your course…": "نجهّز دورتك…",
  "Start Lesson 1 →": "ابدأ الدرس 1 ←",
  "Take the quick check →": "ابدأ الفحص السريع ←",
  "Your level check is ready": "فحص مستواك جاهز",
  "Lesson 1 is ready": "الدرس 1 جاهز",
  "Private messages": "الرسائل الخاصة",
  "Moderator sign-in": "دخول المشرفين",
  "Moderator access": "صلاحية المشرف",
  "Admin key": "مفتاح المشرف",
  "Unlock moderator tools": "افتح أدوات المشرف",
  "Moderator tools are on": "أدوات المشرف مفعّلة",
  "Moderators can enter the admin key to remove posts, comments and messages.": "يستطيع المشرفون إدخال مفتاح المشرف لإزالة المنشورات والتعليقات والرسائل.",
  "the Beyt Al-Lahjat team": "فريق بيت اللهجات",
  "Lock": "قفل",
  "You unlocked:": "فتحت:",
  "XP": "XP",
  "Streak": "السلسلة",
  "Learning Arabic": "تعلّم العربية",
  "Back": "رجوع",
  "Next": "التالي",
  "Done": "تم",
  "Continue": "تابع",
  "Reset": "إعادة",
  "Correct": "صحيح",
  "Perfect": "ممتاز",
  "Well done": "أحسنت",
  "LESSON COMPLETE": "اكتمل الدرس",
  "UNIT COMPLETE": "اكتملت الوحدة",
  "LEARN IT": "تعلّمها",
  "MORE EXPRESSIONS": "تعابير إضافية",
  "MATCH THE PAIRS": "طابق الأزواج",
  "LISTEN AND CHOOSE": "استمع واختر",
  "BUILD THE SENTENCE": "ركّب الجملة",
  "QUICK CHECK": "اختبار سريع",
  "LESSON": "الدرس",
  "No mistakes. ": "بلا أخطاء. ",
  "Includes +5 for no mistakes": "يشمل +5 لعدم وجود أخطاء"
};
const AR_PATTERNS_RAW = [
  ["You and {0} both scored {1}. You won by finishing {2}s faster.", "أنت و{0} حصلتما على {1}. فزت بإنهائك أسرع بـ{2} ثانية."],
  ["{0} and you both scored {1}. {2} won by finishing {3}s faster.", "{0} وأنت حصلتما على {1}. فاز {2} بإنهائه أسرع بـ{3} ثانية."],
  ["{0} and {1} both scored {2}. {3} won by finishing {4}s faster.", "{0} و{1} حصلا على {2}. فاز {3} بإنهائه أسرع بـ{4} ثانية."],
  ["{0} players scored {1}. You won by finishing {2}s faster than the next one.", "{0} لاعبين حصلوا على {1}. فزت بإنهائك أسرع بـ{2} ثانية من التالي."],
  ["{0} players scored {1}. {2} won by finishing {3}s faster than the next one.", "{0} لاعبين حصلوا على {1}. فاز {2} بإنهائه أسرع بـ{3} ثانية من التالي."],
  ["You scored higher and finished {0}s faster.", "حصلت على نتيجة أعلى وأنهيت أسرع بـ{0} ثانية."],
  ["You scored higher, even though {0} was {1}s faster.", "حصلت على نتيجة أعلى، رغم أن {0} كان أسرع بـ{1} ثانية."],
  ["{0} scored higher. You were {1}s faster, but score comes first.", "{0} حصل على نتيجة أعلى. كنت أسرع بـ{1} ثانية، لكن النتيجة تأتي أولًا."],
  ["{0} scored higher and finished {1}s faster.", "{0} حصل على نتيجة أعلى وأنهى أسرع بـ{1} ثانية."],
  ["{0} scored higher.", "{0} حصل على نتيجة أعلى."],
  ["Same score ({0} and {1}). You were {2}s faster, so you win.", "نتيجة متساوية ({0} و{1}). كنت أسرع بـ{2} ثانية، فأنت الفائز."],
  ["Same score ({0} and {1}). {2} was {3}s faster, so they win.", "نتيجة متساوية ({0} و{1}). كان {2} أسرع بـ{3} ثانية، فهو الفائز."],
  ["You finished {0}!", "أنهيت {0}!"],
  ["All {0} lessons done. That’s a real achievement.", "أكملت كل الدروس الـ{0}. إنجاز حقيقي."],
  ["Level {0} · {1} XP to level {2}", "المستوى {0} · {1} نقطة للمستوى {2}"],
  ["YOU MISSED {0} PHRASES", "فاتتك {0} عبارات"],
  ["YOU MISSED {0} PHRASE", "فاتتك عبارة {0}"],
  ["Lost by just {0} points. Well played, you’ll get the next one.", "خسرت بفارق {0} نقاط فقط. أحسنت، ستفوز في القادمة."],
  ["Lost by just {0} point. Well played, you’ll get the next one.", "خسرت بفارق نقطة {0} فقط. أحسنت، ستفوز في القادمة."],
  ["{0} played your challenge", "{0} لعب تحديك"],
  ["{0} challenged you", "{0} تحداك"],
  ["{0} · tap to play", "{0} · اضغط للعب"],
  ["Best test {0}%", "أفضل اختبار {0}%"],
  ["Lesson {0} · {1}", "الدرس {0} · {1}"],
  ["▶ Play lesson {0}", "▶ ابدأ الدرس {0}"],
  ["UNIT {0} · LESSONS {1}–{2}", "الوحدة {0} · الدروس {1}–{2}"],
  ["{0} of {1} lessons", "{0} من {1} درسًا"],
  ["You reached level {0}", "وصلت إلى المستوى {0}"],
  ["Duelist badge · {0}/3 wins", "شارة المبارز · {0}/3 انتصارات"],
  ["NEXT REWARD · LEVEL {0}", "المكافأة التالية · المستوى {0}"],
  ["{0} XP to go", "باقي {0} نقطة"],
  ["Next up: {0}", "التالي: {0}"],

  ["Resets in {0}", "يتجدد بعد {0}"],
  ["{0} pts", "{0} نقطة"],
  ["Last week’s champion: {0} · {1} pts", "بطل الأسبوع الماضي: {0} · {1} نقطة"],
  ["{0} ({1}) means “{2}”.", "{0} ({1}) تعني «{2}»."],
  ["What does this {0} expression mean?", "ما معنى هذا التعبير في {0}؟"],
  ["Which {0} reply was taught in this lesson?", "ما رد {0} الذي تعلمناه في هذا الدرس؟"],
  ["The reply taught was {0} ({1}), meaning “{2}”.", "الرد الذي تعلمناه هو {0} ({1}) ومعناه «{2}»."],
  ["How would you say “{0}”?", "كيف تقول «{0}»؟"],
  ["{0}h left", "بقي {0} س"],
  ["{0}m left", "بقي {0} د"],
  ["Invite {0} friend{1}", "ادعُ {0} من الأصدقاء"],
  ["Win {0} quiz battles", "افز في {0} من مباريات الأسئلة"],
  ["{0}-day streak", "سلسلة {0} يوم"],
  ["Level {0}", "المستوى {0}"],
  ["+{0} XP · 🔥 {1}-day streak{2}", "+{0} XP · 🔥 سلسلة {1} يوم{2}"],
  ["{0}. Imagine yourself in this everyday situation.", "{0}. تخيّل نفسك في هذا الموقف اليومي."],
  ["The answer is: {0}", "الإجابة هي: {0}"],
  ["It is: {0}", "إنها: {0}"],
  ["Level up! You reached level {0}", "ارتقيت! وصلت إلى المستوى {0}"],
  ["Unlocked: {0}", "تم فتح: {0}"],
  ["Lvl {0}", "المستوى {0}"],
  ["Lesson {0} · {1}", "الدرس {0} · {1}"],
  ["Unstoppable! Combo x{0}", "لا يُوقَف! سلسلة x{0}"],
  ["On fire! Combo x{0}", "مشتعل! سلسلة x{0}"],
  ["{0} XP to your daily goal · keep your {1}-day streak", "بقي {0} XP لهدفك اليومي · حافظ على سلسلة {1} يومًا"],
  ["{0} XP to your daily goal", "بقي {0} XP لهدفك اليومي"],
  ["You came back. Nice one, {0}.", "عدتَ. أحسنت يا {0}."],
  ["Day {0} earns you a streak freeze", "اليوم {0} يمنحك تجميدًا للسلسلة"],
  ["Streak medal: {0} days", "ميدالية السلسلة: {0} يومًا"],
  ["Do a lesson today to keep your {0}-day streak.", "أنجز درسًا اليوم لتحافظ على سلسلة {0} يومًا."],
  ["{0} / {1} XP · {2} XP to level {3}", "{0} / {1} XP · بقي {2} XP للمستوى {3}"],
  ["🔥 So close! Just {0} XP to go.", "🔥 اقتربت جدًا! بقي {0} XP فقط."],
  ["Next reward · level {0} ({1} XP away)", "المكافأة التالية · المستوى {0} (بقي {1} XP)"],
  ["{0} · {1} lessons{2}", "{0} · {1} دروس{2}"],
  ["{0}/{1} lessons completed{2}", "أكملت {0}/{1} من الدروس{2}"],
  ["· best test {0}%", "· أفضل اختبار {0}%"],
  ["Speed round{0}", "جولة السرعة{0}"],
  ["· best {0}", "· الأفضل {0}"],
  ["Word bank · {0} words →", "قائمة الكلمات · {0} كلمة ←"],
  ["+{0} XP. When a friend joins with your link and finishes a lesson, you get +{1} XP and they get +{2} XP.", "+{0} XP. عندما ينضم صديق عبر رابطك ويُنهي درسًا، تحصل على +{1} XP ويحصل هو على +{2} XP."],
  ["+{0} XP{1}", "+{0} XP{1}"],
  ["(includes {0} welcome XP)", "(تشمل {0} XP ترحيبية)"],
  ["New look unlocked: {0}. Pick it in Profile.", "تم فتح مظهر جديد: {0}. اختره من الملف الشخصي."],
  ["Level {0} unlocks your own avatar, ring colour and badge — {1} XP to go.", "عند المستوى {0} تفتح صورتك الرمزية ولون الإطار والشارة، بقي {1} XP."],
  ["Next up: {0} {1} at level {2} ({3} XP to go).", "التالي: {0} {1} عند المستوى {2} (بقي {3} XP)."],
  ["Level {0}!", "المستوى {0}!"],
  ["You unlocked: {0}", "فتحت: {0}"],
  ["“{0}” You’ll post as {1}.", "«{0}» ستنشر باسم {1}."],
  ["{0} · {1} {2} on Beyt Al-Lahjat{3}", "{0} · {1} {2} في بيت اللهجات{3}"],
  ["· 🔥 {0}-day streak", "· 🔥 سلسلة {0} يوم"],
  ["Is “{0}” natural {1} for “{2}”? Native speakers, how would you say it?", "هل «{0}» {1} طبيعي لقول «{2}»؟ أيها المتحدثون الأصليون، كيف تقولونها؟"],
  ["Is “{0}” ({1}) how you’d say “{2}” in {3}? Native speakers, please correct me or share what you’d say!", "هل «{0}» ({1}) هي طريقتكم لقول «{2}» في {3}؟ أيها المتحدثون الأصليون، صححوا لي أو شاركوني ما تقولونه!"],
  ["Report {0}", "الإبلاغ عن {0}"],
  ["Delete this {0}?", "حذف هذا {0}؟"],
  ["Opened as: {0} Voices found: {1} Arabic voices: {2}", "فُتح كـ: {0} الأصوات الموجودة: {1} الأصوات العربية: {2}"],
  ["Block {0}?", "حظر {0}؟"],
  ["Private messages unlock for new members after a short wait, about {0}. Meanwhile you can join the chat rooms and post in the community.", "تُفتح الرسائل الخاصة للأعضاء الجدد بعد انتظار قصير، نحو {0}. في هذه الأثناء يمكنك الانضمام إلى غرف الدردشة والنشر في المجتمع."],
  ["Do a lesson today to keep your {0}-day streak.", "أنجز درسًا اليوم لتحافظ على سلسلة {0} يوم."],
  ["Your {0}-day streak ended", "انتهت سلسلتك البالغة {0} يومًا"],
  ["You missed yesterday, so a streak freeze covered it. Your {0}-day streak is safe. Learn today to keep it growing. You have {1} freeze{2} left.", "فاتك أمس، فغطّاه تجميد السلسلة. سلسلتك البالغة {0} يومًا بأمان. تعلّم اليوم لتستمر في النمو. تبقّى لديك {1} تجميد."],
  ["Hi, {0}", "مرحبًا، {0}"],
  ["{0} / {1} XP", "{0} / {1} XP"],
  ["Level {0} · {1} XP · ❄ {2} streak freeze{3}", "المستوى {0} · {1} XP · ❄ {2} تجميد للسلسلة{3}"],
  ["You have {0} challenges waiting.", "لديك {0} تحديات في الانتظار."],
  ["You’re inside another app’s browser, where installing and reminders don’t work. Open this page in {0} instead: tap the ••• menu at the top or bottom, then “Open in browser”.", "أنت داخل متصفح تطبيق آخر، حيث لا يعمل التثبيت ولا التذكيرات. افتح هذه الصفحة في {0} بدلًا من ذلك: اضغط على قائمة ••• أعلى الشاشة أو أسفلها ثم «فتح في المتصفح»."],
  ["Invite a friend: you get +{0} XP, they get +{1} XP, and you unlock special badges and avatars.", "ادعُ صديقًا: تحصل على +{0} XP ويحصل هو على +{1} XP، وتفتح شارات وصورًا رمزية مميزة."],
  ["Put Beyt Al-Lahjat on your home screen. It opens full-screen like any app, with no app store.{0}", "أضف بيت اللهجات إلى شاشتك الرئيسية. يفتح بملء الشاشة كأي تطبيق ودون متجر تطبيقات.{0}"],
  ["Your first avatar unlocks at level {0} · {1} XP to go", "تفتح صورتك الرمزية الأولى عند المستوى {0} · بقي {1} XP"],
  ["PHRASE OF THE DAY · {0} {1}", "عبارة اليوم · {0} {1}"],
  ["Tell us what you think and earn {0}, a free streak freeze and a Founding tester badge.", "أخبرنا برأيك واحصل على {0} وتجميد سلسلة مجاني وشارة المختبِر المؤسس."],
  ["{0} XP", "{0} XP"],
  ["♥ {0} likes · {1} comments", "♥ {0} إعجاب · {1} تعليق"],
  ["{0} of {1} lessons completed", "أكملت {0} من {1} درسًا"],
  ["Lesson {0} of {1} · {2}", "الدرس {0} من {1} · {2}"],
  ["{0} mistake{1}.", "عدد الأخطاء: {0}."],
  ["{0} · Step {1} of {2}", "{0} · الخطوة {1} من {2}"],
  ["+{0} XP", "+{0} XP"],
  ["SPEED ROUND · {0}", "جولة السرعة · {0}"],
  ["{0} points", "{0} نقطة"],
  ["{0} right · {1} wrong · best combo {2}{3}", "{0} صحيحة · {1} خاطئة · أفضل سلسلة إجابات {2}{3}"],
  ["Scored {0} in the 60-second speed round", "حققت {0} في جولة السرعة لمدة 60 ثانية"],
  ["+{0} XP · ❄ Streak freeze", "+{0} XP · ❄ تجميد سلسلة"],
  ["Send and claim {0} XP", "أرسل واحصل على {0} XP"],
  ["‹ Back to {0}", "‹ العودة إلى {0}"],
  ["{0} / {1} correct", "{0} / {1} صحيحة"],
  ["We’ll start you at lesson {0}: {1}. You can go back to earlier lessons any time.", "سنبدأ بك من الدرس {0}: {1}. يمكنك الرجوع إلى الدروس السابقة في أي وقت."],
  ["Start lesson {0} →", "ابدأ الدرس {0} ←"],
  ["QUESTION {0} OF {1}", "السؤال {0} من {1}"],
  ["Not sure? Choose “{0}” — that’s perfectly fine.", "لست متأكدًا؟ اختر «{0}»، لا بأس بذلك إطلاقًا."],
  ["{0}% correct", "{0}% صحيحة"],
  ["QUESTION {0} · {1}", "السؤال {0} · {1}"],
  ["Your answer: {0}", "إجابتك: {0}"],
  ["Correct answer: {0}", "الإجابة الصحيحة: {0}"],
  ["The correct answer is: {0}", "الإجابة الصحيحة هي: {0}"],
  ["QUIZ BATTLE · QUESTION {0} OF {1}", "مباراة أسئلة · السؤال {0} من {1}"],
  ["{0} · vs {1}", "{0} · ضد {1}"],
  ["You {0} · {1} {2}", "أنت {0} · {1} {2}"],
  ["You scored {0}/{1}. {2} has 24 hours to play. We’ll tell you the result.", "حصلت على {0}/{1}. لدى {2} 24 ساعة ليلعب. سنخبرك بالنتيجة."],
  ["{0}Your answer: {1}", "{0}إجابتك: {1}"],
  ["Correct: {0}", "الصحيحة: {0}"],
  ["Challenge {0}", "تحدَّ {0}"],
  ["Test your dialect knowledge against another member. Wins: {0}{1}", "اختبر معرفتك باللهجات ضد عضو آخر. الانتصارات: {0}{1}"],
  ["{0} challenged you", "{0} تحداك"],
  ["You scored {0}/{1}.", "حصلت على {0}/{1}."],
  ["{0} vs {1}{2}", "{0} ضد {1}{2}"],
  ["{0} · {1}–{2} · tap to review", "{0} · {1}–{2} · اضغط للمراجعة"],
  ["{0} expired or declined challenge{1} not shown.", "لا تظهر {0} من التحديات المنتهية أو المرفوضة."],
  ["{0} words", "{0} كلمة"],
  ["Practise 4 words · {0}", "تدرّب على 4 كلمات · {0}"],
  ["{0}Word bank", "{0}قائمة الكلمات"],
  ["{0} · extra vocabulary", "{0} · مفردات إضافية"],
  ["No words match “{0}”.", "لا توجد كلمات تطابق «{0}»."],
  ["When a friend joins with your link and finishes their first lesson, you get +{0} XP and they get +{1} XP. You also unlock special looks no one can buy.", "عندما ينضم صديق عبر رابطك ويُنهي درسه الأول، تحصل على +{0} XP ويحصل هو على +{1} XP. كما تفتح مظاهر مميزة لا يمكن شراؤها."],
  ["{0} / {1} friends joined", "انضم {0} / {1} من الأصدقاء"],
  ["{0} {1} opened your link and not finished a lesson yet.", "{0} {1} فتحوا رابطك ولم يُنهوا درسًا بعد."],
  ["Fair play: only new people who really start learning count, and up to {0} friends. Your link contains your anonymous ID, not your name.", "اللعب النزيه: يُحتسب فقط الأشخاص الجدد الذين يبدؤون التعلم فعلًا، وحتى {0} من الأصدقاء. يحتوي رابطك على معرّفك المجهول وليس اسمك."],
  ["There’s no delete button yet. Email us and we’ll remove your information. Please include your anonymous ID: {0}.", "لا يوجد زر حذف بعد. راسلنا وسنزيل معلوماتك. الرجاء إرفاق معرّفك المجهول: {0}."],
  ["Questions, problems or something that doesn’t feel right? Write to {0}.", "أسئلة أو مشكلات أو شيء لا يبدو مناسبًا؟ راسل {0}."],
  ["Preview only you can see{0}", "معاينة لا يراها غيرك{0}"],
  ["· unlocks: {0}", "· يفتح: {0}"],
  ["Next unlock: {0} {1} at level {2} · {3} XP to go", "الفتح التالي: {0} {1} عند المستوى {2} · بقي {3} XP"],
  ["A one-minute survey. You’ll earn {0} XP, a streak freeze and a Founding tester badge, however you answer.", "استبيان من دقيقة واحدة. ستحصل على {0} XP وتجميد سلسلة وشارة المختبِر المؤسس، مهما كانت إجابتك."],
  ["of {0} lessons", "من {0} درسًا"],
  ["{0} · {1} XP", "{0} · {1} XP"],
  ["Best streak: {0} days · {1} XP total", "أفضل سلسلة: {0} يوم · {1} XP إجمالًا"],
  ["{0} {1}-day streak", "{0} سلسلة {1} يوم"],
  ["{0} Founding tester", "{0} مختبِر مؤسس"],
  ["Posts by {0}", "منشورات {0}"],
  ["Messages ({0})", "الرسائل ({0})"],
  ["Challenges ({0})", "التحديات ({0})"],
  ["Members earn avatars, ring colours and badges as they level up. You’ll see them next to names. Yours unlock at level {0}.", "يكسب الأعضاء صورًا رمزية وألوان إطارات وشارات كلما ارتقوا. ستراها بجانب الأسماء. وتفتح لك عند المستوى {0}."],
  ["{0}/500 · posting as {1}", "{0}/500 · تنشر باسم {1}"],
  ["{0} {1} likes", "{0} {1} إعجاب"],
  ["Discussion · {0} comments", "نقاش · {0} تعليق"],
  ["Block {0}", "حظر {0}"],
  ["Message requests · {0}", "طلبات الرسائل · {0}"],
  ["{0} wants to message you", "{0} يريد مراسلتك"],
  ["Say hello to {0}!", "قل مرحبًا لـ {0}!"],
  ["{0} · L{1}", "{0} · م{1}"],
  ["{0} · {1}d", "{0} · {1} يوم"],
  ["{0} · survey", "{0} · استبيان"],
  ["{0} · {1} friends", "{0} · {1} أصدقاء"],
  ["{0} · {1} wins", "{0} · {1} انتصارات"],
  ["{0}: {1}/8", "{0}: {1}/8"],
  ["{0} · {1} lessons", "{0} · {1} دروس"],
  ["Dialect: {0}", "اللهجة: {0}"],
  ["Starting level: {0}", "مستوى البداية: {0}"],
  ["Daily goal: {0} XP", "الهدف اليومي: {0} XP"],
  ["{0} XP a day", "{0} XP في اليوم"],
  ["Nice to meet you, {0}!", "يسعدنا لقاؤك يا {0}!"],
  ["You’re learning {0}", "أنت تتعلّم {0}"],
  ["{0} short steps · about 2 minutes", "{0} خطوات قصيرة · نحو دقيقتين"],
  ["Welcome, {0}!", "أهلًا، {0}!"],
  ["{0} short steps, about 2 minutes. Learn a phrase, then play a quick game with it.", "{0} خطوات قصيرة، نحو دقيقتين. تعلّم عبارة ثم العب بها لعبة سريعة."],
  ["Post “{0}” and native speakers will tell you if it sounds right.", "انشر «{0}» وسيخبرك المتحدثون الأصليون إن كانت صحيحة."],
  ["{0} · Invite {1} friend{2}", "{0} · ادعُ {1} من الأصدقاء"],
  ["{0} · Unlocked", "{0} · مفتوح"],
  ["How do you say “{0}” like a local?", "كيف تقول «{0}» مثل أهل البلد؟"]
];
let UI_AR = false;
const trCache = new Map();
const noVs = t => t.replace(/️/g, '');
const escapeRe = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const AR_LOWER = {};
Object.keys(AR_EXACT).forEach(k => { AR_LOWER[k.toLowerCase()] = AR_EXACT[k]; });
delete AR_LOWER.beyt;   // the BEYT in the logo stays as it is
const AR_PATTERNS = AR_PATTERNS_RAW.map(([en, ar]) => {
  const parts = en.split(/(\{\d+\})/);   // blanks that sit directly next to another blank only take digits
  const re = new RegExp('^' + parts.map((t, i) => (/^\{\d+\}$/.test(t) ? (/^\{\d+\}$/.test(parts[i + 2] || '') && parts[i + 1] === '' ? '(\\d*)' : '(.*?)') : escapeRe(t))).join('') + '$', 's');
  return { re, ar, len: en.replace(/\{\d+\}/g, '').length };
}).sort((a, b) => b.len - a.len);
// Whole text, or the same text with symbols around it (emoji, arrows, dots) kept as they are
const trWhole = t => {
  if (AR_EXACT[t]) return AR_EXACT[t];
  if (t === t.toUpperCase() && AR_LOWER[t.toLowerCase()]) return AR_LOWER[t.toLowerCase()];
  const m = /^([^A-Za-z]*)(.*?)([^A-Za-z]*)$/s.exec(t);
  if (m && m[2] && (m[1] || m[3])) {
    const core = AR_EXACT[m[2]] || (m[2] === m[2].toUpperCase() ? AR_LOWER[m[2].toLowerCase()] : null);
    if (core) return m[1] + core + m[3];
  }
  return null;
};
const AR_WORDS = ['Community builder', 'Founding tester', '30-day streak', '7-day streak', 'Ambassador', 'Duelist', 'Scholar', 'Speaker', 'Reader', 'Master', 'Emerald', 'Violet', 'Coral', 'Gold', 'Teal', 'Rose', 'Tent', 'Beyt', 'Dallah', 'Palm', 'Camel', 'Moon', 'Palace', 'Star', 'Crown', 'Fanous']
  .filter(w => AR_EXACT[w]).map(w => [new RegExp('\\b' + escapeRe(w) + '\\b', 'g'), AR_EXACT[w]]);
const trPiece = g => {
  const t = noVs((g || '').trim());
  const whole = trWhole(t);
  if (whole) return whole;
  let out = g;
  AR_WORDS.forEach(([re, ar]) => { out = out.replace(re, ar); });   // names of looks inside a longer text
  return out;
};
const trString = raw => {
  if (/\n/.test(String(raw))) {
    // a message made of several lines: translate each line on its own
    let any = false;
    const lines = String(raw).split('\n').map(line => { const r = line.trim() ? trOne(line) : null; if (r !== null) any = true; return r === null ? line : r; });
    if (any) return lines.join('\n');
  }
  return trOne(raw);
};
const trOne = raw => {
  const s = noVs(String(raw)).replace(/\s+/g, ' ').trim();
  if (!s || !/[A-Za-z]/.test(s)) return null;
  if (trCache.has(s)) return trCache.get(s);
  let out = trWhole(s);
  if (!out) {
    for (const p of AR_PATTERNS) {
      const m = p.re.exec(s);
      if (m) { out = p.ar.replace(/\{(\d+)\}/g, (_, i) => trPiece(m[+i + 1])); break; }
    }
  }
  if (trCache.size > 3000) trCache.clear();
  trCache.set(s, out || null);
  return out || null;
};
const trChildren = children => {
  if (typeof children === 'string') { const r = trString(children); return r === null ? children : r; }
  if (!Array.isArray(children)) return children;
  const els = [];
  let s = '';
  const walk = c => {
    if (Array.isArray(c)) c.forEach(walk);
    else if (c === null || c === undefined || typeof c === 'boolean') { /* nothing */ }
    else if (typeof c === 'string' || typeof c === 'number') s += c;
    else { els.push(c); s += '\u0001' + (els.length - 1) + '\u0002'; }
  };
  walk(children);
  const r = trString(s);
  if (r === null) return children;
  if (!els.length) return r;
  return r.split(/\u0001(\d+)\u0002/).map((part, i) => (i % 2 ? React.createElement(React.Fragment, { key: 'e' + i }, els[+part]) : part));
};
let CONTENT_STYLES = null;   // lesson text (phrases, sounds, meanings) is never translated
const isContentStyle = st => {
  if (!CONTENT_STYLES) CONTENT_STYLES = [styles.arabic, styles.translit, styles.phraseEn, styles.meaning];
  if (!st) return false;
  if (Array.isArray(st)) return st.some(isContentStyle);
  return CONTENT_STYLES.includes(st);
};
const Text = ({ children, style, ...rest }) => (
  <RNText style={style} {...rest}>{UI_AR && !isContentStyle(style) ? trChildren(children) : children}</RNText>
);
const TextInput = props => (
  <RNTextInput {...props} placeholder={UI_AR && props.placeholder ? (trString(props.placeholder) || props.placeholder) : props.placeholder} />
);

/* ───────────── Theme ───────────── */
const Y = '#FFC400';
const BG = '#1C1A0E';
const CARD = '#2E2A12';
const WHITE = '#FFFFFF';
const MUTED = '#BDB48A';
const GOOD = '#75FF9C';
const BAD = '#FF7777';

/* ───────────── Data ─────────────
   Each lesson row has 8 fields separated by "|":
   phrase | latin | meaning | reply | replyLatin | replyMeaning | question | answer
   A parser below turns each row into an object and warns if a row is malformed. */
const FIELDS = ['phrase', 'latin', 'meaning', 'reply', 'replyLatin', 'replyMeaning', 'question', 'answer'];

const RAW = {
  'Egyptian Arabic': ['🇪🇬', 'Egyptian',
    'إزيك؟|Ezzayyak? / Ezzayyek?|How are you?|الحمد لله، كويس|Elhamdulillah, kwayyes|I’m good, thank God.|What does Ezzayyak mean?|How are you?',
    'اسمك إيه؟|Ismak eh? / Ismik eh?|What is your name?|اسمي ...|Ismi ...|My name is ...|How do you ask someone’s name?|What is your name?',
    'إنت منين؟|Enta minein? / Enti minein?|Where are you from?|أنا من لندن|Ana min London|I’m from London.|What does Enta minein mean?|Where are you from?',
    'عايز كشري، من فضلك|Aayez koshari, min fadlak|I’d like koshari, please.|حاضر|Hader|Certainly.|Which phrase means please?|Min fadlak',
    'فين المحطة؟|Fein el-mahatta?|Where is the station?|على طول وبعدين يمين|Ala tool, we ba3dein yemeen|Straight ahead, then right.|What does Fein mean?|Where',
    'بكام ده؟|Bikam da?|How much is this?|بعشرين جنيه|Be-3eshreen geneih|It’s twenty pounds.|How do you ask the price?|Bikam da?',
    'ممكن تساعدني؟|Momken tsa3edni?|Can you help me?|طبعاً|Tab3an|Of course.|What does Momken tsa3edni mean?|Can you help me?',
    'نتقابل بكرة؟|Net2abel bokra?|Shall we meet tomorrow?|تمام، أشوفك بعدين|Tamam, ashofak ba3dein|Great, see you later.|What does Bokra mean?|Tomorrow',
    'عندك إخوات؟|3andak ekhwat? / 3andik ekhwat?|Do you have siblings?|أيوه، عندي أخت واحدة|Aywa, 3andi okht wahda|Yes, I have one sister.|What does Okht mean?|Sister',
    'الساعة كام؟|Es-sa3a kam?|What time is it?|الساعة تلاتة|Es-sa3a talata|It’s three o’clock.|What does Es-sa3a kam ask?|What time it is',
    'ممكن تتكلم براحة شوية؟|Momken tetkallem bi-raha shwaya?|Could you speak a bit slowly?|طبعاً، حاضر|Tab3an, hader|Of course.|What does Shwaya mean?|A little',
    'عندي حجز باسم ...|3andi hagz bi-esm ...|I have a booking under the name ...|أهلاً بيك، ثواني|Ahlan beek, tawani|Welcome, one moment.|What does Hagz mean?|Booking',
    'وديني المطار، لو سمحت|Waddini el-matar, law samaht|Take me to the airport, please.|تحت أمرك|Taht amrak|At your service.|What does Waddini mean?|Take me',
    'الجو حر النهاردة|El-gaw harr en-naharda|The weather is hot today.|فعلاً، حر أوي|Fe3lan, harr awi|Really, very hot.|What does Awi mean?|Very',
    'الأكل ده حلو أوي|El-akl da helw awi|This food is really nice.|بالهنا والشفا|Bel-hana wesh-shifa|Enjoy your meal.|What does Akl mean?|Food',
    'أنا تعبان شوية|Ana ta3ban shwaya|I’m a bit unwell.|سلامتك، تحب أجيب دكتور؟|Salamtak, tehebb agib doktor?|Get well soon, shall I call a doctor?|What does Salamtak mean?|Get well soon',
    'شكراً أوي|Shokran awi|Thank you very much.|العفو|El-3afw|You’re welcome.|What does El-3afw mean?|You’re welcome',
    'مبروك!|Mabrouk!|Congratulations!|الله يبارك فيك|Allah yebarek feek|God bless you.|What does Mabrouk mean?|Congratulations',
    'ألو، مين معايا؟|Alo, meen ma3aya?|Hello, who’s speaking?|أنا سارة|Ana Sara|It’s Sara.|What does Meen ma3aya ask?|Who is speaking',
    'لازم أمشي دلوقتي|Lazem amshi delwa2ty|I have to go now.|مع السلامة، خلي بالك من نفسك|Ma3a es-salama, khalli balak men nafsak|Goodbye, take care of yourself.|What does Delwa2ty mean?|Now'
  ],
  'Levantine Arabic': ['🇱🇧', 'Levantine',
    'كيفك؟|Kifak? / Kifik?|How are you?|منيح، الحمد لله|Mnih, elhamdulillah|I’m good, thank God.|What does Kifak mean?|How are you?',
    'شو اسمك؟|Shu ismak? / Shu ismik?|What is your name?|اسمي ...|Ismi ...|My name is ...|How do you say my name is?|Ismi',
    'إنت من وين؟|Enta min wein? / Enti min wein?|Where are you from?|أنا من لندن|Ana min London|I’m from London.|What does Min wein mean?|From where',
    'بدي شاورما، لو سمحت|Baddi shawarma, law samaht|I’d like a shawarma, please.|أكيد|Akeed|Of course.|What does Baddi mean?|I want',
    'وين المحطة؟|Wein el-mahatta?|Where is the station?|هونيك عاليمين|Honeik 3al-yameen|Over there on the right.|What does Wein mean?|Where',
    'قديش هاد؟|Adeish had?|How much is this?|عشرة دنانير|3ashra dananeer|Ten dinars.|How do you ask the price?|Adeish had?',
    'ما فهمت، ممكن تعيد؟|Ma fhemet, momken t3eed?|I didn’t understand, can you repeat?|أكيد، ولا يهمك|Akeed, wala yhemmak|Of course, no problem.|What does Ma fhemet mean?|I didn’t understand',
    'بنشوفك بكرا|Mnshoufak bokra|See you tomorrow.|يلا، مع السلامة|Yalla, ma3 el-salameh|Alright, goodbye.|What does Bokra mean?|Tomorrow',
    'عندك إخوة؟|3andak ekhwe? / 3andik ekhwe?|Do you have siblings?|إي، عندي أخت وحدة|Ee, 3indi ukht wahde|Yes, I have one sister.|What does Ukht mean?|Sister',
    'قديش الساعة؟|Adeish es-sa3a?|What time is it?|الساعة تلاتة|Es-sa3a talate|It’s three o’clock.|What does Adeish es-sa3a ask?|What time it is',
    'ممكن تحكي بشويش؟|Momken tehki bshwayesh?|Could you speak slowly?|أكيد، آسف|Akeed, asef|Sure, sorry.|What does Tehki mean?|Speak',
    'عندي حجز باسم ...|3indi hajez b-esm ...|I have a booking under the name ...|أهلين، لحظة|Ahlein, lahza|Welcome, one moment.|What does Hajez mean?|Booking',
    'وصلني عالمطار، لو سمحت|Waslni 3al-matar, law samaht|Take me to the airport, please.|تكرم|Tekram|At your service.|What does Waslni mean?|Take me',
    'الجو حر اليوم|El-jaw harr el-yom|The weather is hot today.|إي والله، كتير حر|Ee wallah, ktir harr|Yes really, very hot.|What does Ktir mean?|Very',
    'الأكل كتير طيب|El-akel ktir tayyeb|The food is very tasty.|صحتين|Sahtein|Enjoy your meal.|What does Tayyeb mean?|Tasty',
    'أنا تعبان شوي|Ana ta3ban shwayy|I’m a little unwell.|سلامتك، بدك دكتور؟|Salamtak, biddak doktor?|Get well soon, do you want a doctor?|What does Salamtak mean?|Get well soon',
    'شكراً كتير|Shukran ktir|Thank you very much.|عفواً|3afwan|You’re welcome.|What does Shukran ktir mean?|Thank you very much',
    'مبروك!|Mabrouk!|Congratulations!|الله يبارك فيك|Allah ybarek feek|God bless you.|What does Mabrouk mean?|Congratulations',
    'ألو، مين معي؟|Alo, min ma3i?|Hello, who is speaking?|أنا سارة|Ana Sara|It’s Sara.|What does Min ma3i ask?|Who is speaking',
    'لازم إمشي هلق|Lazem emshi halla2|I have to go now.|مع السلامة، دير بالك على حالك|Ma3 es-salameh, dir balak 3ala halak|Goodbye, take care of yourself.|What does Halla2 mean?|Now'
  ],
  'Moroccan Darija': ['🇲🇦', 'Moroccan',
    'لاباس؟|Labas?|Are you well?|لاباس، الحمد لله|Labas, lhamdulillah|I’m fine, thank God.|What does Labas mean?|Are you well?',
    'شنو سميتك؟|Shnu smiytek?|What is your name?|سميتي ...|Smiyti ...|My name is ...|How do you say my name is?|Smiyti',
    'منين نتا؟|Mnine nta? / Mnine nti?|Where are you from?|أنا من لندن|Ana men London|I’m from London.|What does Mnine mean?|From where',
    'بغيت قهوة، عافاك|Bghit qahwa, 3afak|I’d like a coffee, please.|بالصحة|Besseha|Enjoy / to your health.|What does Bghit mean?|I want',
    'فين الطوبيس؟|Fin tobiss?|Where is the bus?|تماك|Temmak|Over there.|What does Fin mean?|Where',
    'بشحال هادا؟|Bshhal hada?|How much is this?|بعشرين درهم|B3eshreen dirham|Twenty dirhams.|How do you ask the price?|Bshhal hada?',
    'ما فهمتش|Ma fhemtsh|I didn’t understand.|نعاود ليك|N3awed lik|I’ll repeat it for you.|What does Ma fhemtsh mean?|I didn’t understand',
    'نتلاقاو غدا؟|Ntla9aw ghdda?|Shall we meet tomorrow?|إن شاء الله|Inshallah|God willing.|What does Ghdda mean?|Tomorrow',
    'واش عندك شي خوت؟|Wash 3endek shi khout?|Do you have siblings?|إيه، عندي ختي وحدة|Ih, 3endi khti wahda|Yes, I have one sister.|What does Khti mean?|My sister',
    'شحال فالساعة؟|Shhal f-sa3a?|What time is it?|الساعة تلاتة|Sa3a tlata|It’s three o’clock.|What does Shhal f-sa3a ask?|What time it is',
    'عافاك هضر بشوية|3afak hder bshwiya|Please speak slowly.|ماشي مشكل|Mashi mushkil|No problem.|What does Hder mean?|Speak',
    'عندي حجز|3endi hajz|I have a booking.|مرحبا، سميتك عافاك؟|Marhba, smiytek 3afak?|Welcome, your name please?|What does Hajz mean?|Booking',
    'دّيني للمطار عافاك|Dini lel-matar, 3afak|Take me to the airport, please.|واخا|Wakha|Okay.|What does Wakha mean?|Okay',
    'الجو سخون اليوم|Ljaw skhun lyoum|The weather is hot today.|إيه، بزاف|Ih, bzaf|Yes, a lot.|What does Bzaf mean?|A lot',
    'لماكلة بنينة|Lmakla bnina|The food is delicious.|بالهنا والشفا|Bel-hna w-shfa|Enjoy your meal.|What does Bnina mean?|Delicious',
    'ما كنحسش براسي مزيان|Ma kanhssesh b-rassi mezyan|I don’t feel well.|سلامتك، بغيتي الطبيب؟|Slamtek, bghiti tbib?|Get well soon, do you want a doctor?|What does Mezyan mean?|Well',
    'شكرا بزاف|Shukran bzaf|Thank you very much.|العفو|L3afw|You’re welcome.|What does L3afw mean?|You’re welcome',
    'مبروك!|Mabrouk!|Congratulations!|الله يبارك فيك|Allah ybarek fik|God bless you.|What does Mabrouk mean?|Congratulations',
    'ألو، شكون معايا؟|Allo, shkun m3aya?|Hello, who is this?|أنا سارة|Ana Sara|It’s Sara.|What does Shkun mean?|Who',
    'خاصني نمشي دابا|Khasni nemshi daba|I have to go now.|بسلامة، دير بالك|Bslama, dir balek|Goodbye, take care.|What does Daba mean?|Now'
  ],
  'Iraqi Arabic': ['🇮🇶', 'Iraqi',
    'شلونك؟|Shlonak? / Shlonich?|How are you?|زين، الحمد لله|Zein, alhamdulillah|Good, thank God.|What does Shlonak mean?|How are you?',
    'شسمك؟|Shismak? / Shismich?|What is your name?|اسمي ...|Ismi ...|My name is ...|How do you ask someone’s name?|Shismak?',
    'منين إنت؟|Minein inta? / inti?|Where are you from?|آني من لندن|Ani min London|I’m from London.|What does Minein mean?|From where',
    'أريد چاي، إذا ممكن|Areed chai, idha mumkin|I’d like tea, if possible.|تدلل|Tfadhal|Certainly / go ahead.|What does Areed mean?|I want',
    'وين السوق؟|Wain esooq?|Where is the market?|قريب من هنا|Qareeb min hina|Near here.|What does Wain mean?|Where',
    'شكد الحساب؟|Shgad el-hisab?|How much is the bill?|عشرة آلاف|3ashra alaf|Ten thousand.|How do you ask how much?|Shgad',
    'ما أفتهم، ممكن تعيد؟|Ma aftaham, mumkin t3eed?|I don’t understand, can you repeat?|أكيد|Akeed|Of course.|What does Ma aftaham mean?|I don’t understand',
    'باچر نتلاقى؟|Bacher netlaqa?|Shall we meet tomorrow?|إي، أشوفك|Ee, ashofak|Yes, see you.|What does Bacher mean?|Tomorrow',
    'عندك أخ أو أخت؟|3indak akh aw ukht? / 3indich akh aw ukht?|Do you have a brother or sister?|إي، عندي أخت|Ee, 3indi ukht|Yes, I have a sister.|What does Ukht mean?|Sister',
    'شكد الساعة؟|Shgad es-sa3a?|What time is it?|الساعة ثلاثة|Es-sa3a thalatha|It’s three o’clock.|What does Shgad es-sa3a ask?|What time it is',
    'ممكن تحچي بشويش؟|Mumkin tihchi bshwaish?|Could you speak slowly?|أكيد، آسف|Akeed, asif|Sure, sorry.|What does Tihchi mean?|Speak',
    'عندي حجز باسم ...|3indi hajz b-ism ...|I have a booking under the name ...|هلا بيك، لحظة|Hala bik, lahtha|Welcome, one moment.|What does Hajz mean?|Booking',
    'وصلني للمطار، لو سمحت|Wassilni lil-matar, law samaht|Take me to the airport, please.|أمرك|Amrak|At your service.|What does Wassilni mean?|Take me',
    'الجو حار اليوم|El-jaw haar el-yoom|The weather is hot today.|إي، هواي حار|Ee, hawaay haar|Yes, very hot.|What does Hawaay mean?|A lot',
    'الأكل لذيذ هواي|El-akil ladheedh hawaay|The food is very delicious.|بالعافية|Bil-3afya|Enjoy your meal.|What does Ladheedh mean?|Delicious',
    'آني مريض شوية|Ani mareedh shwaya|I’m a bit unwell.|سلامتك، تريد دكتور؟|Salamtak, treed doktor?|Get well soon, do you want a doctor?|What does Salamtak mean?|Get well soon',
    'مشكور هواي|Mashkoor hawaay|Thank you very much.|عفواً|3afwan|You’re welcome.|What does Mashkoor mean?|Thank you',
    'مبروك!|Mabrook!|Congratulations!|الله يبارك بيك|Allah ybarik bik|God bless you.|What does Mabrook mean?|Congratulations',
    'آلو، منو يحچي؟|Alo, minu yihchi?|Hello, who is speaking?|آني سارة|Ani Sara|It’s Sara.|What does Minu mean?|Who',
    'لازم أروح هسه|Lazim aroo7 hasa|I have to go now.|مع السلامة، دير بالك|Ma3a es-salama, deer balak|Goodbye, take care.|What does Hasa mean?|Now'
  ],
  'Gulf Arabic': ['🇸🇦', 'Gulf',
    'شخبارك؟|Shakhbarak? / Shakhbarich?|How are you? / What’s the news?|بخير، الله يسلمك|Bikhair, Allah ysalmak|Fine, thank you.|What does Shakhbarak mean?|How are you?',
    'شسمك؟|Shismak? / Shismich?|What is your name?|اسمي ...|Ismi ...|My name is ...|How do you ask someone’s name?|Shismak?',
    'من وين إنت؟|Min wein inta? / inti?|Where are you from?|أنا من لندن|Ana min London|I’m from London.|What does Min wein mean?|From where',
    'أبي قهوة، لو سمحت|Abi gahwa, law samaht|I’d like a coffee, please.|من عيوني|Min 3yooni|Of course / gladly.|What does Abi mean?|I want',
    'وين أقرب سوبرماركت؟|Wain aqrab supermarket?|Where is the nearest supermarket?|قريب من هني|Qareeb min hni|It’s nearby.|What does Wain mean?|Where',
    'بكم هذا؟|Bikam hatha?|How much is this?|بعشرة ريالات|B3ashara riyalat|Ten riyals.|How do you ask the price?|Bikam hatha?',
    'عادي، ما عليه|3adi, ma 3aleih|It’s okay, no worries.|مشكور|Mashkoor|Thank you.|What does Ma 3aleih mean?|No worries',
    'نشوفك عقب|Nshoofak 3agib|See you later.|في أمان الله|Fi aman Allah|Goodbye / go in peace.|What does 3agib mean?|Later',
    'عندك إخوان وأخوات؟|3indak ikhwan w akhwat?|Do you have brothers and sisters?|إي، عندي أخت وحدة|Ee, 3indi ukht wahda|Yes, I have one sister.|What does Ukht mean?|Sister',
    'كم الساعة؟|Kam es-sa3a?|What time is it?|الساعة ثلاثة|Es-sa3a thalatha|It’s three o’clock.|What does Kam es-sa3a ask?|What time it is',
    'ممكن تتكلم شوي شوي؟|Mumkin titkallam shwai shwai?|Could you speak slowly?|أبشر|Abshir|Certainly.|What does Shwai shwai mean?|Slowly',
    'عندي حجز باسم ...|3indi hajz b-ism ...|I have a booking under the name ...|حياك الله، لحظة|Hayyak Allah, lahtha|Welcome, one moment.|What does Hajz mean?|Booking',
    'وصلني المطار، لو سمحت|Waslni el-matar, law samaht|Take me to the airport, please.|على راسي|3ala raasi|Gladly, at your service.|What does Waslni mean?|Take me',
    'الجو حار مرة اليوم|El-jaw haar marra el-yoom|It’s very hot today.|إي والله|Ee wallah|Yes, really.|What does Marra mean?|Very',
    'الأكل لذيذ مرة|El-akil ladheedh marra|The food is very delicious.|صحة وعافية|Sihha w 3afya|Enjoy your meal.|What does Ladheedh mean?|Delicious',
    'ما أحس زين|Ma ahiss zain|I don’t feel well.|سلامتك، تبي دكتور؟|Salamtak, tabi doktor?|Get well soon, do you want a doctor?|What does Zain mean?|Well',
    'مشكور مرة|Mashkoor marra|Thank you very much.|العفو|Al-3afw|You’re welcome.|What does Mashkoor mean?|Thank you',
    'مبروك!|Mabrook!|Congratulations!|الله يبارك فيك|Allah ybarik feek|God bless you.|What does Mabrook mean?|Congratulations',
    'هلا، منو معاي؟|Hala, minu m3ay?|Hello, who is this?|أنا سارة|Ana Sara|It’s Sara.|What does Minu mean?|Who',
    'لازم أروح الحين|Lazim arooh el-heen|I have to go now.|الله معك|Allah ma3ak|God be with you.|What does El-heen mean?|Now'
  ],
  'Algerian Darija': ['🇩🇿', 'Algerian',
    'واش راك؟|Wesh rak? / Wesh raki?|How are you?|لاباس، الحمد لله|Labas, hamdullah|I’m fine, thank God.|What does Wesh rak mean?|How are you?',
    'واش اسمك؟|Wesh smek?|What is your name?|اسمي ...|Ismi ...|My name is ...|How do you ask someone’s name?|Wesh smek?',
    'منين راك؟|Mnine rak? / Mnine raki?|Where are you from?|أنا من لندن|Ana men London|I’m from London.|What does Mnine mean?|From where',
    'نحب قهوة، من فضلك|Nhebb qahwa, men fadlek|I’d like a coffee, please.|بالصحة|Besseha|Enjoy / to your health.|What does Nhebb mean?|I want',
    'وين كاينة المحطة؟|Win kayna el-mahatta?|Where is the station?|قريبة من هنا|Qriba men hna|It’s near here.|What does Win mean?|Where',
    'شحال هذا؟|Shhal hada?|How much is this?|بألف دينار|Belf dinar|One thousand dinars.|How do you ask the price?|Shhal hada?',
    'ما فهمتش، عاود من فضلك|Ma fhemtsh, 3awed men fadlek|I didn’t understand, repeat please.|ماشي مشكل|Mashi moshkil|No problem.|What does Ma fhemtsh mean?|I didn’t understand',
    'نتلاقاو غدوة؟|Netla9aw ghedwa?|Shall we meet tomorrow?|إن شاء الله|Inshallah|God willing.|What does Ghedwa mean?|Tomorrow',
    'عندك خو ولا ختك؟|3andek khou wella khtek?|Do you have a brother or sister?|إي، عندي ختي|Eh, 3andi khti|Yes, I have a sister.|What does Khti mean?|My sister',
    'شحال الساعة؟|Shhal es-sa3a?|What time is it?|الساعة تلاتة|Es-sa3a tlata|It’s three o’clock.|What does Shhal es-sa3a ask?|What time it is',
    'هدر بشوية، من فضلك|Hdar b-shwiya, men fadlek|Please speak slowly.|طيب|Tayeb|Okay.|What does Hdar mean?|Speak',
    'عندي حجز|3andi hajz|I have a booking.|مرحبا، اسمك من فضلك؟|Marhba, smek men fadlek?|Welcome, your name please?|What does Hajz mean?|Booking',
    'دّيني للمطار، من فضلك|Dini lel-matar, men fadlek|Take me to the airport, please.|بكل سرور|Bekoll sorour|With pleasure.|What does Dini mean?|Take me',
    'الجو سخون اليوم|El-jaw skhoun el-youm|The weather is hot today.|إي، بزاف|Eh, bezzaf|Yes, a lot.|What does Bezzaf mean?|A lot',
    'الماكلة بنينة|El-makla benina|The food is delicious.|بالصحة والراحة|Bessaha w errahha|Enjoy your meal.|What does Benina mean?|Delicious',
    'ما نحسش روحي مليح|Ma nhess-sh rouhi mlih|I don’t feel well.|سلامتك، تحب طبيب؟|Salamtek, tehhab tbib?|Get well soon, do you want a doctor?|What does Mlih mean?|Well',
    'شكرا بزاف|Shokran bezzaf|Thank you very much.|ما كاين والو|Makayen walou|It’s nothing.|What does Makayen walou mean?|It’s nothing',
    'مبروك!|Mabrouk!|Congratulations!|الله يبارك فيك|Allah ybarek fik|God bless you.|What does Mabrouk mean?|Congratulations',
    'آلو، شكون؟|Allo, shkoun?|Hello, who is this?|أنا سارة|Ana Sara|It’s Sara.|What does Shkoun mean?|Who',
    'لازم نروح دروك|Lazem nrouh drouk|I have to go now.|بسلامة، دير بالك|Besslama, dir balek|Goodbye, take care.|What does Drouk mean?|Now'
  ]
};


/* English for Arabic speakers. Same 8 fields, but:
   phrase = English · latin = how it sounds, written in Arabic letters (approximate guide)
   meaning/reply meaning = Arabic · question is in English, answer is Arabic */
const ENGLISH_RAW = {
  'American English': ['🇺🇸', 'American',
    'What’s up?|وات ساب؟|ما الأخبار؟ / كيف الحال؟|Not much, you?|نوت ماتش، يو؟|لا شيء كثير، وأنت؟|What does “What’s up?” mean in casual American English?|ما الأخبار؟',
    'I’m Sam. Nice to meet you.|آيم سام. نايس تو ميت يو|أنا سام. تشرفت بمعرفتك.|Nice to meet you too.|نايس تو ميت يو تو|وأنا أيضًا تشرفت بمعرفتك.|What does “Nice to meet you” mean?|تشرفت بمعرفتك',
    'I’m from Chicago.|آيم فروم شيكاغو|أنا من شيكاغو.|Oh, nice! What’s it like?|أوه، نايس! وتس إت لايك؟|رائع! كيف هي؟|How do you say where you are from?|أنا من شيكاغو',
    'Can I get a coffee, please?|كان آي غيت إيه كوفي، بليز؟|هل يمكنني الحصول على قهوة من فضلك؟|Sure. Anything else?|شور. إني ثينغ إلس؟|طبعًا. أي شيء آخر؟|What does “Can I get…?” do when ordering?|يطلب شيئًا بأدب',
    'Where’s the nearest subway station?|وير’ز ذا نيرست سبواي ستيشن؟|أين أقرب محطة مترو؟|It’s two blocks down.|إتس تو بلوكس داون|هي على بعد شارعين.|What does “subway station” mean?|محطة مترو',
    'How much is this?|هاو ماتش إز ذيس؟|بكم هذا؟|That’s ten dollars.|ذاتس تن دولارز|هذا بعشرة دولارات.|How do you ask the price?|بكم هذا؟',
    'Sorry, could you say that again?|سوري، كود يو سي ذات أغين؟|آسف، هل يمكنك إعادة ذلك؟|Sure, no problem.|شور، نو بروبلم|طبعًا، لا مشكلة.|What does “say that again” mean?|أعد ما قلته',
    'Wanna grab lunch tomorrow?|وانا غراب لانش تومورو؟|هل تريد أن نتناول الغداء غدًا؟|Sounds good!|ساوندز غود!|يبدو جيدًا!|What does “Wanna” stand for?|تريد أن',
    'Do you have any brothers or sisters?|دو يو هاف إني برذرز أور سيسترز؟|هل لديك إخوة أو أخوات؟|Yeah, I have one sister.|يا، آي هاف وان سيستر|نعم، لدي أخت واحدة.|What does “sister” mean?|أخت',
    'What time is it?|وات تايم إز إت؟|كم الساعة؟|It’s three o’clock.|إتس ثري أوكلوك|الساعة الثالثة.|What does “What time is it?” ask?|كم الساعة',
    'Could you speak more slowly, please?|كود يو سبيك مور سلوولي، بليز؟|هل يمكنك التحدث ببطء من فضلك؟|Sure, sorry about that.|شور، سوري أباوت ذات|طبعًا، آسف على ذلك.|What does “slowly” mean?|ببطء',
    'I have a reservation under Smith.|آي هاف إيه ريزيرفيشن أندر سميث|لدي حجز باسم سميث.|Welcome! Let me check.|ويلكم! ليت مي تشيك|أهلًا بك! دعني أتحقق.|What is a “reservation”?|حجز',
    'Could you take me to the airport, please?|كود يو تيك مي تو ذي إيربورت، بليز؟|هل يمكنك أن توصلني إلى المطار من فضلك؟|Of course. Hop in.|أوف كورس. هوب إن|بالطبع. اركب.|What does “Hop in” mean?|اركب',
    'It’s really hot today, isn’t it?|إتس ريلي هوت تودي، إزنت إت؟|الجو حار جدًا اليوم، أليس كذلك؟|It sure is!|إت شور إز!|بالتأكيد!|What does “isn’t it?” do at the end?|يطلب موافقة المستمع',
    'This food is delicious.|ذيس فود إز ديليشس|هذا الطعام لذيذ.|Thanks, I’m glad you like it!|ثانكس، آيم غلاد يو لايك إت!|شكرًا، يسعدني أنه أعجبك!|What does “delicious” mean?|لذيذ',
    'I don’t feel very well.|آي دونت فيل فيري ويل|لا أشعر أنني بخير.|Oh no. Do you need a doctor?|أوه نو. دو يو نيد إيه دوكتر؟|يا للأسف. هل تحتاج إلى طبيب؟|What does “doctor” mean?|طبيب',
    'Thank you so much!|ثانك يو سو ماتش!|شكرًا جزيلًا!|You’re welcome!|يور ويلكم!|على الرحب والسعة!|What does “You’re welcome” reply to?|الشكر',
    'Congratulations!|كونغراتشوليشنز!|مبروك!|Thanks! That means a lot.|ثانكس! ذات مينز إيه لوت|شكرًا! هذا يعني لي الكثير.|What does “Congratulations” mean?|مبروك',
    'Hi, who’s calling, please?|هاي، هوز كولينغ، بليز؟|مرحبًا، من المتصل من فضلك؟|It’s Sara.|إتس سارة|أنا سارة.|What does “calling” mean here?|يتصل',
    'I’d better get going.|آيد بيتر غيت غوينغ|الأفضل أن أذهب الآن.|Okay, take care!|أوكي، تيك كير!|حسنًا، اعتنِ بنفسك!|What does “take care” mean?|اعتنِ بنفسك'
  ],
  'British English': ['🇬🇧', 'British',
    'You alright?|يو أولرايت؟|كيف حالك؟ (تحية وليست سؤالًا عن مشكلة)|Yeah, not bad, you?|يا، نوت باد، يو؟|نعم، لا بأس، وأنت؟|What does “You alright?” usually mean in Britain?|كيف حالك؟',
    'I’m Alex. Pleasure to meet you.|آيم أليكس. بليجر تو ميت يو|أنا أليكس. سعدت بلقائك.|Likewise.|لايكوايز|وأنا كذلك.|What does “Likewise” mean?|وأنا كذلك',
    'I’m from Manchester.|آيم فروم مانتشستر|أنا من مانشستر.|Brilliant! Whereabouts?|بريليانت! وير أباوتس؟|رائع! في أي منطقة؟|What does “Whereabouts?” ask?|في أي مكان؟',
    'Could I have a cuppa, please?|كود آي هاف إيه كابا، بليز؟|هل يمكنني الحصول على كوب شاي من فضلك؟|Milk and sugar?|ميلك أند شوغر؟|حليب وسكر؟|What is a “cuppa”?|كوب شاي',
    'Excuse me, where’s the nearest tube station?|إكسكيوز مي، وير’ز ذا نيرست تيوب ستيشن؟|عفوًا، أين أقرب محطة مترو؟|Just round the corner.|جست راوند ذا كورنر|هي عند الزاوية مباشرة.|What is the “tube” in London?|المترو',
    'How much is that, please?|هاو ماتش إز ذات، بليز؟|بكم ذلك من فضلك؟|That’s five pounds, please.|ذاتس فايف باوندز، بليز|هذا بخمسة جنيهات من فضلك.|How do you politely ask the price?|بكم ذلك من فضلك؟',
    'Sorry, I didn’t catch that.|سوري، آي ديدنت كاتش ذات|آسف، لم أفهم ما قلته.|No worries, I’ll say it again.|نو وريز، آيل سي إت أغين|لا بأس، سأعيدها.|What does “I didn’t catch that” mean?|لم أفهم ما قلته',
    'Fancy grabbing a bite later?|فانسي غرابينغ إيه بايت ليتر؟|ما رأيك أن نأكل شيئًا لاحقًا؟|Go on then, cheers!|غو أون ذن، تشيرز!|حسنًا هيا بنا، شكرًا!|What does “Fancy…?” mean here?|هل ترغب في…؟',
    'Have you got any brothers or sisters?|هاف يو غوت إني برذرز أور سيسترز؟|هل لديك إخوة أو أخوات؟|Yes, I’ve got one sister.|يس، آيڤ غوت وان سيستر|نعم، لدي أخت واحدة.|What does “sister” mean?|أخت',
    'What’s the time, please?|وتس ذا تايم، بليز؟|كم الساعة من فضلك؟|It’s quarter past three.|إتس كوارتر باست ثري|الساعة الثالثة والربع.|What does “quarter past” mean?|والربع',
    'Could you speak a bit slower, please?|كود يو سبيك إيه بت سلاوير، بليز؟|هل يمكنك التحدث أبطأ قليلًا من فضلك؟|Of course, sorry!|أوف كورس، سوري!|بالطبع، آسف!|What does “a bit” mean?|قليلًا',
    'I’ve got a booking under Smith.|آيڤ غوت إيه بوكينغ أندر سميث|لدي حجز باسم سميث.|Lovely, let me have a look.|لافلي، ليت مي هاف إيه لوك|رائع، دعني أنظر.|What does “booking” mean?|حجز',
    'Could you take me to the airport, please?|كود يو تيك مي تو ذي إيربورت، بليز؟|هل يمكنك أن توصلني إلى المطار من فضلك؟|No problem, jump in.|نو بروبلم، جامب إن|لا مشكلة، اركب.|What does “jump in” mean?|اركب',
    'Lovely weather today, isn’t it?|لافلي ويذر تودي، إزنت إت؟|الطقس جميل اليوم، أليس كذلك؟|Yes, beautiful!|يس، بيوتيفل!|نعم، رائع!|What does “lovely” mean here?|جميل',
    'This is delicious, thank you.|ذيس إز ديليشس، ثانك يو|هذا لذيذ، شكرًا لك.|You’re very welcome.|يور فيري ويلكم|على الرحب والسعة.|What does “delicious” mean?|لذيذ',
    'I’m not feeling very well.|آيم نوت فيلينغ فيري ويل|لا أشعر أنني بخير.|Oh dear. Shall I call a doctor?|أوه ديار. شال آي كول إيه دوكتر؟|يا للأسف. هل أتصل بطبيب؟|What does “Oh dear” show?|الأسف',
    'Thanks ever so much!|ثانكس إيفر سو ماتش!|شكرًا جزيلًا!|Not at all!|نوت أت أول!|لا شكر على واجب!|What does “Not at all” mean here?|لا شكر على واجب',
    'Congratulations, well done!|كونغراتشوليشنز، ويل دان!|مبروك، أحسنت!|Cheers, that’s kind of you!|تشيرز، ذاتس كايند أوف يو!|شكرًا، هذا لطف منك!|What does “well done” mean?|أحسنت',
    'Hello, who’s speaking, please?|هالو، هوز سبيكينغ، بليز؟|مرحبًا، من المتحدث من فضلك؟|It’s Sara here.|إتس سارة هير|معك سارة.|What does “speaking” mean here?|يتحدث',
    'Right, I’d better be off.|رايت، آيد بيتر بي أوف|حسنًا، الأفضل أن أذهب.|See you soon, take care!|سي يو سون، تيك كير!|إلى اللقاء قريبًا، اعتنِ بنفسك!|What does “be off” mean?|أذهب'
  ]
};

const TITLES = [
  'First conversations', 'Introducing yourself', 'Where are you from?',
  'Ordering something', 'Finding your way', 'Shopping and prices',
  'Everyday conversation', 'Making plans',
  'Talking about family', 'Telling the time', 'Speaking slowly', 'At the hotel', 'Taking a taxi', 'Weather and small talk', 'Food and tastes', 'Feeling unwell', 'Saying thank you', 'Congratulations', 'On the phone', 'Saying goodbye'
];

const NOTES = {
  'Iraqi Arabic': 'An introduction to everyday Iraqi Arabic, with a Baghdadi-oriented starting point. Vocabulary and pronunciation vary across Iraq.',
  'Gulf Arabic': 'An introduction to broadly familiar Khaleeji expressions. Gulf dialects differ across countries, cities and families.',
  'Algerian Darija': 'Everyday Algerian Darija. Regional variation is common, and French loanwords are often heard in conversation.',
  'American English': 'Everyday American English as people really say it, including casual forms like “wanna”. Pronunciation guides are written in Arabic letters and are approximate.',
  'British English': 'Everyday British English, with the friendly, informal expressions you hear in the UK. Pronunciation guides are written in Arabic letters and are approximate.'
};
const DEFAULT_NOTE = 'A practical introduction to everyday expressions. Pronunciation and vocabulary can vary by region and speaker.';

/* ───────────── Helpers ───────────── */
const shuffle = arr => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Correct answer + up to 2 unique distractors, shuffled. Never duplicates the answer.
const pickOptions = (correct, pool) => {
  const others = [...new Set(pool.filter(x => x && x !== correct))];
  return shuffle([correct, ...shuffle(others).slice(0, 2)]);
};

const parseLesson = (row, i, course) => {
  const p = row.split('|');
  if (p.length !== FIELDS.length) {
    console.warn(`${course} lesson ${i + 1}: expected ${FIELDS.length} fields, found ${p.length}`);
  }
  const lesson = { title: TITLES[i] };
  FIELDS.forEach((f, k) => { lesson[f] = (p[k] || '').trim(); });
  return lesson;
};

const buildCourses = (raw, lang) => Object.entries(raw).map(([name, data]) => {
  const parsed = data.slice(2).map((row, i) => parseLesson(row, i, name));
  const answers = parsed.map(l => l.answer);
  return {
    name,
    lang,
    flag: data[0],
    region: data[1],
    note: NOTES[name] || DEFAULT_NOTE,
    lessons: parsed.map(l => ({ ...l, options: pickOptions(l.answer, answers) }))
  };
});
const COURSES = buildCourses(RAW, 'ar');
const ENGLISH_COURSES = buildCourses(ENGLISH_RAW, 'en');
const ALL_COURSES = [...COURSES, ...ENGLISH_COURSES];

/* ───────────── Word bank (extra vocabulary per dialect) ─────────────
   Each entry: [Arabic script, how to say it, meaning].  Groups follow the order the words were collected in. */
const WORD_BANK = {
  'Egyptian Arabic': [
    { id: 'eg-everyday', title: 'Everyday words', words: [
      ['هي سألتك', 'Hi sa’altak', 'She asked you'],
      ['تعبيرات', 'Ta3birat', 'Expressions'],
      ['تعبير', 'Ta3bir', 'Expression'],
      ['بالفعل', 'Bilf3al', 'Already'],
      ['طريقة تانية', 'Toria2 tania', 'Another way'],
      ['سافرت', 'Saffrit', 'She traveled'],
      ['خلاص', 'Khalas', 'Done / enough (also said at the end of a sentence)'],
      ['أبداً', 'Abadan', 'Never'],
      ['خالص', 'Khaalis', 'Never (too)'],
      ['الجملتين', 'Il gumlideen', 'Two sentences'],
      ['قبل كده', 'Abl keda', 'Before / ever'],
      ['حفلة', 'Hafla', 'Party'],
      ['السنة فاتت', 'Il sana fatit', 'Last year'],
      ['مسؤولية', 'Musouliya', 'Responsibility'],
      ['أنا مسؤول', 'Ana masoul', 'I’m responsible'],
      ['ضمائر', 'Damayar', 'Pronouns'],
      ['ضمير', 'Damir', 'Pronoun'],
      ['لأ بس متخنقة مع عيلتي كلها', 'La bas metkhan2a ma3 3elty kolaha', 'I’m suffocating with all of my family problems'],
      ['أسف جداً يا أخي، بظن إني هتأخر كتير، ممكن نتكلم في وقت تاني؟', 'Asif geddan ya akhi, bazan eni hatet’akhar kteer, momken netkalem fi wa’t tani?', 'I’m very sorry brother, I think I will be very late, can we talk some other time?'],
      ['هاجي أجيب أختي من المدرسة', 'Hagī agbil okhtī men elmadrasa', 'I will pick up my sister from school']
    ] },
    { id: 'eg-day1', title: 'Day 1', words: [
      ['بشجّع', 'Bashagga3', 'I support'],
      ['وضع', 'Wad3', 'Situation'],
      ['عموماً', '3amatan', 'Generally'],
      ['مليان', 'Malyan', 'Full of'],
      ['زهقان', 'Zaha2an', 'Bored'],
      ['شبعان', 'Shab3an', 'Full (not hungry)'],
      ['أولويات', 'Awlaweyat', 'Priorities'],
      ['باحكيلك', 'Ba7kilak', 'I tell you'],
      ['محل', 'Ma7al', 'Shop'],
      ['محلات', 'Ma7allat', 'Shops'],
      ['بتبيع', 'Betbee3', 'Sell'],
      ['قصدك', 'Asdak', 'You mean'],
      ['قصدي', 'Asdi', 'I mean'],
      ['قصدها', 'Asdaha', 'She means'],
      ['قصده', 'Asdou', 'He means']
    ] },
    { id: 'eg-day2', title: 'Day 2', words: [
      ['هابعتلك', 'Hab3atlak', 'I’ll send you'],
      ['هاعيد', 'Ha3eed', 'I will repeat'],
      ['أنا متأكد', 'Ana mota2akid', 'I’m sure'],
      ['غالباً', 'Ghaleban', 'Most likely'],
      ['طبق', 'Taba2', 'Dish'],
      ['أكلة', 'Akla', 'One food (a dish)'],
      ['عجينة', '3ageena', 'Dough'],
      ['مقلي', 'Ma2ly', 'Fried'],
      ['نقليها', 'Ne2leeha', 'We fried it'],
      ['أقلي', 'A2ly', 'I fry'],
      ['بقلي', 'Ba2ly', 'I am frying'],
      ['بسيط', 'Basit', 'Simple'],
      ['نَفسك', 'Nafsak', 'Yourself'],
      ['نِفسك', 'Nefsak', 'You wish'],
      ['ناوي', 'Nawy', 'You have intention'],
      ['فعل', 'Fe3l', 'Verb'],
      ['بياع', 'Bayya3', 'Salesman'],
      ['إعلان', 'E3lan', 'Advertisement'],
      ['إعلانات', 'E3lanat', 'Advertisements'],
      ['مجال', 'Magal', 'Field'],
      ['إسكندرية', 'Eskendereyaa', 'Alexandria'],
      ['مشهورين', 'Mashooreen', 'Famous (plural)'],
      ['سياحة', 'Seya7a', 'Tourism'],
      ['السنة دي', 'Sana di', 'This year'],
      ['زيارة', 'Zayara', 'A visit'],
      ['أعتقد', 'A3taqed', 'I think'],
      ['يا إما', 'Ya2emma', 'Either'],
      ['مقرفة', 'Mo2refa', 'Disgusting'],
      ['سبانخ', 'Sabane5', 'Spinach']
    ] },
    { id: 'eg-day3', title: 'Day 3', words: [
      ['هادوّر عليها', 'Hadawwar 3aleiha', 'I will find it'],
      ['جات', 'Gat', 'Came'],
      ['عجبك', '3agabak', 'Did you like it?'],
      ['عجبني', '3agabny', 'I liked it'],
      ['موزة', 'Mozza', 'Informal for a pretty girl'],
      ['أهلك', 'Ahlak', 'Your parents'],
      ['بالنسبة', 'Bennesba', 'Relative to…'],
      ['نوع', 'No3', 'Type / genre'],
      ['موضوع', 'Mawdou3', 'Topic'],
      ['مواضيع', 'Mawadi3', 'Topics'],
      ['زبالة', 'Zebala', 'Trash']
    ] },
    { id: 'eg-day4', title: 'Day 4', tip: 'To make a comparison, switch the adjective to the أَفْعَل pattern: سريع → أسرع (faster), واسع → أوسع (wider).', words: [
      ['اختار', 'E5tar', 'To choose'],
      ['هاشرحلك', 'Hashr7 lak', 'I will explain to you'],
      ['مكسوف', 'Maksoof', 'Embarrassed'],
      ['القصة', 'Il qessa', 'Story'],
      ['ملكة', 'Maleka', 'Queen'],
      ['بتاعة', 'Beta3et', 'Of'],
      ['فات', 'Fat', 'Past'],
      ['قطر', 'Atr', 'Train'],
      ['بال', 'Bel', 'Using the'],
      ['بالقطر', 'Bel atr', 'By train'],
      ['قلم', 'Alam', 'Pen'],
      ['أبويا شغله بيتغير كتير', 'Abuya shogul beyetghayar ketir', 'My dad’s job changed a lot'],
      ['أخرج', 'A5rog', 'I go out'],
      ['سريع', 'Sari3', 'Fast'],
      ['أسرع', 'Asr3', 'Faster'],
      ['تخين', 'Te5in', 'Fat'],
      ['ألطف', 'Altaf', 'Cuter'],
      ['لطيف', 'Latif', 'Cute'],
      ['أجمل', 'Agmal', 'Cute'],
      ['واسع', 'Wase3', 'Wide'],
      ['أوسع', 'Aws3', 'Wider']
    ] },
    { id: 'eg-day5', title: 'Day 5', words: [
      ['دقيقة', 'De2ee2a', 'Minute'],
      ['حجزت', '7agast', 'Booked'],
      ['تذكرة', 'Tezkara', 'Ticket'],
      ['لأ لسه', 'La2 Lessah', 'Not yet'],
      ['هو رد عليا', 'Howa radd 3alayya', 'He / it answered me'],
      ['وريني', 'Warrini', 'Show me'],
      ['عرض', '3ard', 'Width'],
      ['كتفك', 'Ketafak', 'Your shoulders'],
      ['يعتمد', 'Ya3temed', 'Depends'],
      ['على حسب', '3ala 7asab', 'Depends'],
      ['بطريقة رسمية', 'Bitori2a formal', 'In a formal way'],
      ['متجوزين', 'Metgawezeen', 'Married']
    ] },
    { id: 'eg-day6', title: 'Day 6', words: [
      ['صيف', 'Saif', 'Summer'],
      ['شتا', 'Sheta', 'Winter'],
      ['الجو', 'Il gaw', 'Weather'],
      ['حر', '7arr', 'Hot'],
      ['ممكن أتمشى', 'Mumkin atmasha', 'I can go for a walk'],
      ['البحر', 'El ba7r', 'Sea'],
      ['أركب', 'Arkab', 'Ride'],
      ['شواطئ', 'Shawate2', 'Beaches'],
      ['رملة', 'Ramla', 'Sand'],
      ['حتة', '7etta', 'Piece of / place'],
      ['تنزل', 'Tenzel', 'Go down'],
      ['تنزل البحر', 'Tenzel el ba7r', 'Swim'],
      ['شاطئ', 'Shate2', 'Beach'],
      ['بيت عمتي', 'Beit 3amnety', 'My aunt’s house'],
      ['رحنا', 'Ro7na', 'We went'],
      ['ألفين', 'Alfein', '2000'],
      ['فاكهة', 'Fak-ha', 'Fruit'],
      ['بطيخ', 'Batee5', 'Watermelon'],
      ['مانجا', 'Manga', 'Mango'],
      ['عيّا', '3aya', 'Sickness'],
      ['ماحدش', 'Mahadish', 'No one'],
      ['بيعيّا', 'Beye3ya', 'To get sick'],
      ['طويل', 'Tawil', 'Long'],
      ['بتغرب', 'Betoghrob', 'Sunset'],
      ['الشمس بتمشي', 'Il shams betemshy', 'The sun walks away'],
      ['كنت نايم', 'Kont naym', 'I was asleep'],
      ['هو مات', 'Howwa mat', 'He’s dead'],
      ['بقالك كتير', 'Ba2alak ketir', 'You have been for a long time'],
      ['مش بيبان', 'Mesh Beyban', 'It doesn’t show'],
      ['عمري ما قريت', 'Omry ma areit', 'In my life, I’ve never read'],
      ['مش محتاج', 'Mesh me7taag', 'I don’t need'],
      ['عندك حق', '3andak 7a2', 'You’re right (you have a point)'],
      ['مع مرور الوقت', 'Ma3 morour el wa2t', 'With the passing of time'],
      ['شبه بعض', 'Shabah ba3d', 'Looks similar (together)'],
      ['بيبعدوا', 'Beyeb3edo', 'Becomes further away'],
      ['ساعات', 'Sa3t', 'Sometimes / hours']
    ] },
    { id: 'eg-more', title: 'More words and sentences', words: [
      ['أنا عايز أجرب', 'Ana 3ayez agrub', 'I want to try'],
      ['نظبط', 'Nezubat', 'We organise'],
      ['فول سوداني', 'Ful shedany', 'Nuts (peanuts)'],
      ['محار', 'Ma7arr', 'Oyster'],
      ['قاعدة', 'Qada', 'Rule'],
      ['الالتزام', 'Liltezaam', 'Discipline'],
      ['الاستمرارية', 'Listimareya', 'Consistency'],
      ['مشغول', 'Msh3’ol', 'Busy'],
      ['متأخر', 'Met2a5ar', 'Late'],
      ['لمدة', 'Li mud', 'For a period of time'],
      ['لمدة سنة واحدة', 'Li mud sana wa7ida', 'For a year'],
      ['أنا بموت', 'Ana bamoot', 'I’m dying'],
      ['رفستني', 'Rafasitni', 'She kicked me'],
      ['بخيل', 'Ba7eel', 'Stingy / difficult'],
      ['بين الحياة والموت', 'W ba been il haya w moot', 'Between life and death'],
      ['مش عارفة آخد قرار بسبب إني متوترة وبفكر في حاجات كتير', 'Mish 3rfa a5od karar bsebb eny nervous w bfker f 7agat kteer', 'I don’t know how to make a decision because I’m jittery and thinking about a lot of things'],
      ['إنتي سمعتي الأغنية اللي حكيتلك عنها؟', 'Enti sme3ty el o8neya el 7aketlk 3anha?', 'Did you listen to the song I told you about?'],
      ['لازم إنت تقوله بنفسك', 'Lazem enta betool Al nafsak', 'You should tell him yourself']
    ] }
  ],
  'Moroccan Darija': [
    { id: 'ma-everyday', title: 'Everyday words', words: [
      ['عافاك', '3afak', 'Please'],
      ['بزاف', 'Bezzaf', 'A lot / really'],
      ['بغيت', 'Bghit', 'I want'],
      ['ما بغيتش', 'Ma bghitsh', 'I don’t want'],
      ['كنبغيك', 'Kanbghik', 'I love you'],
      ['كنقلب على', 'Kanqelleb 3la', 'I’m looking for'],
      ['ما لقيتش', 'Ma l9itsh', 'I didn’t find'],
      ['خاصني نمشي', 'Khasni nemshi', 'I have to go'],
      ['ساليت', 'Salit', 'I’m finished'],
      ['ما ساليتش', 'Ma salitsh', 'I didn’t finish / I didn’t have the time'],
      ['نوبتك', 'Noubtek', 'Your turn'],
      ['نوبتي', 'Noubti', 'My turn'],
      ['بشوية', 'Beshwya', 'Slowly'],
      ['بزربة', 'Bezerba', 'Quickly'],
      ['زوين', 'Zwin', 'Beautiful'],
      ['خايب', 'Khayb', 'Ugly'],
      ['مزيان', 'Mezyan', 'Good'],
      ['بنين', 'Bnin', 'Delicious'],
      ['هاك / هاكي', 'Hak / Haki', 'Take it (to a man / to a woman)'],
      ['عطيني', '3tini', 'Give me'],
      ['توحشتك', 'Twe7eshtek', 'I missed you'],
      ['طوالة', 'Twala', 'A long way ahead'],
      ['اليوم / اليوما', 'Lyoum / Lyouma', 'Today'],
      ['شوافة', 'Chewafa', 'Fortune teller'],
      ['على', '3ela', 'About'],
      ['على قبل / على قبال', '3ela 9bal / 3la 9ibal', 'For'],
      ['غاندوش', 'Ghandwsh', 'I’ll shower'],
      ['ندرب', 'Ndarab', 'I practise'],
      ['كتستخدم', 'Kat stkhdam', 'You use']
    ] },
    { id: 'ma-phrases', title: 'Useful phrases', words: [
      ['سمح ليا', 'Sme7 lia', 'Excuse me'],
      ['أشنو سميتك؟', 'Ashno smitek?', 'What’s your name?'],
      ['أشنو كدير؟', 'Ashno kadir?', 'What are you doing?'],
      ['تقدر تعاوني؟', 'T9dr ta3wenni?', 'Can you help me?'],
      ['أشنو قلتي؟', 'Ashno guelti?', 'What did you say?'],
      ['أشنو بان ليك؟', 'Ashno ban lik?', 'What do you think?'],
      ['فين كاينة التوالت؟', 'Fin kayna twalit?', 'Where’s the toilet?'],
      ['كاين شي ماتش اليوم؟', 'Kaynshi match il youm?', 'Is there a match today?'],
      ['ما كنهدرش العربية', 'Ma kanhdersh l3arebia', 'I don’t speak Arabic'],
      ['اينا لغة بغيتي تعلمي؟', 'Ina lugha bghiti t3elmi?', 'Which language do you want to learn?'],
      ['نطق تاعها', 'Not9 taaha', 'How it sounds'],
      ['خدامة على ولادي', 'Khdama 3la wladi', 'Looking after my kids'],
      ['واش نقدر نجي عندك؟', 'Wesh n9dri nji endk?', 'Can I come over?'],
      ['كتبان بحال شي مغربي', 'Katban b7al shi mghribi', 'You look Moroccan'],
      ['تعلمت هادشي منك', 'T3lmt hdshi mnk', 'I learnt this from you'],
      ['غادي نصيفط ليك ميساج ملي نكون فالدار', 'Ghadi nsift lik message mli nkun f dar', 'I’ll send you a message when I’m home'],
      ['جات معاك بزاف', 'Jat m3ak bezzaf', 'It suits you really well'],
      ['الله يرحمها', 'Layr7mha', 'May God have mercy on her (for someone who has died)'],
      ['الله يرحمو', 'Layr7mu', 'May God have mercy on him (for someone who has died)']
    ] },
    { id: 'ma-clothes', title: 'Clothes', words: [
      ['سروال', 'Srewal', 'Trousers'],
      ['دجين', 'Dejin', 'Jeans'],
      ['شورت', 'Chort', 'Shorts'],
      ['تريكو', 'Teriko', 'Sweater'],
      ['قميجة', '9amija', 'Shirt'],
      ['تيشورت', 'Tichort', 'T-shirt'],
      ['جاكيطة', 'Tjakita', 'Jacket'],
      ['كاسكيطة', 'Kasekita', 'Cap'],
      ['طربوش', 'Tereboch', 'Hat'],
      ['كوستيم', 'Kosetim', 'Suit'],
      ['كرافاطة', 'Kerafata', 'Tie'],
      ['ساية', 'Saya', 'Skirt'],
      ['كسوة', 'Kesewa', 'Dress'],
      ['تقاشر', 'Te9acher', 'Socks'],
      ['صباط', 'Sebat', 'Shoes'],
      ['سبرديلة', 'Sberedila', 'Sneakers'],
      ['فولار', 'Folar', 'Scarf'],
      ['ليكات', 'Ligat', 'Gloves'],
      ['بيجامة', 'Pijama', 'Pyjamas'],
      ['بينوار', 'Pinwar', 'Bathrobe'],
      ['سمطة', 'Semta', 'Belt'],
      ['صندالة', 'Sendala', 'Sandals'],
      ['بالطوفة', 'Paltofa', 'House shoes'],
      ['تابلية', 'Tabliya', 'Apron'],
      ['خاتم', 'Khatem', 'Ring'],
      ['سنسلة', 'Sensla', 'Necklace'],
      ['برسلة', 'Brasla', 'Bracelet']
    ] }
  ]
};
const wordBankFor = name => (WORD_BANK[name] || []).map(g => ({
  ...g,
  words: g.words.map((w, i) => ({ id: `${g.id}-${i}`, ar: w[0], tr: w[1], en: w[2], long: w[0].length > 22 || w[2].length > 38 }))
}));


// Which of the Egyptian word-bank expressions belong to which lesson (by lesson number, 0 = first).
// Meta words (Expression, Pronoun…) stay in the word bank only.
const EG_LESSON_WORDS = [
  ['هي سألتك', 'باحكيلك', 'عموماً', 'وضع'],                                                                     // First conversations
  ['أنا مسؤول', 'مسؤولية', 'زهقان', 'بشجّع', 'لأ بس متخنقة مع عيلتي كلها'],                                      // Introducing yourself
  ['سافرت', 'السنة فاتت', 'قبل كده', 'أبداً', 'خالص'],                                                          // Where are you from?
  ['شبعان', 'مليان', 'خلاص', 'بالفعل'],                                                                           // Ordering something
  ['طريقة تانية', 'قصدك', 'قصدي', 'قصدها'],                                                                      // Finding your way
  ['محل', 'محلات', 'بتبيع', 'بخيل'],                                                                              // Shopping and prices
  ['رفستني', 'بين الحياة والموت', 'مش عارفة آخد قرار بسبب إني متوترة وبفكر في حاجات كتير', 'لازم إنت تقوله بنفسك', 'إنتي سمعتي الأغنية اللي حكيتلك عنها؟'], // Everyday conversation
  ['حفلة', 'أولويات', 'أسف جداً يا أخي، بظن إني هتأخر كتير، ممكن نتكلم في وقت تاني؟', 'هاجي أجيب أختي من المدرسة']   // Making plans
];
const lessonWordsFor = (name, idx) => {
  if (name !== 'Egyptian Arabic') return [];
  const want = EG_LESSON_WORDS[idx] || [];
  const all = wordBankFor(name).flatMap(g => g.words);
  return want.map(ar => all.find(w => w.ar === ar)).filter(Boolean);
};

const LESSONS_PER_COURSE = 20;

const DIALECT_NAMES = ALL_COURSES.map(c => c.name); // used by Community (shared by everyone)

const buildExam = name => {
  const course = ALL_COURSES.find(c => c.name === name);
  if (!course) return [];
  const en = course.lang === 'en';
  const target = en ? 'English' : 'Arabic';
  const ls = course.lessons;
  const recall = ls.map((l, i) => ({
    type: en ? 'Arabic → English' : 'English → Arabic',
    prompt: `How would you say “${l.meaning}” in ${en ? 'English' : name}?`,
    correct: l.phrase,
    options: pickOptions(l.phrase, ls.map(x => x.phrase)),
    explanation: `${l.phrase} (${l.latin}) means “${l.meaning}”.`,
    lesson: i
  }));
  const comprehension = ls.map((l, i) => ({
    type: en ? 'English → Arabic' : 'Arabic → English',
    prompt: `What does this ${target} expression mean?`,
    arabic: l.phrase,
    transliteration: l.latin,
    correct: l.meaning,
    options: pickOptions(l.meaning, ls.map(x => x.meaning)),
    explanation: `${l.phrase} (${l.latin}) means “${l.meaning}”.`,
    lesson: i
  }));
  const replies = ls.map((l, i) => ({
    type: 'Conversation replies',
    prompt: `Which ${target} reply was taught in this lesson?`,
    context: l.meaning,
    correct: l.reply,
    options: pickOptions(l.reply, ls.map(x => x.reply)),
    explanation: `The reply taught was ${l.reply} (${l.replyLatin}), meaning “${l.replyMeaning}”.`,
    lesson: i
  }));
  return [...recall, ...comprehension, ...replies];
};

// Level test (placement): one question from each of these lessons, easiest first.
const PLACEMENT_LESSONS = [0, 1, 2, 3, 5, 7];
const buildPlacement = name => {
  const course = ALL_COURSES.find(c => c.name === name);
  if (!course) return [];
  const en = course.lang === 'en';
  const ls = course.lessons;
  return PLACEMENT_LESSONS.map((li, k) => {
    const l = ls[li];
    const toTarget = k % 2 === 1; // alternate: "what does it mean?" and "how do you say it?"
    return toTarget
      ? { lesson: li, prompt: `How would you say “${l.meaning}”?`, correct: l.phrase, options: pickOptions(l.phrase, ls.map(x => x.phrase)) }
      : { lesson: li, prompt: `What does this mean?`, phrase: l.phrase, latin: l.latin, correct: l.meaning, options: pickOptions(l.meaning, ls.map(x => x.meaning)) };
  }).map(q => ({ ...q, rtlPhrase: !en }));
};
const NOT_SURE = 'I’m not sure';

// Feedback survey
const SURVEY_REWARD_XP = 50;
const SURVEY_ROLES = [['learner', 'Learning Arabic or English'], ['heritage', 'Reconnecting with my heritage language'], ['native', 'Native speaker, happy to help others'], ['teacher', 'Teacher or tutor'], ['other', 'Something else']];
const SURVEY_LIKES = [['lessons', 'Lessons'], ['voices', 'Voices & listening'], ['habit', 'Streaks & daily goal'], ['community', 'Community & chat'], ['exchange', 'Language exchange'], ['english', 'English courses']];
const NEW_SURVEY = { rating: 0, nps: null, role: '', likes: [], missing: '', tester: false, contact: '' };
const levelLabel = passed => passed <= 0 ? 'Beginner' : passed <= 2 ? 'Elementary' : passed <= 4 ? 'Intermediate' : 'Advanced';

// Rewards for sharing the app (the server checks that a friend really joined and finished a lesson)
const REF_XP = 40;          // you, per friend who finishes their first lesson through your link
const WELCOME_XP = 20;      // the friend, once
const REF_CAP = 10;         // friends that count
const FIRST_SHARE_XP = 10;  // a thank-you the first time you share

const ROOMS = [
  { id: 'general', name: 'General Arabic Chat', dialect: 'All dialects', flag: '🌍', description: 'Meet learners and speakers from across the Arabic-speaking world.' },
  { id: 'egypt', name: 'Egyptian Arabic', dialect: 'Egyptian Arabic', flag: '🇪🇬', description: 'Discuss Egyptian expressions, culture and everyday conversation.' },
  { id: 'levant', name: 'Levantine Arabic', dialect: 'Levantine Arabic', flag: '🇱🇧', description: 'Practise Levantine and share regional expressions.' },
  { id: 'morocco', name: 'Moroccan Darija', dialect: 'Moroccan Darija', flag: '🇲🇦', description: 'Connect through Moroccan Darija.' },
  { id: 'iraq', name: 'Iraqi Arabic', dialect: 'Iraqi Arabic', flag: '🇮🇶', description: 'Talk about Iraqi vocabulary and culture.' },
  { id: 'gulf', name: 'Gulf Arabic', dialect: 'Gulf Arabic', flag: '🇸🇦', description: 'Explore Khaleeji expressions and differences.' },
  { id: 'algeria', name: 'Algerian Darija', dialect: 'Algerian Darija', flag: '🇩🇿', description: 'Share Algerian Darija and regional expressions.' },
  { id: 'english', name: 'English for Arabic speakers', dialect: 'English', flag: '🇬🇧', description: 'Practise English with learners and native speakers.' }
];

// ── Your server ──────────────────────────────────────────────
// After deploying the Worker in the /api folder, paste its URL here, e.g.
// 'https://beyt-al-lahjat-api.your-name.workers.dev'  (no trailing slash).
// Leave it empty to run with local-only data (sharing is switched off).
const API_URL = 'https://beyt-al-lahjat-api.volterred.workers.dev';

// ✏️ Shown on the Privacy and safety screen. Change these two lines to your own details.
const CONTACT_NAME = 'the Beyt Al-Lahjat team';
const CONTACT_EMAIL = 'hello@example.com';

const APPLE_ICON = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAIAAACyr5FlAAAWfmNhQlgAABZ+anVtYgAAAB5qdW1kYzJwYQARABCAAACqADibcQNjMnBhAAAAFlhqdW1iAAAAR2p1bWRjMm1hABEAEIAAAKoAOJtxA3VybjpjMnBhOmQ3ZjY3OGUwLWI0NTItNGE4Ny05ZTRmLWQ4OWJlNDQ1NDA3ZQAAAAOTanVtYgAAAClqdW1kYzJhcwARABCAAACqADibcQNjMnBhLmFzc2VydGlvbnMAAAAAuGp1bWIAAABEanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5pbmdyZWRpZW50LnYzAAAAABhjMnNomwW3c8jgsPqno8PylVHHGgAAAGxjYm9yo2lkYzpmb3JtYXRpaW1hZ2UvcG5namluc3RhbmNlSUR4LHhtcDppaWQ6NDJhNmEzNGUtYWVjYi00MWMyLThmZTktNzYzZGQwOWFjYzllbHJlbGF0aW9uc2hpcGhwYXJlbnRPZgAAAeJqdW1iAAAAQWp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuYWN0aW9ucy52MgAAAAAYYzJzaKbEl0E4qg13k6RDitr4phEAAAGZY2JvcqJnYWN0aW9uc4KiZmFjdGlvbmtjMnBhLm9wZW5lZGpwYXJhbWV0ZXJzoWtpbmdyZWRpZW50c4GiY3VybHgtc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYIMQJt9qJT1f10XB77QiuIOWuFOI3JqIJM01GCaeLnVQKpGZhY3Rpb254HWNvbS5hbnRocm9waWMuY2xhdWRlLnByb3ZpZGVkanBhcmFtZXRlcnOheB9jb20uYW50aHJvcGljLm9yaWdpbi1jb25maWRlbmNlZ3Vua25vd25rZGVzY3JpcHRpb254ZkNsYXVkZSBwcm92aWRlZCB0aGlzIGZpbGUgYXQgdGhlIHJlcXVlc3Qgb2YgYSB1c2VyIGFuZCBtYXkgaGF2ZSBjcmVhdGVkIG9yIG1vZGlmaWVkIHRoZSBmaWxlIGNvbnRlbnRzLm1zb2Z0d2FyZUFnZW50oWRuYW1lZkNsYXVkZXJhbGxBY3Rpb25zSW5jbHVkZWT1AAAAyGp1bWIAAABAanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5oYXNoLmRhdGEAAAAAGGMyc2i2pa5her3I2/1xp4f7tcJSAAAAgGNib3KlY2FsZ2ZzaGEyNTZjcGFkTQAAAAAAAAAAAAAAAABkaGFzaFgg9EVZZxZnk1zvYwSseNclTmiXZ6xIDzsgGBlLS42Ck4BkbmFtZW5qdW1iZiBtYW5pZmVzdGpleGNsdXNpb25zgaJlc3RhcnQYIWZsZW5ndGgZFooAAAI+anVtYgAAACdqdW1kYzJjbAARABCAAACqADibcQNjMnBhLmNsYWltLnYyAAAAAg9jYm9ypWNhbGdmc2hhMjU2aXNpZ25hdHVyZXhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTpkN2Y2NzhlMC1iNDUyLTRhODctOWU0Zi1kODliZTQ0NTQwN2UvYzJwYS5zaWduYXR1cmVqaW5zdGFuY2VJRHgseG1wOmlpZDoxYThmMDhjYy1kMmMwLTRiOTgtOTlkMi03Yjk3NzNmYmRmY2JyY3JlYXRlZF9hc3NlcnRpb25zg6JjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFggxAm32olPV/XRcHvtCK4g5a4U4jcmogkzTUYJp4udVAqiY3VybHgqc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5hY3Rpb25zLnYyZGhhc2hYIF3c6bbuXwQ80nnazXiZI9qUlpBZk0ZEm/sHH2T9IZuwomN1cmx4KXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaGFzaC5kYXRhZGhhc2hYILjbyKnzZTUWeiQ8gLYP0PfbaEpYwKNZM3rxRGIco1E6dGNsYWltX2dlbmVyYXRvcl9pbmZvo2RuYW1lb0FudGhyb3BpYyBGaWxlc2d2ZXJzaW9uZTEuMC4wa3NwZWNWZXJzaW9uZTIuNC4wAAAQOGp1bWIAAAAoanVtZGMyY3MAEQAQgAAAqgA4m3EDYzJwYS5zaWduYXR1cmUAAAAQCGNib3LShFkCEqIBJhghWQIKMIICBjCCAY2gAwIBAgIUQOWgCu7COdC+uIP6BkIFPWdVEwAwCgYIKoZIzj0EAwMwSTEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxLjAsBgNVBAMTJUFudGhyb3BpYyBDb250ZW50IENyZWRlbnRpYWxzIFJvb3QgQ0EwHhcNMjYwODA3MTg0MzU2WhcNMjgwODA2MTk0MzU2WjBEMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEpMCcGA1UEAxMgQW50aHJvcGljIENsYXVkZSBDb250ZW50IFNpZ25pbmcwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAASYegpry1AYBRTVNL1CpTlbROnY3dey+UrsF9C3phYrATN3ZHf93Mo8RQN0KOUuOn19P4oWNFWe5n2/She9N7eTo1gwVjAOBgNVHQ8BAf8EBAMCB4AwFQYDVR0lBA4wDAYKKwYBBAGD6F4CATAMBgNVHRMBAf8EAjAAMB8GA1UdIwQYMBaAFM5R4gSBTmRbI/jjxM+aPpzB11zCMAoGCCqGSM49BAMDA2cAMGQCMDFzHRSeAXrSy1WOzkbhPZ6Km2wGTmZ/2gK18k8BQGXyqz88Rdrz6CTX9flAnYNVxgIwcF9c3fVhqmJKpi+UhasNUMko69cyX6STPfta3Q8EjyzDjzoyrol46FP6VFHhvUcJoWNwYWRZDZ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD2WEDxL67/509TvxgyXM6pExzXm2sPycKYyG7C003TmegSxIFNAsgWLHyBy5a64LR6qlzeYMoZpkCCvD86KDoI1bLAK1U8LQAAEZlJREFUeF7tnXl8VFWWx9+9r9YkhGUQEjYDQYwLouMINtjSuIzSLoBoty20OE4PA0qDM8OAYjvatnbLB3SUodsGaRfQRvgA4tKNDcxAWFQEPgOxEW1kCbIkIYYkJLXXffO5dcqXolJ1673CHnPvO9+P/1lVmnq/+p1zzz33XNKnV7GGIJmg+LUg2UBxICgOxD7oHAg6B2IfdA4EnQOxDzoHgs6B2AedA0HnQOyDzoGgcyD2QedA0DkQ+6BzIOgciH3QORB0DsQ+6BwIOgdiH3QOBJ0DsQ86B4LOgdgHnQNB50Dsg86BoHMg9kHnQNA5EPugcyDoHIh9HOochPB/AP3s70CnGnXot5KOy76epIdSjTH+V4z7bnTsNVG3SztwjO6v1o/U0M+O0sYWrhqQjmFI/8eeC8RRM8HAMBjTOhUY08ZFHhgTTvvuqg7qyzZ4tlbpx+u5e+hUY4ZzJeIgcRCSfMxXDoo/MzlY0S/hHplobiWrt7oXrvHWNXIDoZS/0YEu4hRxQChx6drkW8PTxkU6FeQOGIdO0o27Xasq3furdZAIBCPn4AhxgGf06GL8x6TQmBFRW0+3sYU8t9K7Zpu7qYU4zULUFwcoo6yEvTQzIAglYg6dpE+84tu0h+fvzrEQR4iDEu03/xL8/jB7npFGLK4tXe95YbW3oZlbiBNCjOIrerANXdf2HND3fKHvO6I3NH9d37CJS9fuHx15fU7g7y6MgzLMSomqqO8cJjrlD7hXd3b/6MjEGyMunmXmA2PavBXehW95lQ8xThGHuY4FLu0fv+6K2A9GRc/vmecK5I873I8u8dU3qRxinCIOMwqASqBoUVbC7r0pct0VsfJe+Uhk1+f6Txf4j52iqqYgDhJHKpRqRNPiCUkU+oyJN0YfnRjKI4f44jid8FTBia/U1IfiCWk2GOPKIIQnIq0hsuhdz479+eQgA3uzxTODpd2YYSiYnzpUHIBZER88IF7em4UiZPUW9+ZEMcM6Q8rjj9+X3KPJw3s6Ms4VByE8uMSZdvPQ2OtzAud1NtbtcD200P/jXxY89rLPVhnjlqujU26LqGceDhUH/MQZ06aNC780M9CtmCeoWz9xQaB59X3PXT8v/PSIjUAz485weS/GmFK9IE4UByiDEG3OxNDsHyUjwoFjtHKPiy9kEgXyj/fr/zDXX7nXaogp9BnT7wjrif1bZXCoOAxDe+Se0NTbI+aDXLvNXddIoNsDDODEV3Tys/63t7stPuw7ro2OuiJmGOqYh+PEATWJB8eGp6QoIxrTtlRxkzAzStBHIERmL/JZ18eNV8ZU6h9zljhAGTcPjT18z1k9YHWN9Pgp/lVAUICGMfCA1hCZtci341NL+cfQi2JdOxnKZKYOEgco48K+7LkHgmmRormVBNI7BpNr3aR/LPYfPpn7uxrYmw2/hJuHGmva3H+wGoATeNzajPHh9m1gccZ7RU2gvg4uwhhfvxw8QZ9c6rPyVVxVEbfyMilwljjuHBm5bXiGro44y7zKAH3EE/nHxt2ulZtyJ6cX9GFgUQqYhyPEAWsQnWrjv5u53ycc0eJM1OcBKpm3wlfTkKMdpKQbK/Qpspx1hDiA83uyQX0z776GokRcEoXktKaB5Fy5FPk1X25/kQNHiAMcfsTgWJeizL/p02cI7MMJSliwBnn1fc+xxLomG4GQFuYpqQqoLw6IKW6XdkOiCJGRU4nzKWJAHMdO0VWVImdoaCatwdyfJgXqiwMo6cYuL8+6jgiE245AiiGEV9YFr2lq5SakRilMfXFATCnvxWB3LSMW92BhfVtdS081ZfWGloRtKLBU4R2yUvjbudO3Rz6NgBmpbyZHshfE4HgcikMmioQVLItbqZB2BEIkW7W0rpFs2M33aCx+YAfHKc4hrjxAlmCdhjOZw8qH+1xfHKfiVY9EOEUcUeHy0q44skntTzvP2tqVHaeIQ+zzdqNAIT/QlM66Ha4Nu3gvmd1P67A4RRxiLM55Mvfxe3RNj0OGoS1Y4w1FeLsQikMyxI8/bSyYmM6FRvtDUMvWez6t1hU73eQU56DCoqXHWqsoLFD79WBlJWc5x96D+jPLvSzL1q68OEYcwj/U5bK0jwoCu7gs7k4RU2MLmbPEdyagVEABnCIO8W4HnLgX5wp8j8bgezSjh7WtfBjTpi/wVx3kAUWZVMPEKeIQO4PXQliBTHP8tdFRl7eJY84SPu5HsVTDxMK3ogTi3ROvJ0dYga3d4kJjyu1tvaazF/t+v9ED/0pJnCIOsee7hb3l0Izu0rWn/zEE65RwVHt4sX9VpVtVzwAcIw7hT1sXikOnfCDYtLHhsdfwLsOWIJn6n/7N6kYTx+UcYueH1UfqeRNzW5UmlDHhhsi/350MKHOXezfvcbldCmagaaifkMI6JfXkQXt0aphqME80wTF8xrQfjor+6p9C5ruGlMf7l7JoLNlYqsbufEbUFwcgFgdNuUTBtBDINCffGpk/NZiqgDtHRt/7ZevD94S7dzag8GWx+i4dThGHmNRnDw/bMLgyHp8UeuzeNs8wKS40Hhwb/uPc1p/eEQYNKakP9cUBqaj11SY87K6djHlTgj+5pe0YfntKu7FZd4cX/WugrES1yRyA+uKwQuq9GYbBz9MufSRw93WWJh6PHhZb+UTgykF8cq1i/uEUcYjrHGbqYBj8YW+Y33L5QBtHXku7cTHdNjyqxilIE/XFYeUMSSTW9qpASNu811Wfvb88I8WFxn9ND064gU8G43MsrfxXOzxOKYKJn1YkEUDAXSr3uir3uspK2LRx4fHXRq1Pwdap9szkUJFfW/SuR419OPWdI5lbWf5Doc5xpIbOfNE/5meF63fZ+/3MmRC6eWhMjfzD8nemNKmtQHByCUJD1UH9n58t+LcX/dW1Vr8oSrXnHgheUqZCfmr1b1ab9r5ipqixuLZyk3vCUwUf7LNqIZ0KjJ/9OFzga5v/lHpTqUSgOETA6kOn/AjkpF/5n12Zqes8E9cMjs0Yz5NTqXGKOHIuZbNhGMnJPqEIeX6Vd/4Kq/qYcH2kbw8+E13em+GcIg5xf3nOXzhYCKXaC6uT1/DkpHOR8ZNbIlKfVHCKOMQbb1aK65CoEqItfMsDNwHm5K6R0QGlSfOQEceIQ9jJZzE5AHG0hsgji321p3PXuToVGEMGxnk2KqM0nLO3Ii6CiX0lFShgHK+n8960NHlycP84zFOXEac4hxgmHCWYBuhjxSb3Ox/kngw3tCLeuYi3fchYUHeKOHKEFZu/awgT71iYmX9Zefw7F/M9PBRHx0X8+C3mHCYQhj7ar1cdzD0TffAAGxu8HQrnOEfuGbTWgepFUwtZtsGT813FBXaNqaPgFHHY9QYrEKLt/ExvDeVYi1g8pd0BUV8cyTbBb/rXC2WP2tMk55rW7tigjoP64gDECan1DX0TqHm0BMnOz3KkHVFZUw7HiOObTUgBWIC8vc0NvULq4RTnEOcF+WUk8K6dn+tVh3KvWWTEMeIQqiO/IgREllCEHBW2Ask7Ct0p4hAjHgolAFTV2CqSnvUuso6GU8QhTjkpPafFjCDnOF5PP0pcHphf5Pp2UV8c8KMW5xz5hRXzY6MpJxvS+HCfXl0r60xj9cUBiL3hHLfUBZUMmJOfd9j6dlFfHBAwxJ1g4uEtOYllr2QcO8WFd05B69tDfXEkw4rQHGwNqbVOLM5zDuuv72hI/L9ui7/S4wdSx5Km8mUdBXHImI06qRPMlpQsA/HCl2UY4bqP3fVNEg+vVcE5oC9cTN7rETFgCRkvnQxFyLsfyH3DRq4vtcNjTuHJBvy4c/SQ5jtI1EjMNO5zXoaM80gN+eK4xDFF+rACA916/Q2bMzF0WeLyx/YisJKQ5ucr8K7ze7KBvTMsV7Z94gpFiNTH7S2dv+iYgDIu7MsWzghU9GNb9yY9PGP2J/YGK7PP2wMHlq6+ONaza7pzVNfSV9bxJjFJU1FAVnGAMs7vyRbPDAwoZU+/7tv6iWgGufgh5UxZMgKfOeyiDLbx9nb30Toq+3xjKXMO+NLP62z8+qHggFJ2qom8tTXHKYEcE4zt762Abfg8RkW/dHE0tZC3t7nzC1UdCvnEAU+lyG8892BwSCLP2FblqmvkK0ZB7BAUMTVN2/5n7qC2/AOe/WXl7II+6dns/JXevxzjX2zeeW4HQVZxPDg28r2vr7b43wN66mTqjAh6SP/wkfuNxOUH1vMDeHGhz5h+RzitvHb4JF29RQXbkG+1AgHltuHRaeOSk8jjzFLDRLYi2Jot7tmLfXCxqHVx0IQ4hl8aHznkrCtJDUP7xTJ1bm2SLCFljNcVpt7eNjvWYukzYwbwxkbPo0t88cTxRushAK5solS7a2T6CNvnV3k37FLnbh75wsqwi2KX9m/LASnVBiTuQBHT3hWefM338GKuDLu36UBM+cH3oqn3eWkav1f2xXcUmSMo5VJWp9o910fTbAC0Ig4K3pTVzL4j+vwV3o27+QXBOd+YBiipU4HxwJi2K5s0TTtaRx972R8My131SkOysNKvJxt6UfrN45eUxQt9RmtItMVljhNds8X986W+hmb+FK2HEhPQ00N3hvuXttlVa4jM+i2f2JHfZ3ZYJBNH7+6se+f0msUFfVh5b1Z1UM+44oBXf3mKnj5D5q3wLlvPC5c6zecgGrzr+8Oik289K9t4/BXf9j+rk2qYSJZzdCrI0JmhU+3ev+fTtzIvYhO/8M179JtnFYIyCMlfGRf2ZU/ef9YlG3OXe1dscut5+VAHRzJxUJK51PnDUdFbruZz6bM19QTD5MRXvNHXbpIB0IRnnNfZeH5aMHUn5Y2Nnl+v9fJoImknoBDJxBGOZl26zhgf7tHFgHVpRmyVuVIBV+hSZCx8KJi6UIKVMKjNeo1EIiQTR10jyTbyoKIfWzA9WODjM5Yy+kd+zw/yjJ5djSUzA8MvacuFF6zxQo0kPyuSAsnEcbSWQj93RkZcGnt2aqhn16R/2NoraQ+lyWgyqA/73azAsMT0Jk3jR5gef8U3700v1Ejy05wUSCaOxhZSmejbyMat34kuf6x1SDmfSw+T3eAfi3ukMKQc3gKfMGZEdO1T/APhv1jTQCY9U/DyOl7sUlsZPHPv06tYChWbVPRj7zzd6veKMsAzAb6J/9qfPLA7CpjT6TP+1kE9qZWPKwfFJ90UGTMiajrQex+65y73HqmRvlHDIpKJAx7ha48ERn29JSugrpEs/2/P7s/1o3W09jRpCebeh/F7jR5djH492HV/G/vR9dFCX1KCgRB56Q+eF1Z7ozF7GzFSI584DEO7qiL+6uxAcaHV5WNzK6mupZ8c0nf9RT9wjNY3kTNBAkFHp1qB1yj0cVkMrYiPHhYd1IelffLOz/RHf+dLHmxUsZ6RDcnEASUHxrSJN0ZSb4m2TihCmgPcCeKJRQ2lvJvL79E8biN1/wWorqXPr/K+/7GrJZjcNFE4/WyPZOVzSAso1d78H0//UpZWxraCz2P4Ep2/4hcfr6frd7lees/zZR3PWhxlGCbyiQPqCjGm/WKpjzFtSkpvxzdCa4is3Oz+zVpvTQPPUXgFLHE7tQORL6wAZiF8/LXRJ+4LZTxzZpcTX9HXN7jX7XDDYSR5L9H5ppBVHKZEDIPPF7/vpshVFfGyknx+4PVN5PBJWrnXtXabG0Y05b0FoxhyiyM1GyguNMZeE71/dKTcQmOYpvERovsO07Xb3VurXMfrKbSnQ0nDmUGkPdKLI+2JdikyBvRi/UvYoL6sezHzevgaNZmmxElDM2lsIQ1nyKET9HANn49gjvPCIKKmOMwQ074bFO52BOAqvzTMs6yOWqNaRMrVSkYy7pvzdY1wujRGEAGSbbwh/5+gOJCsoDgQFAdiH3QOBJ0DsQ86B4LOgdgHnQNB50Dsg86BoHMg9kHnQNA5EPugcyDoHIh90DkQdA7EPugcCDoHYh90DgSdA7EPOgeCzoHYB50DQedA7IPOgaBzIPZB50DQORD7oHMg6ByIfdA5EHQOxD7/B7m5uhj5+1SOAAAAAElFTkSuQmCC';

/* ── Installing the app + notifications (web only) ── */
const isWeb = Platform.OS === 'web' && typeof window !== 'undefined' && typeof document !== 'undefined';
const isStandalone = () => isWeb && ((window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true);
const isIOSWeb = () => isWeb && (/iphone|ipad|ipod/i.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
const pushSupported = () => isWeb && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
// Changes with every release, so the stats can compare people who joined before and after a change
const APP_VERSION = '2026-12-23a';
// Where did this visitor come from? Read once on the first open (from ?src=, the page they came from, or the app they were inside).
const trackEnv = () => {
  if (!isWeb) return { src: '', ref: '', invite: '', test: '', ua: '', platform: Platform.OS === 'ios' ? 'ios' : Platform.OS === 'android' ? 'android' : 'web' };
  let src = '';
  try { const q = new URLSearchParams(window.location.search); src = q.get('src') || q.get('utm_source') || ''; } catch (e) { /* none */ }
  let invite = '';
  try { const v = new URLSearchParams(window.location.search).get('invite') || ''; if (/^[0-9a-f]{16}$/.test(v)) invite = v; } catch (e) { /* none */ }
  let test = '';
  try { const v = new URLSearchParams(window.location.search).get('test'); if (v === '1' || v === '0') test = v; } catch (e) { /* none */ }
  let ref = '';
  try { const r = document.referrer || ''; if (r && new URL(r).host !== window.location.host) ref = r; } catch (e) { /* none */ }
  const ua = navigator.userAgent || '';
  const inapp = /Instagram/i.test(ua) ? 'instagram' : /musical_ly|BytedanceWebview|TikTok/i.test(ua) ? 'tiktok' : /FBAN|FBAV|FB_IAB/i.test(ua) ? 'facebook' : /Snapchat/i.test(ua) ? 'snapchat' : '';
  return { src: src.slice(0, 30), ref: ref.slice(0, 200), invite, test, ua: inapp, platform: isIOSWeb() ? 'ios' : /android/i.test(ua) ? 'android' : 'web' };
};
const inAppBrowserName = () => (isWeb && !isStandalone() ? trackEnv().ua : '');
const notifPermission = () => (isWeb && 'Notification' in window ? Notification.permission : 'denied');
const keyToBytes = (k) => {
  const pad = '='.repeat((4 - (k.length % 4)) % 4);
  const raw = atob((k + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, c => c.charCodeAt(0));
};
// Adds the "install me" details to the page and starts the background helper. Safe to call more than once.
function setupPwa() {
  if (!isWeb) return;
  try {
    const add = (tag, attrs) => {
      const sel = tag + Object.keys(attrs).filter(k => k === 'rel' || k === 'name').map(k => `[${k}="${attrs[k]}"]`).join('');
      if (document.head.querySelector(sel)) return;
      const el = document.createElement(tag);
      Object.keys(attrs).forEach(k => el.setAttribute(k, attrs[k]));
      document.head.appendChild(el);
    };
    // iPhone zooms the page whenever you tap a text box with small writing, so keep every text box at 16px
    if (!document.getElementById('beyt-input-fix')) {
      const st = document.createElement('style');
      st.id = 'beyt-input-fix';
      st.textContent = 'input,textarea,select{font-size:16px !important}';
      document.head.appendChild(st);
    }
    // The page itself is dark, so no white strip can show above the header or when the page is pulled
    if (!document.getElementById('beyt-bg-fix')) {
      const st = document.createElement('style');
      st.id = 'beyt-bg-fix';
      st.textContent = 'html,body,#root{background-color:#1C1A0E !important;margin:0}body{overscroll-behavior-y:none}';
      document.head.appendChild(st);
    }
    document.documentElement.style.backgroundColor = '#1C1A0E';
    ['touchend', 'click'].forEach(ev => document.addEventListener(ev, unlockVoice, { once: true, passive: true }));
    if (hasWebSpeech()) webVoices(); // start loading the phone's voice list now, so the first tap on a voice button isn't slow
    if (!window.__beytVoiceWake) {
      window.__beytVoiceWake = true;
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') rearmVoice(); });
      window.addEventListener('pageshow', rearmVoice);
    }
    add('link', { rel: 'manifest', href: '/manifest.json' });
    // The icon is built into the app, so the home-screen picture works even if the public folder isn't served
    add('link', { rel: 'apple-touch-icon', href: APPLE_ICON });
    add('meta', { name: 'theme-color', content: '#1C1A0E' });
    add('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
    add('meta', { name: 'apple-mobile-web-app-title', content: 'Beyt Al-Lahjat' });
    add('meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black' });
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
  } catch (e) { /* the app still works without this */ }
}
const STORE_KEY = 'beyt-al-lahjat:v1';

// ── Intro screen logo ─────────────────────────────────────────
// The logo file beyt-logo-crop.png must sit in the same folder as this file
// (the repository root). If you ever move it, change the path on the next line.
// To fall back to a text title instead, set it to:  const LOGO = null;
const LOGO = null;
const USE_IMAGE_LOGO = false; // false = the text logo (BEYT AL-LAHJAT + tagline) everywhere; true = the picture logo
const INTRO_MS = 1200;
const SPLASH_BG = '#1C1A0E'; // matches the logo image's own background

// Random secret that identifies this device to the server. It never leaves the
// device except as a request header, and the server only stores a hash of it.
const genKey = () =>
  Array.from({ length: 4 }, () => Math.random().toString(36).slice(2, 10).padEnd(8, '0')).join('') + Date.now().toString(36);

// The AI tutor is switched off for now. Set this to true later (it also needs the
// ANTHROPIC_API_KEY secret on the server) and the Tutor tab comes back.
const TUTOR_ENABLED = false;
const NAV = [['Home', '⌂'], ['Learn', '▤'], ['Tutor', '✦'], ['Community', '◎'], ['Exchange', '⇄'], ['Profile', '○']]
  .filter(n => TUTOR_ENABLED || n[0] !== 'Tutor');
// Bottom-bar pictures: one set of line icons, all the same size and weight, so no tab looks bigger than another
const NAV_ICONS = {
  Home: ['M3 11l9-8 9 8', 'M5 9.5V20h14V9.5', 'M10 20v-6h4v6'],
  Learn: ['M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z', 'M12 6v14'],
  Tutor: ['M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z'],
  Community: ['M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6', 'M16 14.2c2.9.3 5 2.6 5 5.8', 'M9 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', 'M17 6.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8z'],
  Exchange: ['M4 8h15', 'M15 4l4 4-4 4', 'M20 16H5', 'M9 12l-4 4 4 4'],
  Profile: ['M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7'],
  Stats: ['M5 20v-8', 'M12 20V5', 'M19 20v-5']
};
const NavIcon = ({ name, glyph, color }) => (isWeb && NAV_ICONS[name] ? (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    {NAV_ICONS[name].map((d, i) => <path key={i} d={d} />)}
  </svg>
) : <Text style={{ fontSize: 22, fontWeight: '800', color }}>{glyph}</Text>);
const TUTOR_STARTERS = ['Teach me greetings', 'Let’s practise ordering food', 'Help me introduce myself', 'Quiz me on what I learned'];
const arLines = text => text.split('\n').map(l => l.trim()).filter(l => l.startsWith('AR:')).map(l => l.slice(3).trim()).join('. ');

// ── Voices ────────────────────────────────────────────────────
// Uses the voices installed on the phone/browser. Each dialect asks for the closest
// regional Arabic voice first and falls back to any Arabic voice. These voices read
// standard Arabic with a regional accent, so they are not perfect for Darija.
const VOICE_LOCALES = {
  'Egyptian Arabic': ['ar-EG', 'ar-SA', 'ar'],
  'Levantine Arabic': ['ar-LB', 'ar-SY', 'ar-JO', 'ar-SA', 'ar'],
  'Moroccan Darija': ['ar-MA', 'ar-DZ', 'ar-SA', 'ar'],
  'Iraqi Arabic': ['ar-IQ', 'ar-SA', 'ar'],
  'Gulf Arabic': ['ar-SA', 'ar-AE', 'ar-KW', 'ar-QA', 'ar'],
  'Algerian Darija': ['ar-DZ', 'ar-MA', 'ar-SA', 'ar'],
  'American English': ['en-US', 'en'],
  'British English': ['en-GB', 'en']
};
const normLang = l => (l || '').replace('_', '-').toLowerCase();
let voiceCache = null;

// ── Web voices (used on phones and computers when the app runs as a website) ──
// Phone browsers load their voice list late, sometimes never announce it, and the list can include
// languages whose voice isn't installed. So: wait for voices with a time limit, choose the voice
// object ourselves, and wait a moment between stop and speak (Android Chrome drops speech otherwise).
const hasWebSpeech = () => Platform.OS === 'web' && typeof window !== 'undefined' && !!window.speechSynthesis && typeof SpeechSynthesisUtterance !== 'undefined';
const isAndroidWeb = () => Platform.OS === 'web' && typeof navigator !== 'undefined' && /android/i.test(navigator.userAgent || '');
// Inside another app's own browser window (Instagram, Facebook, TikTok, WhatsApp links...) phones often have no voice at all.
const inAppBrowser = () => Platform.OS === 'web' && typeof navigator !== 'undefined' && /; wv\)|FBAN|FBAV|FB_IAB|Instagram|TikTok|musical_ly|BytedanceWebview|Snapchat|LinkedInApp|MicroMessenger|Line\//i.test(navigator.userAgent || '');
// Android only: asks the phone to open this same page in Chrome (falls back to the normal page if Chrome isn't there).
const openInChrome = () => {
  try {
    const l = window.location;
    window.location.href = 'intent://' + l.host + l.pathname + l.search + '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(l.href) + ';end';
  } catch (e) { /* ignore */ }
};

let noVoiceList = false; // set when a phone showed no voices at all after a full wait, so later taps don't wait again
const webVoices = () => new Promise(resolve => {
  const synth = window.speechSynthesis;
  const get = () => (synth.getVoices && synth.getVoices()) || [];
  const first = get();
  if (first.length) { noVoiceList = false; resolve(first); return; }
  if (noVoiceList) { resolve(first); return; }
  let finished = false;
  const finish = list => {
    if (finished) return;
    finished = true;
    clearInterval(timer);
    if (synth.removeEventListener) synth.removeEventListener('voiceschanged', onChange);
    resolve(list);
  };
  const onChange = () => { const v = get(); if (v.length) finish(v); };
  if (synth.addEventListener) synth.addEventListener('voiceschanged', onChange);
  let tries = 0;
  const timer = setInterval(() => { const v = get(); if (v.length || ++tries >= 10) { if (!v.length) noVoiceList = true; finish(v); } }, 200); // gives up after about 2 seconds
});

const pickVoice = (voices, wanted) => {
  for (const loc of wanted) {
    const v = voices.find(x => normLang(x.lang || x.language) === normLang(loc)) ||
      (loc.length === 2 ? voices.find(x => normLang(x.lang || x.language).startsWith(loc)) : null);
    if (v) return v;
  }
  return null;
};

// iPhone only lets a page speak after a real tap. Say a silent word on the very first tap so later automatic voices work too.
let voiceUnlocked = false;
// Tell the phone this page is "playing audio", so the side silent switch doesn't mute it (Safari on iPhone, iOS 16.4 and later).
const wakeAudio = () => {
  try { if (typeof navigator !== 'undefined' && navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* not supported */ }
};
// A short beep: tells "the phone is muted" apart from "the voice is broken".
const playBeep = () => {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    wakeAudio();
    const ctx = new AC();
    if (ctx.resume) ctx.resume();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = 660;
    g.gain.value = 0.25;
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    setTimeout(() => { try { o.stop(); ctx.close(); } catch (e) { /* ignore */ } }, 600);
    return true;
  } catch (e) { return false; }
};

/* ───────────── Game sounds (made with the browser's own audio, so no files to download) ───────────── */
let _sfxCtx = null;
let sfxMuted = false;
const sfxCtx = () => {
  if (!isWeb) return null;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!_sfxCtx) _sfxCtx = new AC();
    if (_sfxCtx.state === 'suspended' && _sfxCtx.resume) _sfxCtx.resume();
    return _sfxCtx;
  } catch (e) { return null; }
};
const tone = (freq, at, dur, type = 'sine', vol = 0.16) => {
  const c = sfxCtx();
  if (!c || sfxMuted) return;
  try {
    const t = c.currentTime + at;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.05);
  } catch (e) { /* ignore */ }
};
const SFX = {
  tick: () => tone(900, 0, 0.06, 'square', 0.06),
  count: () => tone(440, 0, 0.2, 'triangle', 0.22),
  go: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.07, 0.28, 'triangle', 0.22)),
  hit: () => { tone(90, 0, 0.22, 'sine', 0.3); tone(60, 0.02, 0.3, 'sine', 0.3); tone(1200, 0, 0.05, 'square', 0.08); },
  whoosh: () => { tone(260, 0, 0.16, 'sine', 0.1); tone(520, 0.06, 0.16, 'sine', 0.08); },
  correct: () => { tone(660, 0, 0.12, 'triangle', 0.22); tone(880, 0.09, 0.12, 'triangle', 0.22); tone(1320, 0.18, 0.24, 'triangle', 0.22); },
  combo: n => [0, 1, 2].forEach(i => tone(880 + n * 70 + i * 220, 0.3 + i * 0.07, 0.16, 'triangle', 0.18)),
  wrong: () => { tone(220, 0, 0.18, 'sawtooth', 0.12); tone(150, 0.14, 0.3, 'sawtooth', 0.12); },
  win: () => [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, i * 0.1, 0.34, 'triangle', 0.22)),
  meh: () => [392, 330].forEach((f, i) => tone(f, i * 0.16, 0.3, 'triangle', 0.16))
};
const playSfx = (k, a) => { try { if (SFX[k]) SFX[k](a); } catch (e) { /* ignore */ } };
const rearmVoice = () => {
  // Coming back from the background: the phone may have put speech to sleep, so clear it and unlock again on the next tap
  remoteUnlocked = false;
  if (hasWebSpeech()) { try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
  voiceUnlocked = false;
  ['touchend', 'click'].forEach(ev => document.addEventListener(ev, unlockVoice, { once: true, passive: true }));
};
const unlockVoice = () => {
  wakeAudio();
  unlockRemote();
  if (voiceUnlocked || !hasWebSpeech()) return;
  voiceUnlocked = true;
  try {
    const u = new SpeechSynthesisUtterance(' ');
    u.volume = 0;
    window.speechSynthesis.speak(u);
  } catch (e) { /* fine */ }
};
// Backup voice for phones with no Arabic voice installed (many Android phones): plays an online voice instead of the phone's own.
// The sound comes through our own server first (it asks Google's voice for us and remembers every phrase, so it is fast and not blocked),
// and only if that fails do we ask Google directly. It speaks standard Arabic (not the exact dialect), so it is only used when the phone's own voice can't.
// One shared audio player is "unlocked" on the first tap, because Android only lets a page play sound that a tap allowed.
let remoteAudio = null;
let remoteUnlocked = false;
let remotePending = 0;
const SILENT_WAV = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
const getRemoteAudio = () => {
  if (!remoteAudio && typeof Audio !== 'undefined') { remoteAudio = new Audio(); remoteAudio.preload = 'auto'; }
  return remoteAudio;
};
const unlockRemote = () => {
  if (remoteUnlocked || Platform.OS !== 'web') return;
  try {
    const a = getRemoteAudio();
    if (!a) return;
    remoteUnlocked = true;
    a.src = SILENT_WAV;
    const p = a.play();
    if (p && p.catch) p.catch(() => { remoteUnlocked = false; });
  } catch (e) { remoteUnlocked = false; }
};
const remoteTtsUrls = (text, lang) => {
  const q = encodeURIComponent(String(text).slice(0, 180));
  const urls = [];
  if (API_URL) urls.push(API_URL + '/api/tts?l=' + lang + '&q=' + q);
  urls.push('https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' + lang + '&q=' + q);
  return urls;
};
const playRemoteUrl = (url, slow, info) => new Promise(resolve => {
  const a = getRemoteAudio();
  if (!a) { resolve('error'); return; }
  let settled = false;
  let timer = null;
  const done = r => { if (!settled) { settled = true; clearTimeout(timer); resolve(r); } };
  const viaServer = url.indexOf('/api/tts') >= 0;
  a.onplaying = () => { if (a.src && a.src.indexOf('data:') === 0) return; if (info) info.remote = viaServer ? 'our server' : 'Google directly'; done('ok'); };
  a.onerror = () => { if (info) info.remoteErr = (viaServer ? 'server' : 'google') + ' audio failed'; done('error'); };
  timer = setTimeout(() => { if (info) info.remoteErr = (viaServer ? 'server' : 'google') + ' too slow'; done('error'); }, viaServer ? 4500 : 3000);
  try {
    a.pause();
    a.src = url;
    a.volume = 1;
    a.defaultPlaybackRate = slow ? 0.75 : 1;
    a.playbackRate = slow ? 0.75 : 1;
    const pr = a.play();
    if (pr && pr.catch) pr.catch(e => { if (info) info.remoteErr = (e && e.name) || 'play blocked'; done('error'); });
  } catch (e) { done('error'); }
});
const speakRemote = async (text, dialect, slow, info, queue) => {
  try {
    const a = getRemoteAudio();
    if (!a) return 'error';
    const lang = /english/i.test(dialect || '') ? 'en' : 'ar';
    if (queue) { // wait for the voice before this one to finish
      for (let i = 0; i < 70 && (remotePending > 0 || (!a.paused && !a.ended)); i++) await new Promise(r => setTimeout(r, 150));
    }
    remotePending++;
    try {
      for (const url of remoteTtsUrls(text, lang)) {
        const r = await playRemoteUrl(url, slow, info);
        if (r === 'ok') return 'ok';
      }
    } finally { remotePending--; }
    return 'error';
  } catch (e) { return 'error'; }
};
const speakWeb = async (text, dialect, slow, queue, info) => {
  wakeAudio();
  const synth = window.speechSynthesis;
  const wanted = VOICE_LOCALES[dialect] || ['ar'];
  const voices = await webVoices();
  const voice = pickVoice(voices, wanted);
  if (info) { info.voices = voices.length; info.voice = voice ? `${voice.name} (${voice.lang || voice.language})` : 'none chosen'; }
  if (!voice) { // no Arabic voice on this phone: use the online voice straight away (no waiting for the phone to fail first)
    const rr = await speakRemote(text, dialect, slow, info, queue);
    if (rr === 'ok') return 'ok';
    if (voices.length) return 'no-voice';
    // no voice list at all: let the phone try its own as a last resort
  }
  try {
    if (!queue) {
      synth.cancel();
      if (isAndroidWeb()) await new Promise(r => setTimeout(r, 90)); // only Android needs the pause; iPhone loses the tap if we wait
    }
    // One attempt. A phone's speech engine can go quiet after the app was in the background: it accepts the words
    // and never starts. So if nothing starts within 1.5 seconds we clear it and try once more without the chosen voice object.
    const attempt = (withVoice) => new Promise(resolve => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = voice ? (voice.lang || voice.language) : wanted[0];
      if (voice && withVoice) u.voice = voice;
      u.rate = slow ? 0.6 : 0.85;
      u.pitch = 1;
      u.volume = 1;
      let settled = false;
      const t0 = Date.now();
      const done = r => { if (!settled) { settled = true; resolve(r); } };
      u.onstart = () => { if (info) info.startMs = Date.now() - t0; done('ok'); };
      u.onerror = e => done(e && (e.error === 'interrupted' || e.error === 'canceled') ? 'ok' : 'error');
      try { if (synth.paused) synth.resume(); } catch (e) { /* ignore */ }
      synth.speak(u);
      if (queue) done('ok');
      else setTimeout(() => done('stalled'), 1500);
    });
    let r = await attempt(true);
    if (r === 'stalled' || r === 'error') {
      try { synth.cancel(); synth.resume(); } catch (e) { /* ignore */ }
      await new Promise(res => setTimeout(res, 200));
      r = await attempt(false);
    }
    if (r === 'stalled' || r === 'error') { const rr = await speakRemote(text, dialect, slow, info, queue); if (rr === 'ok') r = 'ok'; }
    if (info) info.result = r;
    return r;
  } catch (e) {
    return 'error';
  }
};

// For the "Check voices" button: what does this device actually have?
const voiceReport = async () => {
  if (!hasWebSpeech()) return { supported: Platform.OS !== 'web', total: 0, arabic: [], english: [] };
  const voices = await webVoices();
  const lang = v => normLang(v.lang || v.language);
  return {
    supported: true,
    total: voices.length,
    arabic: voices.filter(v => lang(v).startsWith('ar')).map(v => `${v.name} (${v.lang})`),
    english: voices.filter(v => lang(v).startsWith('en')).slice(0, 3).map(v => `${v.name} (${v.lang})`)
  };
};

const speakText = async (text, dialect, slow, queue, info) => {
  if (!text) return 'ok';
  if (Platform.OS === 'web') {
    if (!hasWebSpeech()) { const rr = await speakRemote(text, dialect, slow, info, queue); return rr === 'ok' ? 'ok' : 'unsupported'; }
    return speakWeb(text, dialect, slow, queue, info);
  }
  const wanted = VOICE_LOCALES[dialect] || ['ar'];
  let voices = voiceCache || [];
  if (!voices.length) {
    try { voices = (await Speech.getAvailableVoicesAsync()) || []; voiceCache = voices; } catch (e) { voices = []; }
  }
  let choice = null;
  for (const loc of wanted) {
    const v = voices.find(x => normLang(x.language) === normLang(loc)) ||
      (loc.length === 2 ? voices.find(x => normLang(x.language).startsWith(loc)) : null);
    if (v) { choice = { language: v.language, voice: v.identifier }; break; }
  }
  if (!choice && voices.length) return 'no-voice';
  try {
    if (!queue) Speech.stop();
    Speech.speak(text, { ...(choice || { language: wanted[0] }), rate: slow ? 0.6 : 0.85, pitch: 1 });
    return 'ok';
  } catch (e) {
    return 'error';
  }
};
// 5 questions for a quiz battle. Every battle draws from a big pool (lesson questions + word-bank words, both directions)
// and avoids the questions this person was asked recently, so no two battles feel the same.
const qKey = q => `${q.q}|${q.ar}|${q.options[q.answer]}`;
const buildChallengeQs = (name, recent = []) => {
  const seen = new Set(recent);
  const toQ = (q) => {
    const options = shuffle(q.options.slice(0, 4));
    if (!options.includes(q.correct)) options[options.length - 1] = q.correct;
    const out = { q: q.prompt, ar: q.arabic || '', tr: q.transliteration || '', ctx: q.context || '', options, answer: options.indexOf(q.correct) };
    out.lesson = q.lesson;
    return out;
  };
  const lessonPool = shuffle(buildExam(name)).map(toQ);
  // word-bank questions: Arabic → meaning, and meaning → Arabic
  const words = shuffle(wordBankFor(name).flatMap(g => g.words).filter(w => !w.long));
  const ens = [...new Set(words.map(w => w.en))];
  const ars = [...new Set(words.map(w => w.ar))];
  const wordPool = [];
  words.forEach(w => {
    const othersEn = shuffle(ens.filter(e => e !== w.en)).slice(0, 3);
    if (othersEn.length === 3) {
      const options = shuffle([w.en, ...othersEn]);
      wordPool.push({ q: 'What does this word mean?', ar: w.ar, tr: w.tr, ctx: '', options, answer: options.indexOf(w.en), word: true });
    }
    const othersAr = shuffle(ars.filter(e => e !== w.ar)).slice(0, 3);
    if (othersAr.length === 3) {
      const options = shuffle([w.ar, ...othersAr]);
      wordPool.push({ q: `How do you say “${w.en}”?`, ar: '', tr: '', ctx: '', options, answer: options.indexOf(w.ar), word: true });
    }
  });
  const pick = (relaxed) => {
    const chosen = [], lessons = new Set();
    let wordsUsed = 0;
    const maxWords = wordPool.length ? 3 : 0;
    // interleave: try word questions and lesson questions in a shuffled order
    const pool = shuffle([...lessonPool, ...shuffle(wordPool)]);
    for (const q of pool) {
      if (chosen.length >= 5) break;
      if (!relaxed && seen.has(qKey(q))) continue;
      if (q.word) { if (wordsUsed >= maxWords) continue; wordsUsed++; }
      else { if (lessons.has(q.lesson)) continue; lessons.add(q.lesson); }
      chosen.push(q);
    }
    return chosen;
  };
  let chosen = pick(false);
  if (chosen.length < 5) chosen = pick(true);
  const keys = chosen.map(qKey);
  return { questions: chosen.map(({ lesson, word, ...q }) => q), keys };
};
const timeLeft = secs => { const h = Math.max(0, Math.floor(secs / 3600)); return h >= 1 ? `${h}h left` : `${Math.max(1, Math.floor(secs / 60))}m left`; };
const POST_TAGS = ['Discussion', 'Question', 'Expression', 'Culture'];
const REPORT_REASONS = ['Spam', 'Harassment', 'Inappropriate content', 'Other'];

/* ───────────── Daily habit: streaks, goals, phrase of the day ───────────── */
const pad2 = n => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const addDays = (key, n) => {
  const [y, m, d] = key.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
};
const weekdayOf = key => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).getDay();
};
const WEEKDAY_LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

const NEW_HABIT = { activity: {}, frozen: [], xp: 0, freezes: 1, awarded: 0, best: 0, goal: 20, potd: '' };
const GOALS = [['Casual', 20], ['Regular', 40], ['Serious', 60]];
const STREAK_BADGES = [3, 7, 14, 30];
// Early levels come quickly, later ones take more: 30, 70, 120, 180, 250, 330, 420, 520 XP, then +100 per level
const LEVEL_STEPS = [30, 40, 50, 60, 70, 80, 90, 100]; // XP each of the first levels costs
const xpForLevel = n => {
  let xp = 0;
  for (let i = 1; i < n; i++) xp += LEVEL_STEPS[Math.min(i - 1, LEVEL_STEPS.length - 1)];
  return xp;
};
const levelFromXp = xp => {
  let n = 1;
  while (xpForLevel(n + 1) <= xp) n++;
  return n;
};
const PROFILE_FROM = 5; // profile customizing starts at this level

/* Profile unlocks: earned by level (every 100 XP) or a milestone */
const RINGS = [
  { id: 'gold', name: 'Gold', color: '#FFC400', level: 5, icon: '🟡' },
  { id: 'teal', name: 'Teal', color: '#3DDBD9', level: 7, icon: '🟢' },
  { id: 'coral', name: 'Coral', color: '#FF7A6B', level: 9, icon: '🟠' },
  { id: 'violet', name: 'Violet', color: '#B58CFF', level: 11, icon: '🟣' },
  { id: 'green', name: 'Emerald', color: '#75FF9C', level: 13, icon: '🟢' },
  { id: 'rose', name: 'Rose', color: '#FF8FB1', refs: 3, icon: '🌸' }
];
const AVATARS = [
  { id: 'tent', icon: '🏕️', name: 'Tent', level: 5 },
  { id: 'house', icon: '🏠', name: 'Beyt', level: 6 },
  { id: 'dallah', icon: '☕', name: 'Dallah', level: 7 },
  { id: 'palm', icon: '🌴', name: 'Palm', level: 8 },
  { id: 'camel', icon: '🐪', name: 'Camel', level: 9 },
  { id: 'moon', icon: '🌙', name: 'Moon', level: 10 },
  { id: 'palace', icon: '🏰', name: 'Palace', level: 12 },
  { id: 'star', icon: '⭐', name: 'Star', level: 14 },
  { id: 'crown', icon: '👑', name: 'Crown', level: 16 },
  { id: 'fanous', icon: '🏮', name: 'Fanous', refs: 5 },
  { id: 'scroll', icon: '📜', name: 'Scroll', courses: 1 }
];
const BADGES = [
  { id: 'reader', icon: '📖', name: 'Reader', level: 5 },
  { id: 'speaker', icon: '🗣️', name: 'Speaker', level: 7 },
  { id: 'scholar', icon: '🎓', name: 'Scholar', level: 10 },
  { id: 'master', icon: '🏆', name: 'Master', level: 15 },
  { id: 'streak7', icon: '🔥', name: '7-day streak', streak: 7 },
  { id: 'streak30', icon: '🏅', name: '30-day streak', streak: 30 },
  { id: 'tester', icon: '💛', name: 'Founding tester', tester: true },
  { id: 'duelist', icon: '⚔️', name: 'Duelist', wins: 3 },
  { id: 'ambassador', icon: '🤝', name: 'Ambassador', refs: 1 },
  { id: 'builder', icon: '🌟', name: 'Community builder', refs: 10 },
  { id: 'graduate', icon: '🎖️', name: 'Graduate', courses: 1 }
];
const AVATAR_MAP = Object.fromEntries(AVATARS.map(a => [a.id, a]));
const BADGE_MAP = Object.fromEntries(BADGES.map(b => [b.id, b]));
const RING_MAP = Object.fromEntries(RINGS.map(r => [r.id, r]));
const unlockedBy = (item, st) => (item.courses ? (st.courses || 0) >= item.courses : item.tester ? !!st.tester : item.refs ? (st.refs || 0) >= item.refs : item.wins ? (st.wins || 0) >= item.wins : item.streak ? st.best >= item.streak : st.level >= item.level);
const lockTag = item => (item.courses ? 'course' : item.level ? 'L' + item.level : item.streak ? item.streak + 'd' : item.refs ? item.refs + ' friends' : item.wins ? item.wins + ' wins' : 'survey');
const unlockHint = item => (item.courses ? 'Finish a whole course' : item.tester ? 'Take the survey' : item.refs ? `Invite ${item.refs} friend${item.refs === 1 ? '' : 's'}` : item.wins ? `Win ${item.wins} quiz battles` : item.streak ? `${item.streak}-day streak` : `Level ${item.level}`);
const nextUnlockAfter = lvl => [...AVATARS, ...RINGS, ...BADGES.filter(b => b.level)].filter(x => x.level > lvl).sort((a, b) => a.level - b.level)[0];
// "🐪 Sam 🗣️": avatar before the name, badge after it (anything that isn't a known id is ignored)
const deco = (name, s) => {
  const a = s && AVATAR_MAP[s.avatar];
  const b = s && BADGE_MAP[s.badge];
  return `${a ? a.icon + ' ' : ''}${name}${b ? ' ' + b.icon : ''}`;
};

const dayDone = (h, k) => (h.activity[k] || 0) > 0 || h.frozen.includes(k);

// Streak = consecutive days (active, or covered by a freeze) ending today,
// or ending yesterday while today is still to do.
const streakOf = (h, today) => {
  let k = dayDone(h, today) ? today : addDays(today, -1);
  let n = 0;
  while (dayDone(h, k)) { n += 1; k = addDays(k, -1); }
  return n;
};

// If exactly one day was missed and a streak freeze is saved, it is used automatically.
const settleHabit = (h, today) => {
  if (dayDone(h, today) || dayDone(h, addDays(today, -1))) return h;
  if (h.freezes > 0 && dayDone(h, addDays(today, -2))) {
    return { ...h, freezes: h.freezes - 1, frozen: [...h.frozen, addDays(today, -1)] };
  }
  return h;
};

// A streak that ended: yesterday was missed (and not frozen), so count the run that finished the day before.
const lostStreakOf = (h, today) => {
  if (dayDone(h, today) || dayDone(h, addDays(today, -1))) return 0;
  let n = 0, k = addDays(today, -2);
  while (dayDone(h, k)) { n += 1; k = addDays(k, -1); }
  return n;
};

// Phrase of the day, taken only from the dialects you are learning (null if you haven't chosen one yet).
// Same pick for everyone learning the same set on a given day.
const phraseOfDay = (today, learning) => {
  if (!learning || !learning.length) return null;
  const [y, m, d] = today.split('-').map(Number);
  const n = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  const course = learning[n % learning.length];
  return { course, lesson: course.lessons[n % course.lessons.length] };
};

// Rules for display names (stops empty names and people pretending to be staff).
const validateName = raw => {
  const n = (raw || '').trim();
  if (n.length < 2) return 'Please enter at least 2 characters.';
  if (n.length > 30) return 'Please keep it to 30 characters or fewer.';
  if (/admin|moderator|beyt\s*al-?\s*lahjat/i.test(n)) return 'That name is reserved. Please choose another.';
  return '';
};

const NAME_ADJ = ['Curious', 'Brave', 'Bright', 'Swift', 'Calm', 'Happy', 'Clever', 'Sunny', 'Kind', 'Lucky'];
const NAME_NOUN = ['Falcon', 'Jasmine', 'Lantern', 'Olive', 'Saffron', 'Compass', 'Oasis', 'Moon', 'Palm', 'Dune'];
const suggestName = () => {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  return `${pick(NAME_ADJ)} ${pick(NAME_NOUN)} ${10 + Math.floor(Math.random() * 90)}`;
};

const rewardText = r => `+${r.xp} XP · 🔥 ${r.streak}-day streak${r.reachedGoal ? '\nDaily goal reached!' : ''}`;

/* ───────────── Small presentational components (defined outside App) ───────────── */
const Button = ({ children, onPress, active = false, small = false, disabled = false }) => (
  <TouchableOpacity
    onPress={onPress}
    disabled={disabled}
    activeOpacity={0.8}
    style={[styles.button, active && styles.activeButton, small && styles.smallButton, disabled && styles.disabledButton]}
  >
    <Text style={[styles.buttonText, active && { color: BG }]}>{children}</Text>
  </TouchableOpacity>
);

const Header = ({ title, sub }) => (
  <View style={styles.header}>
    <Text style={styles.heading}>{title}</Text>
    {!!sub && <Text style={styles.muted}>{sub}</Text>}
  </View>
);

const Card = ({ children, style }) => <View style={[styles.card, style]}>{children}</View>;

const ProgressBar = ({ value }) => (
  <View style={styles.progressTrack}>
    <View style={[styles.progressFill, { width: `${Math.max(0, Math.min(100, value * 100))}%` }]} />
  </View>
);

const timeAgo = at => {
  if (!at) return '';
  const t = at < 1e12 ? at * 1000 : at;
  const m = Math.max(0, Math.round((Date.now() - t) / 60000));
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  return `${Math.round(h / 24)} d ago`;
};
const POST_KINDS = [['Question', '❓', 'Question'], ['Expression', '💬', 'Phrase'], ['Culture', '🎭', 'Culture'], ['Discussion', '🗣', 'Discussion']];
const kindLabel = t => (POST_KINDS.find(k => k[0] === t) || [t, '', t])[2];
const Avatar = ({ id, ring, size = 64, fallback = '🌍', flat }) => {
  const a = AVATAR_MAP[id];
  const c = (RING_MAP[ring] || RING_MAP.gold).color;
  return (
    <View style={{
      width: size, height: size, borderRadius: size / 2, borderWidth: Math.max(3, Math.round(size / 16)),
      borderColor: a ? c : '#444', backgroundColor: '#222', alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginBottom: flat ? 0 : 8
    }}>
      <Text style={{ fontSize: Math.round(size * 0.48) }}>{a ? a.icon : fallback}</Text>
    </View>
  );
};


/* ───────────── Practice games (each lesson mixes them) ─────────────
   A lesson = learn it → Match → Listen → Build the sentence → Quick check.
   Works for Arabic dialects and for the English courses (Arabic speakers learning English). */
const AR_RE = /[؀-ۿ]/;
// Latin-letter spelling for an Arabic answer or phrase, so quizzes can be played without reading the script
const ROMAN_CACHE = {};
const romanMap = name => {
  if (ROMAN_CACHE[name]) return ROMAN_CACHE[name];
  const m = {};
  const course = ALL_COURSES.find(c => c.name === name);
  if (course && course.lang !== 'en') course.lessons.forEach(l => {
    if (l.phrase && l.latin) m[l.phrase] = l.latin;
    if (l.reply && l.replyLatin) m[l.reply] = l.replyLatin;
  });
  try { wordBankFor(name).forEach(g => g.words.forEach(w => { if (w.ar && w.tr) m[w.ar] = w.tr; })); } catch (e) { /* no word bank for this course */ }
  ROMAN_CACHE[name] = m;
  return m;
};
const romanFor = (name, text) => {
  if (!text || !AR_RE.test(text)) return '';
  if (name) { const r = romanMap(name)[text]; if (r) return r; }
  for (const c of ALL_COURSES) { if (c.lang === 'en') continue; const r = romanMap(c.name)[text]; if (r) return r; }
  return '';
};
// "Arabic (latin)" for review lists, when the reading help is on
const withRoman = (name, text) => { const r = READ_HELP ? romanFor(name, text) : ''; return r ? `${text} (${r})` : text; };

/* ───────────── Reading help: Latin letters for people who can't read Arabic script yet ───────────── */
let READ_HELP = true;   // set from the app's state on every render
let LATIN_MAP = null;
const firstAlt = t => String(t || '').split(' / ')[0].trim();
const latinFor = text => {
  if (!LATIN_MAP) {
    LATIN_MAP = new Map();
    ALL_COURSES.filter(c => c.lang === 'ar').forEach(c => c.lessons.forEach(l => {
      if (l.phrase && l.latin) LATIN_MAP.set(l.phrase.trim(), firstAlt(l.latin));
      if (l.reply && l.replyLatin) LATIN_MAP.set(l.reply.trim(), firstAlt(l.replyLatin));
    }));
    Object.values(WORD_BANK).forEach(groups => groups.forEach(g => g.words.forEach(w => { if (w[0] && w[1] && !LATIN_MAP.has(w[0].trim())) LATIN_MAP.set(w[0].trim(), firstAlt(w[1])); })));
  }
  return LATIN_MAP.get(String(text || '').trim()) || '';
};
const subOf = text => (READ_HELP && AR_RE.test(text) ? latinFor(text) : '');
// Split a romanised sentence into one chunk per Arabic word, when the counts match
const alignLatin = (words, latin) => {
  const parts = firstAlt(latin).split(/\s+/).filter(Boolean);
  if (!latin || parts.length !== words.length) return null;
  const out = {};
  words.forEach((w, i) => { out[w] = parts[i].replace(/[?!.,؟،]+$/g, ''); });
  return out;
};
const trStyle = () => (READ_HELP ? styles.translitBig : styles.translit);

const wordsOf = s => (s || '').split(/\s+/).filter(t => t && !/^[.…·]+$/.test(t));

const buildLessonFlow = (name, idx) => {
  const course = ALL_COURSES.find(c => c.name === name);
  if (!course) return [];
  const ls = course.lessons;
  const l = ls[idx];
  if (!l) return [];
  const steps = [];

  // The lesson and its games are woven together: learn the phrase → game on it → learn the reply → games
  const pairs = [];
  const addPair = (left, right) => {
    if (!left || !right || pairs.length >= 4) return;
    if (pairs.some(p => p.left === left || p.right === right)) return;
    pairs.push({ id: `p${pairs.length}`, left, right });
  };
  addPair(l.phrase, l.meaning);
  addPair(l.reply, l.replyMeaning);
  const lw = lessonWordsFor(name, idx);
  lw.filter(w => !w.long).slice(0, 2).forEach(w => addPair(w.ar, w.en));
  [...ls.slice(0, idx).reverse(), ...ls.slice(idx + 1)].forEach(o => addPair(o.phrase, o.meaning));

  // 1. Learn the phrase, then hear it and pick what it means
  steps.push({ type: 'teach', part: 'phrase' });
  steps.push({ type: 'listen', text: l.phrase, correct: l.meaning, options: pickOptions(l.meaning, ls.map(x => x.meaning)) });

  // 2. Learn the reply, then build a sentence from word tiles (phrase or reply, whichever has a good number of words)
  steps.push({ type: 'teach', part: 'reply' });
  const cands = [{ target: l.phrase, meaning: l.meaning, latin: l.latin }, { target: l.reply, meaning: l.replyMeaning, latin: l.replyLatin }]
    .map(c => ({ ...c, words: wordsOf(c.target) }))
    .filter(c => c.words.length >= 2 && c.words.length <= 8 && !/\.\.\./.test(c.target))
    .sort((a, b) => Math.abs(a.words.length - 4) - Math.abs(b.words.length - 4));
  if (cands.length) {
    const c = cands[0];
    const pool = [];
    ls.forEach((o, i) => { if (i !== idx) [o.phrase, o.reply].forEach(t => wordsOf(t).forEach(w => { if (!c.words.includes(w) && !/\.\.\./.test(w) && !pool.includes(w)) pool.push(w); })); });
    const extra = shuffle(pool).slice(0, 1);
    let tiles = [...c.words, ...extra].map((text, i) => ({ id: `t${i}`, text }));
    for (let k = 0; k < 6; k++) { const s = shuffle(tiles); tiles = s; if (s.map(t => t.text).join(' ') !== c.words.join(' ')) break; }
    steps.push({ type: 'build', meaning: c.meaning, target: c.target, latin: c.latin, words: c.words, tiles });
  }

  // 2b. Egyptian lessons: the expressions people use around this topic
  if (lw.length) steps.push({ type: 'words', words: lw });

  // 3. Match everything together, then the lesson's own question
  if (pairs.length >= 2) steps.push({ type: 'match', pairs });
  steps.push({ type: 'check', question: l.question, options: l.options, correct: l.answer });
  return steps;
};

// XP is earned game by game: a new lesson is worth 10 XP spread over its games, a replay 3 XP
const stepXp = (total, n, i) => Math.floor(total * (i + 1) / n) - Math.floor(total * i / n);
// Only the games pay XP; learning cards are free. Returns the XP for step i (0 for a learning card).
const gameXp = (steps, i, isNew) => {
  const free = x => x.type === 'teach' || x.type === 'words';
  if (free(steps[i])) return 0;
  const games = steps.filter(x => !free(x)).length;
  const k = steps.slice(0, i).filter(x => !free(x)).length;
  return stepXp(isNew ? 10 : 3, games, k);
};
const STEP_INFO = {
  teach: ['', 'Learn it'],
  words: ['', 'More expressions'],
  match: ['', 'Match the pairs'],
  listen: ['', 'Listen and choose'],
  build: ['', 'Build the sentence'],
  check: ['', 'Quick check']
};

const TileButton = ({ children, onPress, style, textStyle, disabled, sub }) => (
  <TouchableOpacity activeOpacity={0.8} disabled={disabled} onPress={onPress} style={[styles.gameTile, style]}>
    <Text style={[styles.gameTileText, textStyle]}>{children}</Text>
    {!!sub && <Text style={styles.gameTileSub}>{sub}</Text>}
  </TouchableOpacity>
);

const TeachStep = ({ step, lesson, course, autoVoice, onSay, onDone, onAsk }) => {
  const en = course.lang === 'en';
  const isPhrase = step.part === 'phrase';
  const text = isPhrase ? lesson.phrase : lesson.reply;
  useEffect(() => { if (autoVoice) onSay(text, false, true); }, []);
  return (
    <View>
      {isPhrase && <Text style={styles.muted}>{lesson.title}. Imagine yourself in this everyday situation.</Text>}
      <OnbPop delay={80} style={[styles.phraseBox, { marginTop: 12 }]}>
        <Text style={[styles.eyebrow, { marginBottom: 0 }]}>{isPhrase ? 'YOUR PHRASE' : 'A POSSIBLE REPLY'}</Text>
        {READ_HELP && !en && <Text style={styles.translitHero}>{isPhrase ? lesson.latin : lesson.replyLatin}</Text>}
        <Text style={en ? styles.phraseEn : (READ_HELP ? styles.arabicSmall : styles.arabic)}>{text}</Text>
        {!(READ_HELP && !en) && <Text style={trStyle()}>{isPhrase ? lesson.latin : lesson.replyLatin}</Text>}
      </OnbPop>
      <OnbPop delay={350}><Text style={styles.meaning}>{isPhrase ? lesson.meaning : lesson.replyMeaning}</Text></OnbPop>
      <View style={[styles.rowWrap, { marginTop: 12 }]}>
        <Button small onPress={() => onSay(text)}>🔊 Listen</Button>
        <Button small onPress={() => onSay(text, true)}>Slow</Button>
        {!!onAsk && isPhrase && <Button small onPress={() => onAsk({ text, latin: lesson.latin, meaning: lesson.meaning, course })}>Ask about this phrase</Button>}
      </View>
      <Button active onPress={onDone}>Got it</Button>
      {isPhrase && <TouchableOpacity onPress={onDone} accessibilityLabel="I already know this"><Text style={[styles.linkSmall, { textAlign: 'center', color: MUTED }]}>I already know this</Text></TouchableOpacity>}
    </View>
  );
};


// Extra expressions that belong to this lesson's topic: tap any row to hear it
const WordsStep = ({ step, onSay, onDone }) => (
  <View>
    <Text style={styles.muted}>Words and expressions people use around this topic. Tap one to hear it.</Text>
    {step.words.map(w => (
      <TouchableOpacity key={w.id} activeOpacity={0.8} onPress={() => onSay(w.ar, false, true)} style={styles.wordRow}>
        <View style={{ flex: 1 }}>
          {READ_HELP && <Text style={[styles.translitBig, { textAlign: 'left', marginBottom: 2 }]}>{w.tr}</Text>}
          <Text style={[styles.arabicSmall, { textAlign: 'left' }]}>{w.ar}</Text>
          {!READ_HELP && <Text style={trStyle()}>{w.tr}</Text>}
          <Text style={styles.tiny}>{w.en}</Text>
        </View>
        <Text style={{ fontSize: 20, marginLeft: 10 }}>🔊</Text>
      </TouchableOpacity>
    ))}
    <Button active onPress={onDone}>Got it ›</Button>
  </View>
);

const MatchStep = ({ step, onSay, onDone, onFx, onBanner }) => {
  const [left] = useState(() => shuffle(step.pairs));
  const [right] = useState(() => shuffle(step.pairs));
  const [sel, setSel] = useState(null); // { side: 'L' | 'R', id } - you can start from either column
  const [done, setDone] = useState({});
  const [bad, setBad] = useState(null);
  const [mistakes, setMistakes] = useState(0);
  const [sent, setSent] = useState(false);
  const all = Object.keys(done).length === step.pairs.length;
  useEffect(() => { if (all && onBanner) onBanner({ ok: true, title: mistakes === 0 ? 'All matched! No mistakes' : 'All matched!', text: null, go: () => { setSent(true); onDone(mistakes); } }); }, [all]);
  const tap = (side, p) => {
    if (done[p.id]) return;
    if (side === 'L') onSay(p.left, false, true);
    if (!sel || sel.side === side) { setSel({ side, id: p.id }); return; } // first tap, or changed your mind within the same column
    if (sel.id === p.id) { setDone(d => ({ ...d, [p.id]: true })); setSel(null); if (onFx) onFx('pair'); } // matched
    else {
      if (onFx) onFx('miss');
      setMistakes(m => m + 1);
      setBad(`${side}${p.id}`);
      setSel(null);
      setTimeout(() => setBad(null), 600);
    }
  };
  return (
    <View>
      <Text style={styles.body}>Tap a phrase and its meaning, in either order.</Text>
      <View style={{ flexDirection: 'row', marginTop: 10 }}>
        <View style={{ flex: 1, marginRight: 6 }}>
          {left.map(p => (
            <TileButton key={p.id} onPress={() => tap('L', p)} disabled={!!done[p.id]}
              style={[done[p.id] && styles.gameTileDone, sel && sel.side === 'L' && sel.id === p.id && styles.gameTileSel, bad === `L${p.id}` && styles.gameTileBad]}
              textStyle={AR_RE.test(p.left) ? styles.gameTileAr : null} sub={subOf(p.left)}>{done[p.id] ? '✓ ' : ''}{p.left}</TileButton>
          ))}
        </View>
        <View style={{ flex: 1, marginLeft: 6 }}>
          {right.map(p => (
            <TileButton key={p.id} onPress={() => tap('R', p)} disabled={!!done[p.id]}
              style={[done[p.id] && styles.gameTileDone, sel && sel.side === 'R' && sel.id === p.id && styles.gameTileSel, bad === `R${p.id}` && styles.gameTileBad]}
              textStyle={AR_RE.test(p.right) ? styles.gameTileAr : null} sub={subOf(p.right)}>{done[p.id] ? '✓ ' : ''}{p.right}</TileButton>
          ))}
        </View>
      </View>
      {all && !sent && !onBanner && <Button active onPress={() => { setSent(true); onDone(mistakes); }}>{mistakes === 0 ? 'Perfect! Continue ›' : 'Continue ›'}</Button>}
    </View>
  );
};

const PickStep = ({ step, kind, autoVoice, onSay, onDone, onFx, onToggleListen, onBanner }) => {
  const [choice, setChoice] = useState(null);
  const [sent, setSent] = useState(false);
  useEffect(() => { if (kind === 'listen' && autoVoice) onSay(step.text, false, true); }, []);
  const answered = choice !== null;
  const ok = choice === step.correct;
  const choose = option => { if (answered) return; setChoice(option); if (onFx) onFx(option === step.correct ? 'right' : 'wrong'); };
  useEffect(() => { if (answered && onBanner) onBanner({ ok, say: ok && step.text ? step.text : null, text: ok ? (step.text ? `${step.text}  =  ${step.correct}` : null) : `The answer is: ${step.correct}`, go: () => { setSent(true); onDone(ok ? 0 : 1); } }); }, [choice]);
  return (
    <View>
      {kind === 'read' ? (
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.body}>Read it, then choose what it means.</Text>
          <OnbPop delay={60} style={[styles.phraseBox, { marginTop: 10, alignSelf: 'stretch' }]}>
            {READ_HELP && AR_RE.test(step.text) && !!subOf(step.text) && <Text style={styles.translitHero}>{subOf(step.text)}</Text>}
            <Text style={AR_RE.test(step.text) ? (READ_HELP ? styles.arabicSmall : styles.arabic) : styles.phraseEn}>{step.text}</Text>
            {!(READ_HELP && AR_RE.test(step.text)) && !!subOf(step.text) && <Text style={trStyle()}>{subOf(step.text)}</Text>}
          </OnbPop>
          {!answered && !!onToggleListen && (
            <TouchableOpacity onPress={onToggleListen} style={{ marginTop: 12, paddingVertical: 7, paddingHorizontal: 16, borderRadius: 999, borderWidth: 1, borderColor: '#6B6330', backgroundColor: 'transparent' }}>
              <Text style={{ color: '#E8DFA8', fontWeight: '800', fontSize: 13 }}>{'🎧 Listening is off · tap to turn on'}</Text>
            </TouchableOpacity>
          )}
        </View>
      ) : kind === 'listen' ? (
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.body}>Listen, then choose what it means.</Text>
          <View style={[styles.rowWrap, { justifyContent: 'center', marginTop: 10 }]}>
            <Button active onPress={() => onSay(step.text)}>🔊 Play</Button>
            <Button onPress={() => onSay(step.text, true)}>Slow</Button>
          </View>
          {!answered && !!onToggleListen && (
            <TouchableOpacity onPress={onToggleListen} style={{ marginTop: 12, paddingVertical: 7, paddingHorizontal: 16, borderRadius: 999, borderWidth: 1, borderColor: '#6B6330', backgroundColor: 'transparent' }}>
              <Text style={{ color: '#E8DFA8', fontWeight: '800', fontSize: 13 }}>{'🔇 Can’t listen right now'}</Text>
            </TouchableOpacity>
          )}
          {answered && <Text style={AR_RE.test(step.text) ? styles.arabic : styles.phraseEn}>{step.text}</Text>}
          {answered && !!subOf(step.text) && <Text style={trStyle()}>{subOf(step.text)}</Text>}
        </View>
      ) : (
        <Text style={styles.stepQuestion}>{step.question}</Text>
      )}
      <View style={{ marginTop: 14 }}>
        {step.options.map((option, k) => (
          <AnswerTile key={option} idx={k} text={option} onPress={() => choose(option)} disabled={answered}
            status={!answered ? 'idle' : option === step.correct ? 'right' : option === choice ? 'wrong' : 'dim'} />
        ))}
      </View>
      {answered && !ok && !onBanner && <Text style={styles.feedbackText}>The answer is: {step.correct}</Text>}
      {answered && !sent && !onBanner && <Button active onPress={() => { setSent(true); onDone(ok ? 0 : 1); }}>Continue</Button>}
    </View>
  );
};

const BuildStep = ({ step, rtl, onSay, onDone, onFx, onBanner }) => {
  const [placed, setPlaced] = useState([]); // tile ids in the order tapped
  const [result, setResult] = useState(null); // null | 'ok' | 'bad'
  const [sent, setSent] = useState(false);
  const byId = id => step.tiles.find(t => t.id === id);
  const add = id => {
    if (result) return;
    const next = [...placed, id];
    setPlaced(next);
    if (next.length === step.words.length) {
      const good = next.map(i => byId(i).text).join(' ') === step.words.join(' ');
      setResult(good ? 'ok' : 'bad');
      if (onFx) onFx(good ? 'right' : 'wrong');
    }
  };
  const remove = id => { if (!result) setPlaced(p => p.filter(x => x !== id)); };
  useEffect(() => { if (result && onBanner) onBanner({ ok: result === 'ok', text: result === 'ok' ? null : `It is: ${step.target}`, go: () => { setSent(true); onDone(result === 'ok' ? 0 : 1); } }); }, [result]);
  const dir = rtl ? 'row-reverse' : 'row';
  const lat = alignLatin(step.words, step.latin);
  const tileSub = text => (READ_HELP && AR_RE.test(text) ? ((lat && lat[text]) || latinFor(text)) : '');
  return (
    <View>
      <Text style={styles.body}>Build this sentence:</Text>
      <Text style={[styles.meaning, { marginVertical: 10 }]}>{step.meaning}</Text>
      {READ_HELP && !!step.latin && <Text style={[trStyle(), { marginTop: -4 }]}>{firstAlt(step.latin)}</Text>}
      <View style={[styles.buildLine, { flexDirection: dir }, result === 'ok' && styles.buildOk, result === 'bad' && styles.buildBad]}>
        {placed.length === 0 && <Text style={styles.tiny}>Tap the words below in order</Text>}
        {placed.map(id => <TileButton key={id} onPress={() => remove(id)} style={styles.gameChip} textStyle={AR_RE.test(byId(id).text) ? styles.gameTileAr : null} sub={tileSub(byId(id).text)}>{byId(id).text}</TileButton>)}
      </View>
      <View style={[styles.buildBank, { flexDirection: dir }]}>
        {step.tiles.map(t => (placed.includes(t.id)
          ? <View key={t.id} style={[styles.gameChip, styles.gameChipGhost]}><Text style={styles.gameTileText}>{t.text}</Text>{!!tileSub(t.text) && <Text style={styles.gameTileSub}>{tileSub(t.text)}</Text>}</View>
          : <TileButton key={t.id} onPress={() => add(t.id)} style={styles.gameChip} textStyle={AR_RE.test(t.text) ? styles.gameTileAr : null} sub={tileSub(t.text)}>{t.text}</TileButton>))}
      </View>
      {!result && placed.length > 0 && <Button small onPress={() => setPlaced([])}>Reset</Button>}
      {!!result && !!onBanner && <View style={{ marginTop: 10 }}><Button small onPress={() => onSay(step.target)}>🔊 Listen</Button></View>}
      {!!result && !onBanner && (
        <View style={[styles.feedbackBox, result === 'ok' ? styles.feedbackCorrect : styles.feedbackWrong]}>
          <Text style={[styles.feedbackTitle, { color: result === 'ok' ? GOOD : BAD }]}>{result === 'ok' ? '✓ Perfect!' : '✕ Not quite'}</Text>
          {result === 'bad' && <Text style={styles.feedbackText}>It is: {step.target}</Text>}
          <View style={{ marginTop: 8 }}><Button small onPress={() => onSay(step.target)}>🔊 Listen</Button></View>
        </View>
      )}
      {!!result && !sent && !onBanner && <Button active onPress={() => { setSent(true); onDone(result === 'ok' ? 0 : 1); }}>Continue ›</Button>}
    </View>
  );
};

/* Animated "how close am I to the next level" bar shown after a lesson or speed round */
const LevelProgress = ({ before, after, onCustomize }) => {
  const lvBefore = levelFromXp(before);
  const lvAfter = levelFromXp(after);
  const frac = (xp, lv) => Math.max(0, Math.min(1, (xp - xpForLevel(lv)) / (xpForLevel(lv + 1) - xpForLevel(lv))));
  const anim = useRef(new Animated.Value(frac(before, lvBefore))).current;
  const [shown, setShown] = useState(lvBefore);
  useEffect(() => {
    const t = setTimeout(() => {
      const fill = (to, cb) => Animated.timing(anim, { toValue: to, duration: 800, useNativeDriver: false }).start(cb);
      if (lvAfter > lvBefore) {
        fill(1, () => { setShown(lvAfter); anim.setValue(0); fill(frac(after, lvAfter)); });
      } else {
        fill(frac(after, lvAfter));
      }
    }, 450);
    return () => clearTimeout(t);
  }, []);
  const width = anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });
  const need = xpForLevel(lvAfter + 1) - xpForLevel(lvAfter);
  const have = after - xpForLevel(lvAfter);
  const toGo = xpForLevel(lvAfter + 1) - after;
  const nx = nextUnlockAfter(lvAfter);
  const rewards = nx ? [...AVATARS, ...RINGS, ...BADGES.filter(b => b.level)].filter(x => x.level === nx.level) : [];
  const gotNow = lvAfter > lvBefore ? [...AVATARS, ...RINGS, ...BADGES.filter(b => b.level)].filter(x => x.level > lvBefore && x.level <= lvAfter) : [];
  const close = toGo <= Math.max(10, Math.round(need * 0.25));
  return (
    <Card>
      <Text style={styles.eyebrow}>LEVEL PROGRESS</Text>
      {lvAfter > lvBefore && (
        <View style={styles.levelUpBanner}>
          <Text style={styles.levelUpText}>Level up! You reached level {lvAfter}</Text>
          {gotNow.length > 0 && <Text style={styles.levelUpSub}>Unlocked: {gotNow.map(x => `${x.icon} ${x.name}`).join(' · ')}</Text>}
          {gotNow.length > 0 && onCustomize && lvAfter >= PROFILE_FROM && <View style={{ marginTop: 10 }}><Button active onPress={onCustomize}>Customize now →</Button></View>}
        </View>
      )}
      <View style={[styles.row, { marginBottom: 6 }]}>
        <Text style={styles.cardTitle}>Level {shown}</Text>
        <Text style={styles.muted}>Level {shown + 1}</Text>
      </View>
      <View style={styles.levelTrack}><Animated.View style={[styles.levelFill, { width }]} /></View>
      <Text style={[styles.tiny, { marginTop: 6 }]}>{have} / {need} XP · {toGo} XP to level {lvAfter + 1}</Text>
      {close && <Text style={styles.closeText}>🔥 So close! Just {toGo} XP to go.</Text>}
      {nx ? (
        <View style={styles.rewardBox}>
          <Text style={styles.rewardTitle}>{nx.level === lvAfter + 1 ? 'Next level unlocks' : `Next reward · level ${nx.level} (${xpForLevel(nx.level) - after} XP away)`}</Text>
          <Text style={styles.rewardList}>{rewards.map(x => `${x.icon} ${x.name}`).join('   ')}</Text>
        </View>
      ) : (
        <Text style={styles.tiny}>You’ve unlocked every level reward.</Text>
      )}
    </Card>
  );
};

const CourseCard = ({ item, completed, best, speedBest, level, onOpen, onTest, onSpeed, onWords }) => {
  const count = item.lessons.filter((_, i) => completed[`${item.name}-${i}`]).length;
  return (
    <View style={styles.courseCard}>
      <TouchableOpacity onPress={onOpen} activeOpacity={0.8}>
        <View style={styles.courseTop}>
          <Text style={styles.flag}>{item.flag}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.muted}>{item.lang === 'en' ? `${item.region} English` : `${item.region} Arabic`} · {LESSONS_PER_COURSE} lessons{level ? ` · ${level}` : ''}</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </View>
        <ProgressBar value={count / LESSONS_PER_COURSE} />
        <Text style={styles.tiny}>{count}/{LESSONS_PER_COURSE} lessons completed{best !== undefined ? ` · best test ${best}%` : ''}</Text>
      </TouchableOpacity>
      <View style={[styles.testLink, styles.row]}>
        <TouchableOpacity onPress={onTest}><Text style={styles.testLinkText}>End-of-unit test →</Text></TouchableOpacity>
        <TouchableOpacity onPress={onSpeed}><Text style={styles.testLinkText}>Speed round{speedBest ? ` · best ${speedBest}` : ''}</Text></TouchableOpacity>
      </View>
      {!!onWords && (
        <TouchableOpacity onPress={onWords} style={{ marginTop: 10 }}><Text style={styles.testLinkText}>Word bank · {item.wordCount} words →</Text></TouchableOpacity>
      )}
    </View>
  );
};


const SPARKS = [[8, 10, 12], [86, 8, 16], [18, 34, 10], [90, 40, 12], [48, 4, 10], [70, 18, 12], [4, 66, 14], [94, 62, 10], [30, 80, 12], [76, 84, 14]];
const Twinkles = () => {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (reduceMotion()) return undefined;
    const a = Animated.loop(Animated.sequence([Animated.timing(v, { toValue: 1, duration: 900, useNativeDriver: false }), Animated.timing(v, { toValue: 0, duration: 900, useNativeDriver: false })]));
    a.start();
    return () => a.stop();
  }, []);
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}>
      {SPARKS.map(([x, y, sz], i) => (
        <Animated.Text key={i} style={{ position: 'absolute', left: `${x}%`, top: `${y}%`, color: Y, fontSize: sz, opacity: v.interpolate({ inputRange: [0, 1], outputRange: i % 2 ? [0.2, 1] : [1, 0.2] }) }}>✦</Animated.Text>
      ))}
    </View>
  );
};
const Rays = () => {
  const r = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (reduceMotion()) return undefined;
    const a = Animated.loop(Animated.timing(r, { toValue: 1, duration: 26000, easing: Easing.linear, useNativeDriver: false }));
    a.start();
    return () => a.stop();
  }, []);
  return (
    <Animated.View pointerEvents="none" style={{ position: 'absolute', left: '50%', top: '38%', width: 0, height: 0, transform: [{ rotate: r.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }] }}>
      {Array.from({ length: 18 }, (_, i) => (
        <View key={i} style={{ position: 'absolute', width: 0, height: 0, transform: [{ rotate: `${i * 20}deg` }] }}>
          <View style={{ position: 'absolute', left: -1.5, top: 0, width: 3, height: 340, backgroundColor: 'rgba(255,196,0,0.16)' }} />
        </View>
      ))}
    </Animated.View>
  );
};
const popIn = (v, delay = 0) => Animated.sequence([Animated.delay(delay), Animated.spring(v, { toValue: 1, friction: 4, tension: 90, useNativeDriver: false })]);
const CountUp = ({ to, style }) => {
  const [n, setN] = useState(reduceMotion() ? to : 0);
  useEffect(() => {
    if (reduceMotion() || !to) { setN(to); return undefined; }
    let k = 0;
    const t = setInterval(() => { k += 1; setN(k); if (k >= to) clearInterval(t); }, 260);
    return () => clearInterval(t);
  }, [to]);
  return <Text style={style}>{n}</Text>;
};
const CrownAvatar = ({ look, name, crown, score, win }) => (
  <View style={{ alignItems: 'center', width: 96 }}>
    {crown ? <Text style={{ fontSize: 22, marginBottom: -4 }}>👑</Text> : <Text style={{ fontSize: 22, marginBottom: -4, opacity: 0 }}>👑</Text>}
    <Avatar id={look && look.avatar} ring={look && look.ring} size={64} fallback={(name || '?').slice(0, 1)} />
    <Text style={{ color: '#fff', fontWeight: '900', fontSize: 12, marginTop: 4 }} numberOfLines={1}>{name}</Text>
    <CountUp to={score} style={{ color: win ? Y : '#fff', fontWeight: '900', fontSize: 30 }} />
  </View>
);
const CourseComplete = ({ data, step, setStep, onGames, onNatives, onChallenge, onWear, onContinue, onClose }) => {
  const trophy = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;
  useEffect(() => {
    if (step === 0) {
      playSfx('win');
      try { if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate([50, 40, 50, 40, 120]); } catch (e) { /* ignore */ }
      trophy.setValue(reduceMotion() ? 1 : 0); popIn(trophy).start();
    }
  }, [step]);
  const bg = { flex: 1, backgroundColor: BG, overflow: 'hidden' };
  const stat = (v, l) => (<View style={{ flex: 1, backgroundColor: CARD, borderWidth: 1.5, borderColor: '#4A431A', borderRadius: 14, paddingVertical: 9, alignItems: 'center', marginHorizontal: 4 }}><Text style={{ color: Y, fontWeight: '900', fontSize: 18 }}>{v}</Text><Text style={{ color: MUTED, fontSize: 9, fontWeight: '700' }}>{l}</Text></View>);
  const next = (icon, title, sub, label, onPress, main) => (
    <View style={{ backgroundColor: CARD, borderWidth: 1.5, borderColor: main ? Y : '#4A431A', borderRadius: 18, padding: 12, marginBottom: 10, flexDirection: 'row', alignItems: 'center' }}>
      <Text style={{ fontSize: 26, marginRight: 10 }}>{icon}</Text>
      <View style={{ flex: 1 }}>
        <Text style={{ color: '#fff', fontWeight: '800', fontSize: 14 }}>{title}</Text>
        <Text style={{ color: MUTED, fontSize: 11, marginTop: 1 }}>{sub}</Text>
      </View>
      <Button small active={main} onPress={onPress}>{label}</Button>
    </View>
  );
  return (
    <Modal transparent={false} visible animationType="fade" onRequestClose={onClose}>
      <View style={bg}>
        <View pointerEvents="none" style={{ position: 'absolute', left: -60, right: -60, top: 30, height: 460, borderRadius: 400, backgroundColor: 'rgba(255,196,0,0.12)' }} />
        {step === 0 && <Rays />}
        <Twinkles />
        {step === 0 && <Confetti count={60} />}
        {step === 0 && (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
            <Text style={{ color: Y, fontWeight: '900', letterSpacing: 3, fontSize: 12 }}>COURSE COMPLETE</Text>
            <Animated.View style={{ marginTop: 14, width: 170, height: 170, borderRadius: 85, backgroundColor: Y, alignItems: 'center', justifyContent: 'center', borderWidth: 8, borderColor: 'rgba(255,196,0,0.35)', transform: [{ scale: trophy.interpolate({ inputRange: [0, 1], outputRange: [0.2, 1] }) }], opacity: trophy.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0, 1, 1] }) }}>
              <Text style={{ fontSize: 84 }}>🏆</Text>
            </Animated.View>
            <Text style={{ color: '#fff', fontSize: 26, fontWeight: '900', marginTop: 22, textAlign: 'center' }}>{`You finished ${data.course}!`}</Text>
            <Text style={{ color: MUTED, fontSize: 14, marginTop: 6, textAlign: 'center' }}>{`All ${data.lessons} lessons done. That’s a real achievement.`}</Text>
            <View style={{ flexDirection: 'row', marginTop: 20, width: '100%', maxWidth: 360 }}>
              {stat(data.lessons, 'LESSONS')}
              {stat(data.xp, 'TOTAL XP')}
              {stat(data.best !== undefined ? `${data.best}%` : '–', 'BEST TEST')}
            </View>
            <View style={{ flexDirection: 'row', marginTop: 14, width: '100%', maxWidth: 360 }}>
              {[['+100 XP', 'BONUS'], ['🎖️', 'GRADUATE BADGE'], ['📜', 'SCROLL AVATAR']].map(([a, b]) => (
                <View key={b} style={{ flex: 1, backgroundColor: '#3A3210', borderWidth: 1.5, borderColor: Y, borderRadius: 14, paddingVertical: 9, alignItems: 'center', marginHorizontal: 4 }}>
                  <Text style={{ color: Y, fontWeight: '900', fontSize: a.length > 3 ? 16 : 22 }}>{a}</Text>
                  <Text style={{ color: '#fff', fontSize: 8, fontWeight: '800', marginTop: 2 }}>{b}</Text>
                </View>
              ))}
            </View>
            <Text style={{ color: Y, fontSize: 10, fontWeight: '800', letterSpacing: 1, marginTop: 6 }}>NEW REWARDS</Text>
            <View style={{ marginTop: 12, width: '100%', maxWidth: 360, borderWidth: 2, borderColor: Y, borderRadius: 18, padding: 12, alignItems: 'center', backgroundColor: '#2E2A12' }}>
              <Text style={{ color: MUTED, fontSize: 10, fontWeight: '800', letterSpacing: 2 }}>CERTIFICATE OF COMPLETION</Text>
              <Text style={{ color: '#fff', fontSize: 20, fontWeight: '900', marginTop: 6 }}>{data.name || 'You'}</Text>
              <Text style={{ color: Y, fontWeight: '800', marginTop: 2 }}>{`${data.flag} ${data.course}`}</Text>
              <Text style={{ color: MUTED, fontSize: 11, marginTop: 4 }}>{data.date}</Text>
            </View>
          </View>
        )}
        {step === 1 && (
          <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 60, paddingBottom: 110 }}>
            <Text style={{ color: Y, fontWeight: '900', letterSpacing: 2, fontSize: 12, textAlign: 'center' }}>WHAT NEXT?</Text>
            <Text style={{ color: '#fff', fontSize: 24, fontWeight: '900', textAlign: 'center', marginTop: 6 }}>Now use what you’ve learnt</Text>
            <Text style={{ color: MUTED, fontSize: 13, textAlign: 'center', marginTop: 6, marginBottom: 18 }}>You learn fastest by using the phrases. Games keep them fresh, and real conversations make them stick.</Text>
            {next('🎖️', 'Wear your new rewards', 'Put your Graduate badge and Scroll avatar on your profile.', 'Wear', onWear, false)}
            {next('⚡', 'Play the games', 'Speed rounds and matching keep your words sharp.', 'Play', onGames, true)}
            {next('💬', 'Talk with native speakers', 'Ask a native speaker for a language exchange. Don’t worry about mistakes, people love helping.', 'Find', onNatives, false)}
            {next('⚔️', 'Challenge a friend', 'Test each other in a friendly quiz battle.', 'Challenge', onChallenge, false)}
          </ScrollView>
        )}
        <View style={{ position: 'absolute', left: 20, right: 20, bottom: 28 }}>
          {step === 0 && <Button active onPress={onContinue}>Keep going →</Button>}
          {step === 1 && (
            <TouchableOpacity onPress={onClose}><Text style={{ color: MUTED, fontWeight: '700', textAlign: 'center', padding: 8 }}>Maybe later</Text></TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
};
const UnlockCelebration = ({ data, step, setStep, look, onWear, onMore, onClose }) => {
  const slam = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;
  const pop = useRef([0, 1, 2].map(() => new Animated.Value(reduceMotion() ? 1 : 0))).current;
  const stamp = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;
  const { level, fresh, nx } = data;
  const hasItems = fresh.length > 0;
  useEffect(() => {
    if (step === 0) {
      playSfx('win');
      try { if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate([40, 50, 40]); } catch (e) { /* ignore */ }
      slam.setValue(reduceMotion() ? 1 : 0); popIn(slam).start();
    } else if (step === 1) {
      playSfx('win');
      try { if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate([25, 30, 25, 30, 60]); } catch (e) { /* ignore */ }
      stamp.setValue(reduceMotion() ? 1 : 0); popIn(stamp, 80).start();
      pop.forEach((p, i) => { p.setValue(reduceMotion() ? 1 : 0); popIn(p, 250 + i * 200).start(); });
    }
  }, [step]);
  const kindOf = x => (AVATARS.includes(x) ? 'Avatar' : RINGS.includes(x) ? 'Ring colour' : 'Badge');
  const need = nx ? [...AVATARS, ...RINGS, ...BADGES.filter(b => b.level)].filter(x => x.level === nx.level) : [];
  const prog = nx ? Math.max(0, Math.min(1, (xpForLevel(level + 0) >= 0 ? (data.xp - xpForLevel(level)) / Math.max(1, xpForLevel(nx.level) - xpForLevel(level)) : 0))) : 1;
  const bg = { flex: 1, backgroundColor: BG, overflow: 'hidden' };
  const lastStep = hasItems ? 2 : 0;
  return (
    <Modal transparent={false} visible animationType="fade" onRequestClose={onClose}>
      <View style={bg}>
        <View pointerEvents="none" style={{ position: 'absolute', left: -60, right: -60, top: 40, height: 420, borderRadius: 400, backgroundColor: 'rgba(255,196,0,0.10)' }} />
        {step < 2 && <Rays />}
        <Twinkles />
        {step === 1 && <Confetti count={40} />}
        {step === 0 && (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
            <Text style={{ color: MUTED, fontWeight: '800', letterSpacing: 3, fontSize: 13 }}>LEVEL UP</Text>
            <Animated.View style={{ marginTop: 14, width: 170, height: 170, borderRadius: 85, backgroundColor: Y, alignItems: 'center', justifyContent: 'center', borderWidth: 8, borderColor: 'rgba(255,196,0,0.35)', transform: [{ scale: slam.interpolate({ inputRange: [0, 1], outputRange: [0.2, 1] }) }], opacity: slam.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0, 1, 1] }) }}>
              <Text style={{ color: BG, fontSize: 84, fontWeight: '900' }}>{level}</Text>
            </Animated.View>
            <Text style={{ color: '#fff', fontSize: 24, fontWeight: '900', marginTop: 22 }}>{`You reached level ${level}`}</Text>
            <Text style={{ color: MUTED, fontSize: 13, marginTop: 6, textAlign: 'center' }}>{hasItems ? 'A reward is waiting for you' : data.tease}</Text>
          </View>
        )}
        {step === 1 && (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
            <Animated.View style={{ backgroundColor: Y, borderRadius: 8, paddingVertical: 5, paddingHorizontal: 14, transform: [{ rotate: '-3deg' }, { scale: stamp.interpolate({ inputRange: [0, 1], outputRange: [2.2, 1] }) }], opacity: stamp }}>
              <Text style={{ color: BG, fontWeight: '900', letterSpacing: 2, fontSize: 12 }}>NEW UNLOCK</Text>
            </Animated.View>
            <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 28 }}>
              {fresh.slice(0, 3).map((x, i) => (
                <Animated.View key={x.id} style={{ marginHorizontal: 8, alignItems: 'center', transform: [{ scale: pop[i].interpolate({ inputRange: [0, 1], outputRange: [0.2, 1] }) }], opacity: pop[i] }}>
                  <View style={{ width: fresh.length > 1 ? 92 : 130, height: fresh.length > 1 ? 92 : 130, borderRadius: 70, borderWidth: 5, borderColor: x.color || Y, backgroundColor: CARD, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontSize: fresh.length > 1 ? 40 : 60, color: x.color || undefined }}>{AVATARS.includes(x) || BADGES.includes(x) ? x.icon : '●'}</Text>
                  </View>
                  <Text style={{ color: '#fff', fontWeight: '900', fontSize: 15, marginTop: 10 }}>{x.name}</Text>
                  <Text style={{ color: MUTED, fontSize: 11 }}>{kindOf(x)}</Text>
                </Animated.View>
              ))}
            </View>
            <View style={{ marginTop: 26, width: '100%', maxWidth: 360, backgroundColor: CARD, borderWidth: 2, borderColor: '#4A431A', borderRadius: 18, padding: 12, flexDirection: 'row', alignItems: 'center' }}>
              <Avatar id={look.avatar} ring={look.ring} size={40} flat />
              <View style={{ marginLeft: 10 }}>
                <Text style={{ color: '#fff', fontWeight: '800' }}>{data.name || 'You'}</Text>
                <Text style={{ color: MUTED, fontSize: 11 }}>How others will see you</Text>
              </View>
            </View>
          </View>
        )}
        {step === 2 && (
          <View style={{ flex: 1, alignItems: 'center', padding: 24, paddingTop: 70 }}>
            <Text style={{ color: Y, fontWeight: '800', letterSpacing: 2, fontSize: 12 }}>LOOKING GOOD</Text>
            <View style={{ marginTop: 16 }}><Avatar id={look.avatar} ring={look.ring} size={96} /></View>
            <Text style={{ color: '#fff', fontWeight: '900', fontSize: 20 }}>{deco(data.name || 'You', look)}</Text>
            {!!nx && (
              <View style={{ marginTop: 22, width: '100%', maxWidth: 360, backgroundColor: CARD, borderWidth: 2, borderColor: '#4A431A', borderRadius: 18, padding: 14 }}>
                <Text style={{ color: Y, fontWeight: '800', fontSize: 12, letterSpacing: 1 }}>{`NEXT REWARD · LEVEL ${nx.level}`}</Text>
                <View style={{ flexDirection: 'row', marginTop: 10 }}>
                  {need.slice(0, 4).map(x => (
                    <View key={x.id} style={{ width: 48, height: 48, borderRadius: 14, borderWidth: 2, borderColor: '#4A431A', backgroundColor: BG, alignItems: 'center', justifyContent: 'center', marginRight: 8, opacity: 0.7 }}><Text style={{ fontSize: 22 }}>🔒</Text></View>
                  ))}
                </View>
                <View style={{ height: 8, borderRadius: 5, backgroundColor: BG, borderWidth: 1, borderColor: '#4A431A', marginTop: 12, overflow: 'hidden' }}><View style={{ width: `${Math.round(prog * 100)}%`, height: '100%', backgroundColor: Y }} /></View>
                <Text style={{ color: MUTED, fontSize: 11, marginTop: 6 }}>{`${Math.max(0, xpForLevel(nx.level) - data.xp)} XP to go`}</Text>
              </View>
            )}
          </View>
        )}
        <View style={{ position: 'absolute', left: 20, right: 20, bottom: 28 }}>
          {step === 0 && <Button active onPress={() => (hasItems ? setStep(1) : onClose())}>{hasItems ? 'See your reward →' : 'Keep going'}</Button>}
          {step === 1 && (<>
            <Button active onPress={() => { onWear(); setStep(2); }}>Wear it now →</Button>
            <TouchableOpacity onPress={() => setStep(2)}><Text style={{ color: MUTED, fontWeight: '700', textAlign: 'center', marginTop: 14 }}>Maybe later</Text></TouchableOpacity>
          </>)}
          {step === 2 && (<>
            <Button active onPress={onMore}>Customize more</Button>
            <TouchableOpacity onPress={onClose}><Text style={{ color: MUTED, fontWeight: '700', textAlign: 'center', marginTop: 14 }}>Back to learning</Text></TouchableOpacity>
          </>)}
        </View>
      </View>
    </Modal>
  );
};

const QOTD_AR = [
  'What’s a word or phrase you grew up hearing at home?', 'Which dialect did you hear first, and where?', 'What’s a phrase you wish you had learned sooner?',
  'How do you greet family and friends in your dialect?', 'What’s a saying your family uses, and what does it mean?', 'Which food word do you love saying in your dialect?',
  'What’s a funny mix-up you had while learning or speaking?', 'What’s one word that sounds different in another dialect you know?', 'How do you say “thank you” and “you’re welcome” where you’re from?',
  'What tip helps you remember Arabic letters or sounds?', 'What do you say when you’re happy, tired or surprised?', 'What would you like a native speaker to explain this week?',
  'How does your family say goodbye?', 'What’s the hardest sound in Arabic for you, and what helped?'
];
const QOTD_EN = [
  'What English word or phrase did you learn this week?', 'What English phrase do you use most at work or school?', 'What is hard about English pronunciation for you?',
  'What helped you remember a tricky English word?', 'What is your favourite English expression, and why?', 'What would you like a native English speaker to explain?',
  'Which English words sound the same to you but mean different things?'
];
const questionOfTheDay = en => { const p = en ? QOTD_EN : QOTD_AR; return p[Math.floor(Date.now() / 86400000) % p.length]; };

const boardResets = ms => {
  const sec = Math.max(0, Math.floor((ms - Date.now()) / 1000));
  const d = Math.floor(sec / 86400); const h = Math.floor((sec % 86400) / 3600);
  return d > 0 ? `${d}d ${h}h` : `${Math.max(1, h)}h`;
};
const WeeklyBoard = ({ data, rows = 3, onPlay }) => {
  if (!data || !Array.isArray(data.top)) return null;
  const list = data.top.slice(0, rows);
  const mineShown = list.some(r => r.me);
  return (
    <Card style={styles.todayCard}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={styles.eyebrow}>WEEKLY SPEED ROUND</Text>
        <Text style={styles.tiny}>{`Resets in ${boardResets(data.resets_at)}`}</Text>
      </View>
      {list.length === 0 ? (
        <>
          <Text style={styles.body}>Be the first on the board this week.</Text>
          {!!onPlay && <View style={[styles.rowWrap, { marginTop: 8 }]}><Button small active onPress={onPlay}>Play a speed round</Button></View>}
        </>
      ) : list.map(r => (
        <View key={r.user_id} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 6, borderTopWidth: r.rank === 1 ? 0 : 1, borderTopColor: '#4A431A' }}>
          <Text style={{ width: 26, color: r.rank === 1 ? Y : MUTED, fontWeight: '900', fontSize: 14 }}>{r.rank}</Text>
          <Avatar id={r.avatar} ring={r.ring} size={30} flat />
          <Text style={{ flex: 1, marginLeft: 10, color: r.me ? Y : '#fff', fontWeight: '800', fontSize: 14 }} numberOfLines={1}>{r.me ? 'You' : deco(r.name, { badge: r.badge })}</Text>
          <Text style={{ color: r.me ? Y : '#fff', fontWeight: '900', fontSize: 14 }}>{`${r.best} pts`}</Text>
        </View>
      ))}
      {!!data.mine && !mineShown && (
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 6, borderTopWidth: 1, borderTopColor: '#4A431A' }}>
          <Text style={{ width: 26, color: Y, fontWeight: '900', fontSize: 14 }}>{data.mine.rank}</Text>
          <Text style={{ flex: 1, marginLeft: 40, color: Y, fontWeight: '800', fontSize: 14 }}>You</Text>
          <Text style={{ color: Y, fontWeight: '900', fontSize: 14 }}>{`${data.mine.best} pts`}</Text>
        </View>
      )}
      {!!data.last_winner && <Text style={[styles.tiny, { marginTop: 6 }]}>{`Last week’s champion: ${data.last_winner.me ? 'You' : data.last_winner.name} · ${data.last_winner.best} pts`}</Text>}
      {!!data.hidden && <Text style={[styles.tiny, { marginTop: 4 }]}>You’re hidden from the board. Change this in Settings.</Text>}
    </Card>
  );
};

const Dialog = ({ dialog, onClose }) => (
  <Modal transparent visible={!!dialog} animationType="fade" onRequestClose={onClose}>
    <View style={styles.modalBackdrop}>
      <View style={styles.modalBox}>
        <Text style={styles.modalTitle}>{dialog?.title}</Text>
        {!!dialog?.message && <Text style={styles.body}>{dialog.message}</Text>}
        <View style={styles.modalActions}>
          {(dialog?.buttons || [{ text: 'OK' }]).map((b, i) => (
            <Button
              key={i}
              small
              active={b.primary}
              onPress={() => { onClose(); if (b.onPress) b.onPress(); }}
            >
              {b.text}
            </Button>
          ))}
        </View>
      </View>
    </View>
  </Modal>
);

/* ───────────── Habit widgets ───────────── */
// The streak number pops whenever it changes.
const Pop = ({ value, style }) => {
  const scale = useRef(new Animated.Value(1)).current;
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    Animated.sequence([
      Animated.timing(scale, { toValue: 1.4, duration: 180, useNativeDriver: false }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: false })
    ]).start();
  }, [value]);
  return <Animated.Text style={[style, { transform: [{ scale }] }]}>{value}</Animated.Text>;
};

// Goal bar that fills smoothly.
const GoalBar = ({ value }) => {
  const anim = useRef(new Animated.Value(value)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: value, duration: 600, useNativeDriver: false }).start();
  }, [value]);
  return (
    <View style={styles.progressTrack}>
      <Animated.View style={[styles.progressFill, { width: anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }]} />
    </View>
  );
};

// Daily-goal ring (web uses an SVG circle; elsewhere a simple round badge)
const GoalRing = ({ value, big, small, size = 78 }) => {
  const r = size / 2 - 7;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {isWeb && (
        <svg width={size} height={size} style={{ position: 'absolute', left: 0, top: 0 }}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#4A431A" strokeWidth="7" />
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#FFC400" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${c * v} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
        </svg>
      )}
      <Text style={{ color: '#fff', fontSize: 18, fontWeight: '900' }}>{big}</Text>
      <Text style={{ color: MUTED, fontSize: 9 }}>{small}</Text>
    </View>
  );
};
/* ── Pictures for the moderator Stats tab ── */
const ST_DIM = '#8A7A3A';
const StatSpark = ({ vals, w = 62, h = 24 }) => {
  const v = (vals || []).map(x => +x || 0);
  if (!isWeb || v.length < 2) return <View style={{ height: h }} />;
  const m = Math.max(1, ...v);
  const pts = v.map((x, i) => `${(i * w / (v.length - 1)).toFixed(1)},${(h - 2 - (x / m) * (h - 6)).toFixed(1)}`).join(' ');
  return <svg width={w} height={h}><polyline points={pts} fill="none" stroke="#FFC400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
};
const StatKpi = ({ value, label, vals }) => (
  <View style={{ flex: 1, minWidth: 0, backgroundColor: CARD, borderWidth: 2, borderColor: '#4A431A', borderRadius: 16, padding: 9, marginHorizontal: 4 }}>
    <Text style={{ color: '#fff', fontSize: 21, fontWeight: '900' }}>{value}</Text>
    <Text style={{ color: MUTED, fontSize: 10, marginTop: 2, marginBottom: 4, minHeight: 26 }}>{label}</Text>
    {vals ? <StatSpark vals={vals} /> : null}
  </View>
);
// One horizontal bar with a label and a number; used for the funnel, sources and features
const StatHBar = ({ label, shown, frac, color = Y, sub, tag }) => (
  <View style={{ marginTop: 8 }}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, flexWrap: 'wrap' }}>
        <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700' }}>{label}</Text>
        {tag ? <View style={{ backgroundColor: BAD, borderRadius: 999, paddingHorizontal: 7, paddingVertical: 1, marginLeft: 6 }}><Text style={{ color: '#1C1A0E', fontSize: 9, fontWeight: '900' }}>{tag}</Text></View> : null}
      </View>
      <Text style={{ color: '#fff', fontSize: 12, fontWeight: '900' }}>{shown}</Text>
    </View>
    <View style={{ height: 12, backgroundColor: BG, borderRadius: 6, marginTop: 3 }}>
      <View style={{ height: 12, borderRadius: 6, backgroundColor: color, width: `${Math.max(2, Math.min(100, Math.round(frac * 100)))}%` }} />
    </View>
    {sub ? <Text style={{ color: MUTED, fontSize: 10, marginTop: 2 }}>{sub}</Text> : null}
  </View>
);
const StatBadge = ({ text }) => (
  <View style={{ borderWidth: 1.5, borderColor: Y, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 }}><Text style={{ color: Y, fontSize: 9, fontWeight: '800' }}>{text}</Text></View>
);
// One tile on the Home "Play" grid
const PlayTile = ({ icon, title, sub, hot, onPress }) => (
  <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={{ flex: 1, backgroundColor: CARD, borderRadius: 18, borderWidth: 2, borderColor: hot ? Y : '#4A431A', padding: 12, marginBottom: 10 }}>
    <Text style={{ fontSize: 22 }}>{icon}</Text>
    <Text style={{ color: '#fff', fontSize: 14, fontWeight: '800', marginTop: 6 }}>{title}</Text>
    <Text style={{ color: hot ? Y : MUTED, fontSize: 11, marginTop: 2 }}>{sub}</Text>
  </TouchableOpacity>
);
const HomeChip = ({ children }) => (
  <View style={{ backgroundColor: CARD, borderWidth: 1.5, borderColor: '#4A431A', borderRadius: 999, paddingVertical: 5, paddingHorizontal: 10, marginLeft: 6 }}>
    <Text style={{ color: '#fff', fontSize: 12, fontWeight: '800' }}>{children}</Text>
  </View>
);

const WeekStrip = ({ habit, today }) => {
  const days = [-6, -5, -4, -3, -2, -1, 0].map(n => addDays(today, n));
  return (
    <View style={styles.weekRow}>
      {days.map(k => {
        const active = (habit.activity[k] || 0) > 0;
        const frozen = !active && habit.frozen.includes(k);
        return (
          <View key={k} style={styles.weekCol}>
            <Text style={styles.weekLetter}>{WEEKDAY_LETTERS[weekdayOf(k)]}</Text>
            <View style={[styles.dayDot, active && styles.dayDotOn, frozen && styles.dayDotFrozen, k === today && !active && styles.dayDotToday]}>
              <Text style={[styles.dayDotText, active && { color: BG }]}>{active ? '✓' : frozen ? '❄' : ''}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
};

/* ───────────── First-visit guided intro: a few short animated beats, then "Let's go" ───────────── */
const reduceMotion = () => isWeb && !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const Bounce = ({ children, style }) => {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (reduceMotion()) return undefined;
    const a = Animated.loop(Animated.sequence([
      Animated.timing(v, { toValue: 1, duration: 450, useNativeDriver: false }),
      Animated.timing(v, { toValue: 0, duration: 450, useNativeDriver: false }),
      Animated.delay(900)
    ]));
    a.start();
    return () => a.stop();
  }, []);
  return <Animated.View style={[{ transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -6] }) }] }, style]}>{children}</Animated.View>;
};
// Fades and slides each onboarding step in
const OnbIn = ({ children }) => {
  const v = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;
  useEffect(() => { Animated.timing(v, { toValue: 1, duration: 320, useNativeDriver: false }).start(); }, []);
  return <Animated.View style={{ opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) }] }}>{children}</Animated.View>;
};
// Each part of a screen rises into place one after the other
const OnbRise = ({ children, delay = 0, style }) => {
  const v = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;
  useEffect(() => { Animated.timing(v, { toValue: 1, duration: 420, delay, useNativeDriver: false }).start(); }, []);
  return <Animated.View style={[style, { opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [22, 0] }) }] }]}>{children}</Animated.View>;
};
// A greeting that changes dialect every couple of seconds
const GREETINGS = [['أهلاً', 'Ahlan'], ['مرحبا', 'Marhaba'], ['هلا', 'Hala'], ['سلام', 'Salam']];
const GreetingCycle = () => {
  const [k, setK] = useState(0);
  const v = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;
  useEffect(() => {
    if (reduceMotion()) return;
    Animated.timing(v, { toValue: 1, duration: 350, useNativeDriver: false }).start();
    const t = setInterval(() => {
      Animated.timing(v, { toValue: 0, duration: 250, useNativeDriver: false }).start(() => { setK(n => (n + 1) % GREETINGS.length); Animated.timing(v, { toValue: 1, duration: 350, useNativeDriver: false }).start(); });
    }, 2300);
    return () => clearInterval(t);
  }, []);
  const g = GREETINGS[k];
  return (
    <Animated.View style={{ alignItems: 'center', marginBottom: 14, opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }, { scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.94, 1] }) }] }}>
      <Text style={{ color: Y, fontSize: 44, fontWeight: '900', lineHeight: 58 }}>{g[0]}</Text>
      <Text style={{ color: MUTED, fontSize: 14, fontWeight: '800', letterSpacing: 4 }}>{g[1].toUpperCase()}</Text>
    </Animated.View>
  );
};
// Pops in when it first appears (used for the live "Ahlan, name!" line)
const PopIn = ({ children }) => {
  const v = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;
  useEffect(() => { Animated.spring(v, { toValue: 1, friction: 5, useNativeDriver: false }).start(); }, []);
  return <Animated.View style={{ opacity: v.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0, 1, 1] }), transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] }) }] }}>{children}</Animated.View>;
};
// A gentle breathing pulse for the main button when it is ready
const Breathe = ({ children, active }) => {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!active || reduceMotion()) { v.setValue(0); return; }
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(v, { toValue: 1, duration: 900, useNativeDriver: false }),
      Animated.timing(v, { toValue: 0, duration: 900, useNativeDriver: false })
    ]));
    loop.start();
    return () => loop.stop();
  }, [active]);
  return <Animated.View style={{ transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [1, 1.025] }) }] }}>{children}</Animated.View>;
};
// Arabic letters that drift slowly behind the opening screen
// A choice card that pops when picked
const OnbChoice = ({ selected, onPress, children, right }) => {
  const sc = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!selected || reduceMotion()) return;
    Animated.sequence([
      Animated.timing(sc, { toValue: 1.035, duration: 110, useNativeDriver: false }),
      Animated.spring(sc, { toValue: 1, friction: 4, useNativeDriver: false })
    ]).start();
  }, [selected]);
  return (
    <Animated.View style={{ transform: [{ scale: sc }] }}>
      <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={[styles.onbChoice, selected && styles.onbChoiceOn]}>
        <View style={{ flex: 1 }}>{children}</View>
        {right}
        <Text style={[styles.onbTick, { opacity: selected ? 1 : 0 }]}>✓</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};
// Final step: the course "builds itself" tick by tick, then the start button appears
const OnbSetup = ({ items, buttonText, onStart, onBack }) => {
  const rm = reduceMotion();
  const [shown, setShown] = useState(rm ? items.length : 0);
  useEffect(() => {
    if (shown >= items.length) return undefined;
    const t = setTimeout(() => setShown(n => n + 1), 650);
    return () => clearTimeout(t);
  }, [shown]);
  return (
    <View style={styles.onbYellow}>
      <ScrollView contentContainerStyle={[styles.onbContent, { justifyContent: 'center', flexGrow: 1 }]}>
        <TouchableOpacity onPress={onBack} style={{ alignSelf: 'flex-start', marginBottom: 20 }}><Text style={[styles.back, { color: BG, fontWeight: '800' }]}>‹ Back</Text></TouchableOpacity>
        <Text style={[styles.heroTitle, { textAlign: 'center', marginBottom: 22 }]}>Setting up your course…</Text>
        {items.map((it, i) => (
          <OnbRow key={i} on={i < shown}>{it}</OnbRow>
        ))}
        <View style={{ height: 24 }} />
        {shown >= items.length && <Bounce><Button active onPress={onStart}>{buttonText}</Button></Bounce>}
      </ScrollView>
    </View>
  );
};
const OnbRow = ({ on, children }) => {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => { if (on) Animated.timing(v, { toValue: 1, duration: reduceMotion() ? 0 : 300, useNativeDriver: false }).start(); }, [on]);
  return (
    <Animated.View style={{ opacity: v, transform: [{ translateX: v.interpolate({ inputRange: [0, 1], outputRange: [-14, 0] }) }], flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
      <Text style={{ fontSize: 20, color: BG, fontWeight: '900', marginRight: 10 }}>✓</Text>
      <Text style={{ fontSize: 17, color: BG, fontWeight: '800', flex: 1 }}>{children}</Text>
    </Animated.View>
  );
};


// Pops a child in (scale + slide) after a delay
const OnbPop = ({ delay = 0, children, style }) => {
  const v = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;
  useEffect(() => {
    if (reduceMotion()) return undefined;
    const a = Animated.sequence([Animated.delay(delay), Animated.spring(v, { toValue: 1, friction: 6, tension: 90, useNativeDriver: false })]);
    a.start();
    return () => a.stop();
  }, []);
  return <Animated.View style={[{ opacity: v.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0, 1, 1] }), transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] }) }, { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) }] }, style]}>{children}</Animated.View>;
};
// First time someone opens Community or Exchange: a short animated sheet showing what it is for
const TabIntro = ({ kind, phrase, meaning, onClose }) => {
  const sheet = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;
  useEffect(() => { Animated.spring(sheet, { toValue: 1, friction: 8, tension: 70, useNativeDriver: false }).start(); }, []);
  const bubble = { borderRadius: 16, padding: 12, marginBottom: 10, maxWidth: '88%' };
  const community = (
    <View>
      <Text style={styles.onbTitle}>Community</Text>
      <OnbPop delay={250} style={[bubble, { alignSelf: 'flex-end', backgroundColor: Y }]}>
        <Text style={{ color: BG, fontWeight: '800' }}>{`How do you say “${meaning}” like a local?`}</Text>
      </OnbPop>
      <OnbPop delay={1000} style={[bubble, { alignSelf: 'flex-start', backgroundColor: '#222' }]}>
        <Text style={styles.tiny}>NATIVE SPEAKER</Text>
        <Text style={{ color: '#fff', fontWeight: '800' }}>{phrase}</Text>
      </OnbPop>
      <OnbPop delay={1700} style={{ flexDirection: 'row', marginBottom: 10 }}>
        <Text style={{ color: '#fff', fontWeight: '800', marginRight: 16 }}>❤️ 3</Text>
        <Text style={{ color: '#fff', fontWeight: '800' }}>Quiz battles</Text>
      </OnbPop>
      <Text style={styles.tiny}>Post, ask natives, challenge friends. Example shown.</Text>
    </View>
  );
  const exchange = (
    <View>
      <Text style={styles.onbTitle}>Exchange</Text>
      {[['', 'Find speakers of your dialect', 250], ['', 'Send a message to start a chat', 950], ['', 'Practise together, both earn XP', 1650]].map(([e, t, d], k) => (
        <OnbPop key={t} delay={d} style={[styles.onbChoice, { marginBottom: 10 }]}>
          <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: Y, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}><Text style={{ fontSize: 16, color: BG, fontWeight: '900' }}>{k + 1}</Text></View>
          <Text style={[styles.onbChoiceTitle, { flex: 1 }]}>{t}</Text>
        </OnbPop>
      ))}
    </View>
  );
  return (
    <View style={styles.tabIntroBack}>
      <Animated.View style={[styles.tabIntroSheet, { opacity: sheet, transform: [{ translateY: sheet.interpolate({ inputRange: [0, 1], outputRange: [60, 0] }) }] }]}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}>
          {kind === 'Community' ? community : exchange}
          <View style={{ height: 8 }} />
          <Button active onPress={onClose}>Got it</Button>
        </ScrollView>
      </Animated.View>
    </View>
  );
};


// A bar that grows to its width after a delay (used in the battles explainer)
const OnbBar = ({ pct, delay, color, label, value }) => {
  const v = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;
  useEffect(() => {
    if (reduceMotion()) return undefined;
    const a = Animated.sequence([Animated.delay(delay), Animated.timing(v, { toValue: 1, duration: 700, useNativeDriver: false })]);
    a.start();
    return () => a.stop();
  }, []);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
      <Text style={{ width: 52, color: WHITE, fontWeight: '800', fontSize: 13 }}>{label}</Text>
      <View style={{ flex: 1, height: 16, backgroundColor: '#222', borderRadius: 8, overflow: 'hidden' }}>
        <Animated.View style={{ height: 16, borderRadius: 8, backgroundColor: color, width: v.interpolate({ inputRange: [0, 1], outputRange: ['0%', `${pct}%`] }) }} />
      </View>
      <Text style={{ width: 24, textAlign: 'right', color: WHITE, fontWeight: '800', fontSize: 13 }}>{value}</Text>
    </View>
  );
};
// "How quiz battles work": five short steps pop in, then a mini leaderboard fills up
const BattleHow = ({ onClose }) => {
  const sheet = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;
  useEffect(() => { Animated.spring(sheet, { toValue: 1, friction: 8, tension: 70, useNativeDriver: false }).start(); }, []);
  const steps = [
    ['', 'Pick an opponent, or start a group of 3 to 10'],
    ['', 'Everyone gets the same 5 questions'],
    ['', 'You have 24 hours. No answers shown until the end'],
    ['', 'Highest score wins. A tie? The faster player wins'],
    ['', '+5 XP for playing, +10 for a 1 v 1 win, +15 for winning a group']
  ];
  return (
    <View style={styles.tabIntroBack}>
      <Animated.View style={[styles.tabIntroSheet, { opacity: sheet, transform: [{ translateY: sheet.interpolate({ inputRange: [0, 1], outputRange: [60, 0] }) }] }]}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}>
          <Text style={styles.onbTitle}>How quiz battles work</Text>
          {steps.map(([e, t], k) => (
            <OnbPop key={t} delay={200 + k * 420} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
              <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: Y, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}><Text style={{ fontSize: 16, color: BG, fontWeight: '900' }}>{k + 1}</Text></View>
              <Text style={[styles.body, { flex: 1, marginBottom: 0 }]}>{t}</Text>
            </OnbPop>
          ))}
          <View style={{ marginTop: 6, marginBottom: 12 }}>
            <Text style={[styles.tiny, { marginBottom: 6 }]}>EXAMPLE LEADERBOARD</Text>
            <OnbBar label="You" pct={100} value="5" color={Y} delay={2400} />
            <OnbBar label="Sara" pct={80} value="4" color="#8a8a8a" delay={2700} />
            <OnbBar label="Omar" pct={60} value="3" color="#6b4a2b" delay={3000} />
          </View>
          <Button active onPress={onClose}>Let’s play</Button>
        </ScrollView>
      </Animated.View>
    </View>
  );
};


/* ───────────── Quiz battle game screen: full-screen, coloured, with a countdown, timer, sounds and rewards ───────────── */
const TILE_LETTERS = ['A', 'B', 'C', 'D'];
const QUESTION_SECS = 15;
const CONFETTI_COLORS = ['#FFC400', '#FFFFFF', '#FFF3A0', '#FFB800', '#BDB48A'];

// A burst of falling confetti that covers the screen
const Confetti = ({ count = 34, colors = CONFETTI_COLORS }) => {
  const parts = useRef(Array.from({ length: count }, (_, k) => ({
    x: Math.random(), drift: (Math.random() - 0.5) * 120, size: 8 + Math.random() * 8, delay: Math.random() * 350,
    dur: 1300 + Math.random() * 1200, color: colors[k % colors.length], spin: (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 360),
    v: new Animated.Value(reduceMotion() ? 1 : 0)
  }))).current;
  useEffect(() => {
    if (reduceMotion()) return undefined;
    const anims = parts.map(p => Animated.sequence([Animated.delay(p.delay), Animated.timing(p.v, { toValue: 1, duration: p.dur, useNativeDriver: false })]));
    anims.forEach(a => a.start());
    return () => anims.forEach(a => a.stop());
  }, []);
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, overflow: 'hidden' }}>
      {parts.map((p, k) => (
        <Animated.View key={k} style={{
          position: 'absolute', left: `${p.x * 100}%`, top: -20, width: p.size, height: p.size * 0.6, backgroundColor: p.color, borderRadius: 2,
          opacity: p.v.interpolate({ inputRange: [0, 0.05, 0.85, 1], outputRange: [0, 1, 1, 0] }),
          transform: [
            { translateY: p.v.interpolate({ inputRange: [0, 1], outputRange: [0, 900] }) },
            { translateX: p.v.interpolate({ inputRange: [0, 1], outputRange: [0, p.drift] }) },
            { rotate: p.v.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${p.spin}deg`] }) }
          ]
        }} />
      ))}
    </View>
  );
};

// Text that pops in big, floats up and fades (rewards like "+1")
const FloatUp = ({ children, color = '#fff', size = 34 }) => {
  const v = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;
  useEffect(() => { Animated.timing(v, { toValue: 1, duration: 1100, useNativeDriver: false }).start(); }, []);
  return (
    <Animated.Text style={{ position: 'absolute', alignSelf: 'center', top: 6, fontSize: size, fontWeight: '900', color,
      opacity: v.interpolate({ inputRange: [0, 0.15, 0.7, 1], outputRange: [0, 1, 1, 0] }),
      transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [10, -50] }) }, { scale: v.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0.5, 1.3, 1] }) }] }}>{children}</Animated.Text>
  );
};

// One answer tile: coloured, with a shape, pops on reveal (green pulse when right, red shake when wrong)
const AnswerTile = ({ idx, text, status, onPress, disabled, course }) => {
  const rom = READ_HELP && AR_RE.test(text) ? romanFor(course, text) : '';
  const sc = useRef(new Animated.Value(1)).current;
  const sh = useRef(new Animated.Value(0)).current;
  const enter = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;
  useEffect(() => { Animated.sequence([Animated.delay(idx * 90), Animated.spring(enter, { toValue: 1, friction: 7, useNativeDriver: false })]).start(); }, []);
  useEffect(() => {
    if (reduceMotion()) return;
    if (status === 'right') Animated.sequence([Animated.timing(sc, { toValue: 1.06, duration: 140, useNativeDriver: false }), Animated.spring(sc, { toValue: 1, friction: 4, useNativeDriver: false })]).start();
    if (status === 'wrong') Animated.sequence([-10, 10, -8, 8, 0].map(x => Animated.timing(sh, { toValue: x, duration: 60, useNativeDriver: false }))).start();
  }, [status]);
  const border = status === 'right' ? '#0B5C44' : status === 'wrong' ? '#8A0F3B' : status === 'picked' ? Y : '#5A5320';
  const bg = status === 'right' ? '#0F9D74' : status === 'wrong' ? '#D81B60' : status === 'picked' ? '#3A3010' : CARD;
  const badge = status === 'right' ? '✓' : status === 'wrong' ? '✕' : TILE_LETTERS[idx % 4];
  const badgeBg = status === 'right' || status === 'wrong' ? '#fff' : Y;
  return (
    <Animated.View style={{ opacity: status === 'dim' ? 0.35 : enter, transform: [{ scale: Animated.multiply(sc, enter.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] })) }, { translateX: sh }, { translateY: enter.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) }] }}>
      <TouchableOpacity activeOpacity={0.85} disabled={disabled} onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: bg, borderColor: border, borderWidth: status === 'idle' ? 1 : 2, borderBottomWidth: 4, borderRadius: 14, paddingVertical: 14, paddingHorizontal: 14, marginBottom: 12 }}>
        <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: badgeBg, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
          <Text style={{ fontSize: 16, color: status === 'right' ? '#0B5C44' : status === 'wrong' ? '#8A0F3B' : BG, fontWeight: '900' }}>{badge}</Text>
        </View>
        {rom ? (
          <View style={{ flex: 1 }}>
            <Text style={{ color: '#fff', fontSize: 22, fontWeight: '800', textAlign: 'right', writingDirection: 'rtl' }}>{text}</Text>
            <Text style={{ color: status === 'idle' || status === 'picked' || status === 'dim' ? Y : '#fff', fontSize: 15, fontWeight: '700', textAlign: 'right', marginTop: 2 }}>{rom}</Text>
          </View>
        ) : (
          <Text style={[{ flex: 1, color: '#fff', fontSize: 17, fontWeight: '800' }, AR_RE.test(text) && { textAlign: 'right', writingDirection: 'rtl', fontSize: 22 }]}>{text}</Text>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

const praise = n => (n >= 5 ? 'UNSTOPPABLE!' : n === 4 ? 'ON FIRE! 🔥' : n === 3 ? 'HAT-TRICK!' : n === 2 ? 'BRILLIANT!' : 'NICE!');

const BattleGame = ({ kind, active, flag, youName, info, check, say, sfxOff, onToggleSfx, onDone, onExit }) => {
  const qs = active.questions;
  const last = qs.length - 1;
  const [phase, setPhase] = useState('intro');   // intro → count → title → q → reveal → … → finish
  const [i, setI] = useState(0);
  const [count, setCount] = useState(3);
  const [picked, setPicked] = useState(null);
  const [res, setRes] = useState(null);          // { correct, answer } from the server, or null
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [secs, setSecs] = useState(QUESTION_SECS);
  const [shown, setShown] = useState(0);         // count-up on the finish screen
  const [sending, setSending] = useState(false);
  const answers = useRef([]);
  const locked = useRef(false);
  const entry = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;
  const pop = useRef(new Animated.Value(1)).current;
  const seal = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;   // VS seal slam
  const hit = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;    // 0→1: banners recoil + screen shake, runs after the slam
  const glint = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;  // light sweep across the seal
  const topic = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;

  useEffect(() => { sfxMuted = !!sfxOff; }, [sfxOff]);
  useEffect(() => { wakeAudio(); sfxCtx(); }, []);
  const timers = useRef([]);
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.current.push(t); return t; };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // intro → countdown
  useEffect(() => {
    if (phase !== 'intro') return;
    playSfx('whoosh');
    if (reduceMotion()) { later(() => { setPhase('count'); setCount(3); }, 1500); return; }
    Animated.timing(entry, { toValue: 1, duration: 500, delay: 150, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start();
    later(() => { playSfx('hit'); Animated.spring(seal, { toValue: 1, friction: 5, tension: 160, useNativeDriver: false }).start(); Animated.timing(hit, { toValue: 1, duration: 340, useNativeDriver: false }).start(); }, 750);
    later(() => Animated.timing(glint, { toValue: 1, duration: 650, useNativeDriver: false }).start(), 1050);
    later(() => Animated.timing(topic, { toValue: 1, duration: 400, useNativeDriver: false }).start(), 1200);
    later(() => { setPhase('count'); setCount(3); }, 2300);
  }, [phase]);
  useEffect(() => {
    if (phase !== 'count') return;
    if (count > 0) playSfx('count'); else playSfx('go');
    pop.setValue(0.3);
    Animated.spring(pop, { toValue: 1, friction: 5, tension: 120, useNativeDriver: false }).start();
    later(() => { if (count > 0) setCount(c => c - 1); else { setPhase('title'); setI(0); } }, count > 0 ? 800 : 700);
  }, [phase, count]);
  // "QUESTION n" card
  useEffect(() => {
    if (phase !== 'title') return;
    playSfx('whoosh');
    pop.setValue(0.4);
    Animated.spring(pop, { toValue: 1, friction: 6, tension: 110, useNativeDriver: false }).start();
    later(() => { locked.current = false; setPicked(null); setRes(null); setSecs(QUESTION_SECS); setPhase('q'); }, 950);
  }, [phase, i]);
  // question: read it out, run the timer
  useEffect(() => {
    if (phase !== 'q') return undefined;
    const q = qs[i];
    if (q.ar) later(() => say(q.ar, active.course, false, true), 350);
    const started = Date.now();
    const iv = setInterval(() => {
      const left = Math.max(0, QUESTION_SECS - (Date.now() - started) / 1000);
      setSecs(left);
      if (left <= 3 && left > 0 && Math.abs(left - Math.round(left)) < 0.06) playSfx('tick');
      if (left <= 0) { clearInterval(iv); submit(-1); }
    }, 100);
    return () => clearInterval(iv);
  }, [phase, i]);

  const submit = async (pick) => {
    if (locked.current) return;
    locked.current = true;
    setPicked(pick);
    answers.current = [...answers.current, pick];
    let r = null;
    try { r = await check(i, pick); } catch (e) { r = null; }
    setRes(r);
    setPhase('reveal');
    if (r && r.correct) {
      const c = combo + 1;
      setCombo(c); setScore(x => x + 1);
      playSfx('correct');
      if (c >= 2) playSfx('combo', Math.min(c, 5));
    } else if (r) { setCombo(0); playSfx('wrong'); }
    later(() => { if (i < last) { setI(n => n + 1); setPhase('title'); } else setPhase('finish'); }, r ? 1500 : 600);
  };

  // finish: count the score up, celebrate, then hand the answers over
  useEffect(() => {
    if (phase !== 'finish') return undefined;
    let n = 0;
    const iv = setInterval(() => { n += 1; setShown(n); if (n >= score) clearInterval(iv); else playSfx('tick'); }, 280);
    later(() => playSfx(score >= 3 ? 'win' : 'meh'), Math.max(400, score * 280 + 200));
    return () => clearInterval(iv);
  }, [phase]);
  const finishNow = () => { if (sending) return; setSending(true); onDone(answers.current); };
  useEffect(() => { if (phase === 'finish') later(finishNow, 4200 + score * 100); }, [phase]);

  const bg = BG;
  const q = qs[i];
  const isLast = i === last;
  const timeColor = secs > 4 ? Y : '#D81B60';
  const top = (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
      <TouchableOpacity onPress={onExit} style={{ padding: 8 }}><Text style={{ color: WHITE, fontSize: 20, fontWeight: '900' }}>✕</Text></TouchableOpacity>
      <View style={{ flexDirection: 'row' }}>
        {qs.map((_, k) => <View key={k} style={{ width: k === i && phase !== 'finish' ? 22 : 10, height: 10, borderRadius: 5, marginHorizontal: 3, backgroundColor: k < i || phase === 'finish' || k === i ? Y : '#4A431A' }} />)}
      </View>
      <TouchableOpacity onPress={onToggleSfx} style={{ padding: 8 }}><Text style={{ fontSize: 20, color: WHITE }}>{sfxOff ? '🔇' : '🔊'}</Text></TouchableOpacity>
    </View>
  );
  const big = { color: Y, fontWeight: '900', textAlign: 'center' };
  const onGold = { color: BG, fontWeight: '900', textAlign: 'center' };
  let body = null;
  if (phase === 'intro') {
    const players = info.players || [youName];
    const topicLine = <Animated.Text style={[big, { fontSize: 13, color: MUTED, fontWeight: '700', marginTop: 26, opacity: topic, transform: [{ translateY: topic.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] }]}>{`${flag}  ${active.course} · ${qs.length} questions`}</Animated.Text>;
    const recoil = (dir) => ({ translateX: hit.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0, dir * -14, 0] }) });
    const shake = { transform: [{ translateX: hit.interpolate({ inputRange: [0, 0.2, 0.4, 0.6, 0.8, 1], outputRange: [0, -6, 6, -4, 3, 0] }) }, { translateY: hit.interpolate({ inputRange: [0, 0.2, 0.4, 0.6, 0.8, 1], outputRange: [0, 3, -3, 2, -2, 0] }) }] };
    const Seal = (
      <Animated.View style={{ alignSelf: 'center', zIndex: 3, marginVertical: -26, opacity: seal, transform: [{ scale: seal }] }}>
        <View style={{ width: 90, height: 90, borderRadius: 45, backgroundColor: BG, alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ width: 78, height: 78, borderRadius: 39, backgroundColor: WHITE, borderWidth: 4, borderColor: Y, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
            <Text style={{ fontSize: 30, fontWeight: '900', color: BG }}>VS</Text>
            <Animated.View style={{ position: 'absolute', top: -10, bottom: -10, width: 22, backgroundColor: 'rgba(255,196,0,0.9)', opacity: glint.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0, 0.9, 0] }), transform: [{ translateX: glint.interpolate({ inputRange: [0, 1], outputRange: [-60, 60] }) }, { skewX: '-20deg' }] }} />
          </View>
        </View>
      </Animated.View>
    );
    const slideIn = (dir) => ({ transform: [{ translateX: entry.interpolate({ inputRange: [0, 1], outputRange: [dir * 360, 0] }) }, recoil(dir)] });
    const youBanner = (
      <Animated.View style={[{ backgroundColor: Y, marginHorizontal: -40, paddingVertical: 22, paddingHorizontal: 60, borderBottomWidth: 4, borderBottomColor: '#B38900', transform: [{ rotate: '-4deg' }] }]}>
        <Animated.View style={[{ flexDirection: 'row', alignItems: 'center' }, slideIn(-1)]}>
          <View style={{ width: 50, height: 50, borderRadius: 12, backgroundColor: BG, alignItems: 'center', justifyContent: 'center', marginRight: 10 }}><Text style={{ fontSize: 24, fontWeight: '900', color: Y }}>{(youName || '?').slice(0, 1).toUpperCase()}</Text></View>
          <View style={{ flex: 1 }}>
            <Text numberOfLines={1} style={{ fontSize: 22, fontWeight: '900', color: BG }}>{(youName || '').toUpperCase()}</Text>
            {!!(info.youStats) && <Text style={{ fontSize: 11, color: BG }}>{info.youStats}</Text>}
          </View>
        </Animated.View>
      </Animated.View>
    );
    const otherName = (info && info.otherName) || 'Opponent';
    const themBanner = (
      <Animated.View style={[{ backgroundColor: CARD, marginHorizontal: -40, paddingVertical: 22, paddingHorizontal: 60, borderTopWidth: 3, borderBottomWidth: 3, borderColor: Y, transform: [{ rotate: '-4deg' }] }]}>
        <Animated.View style={[{ flexDirection: 'row-reverse', alignItems: 'center' }, slideIn(1)]}>
          <View style={{ width: 50, height: 50, borderRadius: 12, backgroundColor: Y, alignItems: 'center', justifyContent: 'center', marginLeft: 10 }}><Text style={{ fontSize: 24, fontWeight: '900', color: BG }}>{otherName.slice(0, 1).toUpperCase()}</Text></View>
          <View style={{ flex: 1, alignItems: 'flex-end' }}>
            <Text numberOfLines={1} style={{ fontSize: 22, fontWeight: '900', color: WHITE }}>{otherName.toUpperCase()}</Text>
            {!!(info.otherStats) && <Text style={{ fontSize: 11, color: MUTED }}>{info.otherStats}</Text>}
          </View>
        </Animated.View>
      </Animated.View>
    );
    body = kind === 'group' ? (
      <Animated.View style={[{ flex: 1, justifyContent: 'center' }, shake]}>
        <Animated.View style={{ backgroundColor: Y, marginHorizontal: -40, paddingVertical: 24, paddingHorizontal: 60, borderBottomWidth: 4, borderBottomColor: '#B38900', transform: [{ rotate: '-4deg' }, { translateX: entry.interpolate({ inputRange: [0, 1], outputRange: [-360, 0] }) }] }}>
          <Text style={{ fontSize: 30, fontWeight: '900', color: BG, textAlign: 'center' }}>GROUP BATTLE</Text>
          <Text style={{ fontSize: 13, fontWeight: '700', color: BG, textAlign: 'center', marginTop: 2 }}>{info.host ? `${info.host}’s battle` : ''}{info.max ? ` · up to ${info.max} players` : ''}</Text>
        </Animated.View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginTop: 30 }}>
          {players.map((n, k) => (
            <OnbPop key={k} delay={700 + k * 180} style={{ backgroundColor: CARD, borderWidth: 2, borderColor: Y, borderRadius: 20, paddingVertical: 8, paddingHorizontal: 14, margin: 4 }}>
              <Text style={{ color: WHITE, fontWeight: '800' }}>{n === youName && k === players.indexOf(youName) ? `${n} (you)` : n}</Text>
            </OnbPop>
          ))}
        </View>
        <View style={{ alignItems: 'center' }}>{topicLine}</View>
      </Animated.View>
    ) : (
      <Animated.View style={[{ flex: 1, justifyContent: 'center' }, shake]}>
        {youBanner}
        {Seal}
        {themBanner}
        <View style={{ alignItems: 'center' }}>{topicLine}</View>
      </Animated.View>
    );
    body = <View style={{ flex: 1, justifyContent: 'center' }}>{body}</View>;
  } else if (phase === 'count') {
    body = (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={[big, { fontSize: 20, letterSpacing: 3, color: WHITE }]}>GET READY</Text>
        <Animated.Text style={[big, { fontSize: count > 0 ? 170 : 110, color: Y, transform: [{ scale: pop }] }]}>{count > 0 ? count : 'GO!'}</Animated.Text>
      </View>
    );
  } else if (phase === 'title') {
    body = (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View style={{ alignItems: 'center', transform: [{ scale: pop }] }}>
          <Text style={[big, { fontSize: 20, letterSpacing: 3, color: WHITE }]}>{isLast ? 'FINAL QUESTION' : 'QUESTION'}</Text>
          <Text style={[big, { fontSize: 130 }]}>{isLast ? '!' : i + 1}</Text>
          <Text style={[big, { fontSize: 16, color: MUTED }]}>of {qs.length}</Text>
        </Animated.View>
      </View>
    );
  } else if (phase === 'q' || phase === 'reveal') {
    const isAr = AR_RE.test(q.ar || '');
    const revealed = phase === 'reveal';
    const statusOf = (k) => {
      if (!revealed) return picked === k ? 'picked' : 'idle';
      if (!res) return picked === k ? 'picked' : 'dim';
      if (k === res.answer) return 'right';
      if (k === picked) return 'wrong';
      return 'dim';
    };
    body = (
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
          <View style={{ flex: 1, height: 12, backgroundColor: '#4A431A', borderRadius: 6, overflow: 'hidden' }}>
            <View style={{ width: `${(revealed ? 0 : secs / QUESTION_SECS) * 100}%`, height: 12, backgroundColor: timeColor, borderRadius: 6 }} />
          </View>
          <Text style={{ color: secs > 4 ? Y : '#FF6B9A', fontWeight: '900', width: 40, textAlign: 'right' }}>{revealed ? '' : Math.ceil(secs)}</Text>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
          <Text style={{ color: WHITE, fontWeight: '900' }}>✓ {score}</Text>
          {combo >= 2 && <Text style={{ color: Y, fontWeight: '900' }}>🔥 x{combo}</Text>}
        </View>
        <View style={{ backgroundColor: Y, borderBottomWidth: 4, borderBottomColor: '#B38900', borderRadius: 16, padding: 18, marginBottom: 14, minHeight: 120, justifyContent: 'center' }}>
          <Text style={[onGold, { fontSize: 20 }]}>{q.q}</Text>
          {!!q.ctx && <Text style={[onGold, { fontSize: 14, opacity: 0.8, marginTop: 6 }]}>“{q.ctx}”</Text>}
          {!!q.ar && <Text style={[onGold, { fontSize: isAr ? 38 : 26, marginTop: 8 }]}>{q.ar}</Text>}
          {!!(q.tr || romanFor(active.course, q.ar)) && <Text style={[onGold, { fontSize: READ_HELP ? 22 : 15, opacity: 0.9, fontWeight: '800' }]}>{q.tr || romanFor(active.course, q.ar)}</Text>}
          {!!q.ar && <TouchableOpacity onPress={() => say(q.ar, active.course)} style={{ alignSelf: 'center', marginTop: 8, backgroundColor: 'rgba(0,0,0,0.14)', borderRadius: 18, paddingVertical: 6, paddingHorizontal: 14 }}><Text style={{ color: BG, fontWeight: '800' }}>🔊 Listen</Text></TouchableOpacity>}
        </View>
        <View>
          {revealed && res && res.correct && <FloatUp key={`up${i}`} color={Y}>{combo >= 2 ? praise(combo) : '+1'}</FloatUp>}
          {revealed && res && !res.correct && <FloatUp key={`no${i}`} color="#FF6B9A" size={26}>{picked === -1 ? 'Time’s up!' : 'Not quite'}</FloatUp>}
          <View style={{ height: 44 }} />
          {q.options.map((o, k) => <AnswerTile key={`${i}-${k}`} idx={k} text={o} course={active.course} status={statusOf(k)} disabled={phase !== 'q'} onPress={() => submit(k)} />)}
        </View>
      </View>
    );
  } else {
    body = (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Medal glyph={score >= 4 ? '★' : '✓'} size={92} />
        <Text style={[big, { fontSize: 22, letterSpacing: 3, color: WHITE, marginTop: 8 }]}>LOCKED IN!</Text>
        <Text style={[big, { fontSize: 110 }]}>{shown}<Text style={{ fontSize: 40, color: MUTED }}>/{qs.length}</Text></Text>
        <Text style={[big, { fontSize: 16, color: MUTED, marginTop: 4 }]}>{score >= qs.length ? 'Perfect round!' : score >= 3 ? 'Great answering!' : 'Every battle makes you sharper.'}</Text>
        <View style={{ height: 24 }} />
        {sending ? <Text style={[big, { fontSize: 14, color: MUTED }]}>Sending your answers…</Text> : <Button onPress={finishNow} active>See the results →</Button>}
      </View>
    );
  }
  return (
    <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, zIndex: 60, backgroundColor: bg, overflow: 'hidden' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 18, paddingTop: 28, maxWidth: 560, width: '100%', alignSelf: 'center' }} scrollEnabled={phase === 'q' || phase === 'reveal'}>
        {top}
        {body}
      </ScrollView>
      {phase === 'finish' && score >= 3 && <Confetti colors={['#FFC400','#ffffff','#0F9D74','#D81B60']} />}
      {(phase === 'reveal' && res && res.correct) && <Confetti key={`cf${i}`} count={18} colors={['#FFC400','#ffffff','#0F9D74','#D81B60']} />}
    </View>
  );
};

const ARABIC_LETTERS = [
  ['ا', 'Alif', 'a / aa (a long “ah”)', 'أنا', 'ana', 'I'],
  ['ب', 'Baa', 'b', 'بيت', 'bayt', 'house'],
  ['ت', 'Taa', 't', 'تمر', 'tamr', 'dates'],
  ['ث', 'Thaa', 'th as in “think” (some dialects say t or s)', 'ثلاثة', 'thalatha', 'three'],
  ['ج', 'Jeem', 'j as in “jam” (g in Egyptian)', 'جميل', 'jameel', 'beautiful'],
  ['ح', 'Haa', 'a breathy h from the throat', 'حب', 'hubb', 'love'],
  ['خ', 'Khaa', 'kh, like “loch”', 'خبز', 'khubz', 'bread'],
  ['د', 'Daal', 'd', 'دار', 'daar', 'home'],
  ['ذ', 'Dhaal', 'th as in “this”', 'ذهب', 'dhahab', 'gold'],
  ['ر', 'Raa', 'a rolled r', 'رجل', 'rajul', 'man'],
  ['ز', 'Zaay', 'z', 'زيت', 'zayt', 'oil'],
  ['س', 'Seen', 's', 'سلام', 'salaam', 'peace'],
  ['ش', 'Sheen', 'sh', 'شمس', 'shams', 'sun'],
  ['ص', 'Saad', 'a heavy, deep s', 'صباح', 'sabaah', 'morning'],
  ['ض', 'Daad', 'a heavy, deep d', 'ضيف', 'dayf', 'guest'],
  ['ط', 'Taa (heavy)', 'a heavy, deep t', 'طعام', 'ta3aam', 'food'],
  ['ظ', 'Dhaa (heavy)', 'a heavy, deep th/z', 'ظهر', 'dhuhr', 'noon'],
  ['ع', '3ayn', 'a deep sound from the throat (written 3)', 'عين', '3ayn', 'eye'],
  ['غ', 'Ghayn', 'gh, like a gargled French r', 'غرفة', 'ghurfa', 'room'],
  ['ف', 'Faa', 'f', 'فيل', 'feel', 'elephant'],
  ['ق', 'Qaaf', 'a deep k (Egyptian and Levantine often say a short pause, Gulf says g)', 'قمر', 'qamar', 'moon'],
  ['ك', 'Kaaf', 'k', 'كتاب', 'kitaab', 'book'],
  ['ل', 'Laam', 'l', 'ليل', 'layl', 'night'],
  ['م', 'Meem', 'm', 'ماء', 'maa’', 'water'],
  ['ن', 'Noon', 'n', 'نور', 'noor', 'light'],
  ['ه', 'Haa', 'h as in “hello”', 'هلال', 'hilaal', 'crescent'],
  ['و', 'Waaw', 'w, or a long “oo”', 'ولد', 'walad', 'boy'],
  ['ي', 'Yaa', 'y, or a long “ee”', 'يد', 'yad', 'hand']
];

const LettersGuide = ({ visible, onClose, onSay }) => (
  <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
    <View style={{ flex: 1, backgroundColor: BG }}>
      <ScrollView contentContainerStyle={{ padding: 18, paddingTop: 48 }}>
        <Text style={styles.heading}>The Arabic letters</Text>
        <Text style={styles.muted}>Arabic is written from right to left. There are 28 letters, and most change shape a little at the start, middle or end of a word. Tap a row to hear an example word.</Text>
        <Text style={[styles.muted, { marginTop: 6 }]}>Short vowels (a, i, u) are usually not written, which is why we show the Latin spelling next to every phrase.</Text>
        {ARABIC_LETTERS.map(l => (
          <TouchableOpacity key={l[0]} activeOpacity={0.8} onPress={() => onSay(l[3])} style={[styles.wordRow, { alignItems: 'center' }]}>
            <Text style={{ fontSize: 40, color: Y, width: 64, textAlign: 'center' }}>{l[0]}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.body}>{l[1]} · {l[2]}</Text>
              <Text style={styles.tiny}>{l[3]}  ·  {l[4]}  ·  {l[5]}</Text>
            </View>
            <Text style={{ fontSize: 20, marginLeft: 10, color: WHITE }}>🔊</Text>
          </TouchableOpacity>
        ))}
        <Button active onPress={onClose}>Done</Button>
      </ScrollView>
    </View>
  </Modal>
);

// ───────────── Back up / restore progress (no accounts: the code holds everything that is saved on this device)
const BACKUP_PREFIX = 'BEYT1-';
const makeBackupCode = async () => {
  try {
    const raw = await AsyncStorage.getItem(STORE_KEY);
    if (!raw) return '';
    return BACKUP_PREFIX + btoa(unescape(encodeURIComponent(raw)));
  } catch (e) { return ''; }
};
const readBackupCode = (text) => {
  try {
    const c = String(text || '').replace(/\s+/g, '');
    const i = c.indexOf(BACKUP_PREFIX);
    if (i < 0) return null;
    const json = decodeURIComponent(escape(atob(c.slice(i + BACKUP_PREFIX.length))));
    const o = JSON.parse(json);
    return o && typeof o === 'object' && o.userKey ? json : null;
  } catch (e) { return null; }
};
const copyBackup = async () => {
  const code = await makeBackupCode();
  if (!code) return { ok: false, code: '' };
  try { await navigator.clipboard.writeText(code); return { ok: true, code }; } catch (e) { return { ok: false, code }; }
};

const RestoreBox = ({ onCancel }) => {
  const [text, setText] = useState('');
  const [err, setErr] = useState('');
  const go = async () => {
    const json = readBackupCode(text);
    if (!json) { setErr('That code doesn’t look right. Paste the whole thing, starting with BEYT1-'); return; }
    try {
      await AsyncStorage.setItem(STORE_KEY, json);
      if (isWeb) window.location.reload();
    } catch (e) { setErr('Couldn’t restore. Please try again.'); }
  };
  return (
    <View style={{ marginTop: 8 }}>
      <TextInput
        style={[styles.input, { height: 90, textAlignVertical: 'top' }]} multiline value={text}
        onChangeText={t => { setText(t); setErr(''); }} autoCapitalize="none" autoCorrect={false}
        placeholder="Paste your backup code here" placeholderTextColor={MUTED}
      />
      {!!err && <Text style={styles.errorText}>{err}</Text>}
      <View style={[styles.rowWrap, { marginTop: 6 }]}>
        <Button small active disabled={!text.trim()} onPress={go}>Restore</Button>
        {!!onCancel && <Button small onPress={onCancel}>Cancel</Button>}
      </View>
    </View>
  );
};

const BackupCard = ({ onBacked }) => {
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');
  const [restore, setRestore] = useState(false);
  const backup = async () => {
    const r = await copyBackup();
    if (!r.code) { setMsg('Nothing to back up yet. Do a lesson first.'); return; }
    setCode(r.ok ? '' : r.code);
    setMsg(r.ok ? 'Copied! Paste it into Notes or send it to yourself. Keep it private.' : 'Couldn’t copy automatically. Press and hold the code below, choose Select All, then Copy.');
    if (onBacked) onBacked();
  };
  return (
    <Card>
      <Text style={styles.sectionTitleFirst}>Back up your progress</Text>
      <Text style={styles.muted}>There are no accounts, so your progress lives on this device. Save your code somewhere safe (Notes works well) and you can restore it on a new phone or after reinstalling. Keep the code private: anyone who has it can use your profile.</Text>
      <View style={[styles.rowWrap, { marginTop: 8 }]}>
        <Button active onPress={backup}>Copy my backup code</Button>
        <Button onPress={() => setRestore(r => !r)}>Restore from a code</Button>
      </View>
      {!!msg && <Text style={[styles.tiny, { color: Y }]}>{msg}</Text>}
      {!!code && <TextInput style={[styles.input, { height: 90, textAlignVertical: 'top', marginTop: 6 }]} multiline value={code} editable={true} selectTextOnFocus />}
      {restore && <RestoreBox onCancel={() => setRestore(false)} />}
    </Card>
  );
};

// A clean badge mark (instead of decorative emoji): a yellow disc with a bold glyph
const Medal = ({ glyph = '✓', size = 76, bounce = true }) => {
  const mark = (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: Y, alignItems: 'center', justifyContent: 'center', borderWidth: 4, borderColor: '#B89F00' }}>
      <Text style={{ fontSize: size * 0.5, color: BG, fontWeight: '900', lineHeight: size * 0.6 }}>{glyph}</Text>
    </View>
  );
  return bounce ? <Bounce>{mark}</Bounce> : mark;
};

/* ───────────── Grammar track: content ─────────────
   Each course has a few grammar lessons. A lesson is a list of steps that climbs a ladder, one rung at a time:
   idea (see it) → tiles (build it) → pick (fill the gap with choices) → word (type just the missing word) → type (the whole sentence).
   The type-it-yourself steps always come last, after the phrase has been seen several times.
   Piece = [text, kind, gloss]. kind 's' = the stem or plain word, 'a' = the added part (gold). */
const E = (en, ar) => ({ en, ar });
const ROW = (who, en, parts) => ({ who, en, parts });

/* ── Egyptian Arabic ── */
const EG_PRES = [
  ROW('ana', 'I speak', [['ba', 'a'], ['tkallem', 's']]),
  ROW('enta', 'you (m.) speak', [['bi', 'a'], ['ti', 'a'], ['tkallem', 's']]),
  ROW('enti', 'you (f.) speak', [['bi', 'a'], ['ti', 'a'], ['tkallem', 's'], ['y', 'a']]),
  ROW('huwa', 'he speaks', [['bi', 'a'], ['yi', 'a'], ['tkallem', 's']]),
  ROW('hiya', 'she speaks', [['bi', 'a'], ['ti', 'a'], ['tkallem', 's']]),
  ROW('ehna', 'we speak', [['bi', 'a'], ['ni', 'a'], ['tkallem', 's']]),
  ROW('ento', 'you (pl.) speak', [['bi', 'a'], ['ti', 'a'], ['tkallem', 's'], ['u', 'a']]),
  ROW('homma', 'they speak', [['bi', 'a'], ['yi', 'a'], ['tkallem', 's'], ['u', 'a']])
];
const EG_PAST = [
  ROW('ana', 'I spoke', [['itkallem', 's'], ['t', 'a']]),
  ROW('enta', 'you (m.) spoke', [['itkallem', 's'], ['t', 'a']]),
  ROW('enti', 'you (f.) spoke', [['itkallem', 's'], ['ti', 'a']]),
  ROW('huwa', 'he spoke', [['itkallem', 's']]),
  ROW('hiya', 'she spoke', [['itkallem', 's'], ['it', 'a']]),
  ROW('ehna', 'we spoke', [['itkallem', 's'], ['na', 'a']]),
  ROW('ento', 'you (pl.) spoke', [['itkallem', 's'], ['tu', 'a']]),
  ROW('homma', 'they spoke', [['itkallem', 's'], ['u', 'a']])
];
const EG_FUT = [
  ROW('ana', 'I will speak', [['ha', 'a'], ['tkallem', 's']]),
  ROW('enta', 'you (m.) will speak', [['ha', 'a'], ['ti', 'a'], ['tkallem', 's']]),
  ROW('enti', 'you (f.) will speak', [['ha', 'a'], ['ti', 'a'], ['tkallem', 's'], ['y', 'a']]),
  ROW('huwa', 'he will speak', [['ha', 'a'], ['yi', 'a'], ['tkallem', 's']]),
  ROW('hiya', 'she will speak', [['ha', 'a'], ['ti', 'a'], ['tkallem', 's']]),
  ROW('ehna', 'we will speak', [['ha', 'a'], ['ni', 'a'], ['tkallem', 's']]),
  ROW('ento', 'you (pl.) will speak', [['ha', 'a'], ['ti', 'a'], ['tkallem', 's'], ['u', 'a']]),
  ROW('homma', 'they will speak', [['ha', 'a'], ['yi', 'a'], ['tkallem', 's'], ['u', 'a']])
];

const GRAM_EG = {
  lang: 'lat',
  lessons: [
    {
      id: 'eg-present', title: 'Speaking now', sub: 'Present tense: one stem, many endings',
      steps: [
        { t: 'idea', eyebrow: 'NEW IDEA', title: 'Take the verb. Drop the yi.', big: 'yitkallem → tkallem',
          lines: ['yitkallem means "to speak".', 'Take away the yi- and you are left with the stem: tkallem.', 'Every tense is built on this stem.'] },
        { t: 'idea', eyebrow: 'THE PRESENT', title: 'Add the start. That is it.', rows: EG_PRES,
          lines: ['The gold pieces are what you add. The stem never changes.'] },
        { t: 'tiles', prompt: 'I speak', target: [['ba', 'a'], ['tkallem', 's']], extra: ['bi', 'ti'] },
        { t: 'tiles', prompt: 'you (m.) speak', target: [['bi', 'a'], ['ti', 'a'], ['tkallem', 's']], extra: ['yi'] },
        { t: 'pick', prompt: 'he speaks', before: 'huwa', after: '', options: ['biyitkallem', 'bititkallem', 'batkallem'], answer: 'biyitkallem' },
        { t: 'tiles', prompt: 'I speak Arabic', target: [['ana', 's'], ['ba', 'a'], ['tkallem', 's'], ['3arabi', 's']], extra: ['enta', 'bi'] },
        { t: 'tiles', prompt: 'I speak a little Arabic', note: 'shwayya = a little', target: [['ana', 's'], ['ba', 'a'], ['tkallem', 's'], ['shwayya', 's'], ['3arabi', 's']], extra: ['bi'] },
        { t: 'pick', prompt: 'she speaks Egyptian', before: 'hiya', after: 'masry', options: ['bititkallem', 'biyitkallem', 'binitkallem'], answer: 'bititkallem' },
        { t: 'word', prompt: 'we speak Arabic', before: 'ehna', after: '3arabi', answer: 'binitkallem', accept: ['{ehna |}binitkallem 3arabi', '{ehna |}binetkallem 3arabi', 'binitkallem', 'binetkallem'],
          options: ['binitkallem', 'bititkallem', 'biyitkallem'], tips: [{ when: /^(ehna)?biyitkallem/, say: 'biyitkallem is "he speaks". For "we" the start is bi + ni.' }] },
        { t: 'type', prompt: 'I speak a little Arabic', accept: ['{ana |}{ba|be}tkallem {shwayya 3arabi|3arabi shwayya}'],
          pieces: [['ana', 's', 'I'], ['ba', 'a', 'now'], ['tkallem', 's', 'speak'], ['3arabi', 's', 'Arabic'], ['shwayya', 's', 'a little']],
          tips: [{ when: /hatkallem/, say: 'That says "I will speak". For "I speak" the start is ba.' }, { when: /itkallemt/, say: 'That is the past: "I spoke".' }, { when: /bititkallem|bitkallem/, say: 'bititkallem is "you speak". For "I" the start is ba.' }] }
      ]
    },
    {
      id: 'eg-past-future', title: 'Before and after', sub: 'Past and future from the same stem',
      steps: [
        { t: 'idea', eyebrow: 'THE PAST', title: 'Past: add the ending after.', rows: EG_PAST,
          lines: ['The past stem is itkallem. The gold ending says who did it.'] },
        { t: 'tiles', prompt: 'I spoke', target: [['itkallem', 's'], ['t', 'a']], extra: ['ti', 'na'] },
        { t: 'pick', prompt: 'he spoke', before: 'huwa', after: '', options: ['itkallemt', 'itkallem', 'itkallemu'], answer: 'itkallem' },
        { t: 'idea', eyebrow: 'THE FUTURE', title: 'Future: ha goes in front.', rows: EG_FUT,
          lines: ['Same stem as the present. Swap the b- start for ha.'] },
        { t: 'tiles', prompt: 'I will speak', target: [['ha', 'a'], ['tkallem', 's']], extra: ['ba', 'ti'] },
        { t: 'pick', prompt: 'you (m.) will speak', before: 'enta', after: '', options: ['hatitkallem', 'hayitkallem', 'hatkallem'], answer: 'hatitkallem' },
        { t: 'tiles', prompt: 'I spoke Arabic yesterday', target: [['ana', 's'], ['itkallem', 's'], ['t', 'a'], ['3arabi', 's'], ['embare7', 's']], extra: ['bokra'], note: 'embare7 = yesterday' },
        { t: 'tiles', prompt: 'I will speak Arabic tomorrow', target: [['ana', 's'], ['ha', 'a'], ['tkallem', 's'], ['3arabi', 's'], ['bokra', 's']], extra: ['embare7'], note: 'bokra = tomorrow' },
        { t: 'word', prompt: 'we spoke Arabic yesterday', before: 'ehna', after: '3arabi embare7', answer: 'itkallemna', accept: ['{ehna |}itkallemna {3arabi embare7|embare7 3arabi}', 'itkallemna'],
          options: ['itkallemna', 'itkallemt', 'itkallemu'], tips: [{ when: /itkallemt/, say: 'itkallemt is "I spoke". For "we" the ending is na.' }] },
        { t: 'type', prompt: 'I will speak Arabic tomorrow', accept: ['{ana |}hatkallem {3arabi bokra|bokra 3arabi}'],
          pieces: [['ana', 's', 'I'], ['ha', 'a', 'will'], ['tkallem', 's', 'speak'], ['3arabi', 's', 'Arabic'], ['bokra', 's', 'tomorrow']],
          tips: [{ when: /batkallem|betkallem/, say: 'That is the present. For the future the start is ha.' }, { when: /itkallemt/, say: 'That is the past. For the future the start is ha.' }] }
      ]
    },
    {
      id: 'eg-negative', title: 'The negative sandwich', sub: 'ma … sh around the verb',
      steps: [
        { t: 'sandwich', eyebrow: 'NEW IDEA', left: 'ma', mid: 'batkallem', right: 'sh', result: 'mabatkallemsh', gloss: 'I do not speak',
          lines: ['Put ma in front of the verb and sh after it.', 'The verb is the filling.'] },
        { t: 'idea', eyebrow: 'WHEN TO USE IT', title: 'Each tense has its own rule.', facts: [
          ['Present', 'Your choice: ma…sh or mish', 'mabatkallemsh / mish batkallem'],
          ['Past', 'You must use the sandwich', 'matkallemtish'],
          ['Future', 'Never the sandwich. Use mish', 'mish hatkallem']
        ] },
        { t: 'tiles', prompt: 'I do not speak', target: [['ma', 'a'], ['batkallem', 's'], ['sh', 'a']], extra: ['mish'] },
        { t: 'pick', prompt: 'Which tense MUST use the sandwich?', before: '', after: '', options: ['Present', 'Past', 'Future'], answer: 'Past', plain: true },
        { t: 'tiles', prompt: 'I do not speak Arabic', target: [['ana', 's'], ['ma', 'a'], ['batkallem', 's'], ['sh', 'a'], ['3arabi', 's']], extra: ['mish'] },
        { t: 'pick', prompt: 'I did not speak Arabic', before: 'ana', after: '3arabi', options: ['matkallemtish', 'itkallemt', 'mish hatkallem'], answer: 'matkallemtish' },
        { t: 'pick', prompt: 'I will not speak Arabic', before: 'ana', after: '3arabi', options: ['mish hatkallem', 'mahatkallemsh', 'matkallemtish'], answer: 'mish hatkallem' },
        { t: 'word', prompt: 'you (m.) do not speak Arabic', before: 'enta', after: '3arabi', answer: 'mabititkallemsh', accept: ['{enta |}{mabititkallemsh|mabetitkallemsh|mish bititkallem|mish betitkallem} 3arabi', '{mabititkallemsh|mabetitkallemsh}'],
          options: ['mabititkallemsh', 'mabatkallemsh', 'mabiyitkallemsh'], tips: [{ when: /mabatkallemsh/, say: 'mabatkallemsh is "I do not speak". For "you" the start is bi + ti.' }] },
        { t: 'type', prompt: 'I do not speak Arabic', accept: ['{ana |}{mabatkallemsh|mabetkallemsh|mish batkallem|mish betkallem} 3arabi'],
          pieces: [['ana', 's', 'I'], ['ma', 'a', 'not'], ['batkallem', 's', 'speak'], ['sh', 'a', 'not'], ['3arabi', 's', 'Arabic']],
          tips: [{ when: /^(ana)?batkallem/, say: 'That says "I speak". Wrap the verb: ma + verb + sh.' }, { when: /hatkallem/, say: 'The future never takes the sandwich. This sentence is present.' }] }
      ]
    }
  ]
};

/* ── Moroccan Darija ── */
const DJ_PRES = [
  ROW('ana', 'I speak', [['kan', 'a'], ['kellem', 's']]),
  ROW('nta', 'you (m.) speak', [['kat', 'a'], ['kellem', 's']]),
  ROW('nti', 'you (f.) speak', [['kat', 'a'], ['kellm', 's'], ['i', 'a']]),
  ROW('huwa', 'he speaks', [['kay', 'a'], ['kellem', 's']]),
  ROW('hiya', 'she speaks', [['kat', 'a'], ['kellem', 's']]),
  ROW('7na', 'we speak', [['kan', 'a'], ['kellm', 's'], ['u', 'a']]),
  ROW('ntuma', 'you (pl.) speak', [['kat', 'a'], ['kellm', 's'], ['u', 'a']]),
  ROW('huma', 'they speak', [['kay', 'a'], ['kellm', 's'], ['u', 'a']])
];
const DJ_PAST = [
  ROW('ana', 'I spoke', [['kellem', 's'], ['t', 'a']]),
  ROW('nta', 'you (m.) spoke', [['kellem', 's'], ['ti', 'a']]),
  ROW('nti', 'you (f.) spoke', [['kellem', 's'], ['ti', 'a']]),
  ROW('huwa', 'he spoke', [['kellem', 's']]),
  ROW('hiya', 'she spoke', [['kellm', 's'], ['at', 'a']]),
  ROW('7na', 'we spoke', [['kellem', 's'], ['na', 'a']]),
  ROW('ntuma', 'you (pl.) spoke', [['kellem', 's'], ['tu', 'a']]),
  ROW('huma', 'they spoke', [['kellm', 's'], ['u', 'a']])
];
const DJ_FUT = [
  ROW('ana', 'I will speak', [['ghadi ', 'a'], ['n', 'a'], ['kellem', 's']]),
  ROW('nta', 'you (m.) will speak', [['ghadi ', 'a'], ['t', 'a'], ['kellem', 's']]),
  ROW('nti', 'you (f.) will speak', [['ghadi ', 'a'], ['t', 'a'], ['kellm', 's'], ['i', 'a']]),
  ROW('huwa', 'he will speak', [['ghadi ', 'a'], ['y', 'a'], ['kellem', 's']]),
  ROW('hiya', 'she will speak', [['ghadi ', 'a'], ['t', 'a'], ['kellem', 's']]),
  ROW('7na', 'we will speak', [['ghadi ', 'a'], ['n', 'a'], ['kellm', 's'], ['u', 'a']]),
  ROW('ntuma', 'you (pl.) will speak', [['ghadi ', 'a'], ['t', 'a'], ['kellm', 's'], ['u', 'a']]),
  ROW('huma', 'they will speak', [['ghadi ', 'a'], ['y', 'a'], ['kellm', 's'], ['u', 'a']])
];
const GRAM_DJ = {
  lang: 'lat',
  lessons: [
    {
      id: 'dj-present', title: 'Speaking now', sub: 'Present tense in Darija',
      steps: [
        { t: 'idea', eyebrow: 'NEW IDEA', title: 'The verb is the stem.', big: 'kellem',
          lines: ['kellem is "to speak". This is the stem.', 'Add a start for who is speaking, and ka- for "right now".'] },
        { t: 'idea', eyebrow: 'THE PRESENT', title: 'Add the start.', rows: DJ_PRES,
          lines: ['The gold pieces are what you add. With an ending (i or u) the stem drops its middle e: kellm-.'] },
        { t: 'tiles', prompt: 'I speak', target: [['kan', 'a'], ['kellem', 's']], extra: ['kat', 'kay'] },
        { t: 'tiles', prompt: 'she speaks', target: [['kat', 'a'], ['kellem', 's']], extra: ['kan', 'kay'] },
        { t: 'pick', prompt: 'he speaks', before: 'huwa', after: '', options: ['kaykellem', 'katkellem', 'kankellem'], answer: 'kaykellem' },
        { t: 'tiles', prompt: 'I speak Arabic', target: [['ana', 's'], ['kan', 'a'], ['kellem', 's'], ['l3arbiya', 's']], extra: ['kat'] },
        { t: 'tiles', prompt: 'I speak a little Arabic', note: 'chwiya = a little', target: [['ana', 's'], ['kan', 'a'], ['kellem', 's'], ['l3arbiya', 's'], ['chwiya', 's']], extra: ['kat'] },
        { t: 'pick', prompt: 'we speak Arabic', before: '7na', after: 'l3arbiya', options: ['kankellmu', 'kankellem', 'kaykellmu'], answer: 'kankellmu' },
        { t: 'word', prompt: 'they speak Arabic', before: 'huma', after: 'l3arbiya', answer: 'kaykellmu', accept: ['{huma |}kaykellmu l3arbiya', 'kaykellmu'], options: ['kaykellmu', 'katkellmu', 'kaykellem'],
          tips: [{ when: /katkellmu/, say: 'katkellmu is "you (pl.) speak". For "they" the start is kay.' }] },
        { t: 'type', prompt: 'I speak a little Arabic', accept: ['{ana |}kankellem {l3arbiya chwiya|chwiya l3arbiya}'],
          pieces: [['ana', 's', 'I'], ['kan', 'a', 'now'], ['kellem', 's', 'speak'], ['l3arbiya', 's', 'Arabic'], ['chwiya', 's', 'a little']],
          tips: [{ when: /katkellem/, say: 'katkellem is "you speak". For "I" the start is kan.' }, { when: /kellemt/, say: 'That is the past. For "right now" add kan in front.' }] }
      ]
    },
    {
      id: 'dj-past-future', title: 'Before and after', sub: 'Past and future in Darija',
      steps: [
        { t: 'idea', eyebrow: 'THE PAST', title: 'Past: stem, then the ending.', rows: DJ_PAST,
          lines: ['No ka- start in the past. The gold ending says who did it.'] },
        { t: 'tiles', prompt: 'I spoke', target: [['kellem', 's'], ['t', 'a']], extra: ['na', 'ti'] },
        { t: 'pick', prompt: 'we spoke', before: '7na', after: '', options: ['kellemna', 'kellemt', 'kellmu'], answer: 'kellemna' },
        { t: 'idea', eyebrow: 'THE FUTURE', title: 'Future: ghadi goes in front.', rows: DJ_FUT,
          lines: ['ghadi means "going to". Then the start for who, then the stem.'] },
        { t: 'tiles', prompt: 'I will speak', target: [['ghadi ', 'a'], ['n', 'a'], ['kellem', 's']], extra: ['t', 'y'] },
        { t: 'pick', prompt: 'he will speak', before: 'huwa', after: '', options: ['ghadi ykellem', 'ghadi nkellem', 'kaykellem'], answer: 'ghadi ykellem' },
        { t: 'tiles', prompt: 'I spoke Arabic yesterday', target: [['ana', 's'], ['kellem', 's'], ['t', 'a'], ['l3arbiya', 's'], ['lbare7', 's']], extra: ['ghedda'], note: 'lbare7 = yesterday' },
        { t: 'tiles', prompt: 'I will speak Arabic tomorrow', target: [['ana', 's'], ['ghadi ', 'a'], ['n', 'a'], ['kellem', 's'], ['l3arbiya', 's'], ['ghedda', 's']], extra: ['lbare7'], note: 'ghedda = tomorrow' },
        { t: 'word', prompt: 'they spoke Arabic yesterday', before: 'huma', after: 'l3arbiya lbare7', answer: 'kellmu', accept: ['{huma |}kellmu {l3arbiya lbare7|lbare7 l3arbiya}', 'kellmu'], options: ['kellmu', 'kellemt', 'kellemtu'],
          tips: [{ when: /kellemtu/, say: 'kellemtu is "you (pl.) spoke". For "they" the stem loses its e: kellmu.' }] },
        { t: 'type', prompt: 'I will speak Arabic tomorrow', accept: ['{ana |}ghadi nkellem {l3arbiya ghedda|ghedda l3arbiya}'],
          pieces: [['ana', 's', 'I'], ['ghadi', 'a', 'will'], ['n', 'a', 'I'], ['kellem', 's', 'speak'], ['l3arbiya', 's', 'Arabic'], ['ghedda', 's', 'tomorrow']],
          tips: [{ when: /kankellem/, say: 'That is the present. For the future start with ghadi.' }, { when: /kellemt/, say: 'That is the past. For the future start with ghadi.' }] }
      ]
    },
    {
      id: 'dj-negative', title: 'The negative sandwich', sub: 'ma … ch in Darija',
      steps: [
        { t: 'sandwich', eyebrow: 'NEW IDEA', left: 'ma', mid: 'kankellem', right: 'ch', result: 'ma kankellemch', gloss: 'I do not speak',
          lines: ['Put ma in front of the verb and ch after it.', 'In Darija it is written as a separate word: ma kankellemch.'] },
        { t: 'idea', eyebrow: 'WHEN TO USE IT', title: 'Darija is different from Egyptian.', facts: [
          ['Present', 'ma + verb + ch', 'ma kankellemch'],
          ['Past', 'ma + verb + ch', 'ma kellemtch'],
          ['Future', 'The sandwich goes around ghadi', 'ma ghadich nkellem']
        ] },
        { t: 'tiles', prompt: 'I do not speak', target: [['ma ', 'a'], ['kankellem', 's'], ['ch', 'a']], extra: ['ghadi'] },
        { t: 'pick', prompt: 'In the future, what goes inside the sandwich?', before: '', after: '', options: ['ghadi', 'the verb'], answer: 'ghadi', plain: true },
        { t: 'tiles', prompt: 'I do not speak Arabic', target: [['ma ', 'a'], ['kankellem', 's'], ['ch', 'a'], [' l3arbiya', 's']], extra: ['ghadi'] },
        { t: 'pick', prompt: 'I did not speak Arabic', before: 'ana', after: 'l3arbiya', options: ['ma kellemtch', 'kellemt', 'ma ghadich nkellem'], answer: 'ma kellemtch' },
        { t: 'pick', prompt: 'I will not speak Arabic', before: 'ana', after: 'l3arbiya', options: ['ma ghadich nkellem', 'ma kankellemch', 'ma kellemtch'], answer: 'ma ghadich nkellem' },
        { t: 'word', prompt: 'he does not speak Arabic', before: 'huwa', after: 'l3arbiya', answer: 'ma kaykellemch', accept: ['{huwa |}ma kaykellemch l3arbiya', 'ma kaykellemch'], options: ['ma kaykellemch', 'ma kankellemch', 'kaykellem'],
          tips: [{ when: /^(huwa)?makankellemch/, say: 'kankellem is "I speak". For "he" the start is kay.' }] },
        { t: 'type', prompt: 'I do not speak Arabic', accept: ['{ana |}ma kankellemch l3arbiya'],
          pieces: [['ana', 's', 'I'], ['ma', 'a', 'not'], ['kankellem', 's', 'speak'], ['ch', 'a', 'not'], ['l3arbiya', 's', 'Arabic']],
          tips: [{ when: /^(ana)?kankellem/, say: 'That says "I speak". Wrap the verb: ma + verb + ch.' }, { when: /ghadi/, say: 'ghadi is the future. This sentence is present.' }] }
      ]
    }
  ]
};

/* ── English for Arabic speakers (taught in Arabic, or in English if the app is in English) ── */
const GRAM_EN = {
  lang: 'en',
  lessons: [
    {
      id: 'en-be', title: E('The missing verb', 'الفعل المفقود'), sub: E('am, is, are', 'am · is · are'),
      steps: [
        { t: 'idea', eyebrow: E('NEW IDEA', 'فكرة جديدة'), title: E('Arabic skips it. English needs it.', 'العربية تحذفه. والإنجليزية تحتاجه.'), big: 'am · is · are',
          lines: [E('In Arabic you say «أنا طالب» with no verb.', 'نقول بالعربية «أنا طالب» بدون فعل.'), E('In English you add a small word in the middle.', 'وفي الإنجليزية نضيف كلمة صغيرة في المنتصف.')] },
        { t: 'idea', eyebrow: E('WHICH ONE?', 'أيّها نستخدم؟'), title: E('Each person has its own.', 'لكل ضمير كلمته.'), rows: [
          ROW(E('I', 'أنا'), E('I am a student', 'أنا طالب'), [['I', 's'], ['am', 'a']]),
          ROW(E('he, she, it', 'هو، هي'), E('She is a doctor', 'هي طبيبة'), [['she', 's'], ['is', 'a']]),
          ROW(E('you, we, they', 'أنت، نحن، هم'), E('They are friends', 'هم أصدقاء'), [['they', 's'], ['are', 'a']])
        ] },
        { t: 'pick', prompt: 'هي طبيبة', before: 'She', after: 'a doctor', options: ['am', 'is', 'are'], answer: 'is' },
        { t: 'tiles', prompt: 'هم أصدقاء', target: [['They', 's'], ['are', 'a'], ['friends', 's']], extra: ['is'] },
        { t: 'pick', prompt: 'أنا طالب', before: 'I', after: 'a student', options: ['am', 'is', 'are'], answer: 'am' },
        { t: 'tiles', prompt: 'هي طبيبة', target: [['She', 's'], ['is', 'a'], ['a', 's'], ['doctor', 's']], extra: ['are'] },
        { t: 'word', prompt: 'هم أصدقاء', before: 'They', after: 'friends', answer: 'are', accept: ['they {are|re} friends', 'are'], options: ['are', 'is', 'am'],
          tips: [{ when: /^(they)?is$|they is/, say: E('"is" is for he, she and it. They takes are.', '«is» لـ he وshe وit. أما they فتأخذ are.') }] },
        { t: 'type', prompt: 'هي طبيبة', accept: ['she is a doctor', 'she\'s a doctor', 'she s a doctor'],
          pieces: [['She', 's', E('she', 'هي')], ['is', 'a', E('verb', 'الفعل')], ['a', 's', E('a', 'a')], ['doctor', 's', E('doctor', 'طبيبة')]],
          tips: [{ when: /she (am|are) a doctor/, say: E('With she, the small word is "is".', 'مع she الكلمة الصغيرة هي «is».') }, { when: /^she a doctor/, say: E('Do not skip the small word. English needs it: She ___ a doctor.', 'لا تحذف الكلمة الصغيرة. الإنجليزية تحتاجها: She ___ a doctor.') }] }
      ]
    },
    {
      id: 'en-helper', title: E('The helper word', 'كلمة المساعد'), sub: E("don't, doesn't, didn't, won't", "don't · doesn't · didn't · won't"),
      steps: [
        { t: 'idea', eyebrow: E('NEW IDEA', 'فكرة جديدة'), title: E('Say no with a helper word.', 'للنفي نضع كلمة المساعد قبل الفعل'), facts: [
          [E('Now', 'الآن'), E('helper before the verb', 'المساعد قبل الفعل'), "don't", 'I / you / we / they'],
          [E('Now', 'الآن'), E('helper before the verb', 'المساعد قبل الفعل'), "doesn't", 'he / she / it'],
          [E('Past', 'الماضي'), E('helper before the verb', 'المساعد قبل الفعل'), "didn't", ''],
          [E('Future', 'المستقبل'), E('helper before the verb', 'المساعد قبل الفعل'), "won't", '']
        ] },
        { t: 'mistake', eyebrow: E('WATCH OUT', 'انتبه'), title: E('After the helper, the verb goes back to normal.', 'بعد المساعد يرجع الفعل لشكله الأصلي'), wrong: "She didn't went", right: "She didn't go" },
        { t: 'pick', prompt: 'هو لا يتكلم الفرنسية', before: 'He', after: 'speak French', options: ["don't", "doesn't", "didn't"], answer: "doesn't" },
        { t: 'tiles', prompt: 'هو لا يتكلم الفرنسية', target: [['He', 's'], ["doesn't", 'a'], ['speak', 's'], ['French', 's']], extra: ["don't", 'speaks'] },
        { t: 'pick', prompt: 'هي لم تذهب إلى المدرسة', before: "She didn't", after: 'to school', options: ['go', 'went', 'goes'], answer: 'go' },
        { t: 'pick', prompt: 'نحن لن نأتي غدًا', before: 'We', after: 'come tomorrow', options: ["won't", "didn't", "doesn't"], answer: "won't" },
        { t: 'word', prompt: 'هو لا يتكلم الفرنسية', before: 'He', after: 'speak French', answer: "doesn't", accept: ["he {doesn't|does not|doesnt} speak french", "{doesn't|does not|doesnt}"], options: ["doesn't", "don't", "didn't"],
          tips: [{ when: /do not/, say: E("With he, she and it we use doesn't, not don't.", "مع he وshe وit نستخدم doesn't وليس don't.") }] },
        { t: 'type', prompt: 'هو لا يتكلم الفرنسية', accept: ["he {doesn't|does not|doesnt} speak french"],
          pieces: [['He', 's', E('he', 'هو')], ["doesn't", 'a', E('helper', 'المساعد')], ['speak', 's', E('speak', 'يتكلم')], ['French', 's', E('French', 'الفرنسية')]],
          tips: [{ when: /^he do not/, say: E("With he, she and it we use doesn't, not don't.", "مع he وshe وit نستخدم doesn't وليس don't.") }, { when: /speaks/, say: E("After the helper the verb goes back to normal: speak, not speaks.", 'بعد المساعد يرجع الفعل لشكله الأصلي: speak وليس speaks.') }] }
      ]
    }
  ]
};
const gramFor = name => ({ 'Egyptian Arabic': GRAM_EG, 'Moroccan Darija': GRAM_DJ, 'American English': GRAM_EN, 'British English': GRAM_EN }[name] || null);
const GRAM_UNLOCK = 4; // lessons to finish before grammar opens

/* ───────────── Grammar track: answer checking ─────────────
   Forgiving on purpose: capitals, punctuation, spacing, apostrophes, contractions and the usual spelling variants all count.
   One slip of a letter gets "Almost". The wrong word is a real mistake and gets a hint. */
const gNormBase = s => String(s || '').toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.,!?؟،;:"“”()]/g, ' ').replace(/\s+/g, ' ').trim();
const gContract = s => s
  .replace(/\b(do|does|did|is|are|was|were|has|have|had|would|could|should)n'?t\b/g, '$1 not')
  .replace(/\bwon'?t\b/g, 'will not').replace(/\bcan'?t\b/g, 'can not').replace(/\bcannot\b/g, 'can not')
  .replace(/\b(she|he|it|that|there|what)'s\b/g, '$1 is').replace(/\b(i)'m\b/g, '$1 am').replace(/\b(you|we|they)'re\b/g, '$1 are');
const G_ALIAS = [
  [/\b(3|aa|a)?ara?b(y|i|ee|ey)\b/g, '3arabi'],
  [/\bshw\w{0,2}y\w{0,3}\b/g, 'shwayya'],
  [/\b(embare7|embarah|embareh|imbare7|embarreh|embarrah)\b/g, 'embare7'],
  [/\b(bokra|bukra|bokrah|bokrah)\b/g, 'bokra'],
  [/\b(l3arbiya|l3arabiya|larbiya|l3arbia|3arbiya)\b/g, 'l3arbiya'],
  [/\b(chwiya|chwia|shwiya|chwya)\b/g, 'chwiya'],
  [/\b(lbare7|lbarh|lbareh|lbarah)\b/g, 'lbare7'],
  [/\b(ghedda|ghada|ghdda|ghedda)\b/g, 'ghedda']
];
const gPrep = (s, lang) => {
  let n = gNormBase(s);
  if (lang === 'en') return gContract(n);
  n = n.replace(/'/g, '');
  G_ALIAS.forEach(([re, to]) => { n = n.replace(re, to); });
  return n.replace(/\s+/g, '');
};
const gExpand = p => {
  const m = /\{([^{}]*)\}/.exec(p);
  if (!m) return [p];
  return m[1].split('|').flatMap(o => gExpand(p.slice(0, m.index) + o + p.slice(m.index + m[0].length)));
};
// A typo is a doubled letter dropped or added, or two neighbouring letters swapped. A different letter is a real mistake
// (ba and bi, or hatkallem and batkallem, mean different things), so it is never forgiven as a typo.
const gTypo = (a, b) => {
  if (a === b) return true;
  for (let i = 0; i < a.length - 1; i++) {
    if (a[i] === a[i + 1] && a.slice(0, i) + a.slice(i + 1) === b) return true;
    if (a.slice(0, i) + a[i + 1] + a[i] + a.slice(i + 2) === b) return true;
  }
  for (let i = 0; i < b.length - 1; i++) if (b[i] === b[i + 1] && b.slice(0, i) + b.slice(i + 1) === a) return true;
  return false;
};
// → { kind: 'empty' | 'ok' | 'almost' | 'bad', tip }
const gCheck = (step, raw) => {
  const got = gPrep(raw, step.lang);
  if (!got) return { kind: 'empty' };
  const accepts = step.accept.flatMap(gExpand).map(a => gPrep(a, step.lang));
  if (accepts.includes(got)) return { kind: 'ok' };
  const hit = (step.tips || []).find(t => t.when.test(got));
  if (hit) return { kind: 'bad', tip: hit.say };
  if (got.length >= 5 && accepts.some(a => gTypo(a, got))) return { kind: 'almost' };
  return { kind: 'bad', tip: null };
};
const gAnswerText = step => gExpand(step.accept[0])[0].replace(/\s+/g, ' ').trim();
const gGlue = parts => parts.map(p => p[0]).join('');
const gTrim = s => String(s).trim();

/* ───────────── Grammar track: screens ───────────── */
const GL = {
  en: {
    gotIt: 'Got it', next: 'Next', check: 'Check', tryAgain: 'Try again', showMe: 'Show me', noHints: 'No hints on this one', typeWord: 'Type the missing word',
    typeIt: 'Type it in your own words.', fillGap: 'FILL THE GAP', buildIt: 'BUILD IT', recall: 'RECALL', youGotIt: 'You got it', almost: 'Almost', notQuite: 'Not quite',
    alsoOk: 'Also correct:', howWorks: 'HOW YOUR SENTENCE WORKS', typeHere: 'Type here', complete: 'GRAMMAR LESSON COMPLETE', perfect: 'Perfect', wellDone: 'Well done',
    back: 'Back to the course', real: 'Nothing was shown to you. That is real recall.', typo: 'So close. Check your spelling.', shown: 'Here is how it goes',
    comesBack: 'This one comes back in a moment.', tapOrder: 'Tap the pieces in order', combo: 'COMBO x', pickOne: 'Pick the right one', retry: 'ONE MORE TRY',
    wrong: 'WRONG', right: 'RIGHT', grammar: 'Grammar', gramSub: 'Verbs, endings and the negative sandwich', gramSubEn: 'The small words Arabic does not have',
    locked: 'Finish lesson 4 to open grammar', start: 'Start', again: 'Again', check2: 'Done', stuck: 'Not sure? The pieces are shown on the last screen.',
    leaveT: 'Leave this lesson?', leaveB: 'Your XP so far is kept, but the lesson will not count as finished.', stay: 'Keep going', leave: 'Leave', xp: 'XP', mistakes: 'mistakes', noMistakes: 'No mistakes. Includes +5 for that.'
  },
  ar: {
    gotIt: 'فهمت', next: 'التالي', check: 'تحقق', tryAgain: 'حاول مرة أخرى', showMe: 'أرني', noHints: 'بدون مساعدة', typeWord: 'اكتب الكلمة الناقصة',
    typeIt: 'اكتب الجملة بنفسك.', fillGap: 'أكمل الفراغ', buildIt: 'ابنِ الجملة', recall: 'تذكّر', youGotIt: 'أحسنت', almost: 'تقريبًا', notQuite: 'ليس تمامًا',
    alsoOk: 'يُقبل أيضًا:', howWorks: 'كيف تعمل جملتك', typeHere: 'اكتب هنا', complete: 'اكتمل درس القواعد', perfect: 'ممتاز', wellDone: 'أحسنت',
    back: 'العودة إلى الدورة', real: 'لم يظهر لك أي شيء. هذا تذكّر حقيقي.', typo: 'قريب جدًا. راجع الإملاء.', shown: 'هكذا تُكتب',
    comesBack: 'ستعود هذه الجملة بعد قليل.', tapOrder: 'اضغط على القطع بالترتيب', combo: 'سلسلة x', pickOne: 'اختر الإجابة الصحيحة', retry: 'محاولة أخرى',
    wrong: 'خطأ', right: 'صحيح', grammar: 'القواعد', gramSub: 'الأفعال والنهايات والنفي', gramSubEn: 'الكلمات الصغيرة التي لا توجد في العربية',
    locked: 'أكمل الدرس 4 لفتح القواعد', start: 'ابدأ', again: 'مرة أخرى', check2: 'تم', stuck: '',
    leaveT: 'تريد مغادرة الدرس؟', leaveB: 'تبقى نقاطك، لكن الدرس لن يُحتسب مكتملًا.', stay: 'تابع', leave: 'غادر', xp: 'XP', mistakes: 'أخطاء', noMistakes: 'بدون أخطاء. تشمل +5 لذلك.'
  }
};
const gl = k => (UI_AR ? GL.ar[k] : GL.en[k]);
const loc = x => (x && typeof x === 'object' && !Array.isArray(x) && 'en' in x ? (UI_AR ? x.ar : x.en) : x);
const GBORDER = '#4A431A', GPICK = '#3A3010', GTILE = '#5A5320', GDARK = '#12100A', GEDGE = '#A87E00', GCREAM = '#FFF6DA';
const gLtr = { direction: 'ltr' };

const GShake = ({ n, children, style }) => {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!n || reduceMotion()) return;
    v.setValue(0);
    Animated.sequence([8, -8, 6, -6, 0].map(x => Animated.timing(v, { toValue: x, duration: 45, useNativeDriver: false }))).start();
  }, [n]);
  return <Animated.View style={[style, { transform: [{ translateX: v }] }]}>{children}</Animated.View>;
};

const GPiece = ({ text, kind, size = 19, ghost, hint, dim }) => (
  <View style={{ minHeight: size * 2.3, paddingHorizontal: size * 0.75, borderRadius: 13, alignItems: 'center', justifyContent: 'center',
    backgroundColor: ghost ? 'transparent' : kind === 'a' ? Y : GPICK, borderWidth: kind === 'a' && !ghost ? 0 : 2,
    borderColor: ghost ? GBORDER : hint ? Y : GTILE, opacity: dim ? 0.3 : 1, ...(hint && isWeb ? { boxShadow: '0 0 14px #FFC400' } : null) }}>
    <RNText style={{ color: ghost ? 'transparent' : kind === 'a' ? BG : GCREAM, fontWeight: '900', fontSize: size }}>{gTrim(text)}</RNText>
  </View>
);

const GBtn = ({ label, onPress, outline, disabled }) => (
  <TouchableOpacity activeOpacity={0.85} onPress={onPress} disabled={disabled}
    style={{ marginTop: 16, borderRadius: 18, paddingVertical: 15, alignItems: 'center', backgroundColor: outline ? CARD : Y, borderWidth: outline ? 3 : 0,
      borderColor: Y, borderBottomWidth: 6, borderBottomColor: outline ? GDARK : GEDGE, opacity: disabled ? 0.45 : 1 }}>
    <RNText style={{ color: outline ? Y : BG, fontWeight: '900', fontSize: 17 }}>{label}</RNText>
  </TouchableOpacity>
);

const GEye = ({ children }) => <RNText style={{ color: Y, fontWeight: '900', fontSize: 12, letterSpacing: UI_AR ? 0 : 3, marginBottom: 10, marginTop: 4 }}>{children}</RNText>;

// the gold hero card (one corner cut off)
const GHero = ({ title, big, lines }) => (
  <View style={{ backgroundColor: Y, borderRadius: 22, padding: 18, paddingBottom: 22, borderBottomWidth: 7, borderBottomColor: GEDGE, overflow: 'hidden' }}>
    <View style={{ position: 'absolute', top: 0, [UI_AR ? 'left' : 'right']: 0, width: 0, height: 0, borderStyle: 'solid', borderTopWidth: 44, [UI_AR ? 'borderRightWidth' : 'borderLeftWidth']: 44,
      borderTopColor: BG, [UI_AR ? 'borderRightColor' : 'borderLeftColor']: 'transparent' }} />
    <RNText style={{ color: '#46380A', fontWeight: '900', fontSize: 15, marginBottom: 8, [UI_AR ? 'paddingLeft' : 'paddingRight']: 36 }}>{title}</RNText>
    {!!big && <RNText style={[gLtr, { color: BG, fontWeight: '900', fontSize: 32, marginBottom: 8, textAlign: UI_AR ? 'right' : 'left' }]}>{big}</RNText>}
    {(lines || []).map((l, i) => <RNText key={i} style={{ color: '#46380A', fontSize: 14.5, lineHeight: 21, fontWeight: i ? '600' : '800' }}>{loc(l)}</RNText>)}
  </View>
);

const GRow = ({ r }) => (
  <View style={{ backgroundColor: CARD, borderWidth: 2, borderColor: GBORDER, borderRadius: 18, padding: 12, marginTop: 10 }}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
      <RNText style={{ color: Y, fontWeight: '900', fontSize: 13 }}>{loc(r.who)}</RNText>
      <RNText style={{ color: MUTED, fontSize: 13, fontWeight: '600' }}>{loc(r.en)}</RNText>
    </View>
    <View style={[gLtr, { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' }]}>
      {r.parts.map((p, i) => <View key={i} style={{ marginRight: 4, marginBottom: 4 }}><GPiece text={p[0]} kind={p[1]} size={17} /></View>)}
      <RNText style={{ color: MUTED, fontWeight: '800', fontSize: 15, marginHorizontal: 6 }}>=</RNText>
      <RNText style={{ color: GCREAM, fontWeight: '900', fontSize: 18 }}>{gTrim(gGlue(r.parts))}</RNText>
    </View>
  </View>
);

const GFact = ({ f }) => (
  <View style={{ backgroundColor: CARD, borderWidth: 2, borderColor: GBORDER, borderRadius: 18, padding: 14, marginTop: 10 }}>
    <RNText style={{ color: Y, fontWeight: '900', fontSize: 13 }}>{loc(f[0])}</RNText>
    <RNText style={{ color: MUTED, fontSize: 13.5, fontWeight: '600', marginTop: 3 }}>{loc(f[1])}</RNText>
    <View style={[gLtr, { flexDirection: 'row', alignItems: 'center', marginTop: 8 }]}><View style={{ backgroundColor: Y, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 5 }}>
      <RNText style={{ color: BG, fontWeight: '900', fontSize: 17 }}>{f[2]}</RNText></View>
      {!!f[3] && <RNText style={{ color: MUTED, fontWeight: '700', fontSize: 14, marginLeft: 12 }}>{f[3]}</RNText>}</View>
  </View>
);

const GIdea = ({ step, onDone }) => (
  <View>
    <GEye>{loc(step.eyebrow)}</GEye>
    <OnbPop delay={40}><GHero title={loc(step.title)} big={step.big} lines={step.lines} /></OnbPop>
    {(step.rows || []).map((r, i) => <OnbRise key={`r${i}`} delay={420 + i * 230}><GRow r={r} /></OnbRise>)}
    {(step.facts || []).map((f, i) => <OnbRise key={`f${i}`} delay={420 + i * 300}><GFact f={f} /></OnbRise>)}
    <GBtn label={gl('gotIt')} onPress={onDone} />
  </View>
);

// "She didn't went" is struck out, "She didn't go" takes its place
const GMistake = ({ step, onDone }) => (
  <View>
    <GEye>{loc(step.eyebrow)}</GEye>
    <OnbPop delay={40}><GHero title={loc(step.title)} /></OnbPop>
    <OnbRise delay={500}>
      <View style={{ backgroundColor: CARD, borderWidth: 2, borderColor: GBORDER, borderRadius: 18, padding: 14, marginTop: 12 }}>
        <RNText style={{ color: MUTED, fontWeight: '900', fontSize: 11, letterSpacing: UI_AR ? 0 : 2 }}>{gl('wrong')}</RNText>
        <RNText style={[gLtr, { color: MUTED, fontWeight: '900', fontSize: 22, marginTop: 4, textDecorationLine: 'line-through', textAlign: UI_AR ? 'right' : 'left' }]}>{step.wrong}</RNText>
      </View>
    </OnbRise>
    <OnbRise delay={1100}>
      <View style={{ backgroundColor: GPICK, borderWidth: 3, borderColor: Y, borderRadius: 18, padding: 14, marginTop: 10 }}>
        <RNText style={{ color: Y, fontWeight: '900', fontSize: 11, letterSpacing: UI_AR ? 0 : 2 }}>{gl('right')}</RNText>
        <RNText style={[gLtr, { color: Y, fontWeight: '900', fontSize: 24, marginTop: 4, textAlign: UI_AR ? 'right' : 'left' }]}>{step.right}</RNText>
      </View>
    </OnbRise>
    <GBtn label={gl('gotIt')} onPress={onDone} />
  </View>
);

// ma + verb + sh: the two slabs close in on the verb
const GSandwich = ({ step, onDone }) => {
  const k = useRef(new Animated.Value(reduceMotion() ? 1 : 0)).current;
  const [shown, setShown] = useState(!!reduceMotion());
  useEffect(() => {
    const a = Animated.sequence([Animated.delay(450), Animated.spring(k, { toValue: 1, friction: 6, tension: 60, useNativeDriver: false })]);
    a.start();
    const t = setTimeout(() => { setShown(true); playSfx('hit'); }, 1250);
    return () => { a.stop(); clearTimeout(t); };
  }, []);
  const slab = (txt, dir) => (
    <Animated.View style={{ opacity: k.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0, 1, 1] }), transform: [{ translateX: k.interpolate({ inputRange: [0, 1], outputRange: [dir * 120, 0] }) }] }}>
      <View style={{ backgroundColor: Y, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 5, borderBottomColor: GEDGE }}>
        <RNText style={{ color: BG, fontWeight: '900', fontSize: 26 }}>{gTrim(txt)}</RNText>
      </View>
    </Animated.View>
  );
  return (
    <View>
      <GEye>{loc(step.eyebrow)}</GEye>
      <OnbPop delay={40}><GHero title={loc(step.title || 'The negative sandwich')} lines={step.lines} /></OnbPop>
      <View style={{ backgroundColor: CARD, borderWidth: 2, borderColor: GBORDER, borderRadius: 22, paddingVertical: 28, paddingHorizontal: 10, marginTop: 12, alignItems: 'center', overflow: 'hidden' }}>
        <View style={[gLtr, { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }]}>
          {slab(step.left, -1)}
          <View style={{ marginHorizontal: 5, backgroundColor: GPICK, borderWidth: 2, borderColor: GTILE, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 14 }}>
            <RNText style={{ color: GCREAM, fontWeight: '900', fontSize: 24 }}>{step.mid}</RNText>
          </View>
          {slab(step.right, 1)}
        </View>
        <View style={{ height: 70, alignItems: 'center', justifyContent: 'center', marginTop: 16 }}>
          {shown && <OnbPop><View style={{ alignItems: 'center' }}>
            <RNText style={[gLtr, { color: Y, fontWeight: '900', fontSize: 28 }]}>{step.result}</RNText>
            <RNText style={{ color: MUTED, fontWeight: '700', fontSize: 14, marginTop: 4 }}>{step.gloss}</RNText>
          </View></OnbPop>}
        </View>
      </View>
      <GBtn label={gl('gotIt')} onPress={onDone} />
    </View>
  );
};

const GPrompt = ({ label, prompt, note, children }) => (
  <View style={{ backgroundColor: CARD, borderWidth: 2, borderColor: GBORDER, borderRadius: 22, padding: 16, borderBottomWidth: 6, borderBottomColor: GDARK }}>
    <GEye>{label}</GEye>
    <RNText style={{ color: GCREAM, fontWeight: '900', fontSize: 26, lineHeight: 33 }}>{loc(prompt)}</RNText>
    {!!note && <RNText style={{ color: MUTED, fontSize: 13.5, fontWeight: '700', marginTop: 6 }}>{note}</RNText>}
    {children}
  </View>
);

// Build the sentence from pieces. A wrong piece bounces back at once; there is no Continue button.
const GTiles = ({ step, onDone, onFx }) => {
  const target = step.target;
  const [bank] = useState(() => {
    const items = [...target.map((p, i) => ({ id: `t${i}`, text: p[0], kind: p[1] })), ...(step.extra || []).map((x, i) => ({ id: `x${i}`, text: x, kind: 's' }))];
    const inOrder = s => s.slice(0, target.length).every((x, i) => x.id === `t${i}`);
    let s = shuffle(items);
    for (let k = 0; k < 8 && inOrder(s); k++) s = shuffle(items);
    return s;
  });
  const [placed, setPlaced] = useState([]);
  const [mist, setMist] = useState(0);
  const [shake, setShake] = useState({ id: null, n: 0 });
  const [fin, setFin] = useState(false);
  const want = target[placed.length];
  const tap = it => {
    if (fin || placed.includes(it.id)) return;
    if (it.text === want[0]) {
      const np = [...placed, it.id];
      setPlaced(np);
      playSfx('tick');
      if (np.length === target.length) { setFin(true); onFx('right'); setTimeout(() => onDone({ mist }), 950); }
    } else { setMist(m => m + 1); setShake(s => ({ id: it.id, n: s.n + 1 })); onFx('miss'); }
  };
  const byId = id => bank.find(b => b.id === id);
  return (
    <View>
      <GPrompt label={gl('buildIt')} prompt={step.prompt} note={step.note} />
      <View style={[gLtr, { flexDirection: 'row', flexWrap: 'wrap', marginTop: 16, minHeight: 56, padding: 10, borderRadius: 18, borderWidth: 2, borderColor: fin ? Y : GBORDER, backgroundColor: fin ? GPICK : 'transparent' }]}>
        {target.map((p, i) => (
          <View key={i} style={{ marginRight: 5, marginBottom: 5 }}>
            {placed[i] ? <GPiece text={p[0]} kind={p[1]} /> : <GPiece text={p[0]} kind="s" ghost />}
          </View>
        ))}
      </View>
      {fin ? (
        <OnbPop><RNText style={[gLtr, { color: Y, fontWeight: '900', fontSize: 22, textAlign: 'center', marginTop: 16 }]}>{gTrim(gGlue(target))}</RNText></OnbPop>
      ) : (
        <>
          <RNText style={{ color: MUTED, fontSize: 12, fontWeight: '700', marginTop: 14, marginBottom: 8 }}>{gl('tapOrder')}</RNText>
          <View style={[gLtr, { flexDirection: 'row', flexWrap: 'wrap' }]}>
            {bank.map(it => (
              <GShake key={it.id} n={shake.id === it.id ? shake.n : 0} style={{ marginRight: 8, marginBottom: 8 }}>
                <TouchableOpacity activeOpacity={0.8} disabled={placed.includes(it.id)} onPress={() => tap(it)}>
                  <GPiece text={it.text} kind="s" dim={placed.includes(it.id)} hint={mist >= 3 && it.text === want[0] && !placed.includes(it.id)} />
                </TouchableOpacity>
              </GShake>
            ))}
          </View>
        </>
      )}
    </View>
  );
};

// Fill the gap from a few choices
const GPick = ({ step, onDone, onFx }) => {
  const [opts] = useState(() => shuffle(step.options));
  const [bad, setBad] = useState([]);
  const [ok, setOk] = useState(false);
  const [mist, setMist] = useState(0);
  const [shake, setShake] = useState({ o: null, n: 0 });
  const tap = o => {
    if (ok || bad.includes(o)) return;
    if (o === step.answer) { setOk(true); onFx('right'); setTimeout(() => onDone({ mist }), 900); }
    else { setBad(b => [...b, o]); setMist(m => m + 1); setShake(s => ({ o, n: s.n + 1 })); onFx('miss'); }
  };
  return (
    <View>
      <GPrompt label={gl(step.plain ? 'pickOne' : 'fillGap')} prompt={step.prompt}>
        {!step.plain && (
          <View style={[gLtr, { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', marginTop: 18 }]}>
            {!!step.before && <RNText style={{ color: GCREAM, fontWeight: '800', fontSize: 22, marginRight: 8 }}>{step.before}</RNText>}
            <View style={{ minWidth: 96, minHeight: 46, borderRadius: 13, borderWidth: 2, borderColor: ok ? Y : GTILE, backgroundColor: ok ? Y : 'transparent', borderStyle: ok ? 'solid' : 'dashed', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12 }}>
              {ok && <OnbPop><RNText style={{ color: BG, fontWeight: '900', fontSize: 20 }}>{step.answer}</RNText></OnbPop>}
            </View>
            {!!step.after && <RNText style={{ color: GCREAM, fontWeight: '800', fontSize: 22, marginLeft: 8 }}>{step.after}</RNText>}
          </View>
        )}
      </GPrompt>
      <View style={[gLtr, { flexDirection: 'row', flexWrap: 'wrap', marginTop: 18 }]}>
        {opts.map(o => (
          <GShake key={o} n={shake.o === o ? shake.n : 0} style={{ marginRight: 8, marginBottom: 8 }}>
            <TouchableOpacity activeOpacity={0.8} disabled={ok || bad.includes(o)} onPress={() => tap(o)}>
              <GPiece text={o} kind={ok && o === step.answer ? 'a' : 's'} size={20} dim={bad.includes(o)} />
            </TouchableOpacity>
          </GShake>
        ))}
      </View>
    </View>
  );
};

// Type the missing word, or the whole sentence. No choices, no tiles.
const GType = ({ step, onDone, onFail, onFx }) => {
  const word = step.t === 'word';
  const [val, setVal] = useState('');
  const [res, setRes] = useState(null);
  const [tries, setTries] = useState(0);
  const [shown, setShown] = useState(false);
  const answer = gAnswerText(step);
  const check = () => {
    if (res && res.kind === 'ok') return;
    const r = gCheck(step, val);
    if (r.kind === 'empty') return;
    setRes(r);
    if (r.kind === 'ok') onFx('right'); else { setTries(t => t + 1); onFx('miss'); }
  };
  const label = word ? gl('typeWord') : gl('noHints');
  const tag = (
    <View style={{ alignSelf: 'flex-start', borderWidth: 2, borderColor: Y, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 4, marginBottom: 12 }}>
      <RNText style={{ color: Y, fontWeight: '900', fontSize: 12.5 }}>{label}</RNText>
    </View>
  );
  const okCard = res && res.kind === 'ok';
  return (
    <View>
      <View style={{ backgroundColor: CARD, borderWidth: 2, borderColor: GBORDER, borderRadius: 22, padding: 16, borderBottomWidth: 6, borderBottomColor: GDARK }}>
        {tag}
        <RNText style={{ color: MUTED, fontSize: 16, fontWeight: '600' }}>{word ? '' : (UI_AR && step.lang === 'en' ? 'كيف تقول بالإنجليزية' : 'How would you say')}</RNText>
        <RNText style={{ color: GCREAM, fontWeight: '900', fontSize: 28, lineHeight: 35, marginTop: 4 }}>{loc(step.prompt)}</RNText>
        {word && (
          <View style={[gLtr, { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', marginTop: 14 }]}>
            {!!step.before && <RNText style={{ color: GCREAM, fontWeight: '800', fontSize: 20, marginRight: 8 }}>{step.before}</RNText>}
            <View style={{ width: 90, height: 38, borderRadius: 10, borderBottomWidth: 3, borderBottomColor: okCard ? Y : GTILE, backgroundColor: okCard ? Y : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
              {okCard && <RNText style={{ color: BG, fontWeight: '900', fontSize: 16 }}>{gTrim(step.answer)}</RNText>}
            </View>
            {!!step.after && <RNText style={{ color: GCREAM, fontWeight: '800', fontSize: 20, marginLeft: 8 }}>{step.after}</RNText>}
          </View>
        )}
        {!word && <RNText style={{ color: MUTED, fontSize: 14, fontWeight: '600', marginTop: 10 }}>{gl('typeIt')}</RNText>}
      </View>
      {!okCard && !shown && (
        <>
          <RNTextInput value={val} onChangeText={t => { setVal(t); if (res && res.kind !== 'ok') setRes(null); }} placeholder={gl('typeHere')} placeholderTextColor={MUTED}
            autoCapitalize="none" autoCorrect={false} spellCheck={false} autoFocus returnKeyType="done" onSubmitEditing={check}
            style={[gLtr, { marginTop: 16, backgroundColor: CARD, borderWidth: 3, borderColor: Y, borderRadius: 18, paddingHorizontal: 16, paddingVertical: 16, color: GCREAM, fontSize: 22, fontWeight: '800', textAlign: 'left' }]} />
          {res && res.kind !== 'ok' && (
            <View style={{ marginTop: 12, backgroundColor: CARD, borderWidth: 2, borderColor: GTILE, borderRadius: 18, padding: 14 }}>
              <RNText style={{ color: GCREAM, fontWeight: '900', fontSize: 20 }}>{res.kind === 'almost' ? gl('almost') : gl('notQuite')}</RNText>
              {res.kind === 'almost' && <RNText style={{ color: MUTED, fontSize: 14.5, fontWeight: '600', marginTop: 4 }}>{gl('typo')}</RNText>}
              {res.kind === 'bad' && !!res.tip && <RNText style={{ color: Y, fontSize: 14.5, fontWeight: '800', marginTop: 4 }}>{loc(res.tip)}</RNText>}
            </View>
          )}
          <GBtn label={res && res.kind !== 'ok' ? gl('tryAgain') : gl('check')} onPress={() => { if (res && res.kind !== 'ok') setRes(null); else check(); }} outline={!val.trim()} />
          {tries >= 2 && <GBtn outline label={gl('showMe')} onPress={() => setShown(true)} />}
        </>
      )}
      {okCard && (
        <OnbPop>
          <View style={{ marginTop: 16, backgroundColor: GPICK, borderWidth: 3, borderColor: Y, borderRadius: 22, padding: 16 }}>
            <RNText style={{ color: Y, fontWeight: '900', fontSize: 26 }}>{gl('youGotIt')}</RNText>
            <RNText style={[gLtr, { color: GCREAM, fontWeight: '900', fontSize: 22, marginTop: 8, textAlign: UI_AR ? 'right' : 'left' }]}>{word ? `${step.before} ${gTrim(step.answer)} ${step.after}`.trim() : answer}</RNText>
            {!word && tries === 0 && <RNText style={{ color: MUTED, fontSize: 13.5, fontWeight: '600', marginTop: 8 }}>{gl('real')}</RNText>}
            {!word && !!step.pieces && (
              <View style={{ marginTop: 14 }}>
                <RNText style={{ color: Y, fontWeight: '900', fontSize: 12, letterSpacing: UI_AR ? 0 : 2, marginBottom: 8 }}>{gl('howWorks')}</RNText>
                <View style={[gLtr, { flexDirection: 'row', flexWrap: 'wrap' }]}>
                  {step.pieces.map((p, i) => (
                    <View key={i} style={{ alignItems: 'center', marginRight: 5, marginBottom: 6 }}>
                      <GPiece text={p[0]} kind={p[1]} size={16} />
                      <RNText style={{ color: MUTED, fontSize: 11.5, fontWeight: '700', marginTop: 3 }}>{loc(p[2])}</RNText>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </View>
        </OnbPop>
      )}
      {okCard && <GBtn label={gl('next')} onPress={() => onDone({ mist: tries })} />}
      {shown && (
        <View>
          <View style={{ marginTop: 16, backgroundColor: CARD, borderWidth: 2, borderColor: GTILE, borderRadius: 22, padding: 16 }}>
            <RNText style={{ color: Y, fontWeight: '900', fontSize: 18 }}>{gl('shown')}</RNText>
            <RNText style={[gLtr, { color: GCREAM, fontWeight: '900', fontSize: 22, marginTop: 8, textAlign: UI_AR ? 'right' : 'left' }]}>{answer}</RNText>
            <RNText style={{ color: MUTED, fontSize: 13.5, fontWeight: '600', marginTop: 8 }}>{gl('comesBack')}</RNText>
          </View>
          <GBtn label={gl('next')} onPress={() => onFail({ mist: tries + 1 })} />
        </View>
      )}
    </View>
  );
};

const gXpFor = s => (s.t === 'type' ? 5 : s.t === 'word' ? 3 : s.t === 'tiles' || s.t === 'pick' ? 2 : 0);

/* ───────────── Build sentences (the practice step of each unit) ─────────────
   Made from the unit's own two lessons. Only words taught so far appear, on the same ladder as the Grammar track:
   tiles → fill the gap → type the missing word → type the whole sentence. */
const PRACTICE_UNIT = 2; // lessons per unit
const practiceWords = t => String(t || '').split(/\s+/).map(w => w.replace(/^[.,!?؟،;:"“”()…]+|[.,!?؟،;:"“”()…]+$/g, '')).filter(Boolean);
const buildPracticeLesson = (courseName, u) => {
  const c = ALL_COURSES.find(x => x.name === courseName);
  if (!c) return null;
  const en = c.lang === 'en';
  const taught = c.lessons.slice(0, (u + 1) * PRACTICE_UNIT);
  const unitL = c.lessons.slice(u * PRACTICE_UNIT, (u + 1) * PRACTICE_UNIT);
  const make = (txt, lat, meaning) => {
    const all = String(en ? txt : lat || '').split(/\s+\/\s+/).map(x => x.trim()).filter(Boolean);
    const text = all[0] || '';
    return { text, all, words: practiceWords(text), meaning: String(meaning || '').replace(/\s*\([^)]*\)/g, '').trim() };
  };
  const sents = [];
  unitL.forEach(l => { sents.push(make(l.phrase, l.latin, l.meaning)); sents.push(make(l.reply, l.replyLatin, l.replyMeaning)); });
  const good = sents.filter(x => x.text && x.words.length >= 2 && x.words.length <= 8 && !/\.\.\./.test(x.text) && x.meaning);
  if (!good.length) return null;
  const pool = [];
  taught.forEach(l => [make(l.phrase, l.latin), make(l.reply, l.replyLatin)].forEach(x => x.words.forEach(w => { if (!pool.some(p => p.toLowerCase() === w.toLowerCase())) pool.push(w); })));
  const spare = (s, n) => shuffle(pool.filter(w => !s.words.some(x => x.toLowerCase() === w.toLowerCase()))).slice(0, n);
  const at = i => good[i % good.length];
  const pieces = s => s.words.map(w => [w, 's']);
  const gap = s => { const k = Math.min(s.words.length - 1, Math.max(0, Math.floor(s.words.length / 2))); return { before: s.words.slice(0, k).join(' '), answer: s.words[k], after: s.words.slice(k + 1).join(' ') }; };
  const steps = [];
  const a = at(0), b = at(1), d = at(2), e = at(3);
  steps.push({ t: 'tiles', prompt: a.meaning, target: pieces(a), extra: spare(a, 1) });
  steps.push({ t: 'tiles', prompt: b.meaning, target: pieces(b), extra: spare(b, 1) });
  const g1 = gap(d);
  steps.push({ t: 'pick', prompt: d.meaning, before: g1.before, after: g1.after, answer: g1.answer, options: [g1.answer, ...spare(d, 2)], pieces: pieces(d) });
  const g2 = gap(e);
  steps.push({ t: 'word', prompt: e.meaning, before: g2.before, after: g2.after, answer: g2.answer, accept: [...e.all, g2.answer], options: [g2.answer, ...spare(e, 2)], pieces: pieces(e) });
  steps.push({ t: 'type', prompt: a.meaning, accept: a.all, pieces: pieces(a) });
  steps.push({ t: 'type', prompt: d.meaning, accept: d.all, pieces: pieces(d) });
  return { id: `unit-${u}`, title: `Build sentences ${u + 1}`, sub: '', lang: en ? 'en' : 'lat', steps };
};

const GrammarStage = ({ course, lessonIdx, lessonOverride, sfxOff, onToggleSfx, award, onLeave, onComplete, onBack }) => {
  const g = lessonOverride ? { lang: lessonOverride.lang } : gramFor(course);
  const lesson = lessonOverride || g.lessons[lessonIdx];
  const [queue, setQueue] = useState(() => lesson.steps.map((s, i) => ({ ...s, lang: g.lang, key: `s${i}` })));
  const [i, setI] = useState(0);
  const [mist, setMist] = useState(0);
  const [xp, setXp] = useState(0);
  const [comboN, setComboN] = useState(0);
  const combo = useRef(0);
  const [fx, setFx] = useState(null);
  const [fin, setFin] = useState(null);
  const [toast, setToast] = useState(null);
  const prog = useRef(new Animated.Value(0)).current;
  useEffect(() => { sfxMuted = !!sfxOff; }, [sfxOff]);
  useEffect(() => { wakeAudio(); sfxCtx(); }, []);
  const fill = fin ? 1 : i / Math.max(1, queue.length);
  useEffect(() => { Animated.timing(prog, { toValue: fill, duration: 360, useNativeDriver: false }).start(); }, [fill]);
  const st = queue[i];
  const onFx = kind => {
    if (kind === 'right') { combo.current += 1; setComboN(combo.current); playSfx('correct'); if (combo.current >= 3) playSfx('combo', Math.min(combo.current, 5)); setFx({ id: Date.now() }); }
    else { combo.current = 0; setComboN(0); playSfx('wrong'); }
  };
  const finish = (extraXp, totalMist) => {
    const perfect = totalMist === 0;
    let bonus = 0;
    if (perfect) { award(5); bonus = 5; }
    setXp(x => x + bonus);
    setFin({ perfect, mist: totalMist });
    onComplete();
    playSfx('win');
  };
  const advance = (q, nextMist) => { if (i + 1 >= q.length) finish(0, nextMist); else { setI(i + 1); playSfx('whoosh'); } };
  const done = ({ mist: m = 0 } = {}) => {
    const base = gXpFor(st);
    const n = base ? (m === 0 ? base : Math.max(1, Math.floor(base / 2))) : 0;
    if (n) { award(n); setXp(x => x + n); setToast({ id: Date.now(), n }); }
    const total = mist + m;
    setMist(total);
    advance(queue, total);
  };
  // A miss sends the learner back down a rung: an easier version comes next, then this one again
  const fail = ({ mist: m = 1 } = {}) => {
    const total = mist + m;
    setMist(total);
    const ease = st.t === 'word'
      ? { t: 'pick', prompt: st.prompt, before: st.before, after: st.after, options: st.options, answer: st.answer, lang: st.lang, key: `${st.key}e${Date.now()}` }
      : { t: 'tiles', prompt: st.prompt, target: st.pieces.map(p => [p[0], p[1]]), extra: [], lang: st.lang, key: `${st.key}e${Date.now()}` };
    const retry = { ...st, key: `${st.key}r${Date.now()}`, retried: true };
    const q = [...queue.slice(0, i + 1), ease, retry, ...queue.slice(i + 1)];
    setQueue(q);
    setI(i + 1);
    playSfx('whoosh');
  };
  const hot = comboN >= 5;
  const body = () => {
    if (fin) {
      return (
        <View style={{ alignItems: 'center', paddingVertical: 20 }}>
          <Medal glyph={fin.perfect ? '★' : '✓'} size={92} />
          <RNText style={{ color: Y, fontWeight: '900', fontSize: 12, letterSpacing: UI_AR ? 0 : 3, marginTop: 18 }}>{gl('complete')}</RNText>
          <RNText style={{ color: '#fff', fontSize: 34, fontWeight: '900', marginTop: 6 }}>{fin.perfect ? gl('perfect') : gl('wellDone')}</RNText>
          <RNText style={{ color: Y, fontSize: 56, fontWeight: '900', marginTop: 6 }}>+{xp} XP</RNText>
          <RNText style={{ color: MUTED, fontSize: 14, fontWeight: '600', marginTop: 6, textAlign: 'center' }}>{fin.perfect ? gl('noMistakes') : `${fin.mist} ${gl('mistakes')}`}</RNText>
          <View style={{ alignSelf: 'stretch' }}><GBtn label={gl('back')} onPress={onBack} /></View>
        </View>
      );
    }
    const common = { key: st.key, step: st, onFx };
    if (st.t === 'idea') return <GIdea key={st.key} step={st} onDone={() => done()} />;
    if (st.t === 'mistake') return <GMistake key={st.key} step={st} onDone={() => done()} />;
    if (st.t === 'sandwich') return <GSandwich key={st.key} step={st} onDone={() => done()} />;
    if (st.t === 'tiles') return <GTiles {...common} onDone={done} />;
    if (st.t === 'pick') return <GPick {...common} onDone={done} />;
    return <GType {...common} onDone={done} onFail={fail} />;
  };
  return (
    <View style={styles.stageFull}>
      <View style={{ maxWidth: 560, width: '100%', alignSelf: 'center', paddingHorizontal: 18, paddingTop: 28 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
          <TouchableOpacity onPress={fin ? onBack : onLeave} style={{ padding: 8 }}><RNText style={{ color: '#fff', fontSize: 20, fontWeight: '900' }}>✕</RNText></TouchableOpacity>
          <View style={{ flex: 1, marginHorizontal: 8, paddingTop: 14 }}>
            {comboN >= 3 && <RNText style={{ position: 'absolute', [UI_AR ? 'left' : 'right']: 0, top: 0, color: hot ? '#FFE680' : Y, fontSize: 10, fontWeight: '800', letterSpacing: UI_AR ? 0 : 0.8 }}>{gl('combo')}{comboN}</RNText>}
            <View style={{ height: 11, borderRadius: 6, backgroundColor: CARD, borderWidth: 1, borderColor: GBORDER, overflow: 'hidden' }}>
              <Animated.View style={{ height: '100%', borderRadius: 6, backgroundColor: hot ? '#FFE680' : Y, width: prog.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }} />
            </View>
          </View>
          <TouchableOpacity onPress={onToggleSfx} style={{ padding: 8 }}><RNText style={{ fontSize: 18 }}>{sfxOff ? '🔇' : '🔊'}</RNText></TouchableOpacity>
          <View style={{ backgroundColor: Y, borderRadius: 14, paddingHorizontal: 10, paddingVertical: 4 }}><RNText style={{ color: BG, fontWeight: '900', fontSize: 14 }}>{xp} XP</RNText></View>
        </View>
        <View style={{ height: 26 }}>{!!toast && <FloatUp key={`gx${toast.id}`} color={Y} size={20}>{`+${toast.n} XP`}</FloatUp>}</View>
      </View>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 18, paddingTop: 4, paddingBottom: 60, maxWidth: 560, width: '100%', alignSelf: 'center' }} keyboardShouldPersistTaps="handled">
        <OnbIn key={fin ? 'fin' : st.key}>{body()}</OnbIn>
      </ScrollView>
      {fx && <Confetti key={`gc${fx.id}`} count={12} />}
    </View>
  );
};

// The Grammar section on a course page
const GrammarList = ({ course, completed, onOpen }) => {
  const g = gramFor(course);
  if (!g) return null;
  const open = !!completed[`${course}-${GRAM_UNLOCK - 1}`];
  const en = g === GRAM_EN;
  return (
    <View style={{ marginBottom: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
        <View style={{ flex: 1, height: 1, backgroundColor: GBORDER }} />
        <RNText style={{ color: Y, fontWeight: '800', fontSize: 10, letterSpacing: UI_AR ? 0 : 1, marginHorizontal: 8 }}>{gl('grammar').toUpperCase()}</RNText>
        <View style={{ flex: 1, height: 1, backgroundColor: GBORDER }} />
      </View>
      <RNText style={{ color: MUTED, fontSize: 12, textAlign: 'center', marginBottom: 8 }}>{en ? gl('gramSubEn') : gl('gramSub')}</RNText>
      {g.lessons.map((l, i) => {
        const doneG = !!completed[`${course}-g${i}`];
        const prevDone = i === 0 || !!completed[`${course}-g${i - 1}`];
        const can = open && prevDone;
        return (
          <TouchableOpacity key={l.id} activeOpacity={0.85} disabled={!can} onPress={() => onOpen(i)}
            style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: CARD, borderWidth: 2, borderColor: doneG ? Y : GBORDER, borderRadius: 16, padding: 12, marginBottom: 8, opacity: can ? 1 : 0.5 }}>
            <View style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: doneG ? Y : GPICK, alignItems: 'center', justifyContent: 'center', marginRight: 12, marginLeft: 0 }}>
              <RNText style={{ color: doneG ? BG : MUTED, fontWeight: '900', fontSize: 15 }}>{doneG ? '✓' : can ? String(i + 1) : '🔒'}</RNText>
            </View>
            <View style={{ flex: 1 }}>
              <RNText style={{ color: '#fff', fontWeight: '800', fontSize: 14 }}>{loc(l.title)}</RNText>
              <RNText style={{ color: MUTED, fontSize: 11.5, marginTop: 2 }}>{loc(l.sub)}</RNText>
            </View>
            {can && <RNText style={{ color: Y, fontWeight: '900', fontSize: 13 }}>{doneG ? gl('again') : gl('start')}</RNText>}
          </TouchableOpacity>
        );
      })}
      {!open && <RNText style={{ color: MUTED, fontSize: 11.5, textAlign: 'center' }}>{gl('locked')}</RNText>}
    </View>
  );
};

// Lesson game screen: full-screen, a title card, sounds, instant reveals, confetti and combo praise
const LessonStage = ({ flow, c, l, say, autoVoice, noListen, onToggleListen, sfxOff, onToggleSfx, onLeave, onNext, onCombo, onAsk }) => {
  const [intro, setIntro] = useState(true);
  const [fx, setFx] = useState(null);
  const combo = useRef(0);
  const [comboN, setComboN] = useState(0);
  const [banner, setBanner] = useState(null);
  const [slam, setSlam] = useState(null);
  useEffect(() => { if (!slam) return undefined; const t = setTimeout(() => setSlam(null), 1100); return () => clearTimeout(t); }, [slam]);
  const prog = useRef(new Animated.Value(0)).current;
  const pop = useRef(new Animated.Value(reduceMotion() ? 1 : 0.4)).current;
  useEffect(() => { sfxMuted = !!sfxOff; }, [sfxOff]);
  useEffect(() => {
    wakeAudio(); sfxCtx(); playSfx('whoosh');
    Animated.spring(pop, { toValue: 1, friction: 6, tension: 110, useNativeDriver: false }).start();
    const t = setTimeout(() => setIntro(false), 1600);
    return () => clearTimeout(t);
  }, []);
  const st = flow.steps[flow.step];
  const stepSfx = useRef(true);
  useEffect(() => { if (stepSfx.current) { stepSfx.current = false; return; } playSfx('whoosh'); }, [flow.step]);
  const onFx = kind => {
    if (kind === 'right') {
      combo.current += 1;
      setComboN(combo.current); if (onCombo) onCombo(combo.current);
      playSfx('correct'); if (combo.current >= 3) playSfx('combo', Math.min(combo.current, 5));
      setFx({ kind, id: Date.now(), n: combo.current });
      setSlam({ id: Date.now(), word: praise(combo.current) });
    } else if (kind === 'wrong') { combo.current = 0; setComboN(0); playSfx('wrong'); setFx({ kind, id: Date.now() }); }
    else if (kind === 'pair') playSfx('correct');
    else if (kind === 'miss') { combo.current = 0; setComboN(0); playSfx('wrong'); }
  };
  const PRAISE = ['Nicely done!', 'Great job!', 'Awesome!', 'Correct!', 'Well done!', 'Nice one!'];
  const onBanner = b => {
    const n = combo.current;
    const title = !b.ok ? (b.title || 'Almost there') : b.title || (n >= 5 ? `Unstoppable! Combo x${n}` : n >= 3 ? `On fire! Combo x${n}` : PRAISE[Math.floor(Math.random() * PRAISE.length)]);
    setBanner({ ok: b.ok, title, text: b.text, go: b.go, say: b.say });
  };
  useEffect(() => { setBanner(null); }, [flow.step]);
  const hot = comboN >= 5;
  const fillTo = intro ? 0 : Math.min(1, (flow.step + (banner ? 1 : 0)) / Math.max(1, flow.steps.length));
  useEffect(() => { Animated.timing(prog, { toValue: fillTo, duration: 380, useNativeDriver: false }).start(); }, [fillTo]);
  const lastStep = flow.step === flow.steps.length - 1 && flow.steps[flow.step].type !== 'teach';
  const sayC = (t, slow, quiet) => say(t, c.name, slow, quiet);
  const STEP_LABEL = { teach: 'LEARN IT', words: 'MORE EXPRESSIONS', match: 'MATCH THE PAIRS', listen: noListen ? 'READ AND CHOOSE' : 'LISTEN AND CHOOSE', build: 'BUILD THE SENTENCE', check: 'QUICK CHECK' };
  const stepLabel = t => (lastStep && t !== 'teach' && t !== 'words' ? 'LAST ONE' : STEP_LABEL[t] || '');
  const big = { color: '#fff', fontWeight: '900', textAlign: 'center' };
  return (
    <View style={styles.stageFull}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 18, paddingTop: 28, paddingBottom: banner ? 200 : 18, maxWidth: 560, width: '100%', alignSelf: 'center' }} keyboardShouldPersistTaps="handled">
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <TouchableOpacity onPress={onLeave} style={{ padding: 8 }}><Text style={{ color: '#fff', fontSize: 20, fontWeight: '900' }}>✕</Text></TouchableOpacity>
          <View style={{ flex: 1, marginHorizontal: 8, paddingTop: 14 }}>
            {comboN >= 3 && <Text style={{ position: 'absolute', right: 0, top: 0, color: hot ? '#FFE680' : Y, fontSize: 10, fontWeight: '800', letterSpacing: 0.8 }}>COMBO x{comboN}</Text>}
            <View style={{ height: 11, borderRadius: 6, backgroundColor: CARD, borderWidth: 1, borderColor: '#4A431A', overflow: 'hidden' }}>
              <Animated.View style={[{ height: '100%', borderRadius: 6, backgroundColor: hot ? '#FFE680' : Y, width: prog.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }, hot && isWeb ? { boxShadow: '0 0 12px #FFC400' } : null]} />
            </View>
          </View>
          <TouchableOpacity onPress={onToggleSfx} style={{ padding: 8 }}><Text style={{ fontSize: 20 }}>{sfxOff ? '🔇' : '🔊'}</Text></TouchableOpacity>
        </View>
        {intro ? (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 420 }}>
            <Animated.View style={{ alignItems: 'center', transform: [{ scale: pop }], opacity: pop.interpolate({ inputRange: [0.4, 1], outputRange: [0, 1] }) }}>
              <Text style={[big, { fontSize: 18, letterSpacing: 3, color: Y }]}>LESSON {flow.idx + 1}</Text>
              <Text style={[big, { fontSize: 36, marginTop: 10, lineHeight: 42 }]}>{l.title}</Text>
              <Text style={[big, { fontSize: 16, marginTop: 14, opacity: 0.8 }]}>{c.flag}  {c.name}</Text>
            </Animated.View>
          </View>
        ) : (
          <OnbIn key={flow.step}>
            <Text style={[styles.eyebrow, { marginTop: 6 }]}>{stepLabel(st.type)}</Text>
            <View style={{ height: 36, justifyContent: 'center' }}>
              {!!flow.toast && <FloatUp key={`xp${flow.toast.id}`} color={Y} size={24}>{`+${flow.toast.amt} XP`}</FloatUp>}
            </View>
            <View style={styles.stageCard}>
              {st.type === 'teach' && <TeachStep key={flow.step} step={st} lesson={l} course={c} autoVoice={autoVoice && !noListen} onSay={sayC} onDone={() => onNext(0)} onAsk={onAsk} />}
              {st.type === 'words' && <WordsStep key={flow.step} step={st} onSay={sayC} onDone={() => onNext(0)} />}
              {st.type === 'match' && <MatchStep key={flow.step} step={st} onSay={sayC} onDone={onNext} onFx={onFx} onBanner={onBanner} />}
              {(st.type === 'listen' || st.type === 'check') && <PickStep key={flow.step} step={st} kind={st.type === 'listen' && noListen ? 'read' : st.type} autoVoice={autoVoice && !noListen} onSay={sayC} onDone={onNext} onFx={onFx} onToggleListen={st.type === 'listen' ? onToggleListen : undefined} onBanner={onBanner} />}
              {st.type === 'build' && <BuildStep key={flow.step} step={st} rtl={c.lang === 'ar'} onSay={t => say(t, c.name)} onDone={onNext} onFx={onFx} onBanner={onBanner} />}
            </View>
          </OnbIn>
        )}
      </ScrollView>
      {fx && fx.kind === 'right' && <Confetti key={`cf${fx.id}`} count={16} />}
      {!!slam && (
        <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 150, alignItems: 'center' }}>
          <PopIn key={`sl${slam.id}`}><Text style={{ color: Y, fontSize: 40, fontWeight: '900', letterSpacing: 2 }}>{slam.word}</Text></PopIn>
        </View>
      )}
      {banner && (
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: banner.ok ? '#1F3A12' : '#3A1A12', borderTopWidth: 2, borderTopColor: banner.ok ? '#7BD34A' : '#E5604A', paddingHorizontal: 18, paddingTop: 16, paddingBottom: 24, zIndex: 80 }}>
          <View style={{ maxWidth: 560, width: '100%', alignSelf: 'center' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}><Text style={{ color: banner.ok ? '#7BD34A' : '#FF8A75', fontSize: 18, fontWeight: '800' }}>{banner.ok ? '✓ ' : '✕ '}</Text><Text style={{ color: banner.ok ? '#7BD34A' : '#FF8A75', fontSize: 18, fontWeight: '800' }}>{banner.title}</Text>{!!banner.say && <TouchableOpacity onPress={() => sayC(banner.say)} accessibilityLabel="Hear it again" style={{ marginLeft: 12, padding: 4 }}><Text style={{ fontSize: 18 }}>🔊</Text></TouchableOpacity>}</View>
            {!!banner.text && <Text style={{ color: '#fff', fontSize: 14, marginTop: 4 }}>{banner.text}</Text>}
            <TouchableOpacity activeOpacity={0.85} onPress={() => { const go = banner.go; setBanner(null); go(); }}
              style={{ marginTop: 12, backgroundColor: banner.ok ? '#7BD34A' : '#E5604A', borderRadius: 999, paddingVertical: 14, alignItems: 'center', borderBottomWidth: 4, borderBottomColor: banner.ok ? '#3B6E1D' : '#9A3A28' }}>
              <Text style={{ color: '#10200a', fontSize: 16, fontWeight: '900' }}>Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

// Lesson finished: a badge mark, the XP counting up, confetti and a fanfare
const fmtTime = n => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
const StatTile = ({ label, value, color, last }) => (
  <View style={{ flex: 1, marginRight: last ? 0 : 8, borderWidth: 2, borderColor: color, borderRadius: 14, overflow: 'hidden', backgroundColor: CARD }}>
    <View style={{ backgroundColor: color, paddingVertical: 4, alignItems: 'center' }}><Text style={{ color: BG, fontSize: 9, fontWeight: '800', letterSpacing: 0.8 }}>{label}</Text></View>
    <View style={{ paddingVertical: 12, alignItems: 'center' }}><Text style={{ color: '#fff', fontSize: 20, fontWeight: '900' }}>{value}</Text></View>
  </View>
);
/* ───────────── Streak moment: shown once a day, after the first lesson of the day, when the streak ticks up ───────────── */
const STREAK_MILESTONES = [3, 7, 14, 30, 60, 100];
const MEDAL_FROM = 30;
const streakMomentText = n => {
  if (n >= 100) return ['100 DAYS', 'Very few people get here. You did it one day at a time.'];
  if (n >= 60) return ['60 DAYS', 'Two months of showing up. That is a real habit.'];
  if (n >= 30) return ['30 DAYS', 'Most people never get here. You did, one day at a time.'];
  if (n >= 14) return ['TWO WEEKS IN A ROW', 'Two weeks of learning. That is serious.'];
  if (n >= 7) return ['A WEEK IN A ROW', '7 days of learning. That is a real habit.'];
  return ['3 DAYS IN A ROW', 'Three days. The habit is starting.'];
};
const StreakMoment = ({ n, name, week, freezeEarned, nextFreezeAt, onContinue }) => {
  const milestone = STREAK_MILESTONES.includes(n);
  const medal = n >= MEDAL_FROM && milestone;
  const [title, line] = streakMomentText(n);
  const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  return (
    <View style={styles.stageFull}>
      <ScrollView contentContainerStyle={[styles.content, { maxWidth: 560, width: '100%', alignSelf: 'center', paddingTop: 48, alignItems: 'center' }]}>
        <Text style={[styles.brand, { textAlign: 'center', marginBottom: 24 }]}>BEYT <Text style={{ color: Y }}>AL-LAHJAT</Text></Text>
        <PopIn>
          <View style={{ width: 150, height: 150, borderRadius: 75, alignItems: 'center', justifyContent: 'center', backgroundColor: medal ? Y : '#3A300A', borderWidth: medal ? 10 : 4, borderColor: medal ? '#FFE27A' : Y }}>
            <Text style={{ color: medal ? BG : Y, fontSize: n >= 100 ? 52 : 70, fontWeight: '900' }}>{n}</Text>
          </View>
        </PopIn>
        <Text style={{ color: Y, fontSize: 16, fontWeight: '900', letterSpacing: 2, marginTop: 20 }}>{milestone ? title : 'DAY STREAK'}</Text>
        <Text style={[styles.body, { textAlign: 'center', marginTop: 8 }]}>{milestone ? line : (name ? `You came back. Nice one, ${name}.` : 'You came back. Nice one.')}</Text>
        {!medal && (
          <Card style={{ alignSelf: 'stretch', marginTop: 22 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              {week.map((d, i) => (
                <View key={i} style={{ alignItems: 'center', flex: 1 }}>
                  <Text style={[styles.tiny, { fontWeight: '800' }]}>{DAYS[i]}</Text>
                  <View style={{ width: 30, height: 30, borderRadius: 15, marginTop: 6, alignItems: 'center', justifyContent: 'center', backgroundColor: d.done ? Y : '#2E2A12', borderWidth: 2, borderColor: d.today ? Y : '#4A431A' }}>
                    {d.done ? <Text style={{ color: BG, fontWeight: '900', fontSize: 14 }}>✓</Text> : null}
                  </View>
                </View>
              ))}
            </View>
            {!freezeEarned && !!nextFreezeAt && <Text style={[styles.tiny, { textAlign: 'center', marginTop: 12 }]}>{`Day ${nextFreezeAt} earns you a streak freeze`}</Text>}
          </Card>
        )}
        {freezeEarned && (
          <Card style={{ alignSelf: 'stretch', marginTop: 16 }}>
            <Text style={{ color: '#fff', fontWeight: '800', fontSize: 15 }}>Streak freeze earned</Text>
            <Text style={styles.tiny}>Miss one day and your streak stays safe. You can hold 2.</Text>
          </Card>
        )}
        {medal && (
          <Card style={{ alignSelf: 'stretch', marginTop: 22 }}>
            <Text style={{ color: '#fff', fontWeight: '800', fontSize: 15, textAlign: 'center' }}>Medal added to your profile</Text>
          </Card>
        )}
        <View style={{ alignSelf: 'stretch', marginTop: 24 }}><Button active onPress={onContinue}>Continue</Button></View>
      </ScrollView>
    </View>
  );
};

const Celebration = ({ sm, sfxOff, onSkip }) => {
  useEffect(() => { sfxMuted = !!sfxOff; wakeAudio(); playSfx('win'); }, []);
  return (
    <View style={styles.stageFull}>
      <TouchableOpacity activeOpacity={1} onPress={onSkip} style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30 }}>
        <Medal glyph={sm.perfect ? '★' : '✓'} size={130} />
        <Text style={[styles.eyebrow, { marginTop: 28, marginBottom: 4 }]}>{sm.last ? 'UNIT COMPLETE' : 'LESSON COMPLETE'}</Text>
        <Text style={{ color: '#fff', fontSize: 38, fontWeight: '900', textAlign: 'center' }}>{sm.perfect ? 'Perfect' : 'Well done'}</Text>
        <Text style={{ color: Y, fontSize: 34, marginTop: 8, letterSpacing: 6 }}>{sm.perfect ? '★★★' : '★★☆'}</Text>
        <Text style={[styles.muted, { textAlign: 'center', marginTop: 6 }]}>{sm.perfect ? 'No mistakes.' : 'Your progress is saved.'}</Text>
      </TouchableOpacity>
      <Confetti count={30} />
    </View>
  );
};
/* ───────────── First session: country, reminders and install, shown after the very first lesson ───────────── */
const countryFlag = code => (code && /^[A-Za-z]{2}$/.test(code) ? String.fromCodePoint(...[...code.toUpperCase()].map(c => 127397 + c.charCodeAt(0))) : '🌍');
const COUNTRIES = [
  ['EG', 'Egypt', 'ar'], ['SA', 'Saudi Arabia', 'ar'], ['AE', 'United Arab Emirates', 'ar'], ['MA', 'Morocco', 'ar'], ['DZ', 'Algeria', 'ar'], ['IQ', 'Iraq', 'ar'], ['LB', 'Lebanon', 'ar'],
  ['JO', 'Jordan', 'ar'], ['SY', 'Syria', 'ar'], ['PS', 'Palestine', 'ar'], ['TN', 'Tunisia', 'ar'], ['LY', 'Libya', 'ar'], ['SD', 'Sudan', 'ar'], ['YE', 'Yemen', 'ar'], ['OM', 'Oman', 'ar'],
  ['KW', 'Kuwait', 'ar'], ['QA', 'Qatar', 'ar'], ['BH', 'Bahrain', 'ar'], ['MR', 'Mauritania', 'ar'], ['SO', 'Somalia', 'ar'], ['DJ', 'Djibouti', 'ar'], ['KM', 'Comoros', 'ar'],
  ['GB', 'United Kingdom', 'en'], ['US', 'United States', 'en'], ['CA', 'Canada', 'en'], ['AU', 'Australia', 'en'], ['IE', 'Ireland', 'en'], ['NZ', 'New Zealand', 'en'], ['IN', 'India', 'en'],
  ['PK', 'Pakistan', 'en'], ['TR', 'Türkiye', 'en'], ['FR', 'France', 'en'], ['DE', 'Germany', 'en'], ['ES', 'Spain', 'en'], ['IT', 'Italy', 'en'], ['NL', 'Netherlands', 'en'], ['SE', 'Sweden', 'en'],
  ['BR', 'Brazil', 'en'], ['NG', 'Nigeria', 'en'], ['ZA', 'South Africa', 'en'], ['MY', 'Malaysia', 'en'], ['ID', 'Indonesia', 'en'], ['BD', 'Bangladesh', 'en'], ['IR', 'Iran', 'en']
];
const countryName = code => ((COUNTRIES.find(c => c[0] === code) || [])[1]) || '';
const whoLine = r => (r && r.country ? ` · ${countryFlag(r.country)} ${countryName(r.country) || r.country}` : '') + (r && r.speaks ? ` · ${speaksLabel(r.speaks)}` : '');
const speaksLabel = s => (s === 'ar' ? 'Arabic speaker' : s === 'en' ? 'English speaker' : '');

const StepShell = ({ children, bottom }) => (
  <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, zIndex: 70, backgroundColor: BG }}>
    <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20, paddingTop: 36, paddingBottom: 150, maxWidth: 520, width: '100%', alignSelf: 'center' }} keyboardShouldPersistTaps="handled">{children}</ScrollView>
    <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: 16, paddingBottom: 22, backgroundColor: BG, borderTopWidth: 1, borderTopColor: '#4A431A' }}>
      <View style={{ maxWidth: 520, width: '100%', alignSelf: 'center' }}>{bottom}</View>
    </View>
  </View>
);

const AboutStep = ({ name, onName, country, speaks, onPick, onSpeaks, onContinue, onSkip, nameLocked, skipLabel }) => {
  const [q, setQ] = useState('');
  const err = validateName(name);
  const list = q.trim()
    ? COUNTRIES.filter(c => c[1].toLowerCase().includes(q.trim().toLowerCase()))
    : COUNTRIES.slice(0, 7);
  return (
    <StepShell bottom={(
      <>
        <Button active disabled={!!err} onPress={onContinue}>Continue</Button>
        {!!onSkip && <TouchableOpacity onPress={onSkip}><Text style={[styles.linkSmall, { textAlign: 'center', color: MUTED }]}>{skipLabel || 'Skip for now'}</Text></TouchableOpacity>}
      </>
    )}>
      <Text style={styles.onbTitle}>About you</Text>
      <Text style={[styles.muted, { marginBottom: 12 }]}>So friends know who speaks what. Only your country is shown, never a city.</Text>
      {!nameLocked && (
        <>
          <Text style={styles.label}>Your name</Text>
          <TextInput style={styles.input} value={name} onChangeText={onName} maxLength={30} placeholder="Your name" placeholderTextColor={MUTED} />
          {!!err && <Text style={styles.errorText}>{err}</Text>}
        </>
      )}
      <Text style={styles.label}>Where are you from?</Text>
      <TextInput style={styles.input} value={q} onChangeText={setQ} placeholder="Search any country" placeholderTextColor={MUTED} />
      {list.map(c => (
        <TouchableOpacity key={c[0]} activeOpacity={0.85} onPress={() => onPick(c)} accessibilityLabel={c[1]}
          style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: country === c[0] ? '#3A3010' : CARD, borderWidth: country === c[0] ? 2.5 : 1.5, borderColor: country === c[0] ? Y : '#4A431A', borderRadius: 12, paddingVertical: 10, paddingHorizontal: 12, marginBottom: 7 }}>
          <Text style={{ fontSize: 22, marginRight: 12 }}>{countryFlag(c[0])}</Text>
          <Text style={{ flex: 1, color: WHITE, fontWeight: '800', fontSize: 15 }}>{c[1]}</Text>
          {country === c[0] && <Text style={{ color: Y, fontWeight: '900', fontSize: 16 }}>✓</Text>}
        </TouchableOpacity>
      ))}
      {!q.trim() && <Text style={[styles.tiny, { marginBottom: 6 }]}>Not here? Type its name in the search box above.</Text>}
      {!!q.trim() && !list.length && <Text style={styles.muted}>No match. You can skip this and add it later in Profile.</Text>}
      <Text style={styles.label}>I speak</Text>
      <View style={styles.rowWrap}>
        <Button small active={speaks === 'ar'} onPress={() => onSpeaks('ar')}>Arabic</Button>
        <Button small active={speaks === 'en'} onPress={() => onSpeaks('en')}>English</Button>
      </View>
    </StepShell>
  );
};

const REMIND_TIMES = [[8, '8:00 am'], [13, '1:00 pm'], [19, '7:00 pm'], [21, '9:00 pm']];
const RemindStep = ({ hour, onHour, onYes, onLater, busy, streak }) => (
  <StepShell bottom={(
    <>
      <Button active disabled={busy} onPress={onYes}>{busy ? 'One moment…' : 'Remind me'}</Button>
      <TouchableOpacity onPress={onLater}><Text style={[styles.linkSmall, { textAlign: 'center', color: MUTED }]}>Not now</Text></TouchableOpacity>
    </>
  )}>
    <Text style={[styles.onbTitle, { textAlign: 'center', marginTop: 20 }]}>Keep your streak going</Text>
    <Text style={[styles.muted, { textAlign: 'center', marginBottom: 18 }]}>One short reminder a day, and a warning the evening your streak is about to end. Turn it off any time.</Text>
    <Text style={styles.label}>What time suits you?</Text>
    <View style={styles.rowWrap}>
      {REMIND_TIMES.map(([h, label]) => <Button key={h} small active={hour === h} onPress={() => onHour(h)}>{label}</Button>)}
    </View>
  </StepShell>
);

const InstallStep = ({ platform, canPrompt, onInstall, onDone, onSkip }) => (
  <StepShell bottom={(
    <>
      <Button active onPress={platform === 'ios' ? onDone : onInstall}>{platform === 'ios' ? 'Done, show me' : 'Install app'}</Button>
      <TouchableOpacity onPress={onSkip}><Text style={[styles.linkSmall, { textAlign: 'center', color: MUTED }]}>Skip for now</Text></TouchableOpacity>
    </>
  )}>
    {platform === 'ios' ? (
      <>
        <Text style={[styles.onbTitle, { textAlign: 'center', marginTop: 12 }]}>One more step for iPhone</Text>
        <Text style={[styles.muted, { textAlign: 'center', marginBottom: 16 }]}>Reminders need the app on your Home Screen.</Text>
        {[['1', 'Tap Share', 'the square with an arrow, at the bottom of Safari'], ['2', 'Scroll and tap', 'Add to Home Screen'], ['3', 'Open Beyt Al-Lahjat', 'from your Home Screen']].map(([n, a, b]) => (
          <View key={n} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: CARD, borderWidth: 1.5, borderColor: '#4A431A', borderRadius: 16, padding: 14, marginBottom: 10 }}>
            <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: Y, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}><Text style={{ color: BG, fontWeight: '900' }}>{n}</Text></View>
            <View style={{ flex: 1 }}><Text style={{ color: WHITE, fontWeight: '800', fontSize: 15 }}>{a}</Text><Text style={styles.tiny}>{b}</Text></View>
          </View>
        ))}
      </>
    ) : (
      <>
        <Text style={[styles.onbTitle, { textAlign: 'center', marginTop: 12 }]}>Add Beyt Al-Lahjat</Text>
        <Text style={[styles.muted, { textAlign: 'center', marginBottom: 16 }]}>Opens like a normal app and keeps your streak.</Text>
        {['No download from a store', 'Reminders work right away', 'Takes about 5 seconds'].map(s => (
          <View key={s} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
            <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: Y, alignItems: 'center', justifyContent: 'center', marginRight: 10 }}><Text style={{ color: BG, fontWeight: '900', fontSize: 12 }}>✓</Text></View>
            <Text style={{ color: WHITE, fontWeight: '700', fontSize: 15 }}>{s}</Text>
          </View>
        ))}
      </>
    )}
  </StepShell>
);

const FinishHero = ({ sm, mistakes, sfxOff }) => {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const total = sm.reward.xp;
    if (!total) return undefined;
    let n = 0;
    const step = Math.max(1, Math.ceil(total / 18));
    const iv = setInterval(() => { n = Math.min(total, n + step); setShown(n); if (n >= total) clearInterval(iv); }, 60);
    return () => clearInterval(iv);
  }, []);
  return (
    <View style={{ alignItems: 'center', paddingVertical: 18 }}>
      <Medal glyph={sm.perfect ? '★' : '✓'} size={92} />
      <Text style={[styles.eyebrow, { marginTop: 18, marginBottom: 4 }]}>{sm.last ? 'UNIT COMPLETE' : 'LESSON COMPLETE'}</Text>
      <Text style={{ color: '#fff', fontSize: 34, fontWeight: '900', textAlign: 'center' }}>{sm.perfect ? 'Perfect' : 'Well done'}</Text>
      <Text style={{ color: Y, fontSize: 56, fontWeight: '900', marginTop: 6 }}>+{shown} XP</Text>
      <Text style={[styles.muted, { textAlign: 'center' }]}>
        {sm.perfect ? 'No mistakes. ' : `${mistakes} mistake${mistakes === 1 ? '' : 's'}. `}
        {sm.last ? 'You finished every lesson here. Try the end-of-unit test next.' : 'Your progress is saved.'}
      </Text>
      {sm.perfect && <Text style={styles.tiny}>Includes +5 for no mistakes</Text>}
      <View style={{ flexDirection: 'row', alignSelf: 'stretch', marginTop: 16 }}>
        <StatTile label="TOTAL XP" value={String(sm.after)} color={Y} />
        <StatTile label="COMBO" value={`x${sm.combo || 0}`} color="#FFE680" />
        <StatTile label="TIME" value={fmtTime(sm.secs || 0)} color={MUTED} last />
      </View>
    </View>
  );
};

/* ───────────── Intro screen ───────────── */
const Splash = () => {
  const fade = useRef(new Animated.Value(0)).current;
  const bar = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: 400, useNativeDriver: false }).start();
    Animated.timing(bar, { toValue: 1, duration: INTRO_MS - 200, useNativeDriver: false }).start();
  }, []);
  return (
    <SafeAreaView style={styles.splash}>
      <StatusBar barStyle="light-content" backgroundColor={SPLASH_BG} />
      <Animated.View
        style={[styles.splashCenter, {
          opacity: fade,
          transform: [{ translateY: fade.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) }]
        }]}
      >
        {LOGO && USE_IMAGE_LOGO ? (
          <Image source={LOGO} style={styles.splashLogo} resizeMode="contain" />
        ) : (
          <>
            <Text style={styles.splashArabic}>بيت اللهجات</Text>
            <Text style={styles.splashBrand}>BEYT <Text style={{ color: Y }}>AL-LAHJAT</Text></Text>
          </>
        )}
        <Text style={styles.tagline}>{USE_IMAGE_LOGO ? 'LEARN  •  PRACTISE  •  CONNECT' : 'LEARN  ·  CONNECT  ·  SHARE'}</Text>
      </Animated.View>
      <View style={styles.loadingTrack}>
        <Animated.View style={[styles.loadingFill, { width: bar.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }]} />
      </View>
    </SafeAreaView>
  );
};

/* ───────────── App ───────────── */
export default function App() {
  const [tab, setTab] = useState('Home');
  const [profileBack, setProfileBack] = useState('Community');
  const [dialog, setDialog] = useState(null);
  const [hydrated, setHydrated] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [onboarded, setOnboarded] = useState(false);
  const [startAfterName, setStartAfterName] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [showRestore, setShowRestore] = useState(false);
  const [onbStep, setOnbStep] = useState(0);          // 0 name and language · 1 dialect (then straight into Lesson 1)
  const [onbDialect, setOnbDialect] = useState('');
  const [onbLevel, setOnbLevel] = useState('new');         // 'new' or 'some'
  const [onbGoal, setOnbGoal] = useState(20);
  const onbPlaceRef = useRef(false);
  const [mode, setMode] = useState('arabic'); // 'arabic' = learn Arabic · 'english' = learn English
  const [uiEn, setUiEn] = useState(false); // people learning English who would rather use the app itself in English
  const [uiEnDraft, setUiEnDraft] = useState(false);
  const [modeDraft, setModeDraft] = useState(
    typeof navigator !== 'undefined' && /^ar/i.test(navigator.language || '') ? 'english' : 'arabic'
  );
  // The whole interface turns Arabic for people learning English (and while they are choosing that on the first screen)
  const uiAr = (mode === 'english' && !uiEn) || (!onboarded && modeDraft === 'english' && !uiEnDraft);
  UI_AR = uiAr;
  useEffect(() => {
    if (!isWeb) return;
    try { document.documentElement.dir = uiAr ? 'rtl' : 'ltr'; document.documentElement.lang = uiAr ? 'ar' : 'en'; } catch (e) { /* ignore */ }
  }, [uiAr]);
  const [levels, setLevels] = useState({}); // per course: { start, label, score }
  const [placement, setPlacement] = useState(null); // { course, step: 'intro'|'quiz'|'result', qs, i, choice, answers }
  const [nameDraft, setNameDraft] = useState(() => suggestName()); // prefilled so a new person can just tap Start
  const [nameTouched, setNameTouched] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showAdminCard, setShowAdminCard] = useState(false);
  const [habit, setHabit] = useState(NEW_HABIT);
  const habitRef = useRef(NEW_HABIT);
  const [today, setToday] = useState(dayKey());
  const [testReward, setTestReward] = useState(null);
  const [autoVoice, setAutoVoice] = useState(true);
  const [readHelp, setReadHelp] = useState(true);
  const [lettersOpen, setLettersOpen] = useState(false);
  READ_HELP = readHelp;
  const chatScroll = useRef(null);

  // Identity: secret key lives only on this device (see api/src/index.js)
  const keyRef = useRef('');
  const trkRef = useRef(false);   // usage counting has started for this install
  const preRef = useRef(false);   // this install existed before counting began
  const accRef = useRef(0);       // seconds of active use not yet sent
  const touchRef = useRef(Date.now());
  const onceRef = useRef({});
  const [inappHide, setInappHide] = useState(false);
  const [myId, setMyId] = useState(null);

  // Learning (saved on device)
  const [course, setCourse] = useState(null);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [completed, setCompleted] = useState({});
  const [bestScores, setBestScores] = useState({});

  // Test
  const [testQuestions, setTestQuestions] = useState([]);
  const [testIndex, setTestIndex] = useState(0);
  const [testChoice, setTestChoice] = useState(null);
  const [testAnswers, setTestAnswers] = useState({});
  const [testFinished, setTestFinished] = useState(false);

  // Shared community data (from the server)
  const [online, setOnline] = useState(null); // null = not checked yet
  const [posts, setPosts] = useState([]);
  const [members, setMembers] = useState([]);
  const [communityView, setCommunityView] = useState('Feed');
  const [feedFilter, setFeedFilter] = useState('All');
  const [feedSearch, setFeedSearch] = useState('');
  const [showComposer, setShowComposer] = useState(false);
  const [openPostId, setOpenPostId] = useState(null);
  const [exView, setExView] = useState('find');
  const [lb, setLb] = useState(null);
  const [unlock, setUnlock] = useState(null); // full-screen level-up celebration
  const [unlockStep, setUnlockStep] = useState(0);
  const [battlePick, setBattlePick] = useState(false);
  const [players, setPlayers] = useState([]); // everyone who can be challenged
  const [battleQ, setBattleQ] = useState('');
  const [revOpen, setRevOpen] = useState(false);
  const [courseCele, setCourseCele] = useState(null); // 'you finished a whole course' celebration
  const [courseStep, setCourseStep] = useState(0);
  const [chalAlert, setChalAlert] = useState(null); // incoming challenge banner
  const seenChalRef = useRef(null);
  const seenResRef = useRef(null);
  const [pathOf, setPathOf] = useState(null); // course whose lesson path is open on the Learn tab
  const [ask, setAsk] = useState(null); // { text, dialect } while the "ask about this phrase" sheet is open
  const [profView, setProfView] = useState('main'); // main | edit | look | settings
  const [lookTab, setLookTab] = useState('Avatar');
  const openLook = () => { setHints(h => (h.unlockNote ? { ...h, unlockNote: null } : h)); setProfView('look'); setTab('Profile'); };
  const [hiTarget, setHiTarget] = useState(null);
  const [hiText, setHiText] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [postText, setPostText] = useState('');
  const [postTag, setPostTag] = useState('Discussion');
  const [postDialect, setPostDialect] = useState('General');
  const [commentDrafts, setCommentDrafts] = useState({});
  const [busy, setBusy] = useState(false);

  // Moderation (admin only)
  const [adminKey, setAdminKey] = useState('');
  const [adminReports, setAdminReports] = useState(null); // null = locked
  const [adminUserReports, setAdminUserReports] = useState([]);

  // Chat
  const [room, setRoom] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [messageDraft, setMessageDraft] = useState('');
  const lastMessageId = useRef(0);

  // Private messages
  const [inbox, setInbox] = useState([]);
  const [dmSeen, setDmSeen] = useState({});
  const [dmPeer, setDmPeer] = useState(null); // { id, name }
  const [dmMessages, setDmMessages] = useState([]);
  const [dmDraft, setDmDraft] = useState('');
  const lastDmId = useRef(0);
  const [safety, setSafety] = useState({ restricted: false, newMember: false, paused: false, unlocksAt: 0, blocked: [], requests: 0 });
  const [blockNames, setBlockNames] = useState({}); // id -> name, so you can unblock people later
  const [dmInfo, setDmInfo] = useState(null); // { status, initiator } for the open private chat
  const [adminSuspended, setAdminSuspended] = useState([]);
  const [survey, setSurvey] = useState({ done: false, later: 0 }); // saved on this device
  const [celeDone, setCeleDone] = useState(false); // the short full-screen celebration before the stats
  const [streakDone, setStreakDone] = useState(false); // the streak screen after it, once a day
  const [flow, setFlow] = useState(null); // lesson practice in progress: { course, idx, steps, step, mistakes, summary }
  const [gram, setGram] = useState(null); // grammar lesson in progress: { course, idx }
  const [speed, setSpeed] = useState(null); // 60-second speed round
  const [speedBest, setSpeedBest] = useState({});
  const [hints, setHints] = useState({}); // one-time tips the person has dismissed
  // "Can't listen right now": swaps listening games for reading ones and stops voices playing by themselves (kept with the hints, so it is saved)
  const noListen = !!hints.noListen;
  const setNoListen = v => { setHints(h => ({ ...h, noListen: typeof v === 'function' ? v(!!h.noListen) : v })); if (v === true) track('no_listen', true); };
  const [wb, setWb] = useState({ course: null, group: null, practice: null, search: '', msg: '' }); // word bank screen
  const [wordsDone, setWordsDone] = useState({}); // word sets practised before
  const [chal, setChal] = useState({ list: [], loaded: false, view: 'list', target: null, active: null, result: null, busy: false });
  const [duelWins, setDuelWins] = useState(0);
  const [qHist, setQHist] = useState([]);   // keys of the battle questions this person was asked recently (so battles stay fresh)
  const rememberQs = keys => setQHist(h => [...h, ...keys].slice(-80));
  // group battles: mode switch, lobby lists, the battle being played, leaderboard
  const [grp, setGrp] = useState({ mode: 'solo', view: 'list', mine: [], open: [], loaded: false, busy: false, maxPlayers: 8, invite: [], active: null, detail: null, wins: 0 });
  const [howOpen, setHowOpen] = useState(false);
  const [refInfo, setRefInfo] = useState({ credited: 0, pending: 0, cap: REF_CAP });
  const [refClaimed, setRefClaimed] = useState(0);   // friends whose XP you have already received
  const [welcomeDone, setWelcomeDone] = useState(false);
  const [shareBonus, setShareBonus] = useState(false);
  const refClaimedRef = useRef(0);
  const welcomeRef = useRef(false);
  const [aboutOnly, setAboutOnly] = useState(false); // opened from the Home card or Settings: save and close, no reminder or install steps
  const [cmpOpen, setCmpOpen] = useState(false);
  const [cToast, setCToast] = useState(null);
  const [firstStep, setFirstStep] = useState(null); // 'about' | 'remind' | 'install' | 'friend'
  const [aboutDraft, setAboutDraft] = useState({ country: '', speaks: '' });
  const [remindHour, setRemindHour] = useState(19);
  const [remindOnly, setRemindOnly] = useState(false);
  const aboutThisVisit = useRef(false);
  const [installEvt, setInstallEvt] = useState(null); // the browser's "Install" prompt, when it offers one
  const [installed, setInstalled] = useState(false);
  const [notif, setNotif] = useState({ on: false, remind: true, dm: true, hour: 19 }); // notification choices for this device
  const [notifBusy, setNotifBusy] = useState(false);
  const [preview, setPreview] = useState(null); // trying on a locked look (only visible to you)
  const speedPaid = useRef(false);
  const [myStyle, setMyStyle] = useState({ avatar: '', ring: '', badge: '', synced: false }); // avatar, ring colour and badge you picked
  const [seenLevel, setSeenLevel] = useState(null); // last level we showed the unlock pop-up for
  const [sv, setSv] = useState(NEW_SURVEY); // the form being filled in
  const [svBusy, setSvBusy] = useState(false);
  const [svThanks, setSvThanks] = useState(false);
  const [adminSurvey, setAdminSurvey] = useState(null);
  const [adminStats, setAdminStats] = useState(null);
  const [statsDetails, setStatsDetails] = useState(false);   // the old detailed lists on the Stats tab

  // AI tutor
  const [tutorDialect, setTutorDialect] = useState('Egyptian Arabic');
  const [tutorMessages, setTutorMessages] = useState([]);
  const [tutorDraft, setTutorDraft] = useState('');
  const [tutorBusy, setTutorBusy] = useState(false);

  // Exchange
  const [exchangeFilter, setExchangeFilter] = useState('All');
  const [exchangeSearch, setExchangeSearch] = useState('');

  // Profile (saved on device, shared when you press Save profile)
  const [profileName, setProfileName] = useState('Guest learner');
  const [bio, setBio] = useState('Learning Arabic dialects and connecting with speakers.');
  const [profileDialect, setProfileDialect] = useState('None');
  const [viewing, setViewing] = useState(null); // { id, name }

  const courseList = mode === 'english' ? ENGLISH_COURSES : COURSES;
  const totalLessons = courseList.length * LESSONS_PER_COURSE;
  const modeNames = courseList.map(c => c.name);
  const done = courseList.reduce((n, c) => n + c.lessons.filter((_, i) => completed[`${c.name}-${i}`]).length, 0);
  const current = useMemo(() => ALL_COURSES.find(c => c.name === course) || null, [course]);
  const lesson = current ? current.lessons[lessonIndex] : null;
  const testScore = testQuestions.reduce((s, q, i) => s + (testAnswers[i] === q.correct ? 1 : 0), 0);
  const blockedIds = safety.blocked;
  const feedPosts = posts
    .filter(p => !blockedIds.includes(p.authorId))
    .map(p => (blockedIds.length ? { ...p, comments: p.comments.filter(c => !blockedIds.includes(c.authorId)) } : p));
  const isAdmin = adminReports !== null; // moderator tools unlocked
  const streak = streakOf(habit, today);
  const todayXp = habit.activity[today] || 0;
  const goalReached = todayXp >= habit.goal;
  const level = levelFromXp(habit.xp);
  // Dialects you are learning: the one on your profile, plus any you have started (level test or a finished lesson)
  const learning = courseList.filter(c => c.name === profileDialect || !!levels[c.name] || c.lessons.some((_, i) => completed[`${c.name}-${i}`]));
  const potd = phraseOfDay(today, learning);
  const unread = myId ? inbox.filter(c => c.user_id !== myId && c.id > (dmSeen[c.convo_id] || 0)).length : 0;

  const showDialog = (title, message, buttons) => setDialog({ title, message, buttons });
  // From the results screen straight to Profile: the level-up pop-up is marked as seen so it doesn't appear again on top
  useEffect(() => { if (tab !== 'Profile') setProfView('main'); }, [tab]);
  const goCustomize = () => { setSeenLevel(level); setFlow(null); setSpeed(null); setCourse(null); openLook(); };
  const closeDialog = () => setDialog(null);

  const say = async (text, dialect, slow, quiet) => {
    const r = await speakText(text, dialect, slow);
    if (quiet) return; // automatic sounds in games never pop up error messages
    const offBtn = noListen ? [] : [{ text: 'Can’t listen right now', onPress: () => setNoListen(true) }];
    if (['no-voice', 'unsupported', 'error', 'stalled'].includes(r)) track('voice_fail', true);
    if (r === 'no-voice') {
      showDialog('No voice found', isAndroidWeb()
        ? 'This phone doesn’t have an Arabic voice installed yet. Open Settings › System › Languages & input › Text-to-speech output › Google (⚙) › Install voice data, download Arabic, then reload this page. Tip: use Chrome.'
        : 'This device doesn’t have a voice for this language installed. On iPhone, open Settings › Accessibility › Spoken Content › Voices and add it. On a computer, add the language in your system’s text-to-speech settings.', [...offBtn, { text: 'Close', primary: offBtn.length === 0 }]);
    } else if (r === 'unsupported') {
      if (isAndroidWeb()) {
        showDialog('Voices not supported here', 'This window can’t play the voice. Open the app in Chrome to hear it.',
          [{ text: 'Open in Chrome', primary: true, onPress: () => openInChrome() }, ...offBtn, { text: 'Close' }]);
      } else {
        showDialog('Voices not supported here', 'This browser can’t read text aloud. Try Chrome or Safari.', [...offBtn, { text: 'Close', primary: offBtn.length === 0 }]);
      }
    } else if (r === 'error') {
      showDialog('Could not play audio', 'Please try again.', [...offBtn, { text: 'Close', primary: offBtn.length === 0 }]);
    } else if (r === 'stalled') {
      showDialog('No sound played', 'Your phone didn’t start the voice. Check the volume and the side silent switch, then try the sound check.',
        [{ text: 'Sound check', primary: true, onPress: () => checkVoices() }, ...offBtn, { text: 'Close' }]);
    }
  };

  /* ── Server calls ── */
  const api = async (path, { method = 'GET', body, admin } = {}) => {
    if (!API_URL) throw new Error('The server is not connected yet.');
    const headers = { 'Content-Type': 'application/json', 'X-User-Key': keyRef.current };
    if (admin) headers['X-Admin-Key'] = admin;
    let res;
    try {
      res = await fetch(API_URL + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
    } catch (e) {
      throw new Error('Could not reach the server. Check your connection and try again.');
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
    return data;
  };

  /* ── Usage counts (private; no names, no network addresses) ── */
  const sendTrack = (payload) => {
    if (!API_URL || !keyRef.current) return;
    try {
      fetch(API_URL + '/api/track', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', 'X-User-Key': keyRef.current }, body: JSON.stringify(payload) })
        .then(r => { if (r && r.ok && payload.start) trkRef.current = true; }).catch(() => {});
    } catch (e) { /* counting is optional */ }
  };
  // Lesson progress for the usage stats: which step people reach and where they stop. Course/lesson numbers and step types only.
  const trackStep = (f, step, q) => {
    if (!keyRef.current || !f) return;
    const st = f.steps[step];
    sendTrack({ lesson: { c: f.course, i: f.idx, s: step, n: f.steps.length, t: st ? st.type : 'done', d: st ? 0 : 1, q: q ? 1 : 0 } });
  };
  const track = (name, once) => {
    if (!keyRef.current) return;
    if (once) { if (onceRef.current[name]) return; onceRef.current[name] = true; }
    const secs = Math.min(70, accRef.current);   // send the time spent so far together, so a friend's first lesson counts
    if (name === 'lesson_done' && secs > 0) accRef.current -= secs;
    sendTrack(name === 'lesson_done' && secs > 0 ? { events: [name], secs } : { events: [name] });
  };
  useEffect(() => {
    if (!hydrated || !API_URL) return undefined;
    const env = trackEnv();
    // A person only counts as having "opened" the app once they really touch it. Link-preview bots and pages loaded in the
    // background never do, so they no longer inflate the numbers.
    let started = false;
    const realEvents = ['touchstart', 'pointerdown', 'click', 'keydown', 'scroll'];
    const unlisten = () => { if (isWeb) realEvents.forEach(e => window.removeEventListener(e, begin, { capture: true })); };
    function begin() {
      if (started) return;
      if (isWeb && document.visibilityState !== 'visible') return;
      started = true; unlisten();
      (async () => {
        let inv = env.invite;
        try { if (inv) await AsyncStorage.setItem('beyt-al-lahjat:invite', inv); else inv = (await AsyncStorage.getItem('beyt-al-lahjat:invite')) || ''; } catch (e) { /* none */ }
        // ?test=1 on the link marks this phone as a test device (left out of the numbers); ?test=0 turns it back on
        let test = 0;
        try {
          if (env.test === '1') { await AsyncStorage.setItem('beyt-al-lahjat:test', '1'); test = 1; }
          else if (env.test === '0') { await AsyncStorage.setItem('beyt-al-lahjat:test', '0'); test = -1; }
          else if ((await AsyncStorage.getItem('beyt-al-lahjat:test')) === '1') test = 1;
        } catch (e) { /* none */ }
        sendTrack({ start: 1, pre: preRef.current ? 1 : 0, src: env.src, ref: env.ref, invite: inv, ua: env.ua, platform: env.platform, standalone: isStandalone() ? 1 : 0, v: APP_VERSION, test });
      })();
    }
    if (isWeb) realEvents.forEach(e => window.addEventListener(e, begin, { passive: true, capture: true })); else begin();
    const visible = () => !isWeb || document.visibilityState === 'visible';
    const touch = () => { touchRef.current = Date.now(); };
    const tick = setInterval(() => { if (visible() && Date.now() - touchRef.current < 120000) accRef.current += 1; }, 1000);   // counts only while the screen is showing and being used
    const flush = () => {
      for (let i = 0; i < 3 && accRef.current > 0; i++) { const s = Math.min(70, accRef.current); accRef.current -= s; sendTrack({ secs: s }); }
    };
    const beat = setInterval(flush, 60000);
    const onVis = () => { if (!visible()) flush(); };
    if (isWeb) {
      ['touchstart', 'click', 'keydown', 'scroll', 'mousemove'].forEach(e => window.addEventListener(e, touch, { passive: true, capture: true }));
      document.addEventListener('visibilitychange', onVis);
      window.addEventListener('pagehide', flush);
    }
    return () => {
      clearInterval(tick); clearInterval(beat);
      unlisten();
      if (isWeb) {
        ['touchstart', 'click', 'keydown', 'scroll', 'mousemove'].forEach(e => window.removeEventListener(e, touch, { passive: true, capture: true }));
        document.removeEventListener('visibilitychange', onVis);
        window.removeEventListener('pagehide', flush);
      }
    };
  }, [hydrated]);

  /* ── Install + notifications ── */
  const lastDone = Object.keys(habit.activity).filter(k => habit.activity[k] > 0).sort().pop() || '';
  const notifPayload = (n = notif) => ({
    remind: n.remind, dm: n.dm, hour: n.hour, tz: -new Date().getTimezoneOffset(),
    streak, doneDate: lastDone, xpToNext: Math.max(0, xpForLevel(level + 1) - habit.xp), level,
    freezes: habit.freezes || 0, frozeYday: habit.frozen.includes(addDays(today, -1))
  });

  useEffect(() => {
    if (!isWeb) return undefined;
    setupPwa();
    setInstalled(isStandalone());
    const onPrompt = (e) => { e.preventDefault(); setInstallEvt(e); };
    const onInstalled = () => { setInstalled(true); setInstallEvt(null); track('install', true); };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => { window.removeEventListener('beforeinstallprompt', onPrompt); window.removeEventListener('appinstalled', onInstalled); };
  }, []);

  const installHelp = () => isIOSWeb()
    ? 'On iPhone or iPad:\n1. Open this page in Safari.\n2. Tap the Share button (the square with an arrow).\n3. Scroll down and tap “Add to Home Screen”.\n4. Tap Add.\n\nThen open Beyt Al-Lahjat from your home screen. You can also turn on reminders from there.'
    : 'Open your browser’s menu (the ⋮ or ⋯ button) and tap “Install app” or “Add to Home screen”.';
  const doInstall = async () => {
    if (installEvt) {
      try { installEvt.prompt(); await installEvt.userChoice; } catch (e) { /* closed */ }
      setInstallEvt(null);
      return;
    }
    showDialog('Add to your home screen', installHelp());
  };

  /* ── First session: country, reminder, install ── */
  const iosNeedsInstall = () => isWeb && isIOSWeb() && !isStandalone();
  const endFirst = () => { setHints(h => ({ ...h, firstFlowDone: true })); setFirstStep(null); };
  const skipAbout = () => { if (aboutOnly) { setAboutOnly(false); setFirstStep(null); setHints(h => ({ ...h, aboutSkip: true })); } else afterAbout(); };
  const openAbout = only => { aboutThisVisit.current = true; setAboutDraft({ country: hints.country || '', speaks: hints.speaks || (mode === 'english' ? 'ar' : 'en') }); setAboutOnly(!!only); setFirstStep('about'); };
  const afterAbout = () => {
    if (isWeb && pushSupported() && !notif.on) { track('remind_asked'); setFirstStep('remind'); }
    else if (iosNeedsInstall() || (isWeb && installEvt && !isStandalone())) { track('install_asked'); setFirstStep('install'); }
    else endFirst();
  };
  const afterRemind = () => {
    if (iosNeedsInstall() || (isWeb && installEvt && !isStandalone())) { track('install_asked'); setFirstStep('install'); }
    else endFirst();
  };
  const saveAbout = async () => {
    const { country, speaks } = aboutDraft;
    setHints(h => ({ ...h, country, speaks }));
    if (country) track('country_set', true);
    if (API_URL && (country || speaks)) { try { await api('/api/me/about', { method: 'PUT', body: { country, speaks } }); } catch (e) { /* saved on the phone; the server copy can wait */ } }
    if (aboutOnly) { setAboutOnly(false); setFirstStep(null); } else afterAbout();
  };
  const remindYes = async () => {
    track('remind_yes');
    setNotifBusy(true);
    let ok = false;
    try { ok = !!(await enableNotifications(remindHour)); } catch (e) { ok = false; }
    setNotifBusy(false);
    if (remindOnly) { setRemindOnly(false); setFirstStep(null); }
    else if (ok) afterRemind(); else setFirstStep('friend');
  };
  useEffect(() => {
    if (!hydrated || !onboarded || !isWeb || flow || firstStep || tab !== 'Home') return;
    if (streak >= 3 && !notif.on && !hints.remind3 && hints.firstFlowDone && pushSupported() && notifPermission() === 'default') {
      setHints(h => ({ ...h, remind3: true }));
      track('remind_asked');
      setFirstStep('remind');
    }
  }, [hydrated, onboarded, streak, tab, flow, firstStep, notif.on, hints.remind3, hints.firstFlowDone]);

  // Existing members who never saw the reminder question: ask once, on a later visit than the country pop-up.
  useEffect(() => {
    if (!hydrated || !onboarded || !isWeb || tab !== 'Home' || flow || gram || firstStep || dialog) return undefined;
    if (hints.firstFlowDone || hints.remindAsked || hints.remind3 || notif.on || aboutThisVisit.current) return undefined;
    if (!(hints.country || hints.aboutSkip)) return undefined;
    if (done < 3 || !pushSupported() || notifPermission() !== 'default') return undefined;
    const t = setTimeout(() => { setHints(h => ({ ...h, remindAsked: true })); track('remind_asked'); setRemindOnly(true); setFirstStep('remind'); }, 2200);
    return () => clearTimeout(t);
  }, [hydrated, onboarded, tab, flow, gram, firstStep, dialog, hints.firstFlowDone, hints.remindAsked, hints.remind3, hints.country, hints.aboutSkip, notif.on, done]);

  // Opened from a notification: count it, so the Stats tab can show which messages bring people back
  const reportNotifOpen = kind => {
    if (!API_URL || !kind) return;
    api('/api/me/notif-open', { method: 'POST', body: { kind } }).catch(() => {});
  };
  useEffect(() => {
    if (!hydrated || !isWeb) return undefined;
    let kind = '';
    try { kind = new URLSearchParams(window.location.search).get('n') || ''; if (kind) window.history.replaceState(null, '', window.location.pathname); } catch (e) { /* ignore */ }
    const t = kind ? setTimeout(() => reportNotifOpen(kind), 2500) : null;
    const onMsg = ev => { const d = ev && ev.data; if (d && d.type === 'notif' && d.kind) reportNotifOpen(String(d.kind)); };
    const sw = typeof navigator !== 'undefined' && navigator.serviceWorker && typeof navigator.serviceWorker.addEventListener === 'function' ? navigator.serviceWorker : null;
    if (sw) sw.addEventListener('message', onMsg);
    return () => { if (t) clearTimeout(t); if (sw) sw.removeEventListener('message', onMsg); };
  }, [hydrated]);

  // A saved freeze covered yesterday, or a streak just ended: say so once, kindly.
  useEffect(() => {
    if (!hydrated || !onboarded || showIntro || flow || gram || firstStep || dialog || tab !== 'Home') return;
    const yest = addDays(today, -1);
    if (habit.frozen.includes(yest) && hints.frozenSeen !== yest && !dayDone({ ...habit, frozen: [] }, today)) {
      setHints(h => ({ ...h, frozenSeen: yest }));
      const n = streakOf(habit, today);
      showDialog('A freeze saved your streak', `You missed yesterday, so a streak freeze covered it. Your ${n}-day streak is safe. Learn today to keep it growing. You have ${habit.freezes} freeze${habit.freezes === 1 ? '' : 's'} left.`);
      return;
    }
    const lostN = lostStreakOf(habit, today);
    const lostKey = addDays(today, -2);
    if (lostN >= 3 && hints.lostSeen !== lostKey) {
      setHints(h => ({ ...h, lostSeen: lostKey }));
      showDialog(`Your ${lostN}-day streak ended`, 'It happens to everyone. Start a new one today. A lesson takes about 3 minutes.');
    }
  }, [hydrated, onboarded, showIntro, flow, gram, firstStep, dialog, tab, habit, today, hints.frozenSeen, hints.lostSeen]);

  // Existing members: ask once, with a way out. The Home card and Settings stay available afterwards.
  useEffect(() => {
    if (!hydrated || !onboarded || !isWeb || tab !== 'Home' || flow || gram || firstStep || dialog) return undefined;
    if (hints.country || hints.aboutSkip || hints.aboutAsked || hints.firstFlowDone) return undefined;
    if (done < 1) return undefined;
    const t = setTimeout(() => { setHints(h => ({ ...h, aboutAsked: true })); openAbout(true); }, 1800);
    return () => clearTimeout(t);
  }, [hydrated, onboarded, tab, flow, gram, firstStep, dialog, hints.country, hints.aboutSkip, hints.aboutAsked, hints.firstFlowDone, done]);

  const inviteUrl = () => (isWeb ? `${window.location.origin}/?invite=${myId || ''}&src=friend` : '');
  const giveShareBonus = () => {
    if (shareBonus) return;
    setShareBonus(true);
    award(FIRST_SHARE_XP);
    showDialog('Thanks for sharing', `+${FIRST_SHARE_XP} XP. When a friend joins with your link and finishes a lesson, you get +${REF_XP} XP and they get +${WELCOME_XP} XP.`);
  };
  const shareApp = async () => {
    if (!isWeb) return;
    if (!myId) { showDialog('One moment', 'Your invite link is getting ready. Try again in a few seconds.'); return; }
    track('share');
    const url = inviteUrl();
    try {
      if (navigator.share) { await navigator.share({ title: 'Beyt Al-Lahjat', text: 'I’m learning Arabic dialects on Beyt Al-Lahjat. It’s free and needs no sign-up. Join with my link and we both earn bonus XP.', url }); giveShareBonus(); return; }
      await navigator.clipboard.writeText(url);
      giveShareBonus();
      if (shareBonus) showDialog('Link copied', 'Paste it anywhere to invite a friend.');
    } catch (e) {
      if (e && e.name === 'AbortError') return;
      showDialog('Share this link', url);
    }
  };
  const copyInvite = async () => {
    if (!isWeb || !myId) return;
    try { await navigator.clipboard.writeText(inviteUrl()); showDialog('Link copied', 'Paste it in a message to a friend.'); } catch (e) { showDialog('Share this link', inviteUrl()); }
  };

  /* ── Rewards for invited friends ── */
  const loadReferrals = async () => {
    if (!API_URL || !myId || !keyRef.current) return;
    try {
      const r = await api('/api/me/referrals');
      if (!r) return;
      const credited = Math.min(REF_CAP, r.credited || 0);
      setRefInfo({ credited, pending: r.pending || 0, cap: r.cap || REF_CAP });
      const fresh = Math.max(0, credited - refClaimedRef.current);
      const welcome = !!r.invited_ok && !welcomeRef.current;
      if (fresh <= 0 && !welcome) return;
      const before = Math.max(0, refClaimedRef.current);
      refClaimedRef.current = credited;
      setRefClaimed(credited);
      if (welcome) { welcomeRef.current = true; setWelcomeDone(true); }
      const xp = fresh * REF_XP + (welcome ? WELCOME_XP : 0);
      award(xp);
      const got = [...BADGES, ...RINGS, ...AVATARS].filter(it => it.refs && it.refs > before && it.refs <= credited).map(it => `${it.icon} ${it.name}`);
      showDialog(fresh > 0 ? 'A friend joined you' : 'Welcome bonus',
        `+${xp} XP${welcome && fresh > 0 ? ` (includes ${WELCOME_XP} welcome XP)` : ''}` + (got.length ? `\n\nNew look unlocked: ${got.join(', ')}. Pick it in Profile.` : ''));
    } catch (e) { /* try again next time */ }
  };

  const enableNotifications = async (hourOverride) => {
    if (!pushSupported()) {
      showDialog('Notifications need the installed app', isIOSWeb()
        ? 'On iPhone, notifications work once Beyt Al-Lahjat is added to your home screen.\n\n' + installHelp()
        : 'This browser can’t show notifications from here. Try Chrome on Android, or add the app to your home screen.');
      return;
    }
    if (!requireServer()) return;
    setNotifBusy(true);
    try {
      const perm = await Notification.requestPermission();
      if (perm !== 'granted') {
        showDialog('Notifications are off', 'No problem. You can turn them on any time in Profile. If you tapped Block by mistake, allow notifications for this site in your browser settings.');
        return;
      }
      const reg = await navigator.serviceWorker.ready;
      const { key } = await api('/api/push/key');
      let sub = await reg.pushManager.getSubscription();
      if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyToBytes(key) });
      const n = { ...notif, on: true, ...(typeof hourOverride === 'number' ? { hour: hourOverride } : {}) };
      await api('/api/push/subscribe', { method: 'POST', body: { subscription: sub.toJSON(), ...notifPayload(n) } });
      setNotif(n);
      track('notif_on');
      setHints(h => ({ ...h, notif: true }));
      return true;
    } catch (e) {
      showDialog('Couldn’t turn on notifications', e.message || 'Please try again in a moment.');
    } finally { setNotifBusy(false); }
  };
  const disableNotifications = async () => {
    setNotif(n => ({ ...n, on: false }));
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (sub) { await api('/api/push/unsubscribe', { method: 'POST', body: { endpoint: sub.endpoint } }).catch(() => {}); await sub.unsubscribe(); }
    } catch (e) { /* already off */ }
  };
  const sendTestNotification = async () => {
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (!sub) { showDialog('Not switched on', 'Turn notifications on first.'); return; }
      const r = await api('/api/push/test', { method: 'POST', body: { endpoint: sub.endpoint } });
      showDialog(r.ok ? 'Sent' : 'Didn’t arrive', r.ok ? 'A test notification is on its way. It can take a few seconds.' : 'Your device didn’t accept it. Try turning notifications off and on again.');
    } catch (e) { showDialog('Couldn’t send', e.message); }
  };
  // Keep the server's reminder details up to date (streak, today's lesson, distance to next level)
  useEffect(() => {
    if (!hydrated || !notif.on || !isWeb || !pushSupported()) return undefined;
    const t = setTimeout(async () => {
      try {
        if (notifPermission() !== 'granted') { setNotif(n => ({ ...n, on: false })); return; }
        const reg = await navigator.serviceWorker.ready;
        const sub = await reg.pushManager.getSubscription();
        if (!sub) { setNotif(n => ({ ...n, on: false })); return; }
        const r = await api('/api/me/notify', { method: 'PUT', body: { endpoint: sub.endpoint, ...notifPayload() } });
        if (!r.found) await api('/api/push/subscribe', { method: 'POST', body: { subscription: sub.toJSON(), ...notifPayload() } });
      } catch (e) { /* will retry on the next change */ }
    }, 1500);
    return () => clearTimeout(t);
  }, [hydrated, notif, streak, habit.xp, level, lastDone, habit.freezes, habit.frozen.length]);

  const requireServer = () => {
    if (online || (online === null && API_URL)) return true;
    showDialog('Server not connected', API_URL
      ? 'Could not reach the community server. Check your connection and pull to refresh.'
      : 'Add your Worker URL to API_URL at the top of App.js to turn on sharing.');
    return false;
  };

  const mapPost = (p, comments = []) => ({
    id: p.id, authorId: p.user_id, user: p.user_name, dialect: p.dialect, tag: p.tag, text: p.text,
    likes: p.likes || 0, liked: !!p.liked, at: p.created_at || 0,
    avatar: p.avatar || '', ring: p.ring || '', badge: p.badge || '', country: p.country || '', speaks: p.speaks || '',
    flag: (ALL_COURSES.find(c => c.name === p.dialect) || {}).flag || '🌍',
    comments: comments.map(c => ({ id: c.id, authorId: c.user_id, user: c.user_name, text: c.text, avatar: c.avatar || '', ring: c.ring || '', badge: c.badge || '', country: c.country || '', speaks: c.speaks || '' }))
  });

  const loadPosts = async () => {
    if (!API_URL) { setOnline(false); return; }
    try {
      const r = await api('/api/posts');
      setPosts(r.posts.map(p => mapPost(p, r.comments.filter(c => c.post_id === p.id))));
      if (r.me) setMyId(r.me);
      setOnline(true);
    } catch (e) {
      setOnline(false);
    }
  };

  // Register this person in Language exchange as soon as they have a name (the sign-up wizard never pressed "Save profile").
  const [regSig, setRegSig] = useState('');
  useEffect(() => {
    if (!hydrated || !API_URL || !onboarded || !profileName || validateName(profileName)) return;
    const sig = `${profileName}|${bio}|${profileDialect}`;
    if (sig === regSig) return;
    let alive = true;
    const t = setTimeout(() => {
      api('/api/me', { method: 'PUT', body: { name: profileName, bio, dialect: profileDialect === 'None' ? '' : profileDialect } })
        .then(r => { if (alive) { setRegSig(sig); if (r && r.id) setMyId(r.id); } }).catch(() => {});
    }, 1500);
    return () => { alive = false; clearTimeout(t); };
  }, [hydrated, onboarded, profileName, bio, profileDialect]);

  const loadMembers = async () => {
    try { setMembers((await api('/api/members')).members); } catch (e) { /* offline: keep list */ }
  };

  /* ── Notice when midnight passes while the app is open ── */
  useEffect(() => {
    const t = setInterval(() => setToday(dayKey()), 60000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (!hydrated) return;
    const h = settleHabit(habitRef.current, today);
    if (h !== habitRef.current) { habitRef.current = h; setHabit(h); }
  }, [hydrated, today]);

  /* ── Intro screen timer ── */
  useEffect(() => {
    const t = setTimeout(() => setShowIntro(false), INTRO_MS);
    return () => clearTimeout(t);
  }, []);

  /* ── Load saved data once ── */
  useEffect(() => {
    (async () => {
      let saved = {};
      try {
        const raw = await AsyncStorage.getItem(STORE_KEY);
        if (raw) saved = JSON.parse(raw);
      } catch (e) { /* start fresh */ }
      keyRef.current = saved.userKey || genKey();
      trkRef.current = !!saved.trk;
      preRef.current = !saved.trk && !!((saved.completed && Object.keys(saved.completed).length) || saved.onboarded || (saved.profileName && saved.profileName !== 'Guest learner') || (saved.habit && saved.habit.xp > 0));
      if (saved.completed) setCompleted(saved.completed);
      if (saved.bestScores) setBestScores(saved.bestScores);
      if (saved.profileName) setProfileName(saved.profileName);
      setOnboarded(!!saved.onboarded || (!!saved.profileName && saved.profileName !== 'Guest learner'));
      if (saved.mode === 'english' || saved.mode === 'arabic') setMode(saved.mode);
      if (saved.uiEn === true) setUiEn(true);
      if (saved.levels) setLevels(saved.levels);
      if (saved.blockNames) setBlockNames(saved.blockNames);
      if (saved.survey) setSurvey(saved.survey);
      if (saved.myStyle) setMyStyle(x => ({ ...x, ...saved.myStyle }));
      if (typeof saved.seenLevel === 'number') setSeenLevel(saved.seenLevel);
      if (saved.speedBest) setSpeedBest(saved.speedBest);
      if (saved.hints) setHints(saved.hints);
      if (saved.notif) setNotif(n => ({ ...n, ...saved.notif }));
      if (saved.wordsDone) setWordsDone(saved.wordsDone);
      if (saved.duelWins) setDuelWins(saved.duelWins);
      if (Array.isArray(saved.qHist)) setQHist(saved.qHist);
      if (saved.refClaimed) { setRefClaimed(saved.refClaimed); refClaimedRef.current = saved.refClaimed; }
      if (saved.welcomeDone) { setWelcomeDone(true); welcomeRef.current = true; }
      if (saved.shareBonus) setShareBonus(true);
      if (typeof saved.bio === 'string') setBio(saved.bio);
      if (saved.profileDialect) setProfileDialect(saved.profileDialect);
      if (saved.dmSeen) setDmSeen(saved.dmSeen);
      if (typeof saved.autoVoice === 'boolean') setAutoVoice(saved.autoVoice);
      if (typeof saved.readHelp === 'boolean') setReadHelp(saved.readHelp);
      if (typeof saved.lastCourse === 'string') setCourse(saved.lastCourse);
      const h = settleHabit({ ...NEW_HABIT, ...(saved.habit || {}) }, dayKey());
      habitRef.current = h;
      setHabit(h);
      setHydrated(true);
    })();
  }, []);

  /* ── Save on every change (after the first load) ── */
  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORE_KEY, JSON.stringify({
      userKey: keyRef.current, trk: trkRef.current, completed, bestScores, profileName, bio, profileDialect, dmSeen, autoVoice, habit, onboarded, mode, uiEn, levels, blockNames, survey, myStyle, seenLevel, speedBest, hints, qHist, notif, wordsDone, duelWins, refClaimed, welcomeDone, shareBonus, lastCourse: course, readHelp
    })).catch(() => {});
  }, [hydrated, completed, bestScores, profileName, bio, profileDialect, dmSeen, autoVoice, habit, onboarded, mode, uiEn, levels, blockNames, survey, myStyle, seenLevel, speedBest, hints, qHist, notif, wordsDone, duelWins, refClaimed, welcomeDone, shareBonus, course, readHelp]);

  /* ── Level-up: tell people what they just unlocked (only when no other pop-up is open) ── */
  useEffect(() => {
    if (!hydrated) return;
    if (seenLevel === null) { setSeenLevel(level); return; } // first run of this feature: no pop-up for past levels
    if (level <= seenLevel || dialog || unlock || courseCele) return;
    if (tab === 'Practice' || tab === 'Speed') return; // wait until the results screen is closed
    const fresh = [...AVATARS, ...RINGS, ...BADGES.filter(b => b.level)].filter(x => x.level > seenLevel && x.level <= level);
    setSeenLevel(level);
    const nx = nextUnlockAfter(level);
    const toGo = lvl => Math.max(0, xpForLevel(lvl) - habit.xp);
    const tease = level < PROFILE_FROM
      ? `Level ${PROFILE_FROM} unlocks your own avatar, ring colour and badge. ${toGo(PROFILE_FROM)} XP to go.`
      : nx ? `Next up: ${nx.icon} ${nx.name} at level ${nx.level}.` : 'You’ve unlocked everything.';
    if (fresh.length) {
      const pick = k => fresh.find(x => (k === 'avatar' ? AVATARS : k === 'ring' ? RINGS : BADGES).includes(x));
      const patch = {};
      ['avatar', 'ring', 'badge'].forEach(k => { const it = pick(k); if (it) patch[k] = it.id; });
      setHints(h => ({ ...h, unlockNote: { patch, label: fresh.map(x => x.name).join(' · '), icon: fresh[0].icon } }));
    }
    setUnlockStep(0);
    setUnlock({ level, fresh, nx, tease, xp: habit.xp, name: profileName });
  }, [hydrated, level, seenLevel, dialog, tab, celeDone, unlock]);

  /* ── Share your look with others once the server knows you ── */
  useEffect(() => {
    if (!hydrated || !myId || myStyle.synced || !API_URL) return;
    const sent = { avatar: myStyle.avatar, ring: myStyle.ring, badge: myStyle.badge };
    api('/api/me/style', { method: 'PUT', body: sent })
      .then(() => setMyStyle(x => (x.avatar === sent.avatar && x.ring === sent.ring && x.badge === sent.badge ? { ...x, synced: true } : x)))
      .catch(() => {});
  }, [hydrated, myId, myStyle.synced, myStyle.avatar, myStyle.ring, myStyle.badge]);

  /* ── Keep the feed fresh while it is on screen ── */
  const feedVisible = tab === 'Home' || tab === 'ProfileView' || (tab === 'Community' && communityView === 'Feed');
  useEffect(() => {
    if (!hydrated || !feedVisible) return undefined;
    loadPosts();
    const t = setInterval(loadPosts, 20000);
    return () => clearInterval(t);
  }, [hydrated, feedVisible]);

  useEffect(() => {
    if (hydrated && tab === 'Exchange') loadMembers();
  }, [hydrated, tab]);

  /* ── Poll the open chat room ── */
  const roomId = room ? room.id : null;
  useEffect(() => {
    if (!hydrated || tab !== 'Chat' || !roomId) return undefined;
    let cancelled = false;
    const poll = async () => {
      try {
        const r = await api(`/api/rooms/${roomId}/messages?after=${lastMessageId.current}`);
        if (cancelled || !r.messages.length) { if (!cancelled) setOnline(true); return; }
        lastMessageId.current = r.messages[r.messages.length - 1].id;
        setChatMessages(old => {
          const seen = new Set(old.map(m => m.id));
          return [...old, ...r.messages.filter(m => !seen.has(m.id))];
        });
        setOnline(true);
      } catch (e) {
        if (!cancelled) setOnline(false);
      }
    };
    poll();
    const t = setInterval(poll, 3000);
    return () => { cancelled = true; clearInterval(t); };
  }, [hydrated, tab, roomId]);

  /* ── Private messages: inbox + open thread ── */
  useEffect(() => {
    if (!hydrated || !API_URL) return undefined;
    loadInbox();
    const t = setInterval(loadInbox, tab === 'Community' && communityView === 'Messages' ? 8000 : 30000);
    return () => clearInterval(t);
  }, [hydrated, tab, communityView]);

  useEffect(() => {
    if (hydrated && API_URL) loadStatus();
  }, [hydrated]);

  const dmPeerId = dmPeer ? dmPeer.id : null;
  useEffect(() => {
    if (!hydrated || tab !== 'DM' || !dmPeerId) return undefined;
    let cancelled = false;
    const poll = async () => {
      try {
        const r = await api(`/api/dm/${dmPeerId}/messages?after=${lastDmId.current}`);
        if (cancelled) return;
        if (r.status) setDmInfo({ status: r.status, initiator: r.initiator_id });
        if (r.messages.length) {
          lastDmId.current = r.messages[r.messages.length - 1].id;
          setDmMessages(old => {
            const seen = new Set(old.map(m => m.id));
            return [...old, ...r.messages.filter(m => !seen.has(m.id))];
          });
        }
        if (r.convo_id && lastDmId.current) {
          setDmSeen(prev => (prev[r.convo_id] >= lastDmId.current ? prev : { ...prev, [r.convo_id]: lastDmId.current }));
        }
      } catch (e) { /* keep trying */ }
    };
    poll();
    const t = setInterval(poll, 3000);
    return () => { cancelled = true; clearInterval(t); };
  }, [hydrated, tab, dmPeerId]);

  /* ── Opened inside another app's browser (Android): offer Chrome, where voices work ── */
  useEffect(() => {
    if (!hydrated || !onboarded || Platform.OS !== 'web' || !isAndroidWeb() || !inAppBrowser()) return undefined;
    let seen = false;
    try { seen = !!window.localStorage.getItem('beyt-inapp-seen'); } catch (e) { /* ignore */ }
    if (seen) return undefined;
    const t = setTimeout(() => {
      try { window.localStorage.setItem('beyt-inapp-seen', '1'); } catch (e) { /* ignore */ }
      showDialog('Open in Chrome?', 'You’re viewing Beyt Al-Lahjat inside another app. Voices and reminders work best in Chrome. Chrome starts fresh, so if you already have progress here, tap “Copy my backup code” in Profile first.',
        [{ text: 'Open in Chrome', primary: true, onPress: () => openInChrome() }, { text: 'Not now' }]);
    }, 3000);
    return () => clearTimeout(t);
  }, [hydrated, onboarded]);

  /* ── Say each lesson aloud when it opens ── */
  useEffect(() => {
    if (!hydrated || !autoVoice || noListen || tab !== 'Lesson' || !lesson || !current) return undefined;
    const t = setTimeout(() => {
      speakText(lesson.phrase, current.name, false).then(() => speakText(lesson.reply, current.name, false, true));
    }, 500);
    return () => { clearTimeout(t); try { Speech.stop(); } catch (e) { /* ignore */ } };
  }, [hydrated, autoVoice, noListen, tab, course, lessonIndex]);

  /* ── Daily habit ── */
  const award = amount => {
    const day = dayKey();
    const h0 = settleHabit(habitRef.current, day);
    const wasDone = (h0.activity[day] || 0) >= h0.goal;
    const cutoff = addDays(day, -90);
    const activity = {};
    Object.keys(h0.activity).forEach(k => { if (k >= cutoff) activity[k] = h0.activity[k]; });
    activity[day] = (activity[day] || 0) + amount;
    const next = { ...h0, activity, xp: h0.xp + amount };
    const s = streakOf(next, day);
    if (s > next.best) next.best = s;
    if (s > 0 && s % 7 === 0 && s > next.awarded) {   // a freeze every 7 days, up to 2 saved
      next.freezes = Math.min(2, next.freezes + 1);
      next.awarded = s;
    }
    habitRef.current = next;
    setHabit(next);
    setToday(day);
    return { xp: amount, streak: s, reachedGoal: !wasDone && activity[day] >= next.goal };
  };

  const setGoal = g => {
    const next = { ...habitRef.current, goal: g };
    habitRef.current = next;
    setHabit(next);
  };

  const gotPhrase = () => {
    if (habitRef.current.potd === dayKey()) return;
    const r = award(5);
    const next = { ...habitRef.current, potd: dayKey() };
    habitRef.current = next;
    setHabit(next);
    showDialog('Nice one!', rewardText(r));
  };

  // Jump straight to the next lesson you haven't finished.
  // Which course "Do today's lesson" should continue: the one being studied, never a course that was only a default
  const pickResumeCourse = () => {
    const get = n => courseList.find(x => x.name === n);
    const doneN = c => c.lessons.filter((_, i) => completed[`${c.name}-${i}`]).length;
    const left = c => !!c && doneN(c) < c.lessons.length;
    const cur = get(course);
    if (left(cur) && (doneN(cur) > 0 || levels[cur.name])) return cur;
    const active = courseList.filter(c => doneN(c) > 0 && left(c)).sort((a, b) => doneN(b) - doneN(a));
    if (active.length) return active[0];
    if (left(cur)) return cur;
    const pd = get(profileDialect);
    if (left(pd)) return pd;
    return courseList.find(left) || cur || courseList[0];
  };
  const nextLessonOf = c => {
    const from = (levels[c.name] && levels[c.name].start) || 0;
    let idx = c.lessons.findIndex((_, i) => i >= from && !completed[`${c.name}-${i}`]);
    if (idx < 0) idx = c.lessons.findIndex((_, i) => !completed[`${c.name}-${i}`]);
    if (idx < 0) idx = 0;
    return idx;
  };
  const continueLearning = () => {
    const c = pickResumeCourse();
    beginLesson(c.name, nextLessonOf(c));
  };

  // First visit: after the name and language screen, go straight into Lesson 1 (no Home screen first).
  useEffect(() => {
    if (!startAfterName || !onboarded || !hydrated) return;
    setStartAfterName(false);
    if (onbPlaceRef.current && onbDialect) startCourse(onbDialect, true); else continueLearning();
  }, [startAfterName, onboarded, hydrated]);


  /* ── Navigation ── */
  useEffect(() => {
    if (hydrated && myId && (tab === 'Home' || tab === 'Invite')) loadReferrals();
  }, [hydrated, myId, tab]);

  const goTab = name => { if (name === 'Learn') setPathOf(null); setTab(name); if (name === 'Stats' && adminReports !== null) loadStats(); };

  const openProfile = (person, from) => {
    setViewing(person);
    setProfileBack(from || (NAV.some(n => n[0] === tab) ? tab : 'Community'));
    setTab('ProfileView');
  };

  const openRoom = r => {
    setRoom(r);
    setChatMessages([]);
    lastMessageId.current = 0;
    setMessageDraft('');
    setTab('Chat');
  };

  /* ── Learning ── */
  const startCourse = (name, direct) => {
    const c = ALL_COURSES.find(x => x.name === name);
    const started = levels[name] || (c && c.lessons.some((_, i) => completed[`${name}-${i}`]));
    if (!started) { // first time in this course: offer the level test
      setCourse(name);
      setPlacement(direct ? { course: name, step: 'quiz', qs: buildPlacement(name), i: 0, choice: null, answers: [] } : { course: name, step: 'intro', qs: [], i: 0, choice: null, answers: [] });
      setTab('Placement');
      return;
    }
    const from = (levels[name] && levels[name].start) || 0;
    const idx = c ? c.lessons.findIndex((_, i) => i >= from && !completed[`${name}-${i}`]) : -1;
    beginLesson(name, idx >= 0 ? idx : 0);
  };

  const openLesson = (name, idx) => beginLesson(name, idx);

  const skipPlacement = name => {
    setLevels(l => ({ ...l, [name]: { start: 0, label: 'Beginner', skipped: true } }));
    openLesson(name, 0);
  };

  const beginPlacement = name => {
    setPlacement({ course: name, step: 'quiz', qs: buildPlacement(name), i: 0, choice: null, answers: [] });
  };

  const nextPlacement = () => {
    const pl = placement;
    if (!pl || pl.choice === null) return;
    const answers = [...pl.answers, pl.choice];
    if (pl.i < pl.qs.length - 1) {
      setPlacement({ ...pl, i: pl.i + 1, choice: null, answers });
      return;
    }
    const right = pl.qs.map((q, k) => answers[k] === q.correct);
    const score = right.filter(Boolean).length;
    let passed = 0;
    while (passed < right.length && right[passed]) passed++; // lessons answered right from the start
    const start = passed === 0 ? 0 : Math.min(LESSONS_PER_COURSE - 1, pl.qs[passed - 1].lesson + 1);
    const label = levelLabel(passed);
    setLevels(l => ({ ...l, [pl.course]: { start, label, score } }));
    setPlacement({ ...pl, step: 'result', answers, score, start, label });
  };

  const changeLesson = index => {
    setLessonIndex(Math.max(0, Math.min(LESSONS_PER_COURSE - 1, index)));
    setSelected(null);
  };

  /* ── Lesson practice: Match → Listen → Build → Quick check ── */
  const paidSteps = useRef({}); // games already paid for in a lesson not yet completed, so leaving and replaying can't farm XP
  // Jump straight into a lesson: learn a bit, play a game on it, learn a bit more, and so on
  const beginLesson = (name, idx) => {
    let steps = buildLessonFlow(name, idx);
    if (!steps.length) return;
    track('lesson_start');
    setCeleDone(false);
    setStreakDone(false);
    trackStep({ course: name, idx, steps }, 0);
    setMoreOpen(false);
    setCourse(name);
    setLessonIndex(idx);
    setSelected(null);
    setPlacement(null);
    setFlow({ course: name, idx, steps, step: 0, mistakes: 0, summary: null, startedAt: Date.now(), maxCombo: 0, startXp: habitRef.current.xp, startDone: dayDone(habitRef.current, dayKey()), startFreezes: habitRef.current.freezes || 0, earned: 0, goal: false, toast: null, wasNew: !completed[`${name}-${idx}`] });
    setTab('Practice');
  };
  const startFlow = () => beginLesson(course, lessonIndex);

  const completeFlow = (f, mistakes) => {
    const key = `${f.course}-${f.idx}`;
    const wasNew = !completed[key];
    track('lesson_done');
    trackStep({ course: f.course, idx: f.idx, steps: f.steps }, f.steps.length);
    setCompleted(p => ({ ...p, [key]: true }));
    delete paidSteps.current[key];
    const bonus = mistakes === 0 ? award(5) : null;
    const total = f.earned + (bonus ? bonus.xp : 0);
    const streakNow = bonus ? bonus.streak : streakOf(habitRef.current, dayKey());
    const reward = { xp: total, streak: streakNow, reachedGoal: f.goal || !!(bonus && bonus.reachedGoal) };
    const hNow = habitRef.current;
    const moment = (!f.startDone && streakNow >= 2) ? { n: streakNow, freezeEarned: (hNow.freezes || 0) > (f.startFreezes || 0) } : null;
    if (moment && STREAK_MILESTONES.includes(streakNow) && streakNow >= MEDAL_FROM) setHints(h => ({ ...h, streakMedal: Math.max(h.streakMedal || 0, streakNow) }));
    setFlow({ ...f, mistakes, toast: null, summary: { reward, moment, before: f.startXp, after: f.startXp + total, perfect: mistakes === 0, last: f.idx >= LESSONS_PER_COURSE - 1, wasNew, combo: f.maxCombo || 0, secs: Math.max(1, Math.round((Date.now() - (f.startedAt || Date.now())) / 1000)) } });
  };

  const flowNext = m => {
    const f = flow;
    if (!f || f.summary) return;
    const mistakes = f.mistakes + (m || 0);
    const key = `${f.course}-${f.idx}`;
    const n = f.steps.length;
    let amt = gameXp(f.steps, f.step, f.wasNew);
    const paid = paidSteps.current[key] || [];
    if (f.wasNew && amt > 0) { if (paid.includes(f.step)) amt = 0; else paidSteps.current[key] = [...paid, f.step]; }
    const r = amt > 0 ? award(amt) : null;
    const next = { ...f, mistakes, earned: f.earned + amt, goal: f.goal || !!(r && r.reachedGoal) };
    if (f.step < n - 1) trackStep(f, f.step + 1);
    if (f.step < n - 1) setFlow({ ...next, step: f.step + 1, toast: amt > 0 ? { amt, id: Date.now() } : null });
    else completeFlow(next, mistakes);
  };
  // The "+XP" pop-up fades by itself, so the games just keep flowing
  const hasSummary = !!(flow && flow.summary);
  useEffect(() => {
    if (!hasSummary || celeDone) return undefined;
    const ms = typeof window !== 'undefined' && window.__BEYT_CELE_MS !== undefined ? window.__BEYT_CELE_MS : 1500;
    const t = setTimeout(() => setCeleDone(true), ms);
    return () => clearTimeout(t);
  }, [hasSummary, celeDone]);
  const toastId = flow && flow.toast ? flow.toast.id : 0;
  useEffect(() => {
    if (!toastId) return undefined;
    const t = setTimeout(() => setFlow(f => (f && f.toast && f.toast.id === toastId ? { ...f, toast: null } : f)), 1700);
    return () => clearTimeout(t);
  }, [toastId]);

  const leaveFlow = () => showDialog('Leave practice?', 'You’ll lose the progress on this lesson.', [
    { text: 'Stay' },
    { text: 'Leave', primary: true, onPress: () => { trackStep(flow, flow ? flow.step : 0, true); setFlow(null); setTab('Lesson'); } }
  ]);

  // Post something to the community feed (after the person confirms the wording)
  const postQuick = (text, tag, dialect) => {
    if (!requireServer()) return;
    showDialog('Post to the community?', `“${text}”\n\nYou’ll post as ${profileName}.${hints.postedOnce ? '' : '\nPosts are public. Please be kind and keep private details private.'}`, [
      { text: 'Cancel' },
      {
        text: 'Post', primary: true,
        onPress: async () => {
          try {
            const r = await api('/api/posts', { method: 'POST', body: { text, tag, dialect, name: profileName } });
            setPosts(p => [mapPost(r.post), ...p]);
            setHints(h => ({ ...h, postedOnce: true }));
            showDialog('Posted!', `Your post is now in the Community feed.\n${notif.on ? 'We’ll alert you when someone replies.' : 'Turn on notifications in Profile to hear when someone replies.'}`, [
              { text: 'Stay here' },
              { text: 'See it', primary: true, onPress: () => { setCommunityView('Feed'); setTab('Community'); } }
            ]);
          } catch (e) {
            showDialog('Could not post', e.message);
          }
        }
      }
    ]);
  };

  const shareResult = (courseName, line) => {
    const c = ALL_COURSES.find(x => x.name === courseName);
    postQuick(`${line} · ${c ? c.flag : ''} ${courseName} on Beyt Al-Lahjat${streak > 1 ? ` · 🔥 ${streak}-day streak` : ''}`, 'Discussion', courseName);
  };

  const askNative = (courseName, l) => {
    const c = ALL_COURSES.find(x => x.name === courseName);
    const text = c && c.lang === 'en'
      ? `Is “${l.phrase}” natural ${courseName} for “${l.meaning}”? Native speakers, how would you say it?`
      : `Is “${l.phrase}” (${l.latin}) how you’d say “${l.meaning}” in ${courseName}? Native speakers, please correct me or share what you’d say!`;
    postQuick(text, 'Question', courseName);
  };

  /* ── Speed round: 60 seconds, as many questions as you can, combos give bonus points ── */
  const startSpeed = name => {
    const qs = shuffle(buildExam(name));
    if (!qs.length) return;
    speedPaid.current = false;
    setCourse(name);
    setSpeed({ course: name, qs, i: 0, score: 0, combo: 0, bestCombo: 0, left: 60, over: false, picked: null, right: 0, wrong: 0, reward: null, isBest: false });
    setTab('Speed');
  };

  const speedAnswer = option => {
    if (!speed || speed.over || speed.picked !== null) return;
    const q = speed.qs[speed.i % speed.qs.length];
    const ok = option === q.correct;
    setSpeed(sp => ({
      ...sp, picked: option,
      score: sp.score + (ok ? 1 + Math.min(2, Math.floor(sp.combo / 3)) : 0),
      combo: ok ? sp.combo + 1 : 0,
      bestCombo: ok ? Math.max(sp.bestCombo, sp.combo + 1) : sp.bestCombo,
      right: sp.right + (ok ? 1 : 0), wrong: sp.wrong + (ok ? 0 : 1)
    }));
    setTimeout(() => setSpeed(sp => (sp && !sp.over ? { ...sp, picked: null, i: sp.i + 1 } : sp)), ok ? 350 : 900);
  };

  const wearNote = () => {
    const n = hints.unlockNote;
    if (!n) return;
    chooseStyle(n.patch || {});
  };
  const loadLb = async () => {
    if (!API_URL || !keyRef.current) return;
    try { setLb(await api('/api/speed/top')); } catch (e) { /* the board is optional */ }
  };
  const askAbout = p => {
    const en = p.course && p.course.lang === 'en';
    const intro = en
      ? `Question about “${p.text}”: when would a native speaker say this, and is there a more natural way to say it?`
      : `Question about “${p.text}” (${p.latin}), which means “${p.meaning}”: when would a native speaker say this, and is there a more natural way to say it?`;
    setAsk({ text: intro, dialect: en ? 'General' : p.course.name });
  };
  // Community XP: small, capped rewards for helping. Nothing is paid for ratings, reviews or follows.
  const COMMUNITY_XP = { question: [10, 2], comment: [5, 5] }; // [xp, per day]
  const COMMUNITY_DAY_CAP = 40;
  const communityXp = kind => {
    const day = dayKey();
    const cur = hints.cxp && hints.cxp.day === day ? hints.cxp : { day, n: {}, total: 0 };
    const [xp, perDay] = COMMUNITY_XP[kind] || [0, 0];
    if (!xp || (cur.n[kind] || 0) >= perDay || cur.total + xp > COMMUNITY_DAY_CAP) return 0;
    setHints(h => ({ ...h, cxp: { day, n: { ...cur.n, [kind]: (cur.n[kind] || 0) + 1 }, total: cur.total + xp } }));
    award(xp);
    setCToast({ id: Date.now(), text: `+${xp} XP for helping` });
    setTimeout(() => setCToast(t => (t && Date.now() - t.id >= 2400 ? null : t)), 2500);
    return xp;
  };
  const sendAsk = async () => {
    if (!ask || !ask.text.trim() || !requireServer()) return;
    setBusy(true);
    try {
      const r = await api('/api/posts', { method: 'POST', body: { text: ask.text, tag: 'Question', dialect: ask.dialect, name: profileName } });
      setPosts(p => [mapPost(r.post), ...p]);
      track('post'); track('lesson_ask');
      communityXp('question');
      setAsk(null);
      showDialog('Question posted', 'Members can answer it in Community. You can carry on with your lesson.');
    } catch (e) {
      showDialog('Could not publish', e.message);
    }
    setBusy(false);
  };
  useEffect(() => { if (hydrated && API_URL && onboarded && (tab === 'Home' || tab === 'Speed')) loadLb(); }, [hydrated, tab, onboarded]);
  const finishSpeed = () => {
    if (speedPaid.current || !speed) return;
    speedPaid.current = true;
    const xp = Math.min(20, 3 + Math.floor(speed.score / 3));
    const before = habitRef.current.xp;
    const reward = award(xp);
    const prev = speedBest[speed.course] || 0;
    if (speed.score > prev) setSpeedBest(b => ({ ...b, [speed.course]: speed.score }));
    setSpeed(sp => ({ ...sp, over: true, picked: null, reward, before, after: before + reward.xp, isBest: sp.score > prev }));
    if (API_URL && keyRef.current && speed.score > 0) {
      api('/api/speed/score', { method: 'POST', body: { score: speed.score, name: profileName, dialect: speed.course } }).then(loadLb).catch(() => {});
    }
  };

  useEffect(() => {
    if (tab !== 'Speed' || !speed || speed.over) return undefined;
    const t = setInterval(() => setSpeed(sp => (sp && !sp.over ? { ...sp, left: sp.left - 1 } : sp)), 1000);
    return () => clearInterval(t);
  }, [tab, speed && speed.over, speed && speed.course]);

  useEffect(() => { if (speed && !speed.over && speed.left <= 0) finishSpeed(); }, [speed && speed.left]);

  /* ── Test ── */
  const startTest = name => {
    const target = name || course;
    if (!target) return;
    setCourse(target);
    setTestQuestions(buildExam(target));
    setTestIndex(0);
    setTestChoice(null);
    setTestAnswers({});
    setTestFinished(false);
    setTestReward(null);
    setTab('Test');
  };

  const nextTestQuestion = () => {
    if (testChoice === null) return;
    const answers = { ...testAnswers, [testIndex]: testChoice };
    setTestAnswers(answers);
    if (testIndex === testQuestions.length - 1) {
      const score = testQuestions.reduce((s, q, i) => s + (answers[i] === q.correct ? 1 : 0), 0);
      const pct = Math.round(score / testQuestions.length * 100);
      setBestScores(b => ({ ...b, [course]: Math.max(b[course] || 0, pct) }));
      setTestReward(award(15 + (pct >= 80 ? 10 : 0)));
      setTestFinished(true);
    } else {
      setTestIndex(i => i + 1);
      setTestChoice(null);
    }
  };

  /* ── Community actions (all shared through the server) ── */
  const addPost = async () => {
    if (!requireServer()) return;
    if (!postText.trim()) { showDialog('Write something first', 'Add a message before publishing.'); return; }
    setBusy(true);
    try {
      const r = await api('/api/posts', { method: 'POST', body: { text: postText, tag: postTag, dialect: postDialect, name: profileName } });
      setPosts(p => [mapPost(r.post), ...p]);
      track('post');
      if (postTag === 'Question') communityXp('question');
      setPostText('');
      setShowComposer(false);
    } catch (e) {
      showDialog('Could not publish', e.message);
    }
    setBusy(false);
  };

  const addComment = async postId => {
    const draft = (commentDrafts[postId] || '').trim();
    if (!draft || !requireServer()) return;
    try {
      const r = await api(`/api/posts/${postId}/comments`, { method: 'POST', body: { text: draft, name: profileName } });
      const c = r.comment;
      setPosts(old => old.map(p => p.id === postId
        ? { ...p, comments: [...p.comments, { id: c.id, authorId: c.user_id, user: c.user_name, text: c.text }] }
        : p));
      setCommentDrafts(old => ({ ...old, [postId]: '' }));
      const target = posts.find(x => x.id === postId);
      if (!target || !target.authorId || target.authorId !== myId) communityXp('comment');
    } catch (e) {
      showDialog('Could not comment', e.message);
    }
  };

  const toggleLike = async post => {
    if (!requireServer()) return;
    // update the screen straight away, then confirm with the server
    setPosts(old => old.map(p => p.id === post.id
      ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) } : p));
    try {
      const r = await api(`/api/posts/${post.id}/like`, { method: 'POST' });
      setPosts(old => old.map(p => p.id === post.id ? { ...p, liked: r.liked, likes: r.likes } : p));
    } catch (e) {
      loadPosts();
    }
  };

  const askReason = (title, onPick) => {
    showDialog(title, 'Why are you reporting this?', [
      ...REPORT_REASONS.map(r => ({ text: r, onPress: () => onPick(r) })),
      { text: 'Cancel' }
    ]);
  };

  const reportPost = post => {
    if (!requireServer()) return;
    askReason('Report this post', async reason => {
      try {
        await api(`/api/posts/${post.id}/report`, { method: 'POST', body: { reason } });
        showDialog('Report sent', 'Thank you. A moderator will review this post.');
      } catch (e) {
        showDialog('Could not report', e.message);
      }
    });
  };

  const reportUser = person => {
    if (!person || !person.id || person.id === myId) return;
    if (!requireServer()) return;
    askReason(`Report ${person.name}`, async reason => {
      try {
        await api(`/api/users/${person.id}/report`, { method: 'POST', body: { reason, name: person.name } });
        showDialog('Report sent', 'Thank you. A moderator will review it. Would you also like to block them so you don’t see their posts or messages?', [
          { text: 'Not now' },
          { text: 'Block them', primary: true, onPress: () => blockPerson(person) }
        ]);
      } catch (e) {
        showDialog('Could not report', e.message);
      }
    });
  };

  /* ── Deleting your own things ── */
  const deleteOwn = (what, url, afterDelete) => {
    showDialog(`Delete this ${what}?`, 'It will be removed for everyone and can’t be undone.', [
      { text: 'Cancel' },
      {
        text: 'Delete', primary: true,
        onPress: async () => {
          try {
            await api(url, { method: 'POST' });
            afterDelete();
          } catch (e) {
            showDialog('Could not delete', e.message);
          }
        }
      }
    ]);
  };

  const clearChat = (other, afterClear) => {
    showDialog('Delete this chat?', 'It will be removed from your messages. The other person keeps their copy.', [
      { text: 'Cancel' },
      {
        text: 'Delete', primary: true,
        onPress: async () => {
          try {
            await api(`/api/dm/${other.id}/clear`, { method: 'POST' });
            setInbox(old => old.filter(c => c.user_id !== other.id && c.to_id !== other.id));
            if (afterClear) afterClear();
            loadInbox();
          } catch (e) {
            showDialog('Could not delete chat', e.message);
          }
        }
      }
    ]);
  };

  const resolveUserReport = async (id, action, days) => {
    try {
      await api(`/api/user-reports/${id}/resolve`, { method: 'POST', body: { action, days }, admin: adminKey });
      await refreshReports();
      loadPosts();
    } catch (e) {
      showDialog('Could not update report', e.message);
    }
  };

  const unlockModeration = async () => {
    try {
      const r = await api('/api/reports', { admin: adminKey.trim() });
      setAdminReports(r.reports);
      setAdminUserReports(r.user_reports || []);
      setAdminSuspended(r.suspended || []);
      loadSurveyResults();
      loadStats();
    } catch (e) {
      setAdminReports(null);
      showDialog('Could not open moderation', e.message);
    }
  };

  const resolveReport = async (id, action, days) => {
    try {
      await api(`/api/reports/${id}/resolve`, { method: 'POST', body: { action, days }, admin: adminKey });
      const r = await api('/api/reports', { admin: adminKey.trim() });
      setAdminReports(r.reports);
      setAdminUserReports(r.user_reports || []);
      setAdminSuspended(r.suspended || []);
      loadPosts();
    } catch (e) {
      showDialog('Could not update report', e.message);
    }
  };

  const sendMessage = async () => {
    const text = messageDraft.trim();
    if (!room || !text || !requireServer()) return;
    setMessageDraft('');
    try {
      const r = await api(`/api/rooms/${room.id}/messages`, { method: 'POST', body: { text, name: profileName } });
      lastMessageId.current = Math.max(lastMessageId.current, r.message.id);
      track('chat');
      setChatMessages(old => old.some(m => m.id === r.message.id) ? old : [...old, r.message]);
    } catch (e) {
      setMessageDraft(text);
      showDialog('Message not sent', e.message);
    }
  };

  const styleState = { courses: Object.keys(hints.courseDone || {}).length, level, best: habit.best, tester: survey.done, wins: duelWins, refs: Math.max(refInfo.credited, refClaimed) };
  const chooseStyle = async patch => {
    const next = { ...myStyle, ...patch };
    setPreview(null);
    setHints(h => (h.unlockNote ? { ...h, unlockNote: null } : h));
    setMyStyle({ ...next, synced: false }); // the effect above sends it to the server
  };
  const tryOn = (patch) => setPreview(pv => ({ ...(pv || {}), ...patch }));

  const saveProfile = async () => {
    const nameError = validateName(profileName);
    if (nameError) { showDialog('Check your name', nameError); return; }
    if (!API_URL) { showDialog('Profile saved', 'Saved on this device. Connect the server to share your profile in Language exchange.'); return; }
    try {
      const r = await api('/api/me', { method: 'PUT', body: { name: profileName, bio, dialect: profileDialect === 'None' ? '' : profileDialect } });
      setMyId(r.id);
      setOnline(true);
      showDialog('Profile saved', 'Your profile is now visible in Language exchange.');
    } catch (e) {
      showDialog('Saved on this device only', e.message);
    }
  };

  /* ── Moderator tools ── */
  const lockModeration = () => { if (tab === 'Stats') setTab('Profile'); setAdminReports(null); setAdminUserReports([]); setAdminSuspended([]); setAdminSurvey(null); setAdminStats(null); setAdminKey(''); };

  const refreshReports = async () => {
    try {
      const r = await api('/api/reports', { admin: adminKey.trim() });
      setAdminReports(r.reports);
      setAdminUserReports(r.user_reports || []);
      setAdminSuspended(r.suspended || []);
    } catch (e) { /* ignore */ }
  };

  const adminRemove = (type, id, afterRemove) => {
    showDialog('Remove this?', 'It will disappear for everyone. This can’t be undone in the app.', [
      { text: 'Cancel' },
      {
        text: 'Remove', primary: true,
        onPress: async () => {
          try {
            await api('/api/admin/remove', { method: 'POST', admin: adminKey, body: { type, id } });
            afterRemove();
            refreshReports();
          } catch (e) {
            showDialog('Could not remove', e.message);
          }
        }
      }
    ]);
  };

  /* ── Survey ── */
  const openSurvey = () => { setSvThanks(false); setTab('Survey'); };

  const submitSurvey = async () => {
    if (svBusy || !requireServer()) return;
    if (!sv.rating || sv.nps === null || !sv.role) { showDialog('Almost there', 'Please answer the first three questions: your rating, how likely you are to recommend us, and which best describes you.'); return; }
    if (sv.tester && !sv.contact.trim()) { showDialog('Add a contact', 'Add an email or social handle, or switch off the testers list.'); return; }
    setSvBusy(true);
    try {
      const r = await api('/api/survey', {
        method: 'POST',
        body: {
          rating: sv.rating, nps: sv.nps, role: sv.role, likes: sv.likes, missing: sv.missing,
          tester: sv.tester, consent: sv.tester, contact: sv.contact.trim(), mode,
          dialect: profileDialect === 'None' ? '' : profileDialect
        }
      });
      track('survey');
      if (!survey.done && r.first) { // reward once, whatever they answered
        award(SURVEY_REWARD_XP);
        const h = { ...habitRef.current, freezes: Math.min(2, habitRef.current.freezes + 1) };
        habitRef.current = h;
        setHabit(h);
      }
      setSurvey({ done: true, later: 0, tester: !!(sv.tester && sv.contact.trim()) });
      setSvThanks(true);
    } catch (e) {
      showDialog('Could not send', e.message);
    } finally {
      setSvBusy(false);
    }
  };

  const deleteSurveyData = () => {
    showDialog('Remove my answers?', 'Your survey answers and any contact details will be deleted from the server. You’ll keep your reward.', [
      { text: 'Cancel' },
      {
        text: 'Remove', primary: true,
        onPress: async () => {
          try {
            await api('/api/survey/delete', { method: 'POST' });
            setSurvey(x => ({ ...x, tester: false, removed: true }));
            showDialog('Removed', 'Your answers and contact details have been deleted.');
          } catch (e) {
            showDialog('Could not remove', e.message);
          }
        }
      }
    ]);
  };

  // Sound check: 1) a beep, 2) a voice test with a report of what the phone did. Tells "muted phone" from "broken voice".
  const checkVoices = async () => {
    const r = await voiceReport();
    if (!r.supported) { showDialog('Voices not supported here', 'This browser can’t read text aloud. Try Chrome or Safari.'); return; }
    const mode = `Opened as: ${isStandalone() ? 'installed app' : 'browser tab'}\nVoices found: ${r.total}\nArabic voices: ${r.arabic.length ? r.arabic.join(', ') : 'none'}`;
    const voiceTest = () => {
      const c = ALL_COURSES[0];
      const info = {};
      speakText(c.lessons[0].phrase, c.name, false, false, info).then(res => {
        const heard = (yes) => {
          if (yes) { showDialog('All good', 'The voice works on this phone.'); return; }
          const started = info.startMs != null;
          showDialog(started ? 'The phone started the voice, but you heard nothing' : 'The phone never started the voice',
            `Result: ${res}\nVoice used: ${info.voice || 'none'}\nStarted after: ${started ? info.startMs + ' ms' : 'never'}\nOnline voice: ${info.remote ? 'played via ' + info.remote : 'not used'}${info.remoteErr ? ' (' + info.remoteErr + ')' : ''}\n\n` +
            (info.remote ? 'The online voice was played but you heard nothing. Turn up the MEDIA volume (not the ringer), check Bluetooth isn’t sending the sound elsewhere, and try again.' : started
              ? 'The voice is being played but is silent. On iPhone: turn the side switch off silent, raise the volume, and check Settings › Accessibility › Spoken Content › Voices › Arabic has a voice downloaded.'
              : 'Close the app completely and open it again. If it still fails, open the site in Safari (or Chrome on Android) instead of the installed app, and restart the phone. Tell us what this screen says.'),
            [...(noListen ? [] : [{ text: 'Can’t listen right now', onPress: () => setNoListen(true) }]), { text: 'Close', primary: noListen }]);
        };
        showDialog('Did you hear the Arabic voice?', '', [{ text: 'Yes', primary: true, onPress: () => heard(true) }, { text: 'No', onPress: () => heard(false) }]);
      });
    };
    showDialog('Sound check', `${mode}\n\nStep 1: tap “Play a beep”. Turn the volume up and make sure the side switch isn’t on silent.`,
      [{ text: 'Play a beep', primary: true, onPress: () => {
        playBeep();
        setTimeout(() => showDialog('Did you hear the beep?', '', [
          { text: 'Yes', primary: true, onPress: () => voiceTest() },
          { text: 'No', onPress: () => showDialog('Your phone is muted', 'The phone isn’t playing any web sound. Turn off silent mode (the side switch), raise the volume, and make sure Bluetooth isn’t sending sound to another device. Then try again.') }
        ]), 900);
      } }, { text: 'Close' }]);
  };

  const loadStats = async (quiet) => {
    try { setAdminStats(await api('/api/admin/stats', { admin: adminKey })); } catch (e) { if (quiet !== true) showDialog('Couldn’t load the stats', e.message); }
  };
  // Keep the numbers fresh while the Usage screen is open
  useEffect(() => {
    if (tab !== 'Stats' || adminReports === null) return undefined;
    const iv = setInterval(() => loadStats(true), 30000);
    return () => clearInterval(iv);
  }, [tab, adminReports, adminKey]);
  const leaveOut = async (what) => {
    try {
      const body = what === 'clear' ? { clear: true } : what === 'device' ? { self: true } : { names: ['Tester', 'Aadam (host)', 'Aadam'] };
      const r = await api('/api/admin/stats-exclude', { method: 'POST', admin: adminKey, body });
      showDialog(what === 'clear' ? 'Everyone is counted again' : 'Left out of the numbers',
        what === 'clear' ? 'All accounts are included in the stats again.' : `${r.accounts || 0} account${r.accounts === 1 ? '' : 's'} left out${r.matched && r.matched.length ? ` (${r.matched.join(', ')})` : ''}. ${r.left_out} left out in total.`);
      await loadStats();
    } catch (e) { showDialog('Couldn’t update the stats', e.message); }
  };
  // Download or copy every anonymous usage row (no names, no messages) so the numbers can be checked and shared
  const exportStats = async (how) => {
    try {
      const data = await api('/api/admin/export', { admin: adminKey });
      const text = JSON.stringify(data);
      const name = `beyt-stats-${new Date().toISOString().slice(0, 10)}.json`;
      if (how === 'copy') {
        if (isWeb && navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          showDialog('Copied', `${data.people} people copied. Paste it into your chat with Claude.`);
        } else showDialog('Couldn’t copy', 'Use “Download the data” instead.');
        return;
      }
      if (!isWeb) { showDialog('Open this on the website', 'Downloads work from the website version of the app.'); return; }
      const file = new File([text], name, { type: 'application/json' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: 'Beyt Al-Lahjat stats' }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
      }
      const url = URL.createObjectURL(file);
      const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      showDialog('Downloaded', `${data.people} people saved as ${name}.`);
    } catch (e) { showDialog('Couldn’t get the data', e.message); }
  };
  const checkReminders = async (run) => {
    try {
      const r = await api('/api/admin/reminders' + (run ? '?run=1' : ''), { admin: adminKey });
      const lines = r.devices.map(d => `Device ${d.n}: ${d.verdict}`);
      showDialog(run ? 'Reminder check ran' : 'Reminder check',
        `Server time (UTC): ${r.server_time_utc.slice(0, 16).replace('T', ' ')}\n\n${lines.join('\n') || 'No devices are signed up.'}` + (r.ran ? `\n\nSent now: ${r.ran.sent} of ${r.ran.due} due` : ''));
    } catch (e) { showDialog('Couldn’t check reminders', e.message); }
  };
  const checkInvites = async () => {
    try {
      const r = await api('/api/admin/referrals', { admin: adminKey });
      const age = t => { const m = Math.max(0, Math.round((Date.now() - t) / 60000)); return m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago`; };
      const lines = r.friends.slice(0, 15).map(f => `${f.friend} (invited by ${f.from}): ${f.status === 'pending' ? 'waiting' : f.status}, ${f.started} started, ${f.finished} finished, ${f.seconds}s in app, ${age(f.when)}`);
      showDialog('Invite check', `${r.friends.length} friend${r.friends.length === 1 ? '' : 's'} recorded. ${r.link_tagged_people} new ${r.link_tagged_people === 1 ? 'person' : 'people'} arrived with a friend link.\n\n${lines.join('\n') || 'Nobody has opened an invite link yet.'}`);
    } catch (e) { showDialog('Couldn’t check invites', e.message); }
  };
  const loadSurveyResults = async () => {
    try { setAdminSurvey(await api('/api/admin/survey', { admin: adminKey })); } catch (e) { /* ignore */ }
  };

  /* ── Safety: status, blocking, message requests ── */
  const loadStatus = async () => {
    try {
      const r = await api('/api/me/status');
      if (r.id) setMyId(r.id);
      setSafety({
        restricted: !!r.restricted, newMember: !!r.new_member, paused: !!r.paused_by_reports,
        unlocksAt: r.unlocks_at || 0, blocked: r.blocked || [], requests: r.requests || 0
      });
    } catch (e) { /* offline */ }
  };

  const blockPerson = (person, after) => {
    if (!person || !person.id || person.id === myId) return;
    if (!requireServer()) return;
    showDialog(`Block ${person.name}?`, 'You won’t see their posts, comments or messages, and they won’t be able to message you. You can unblock them any time in Profile.', [
      { text: 'Cancel' },
      {
        text: 'Block', primary: true,
        onPress: async () => {
          try {
            const r = await api(`/api/users/${person.id}/block`, { method: 'POST', body: { block: true } });
            setSafety(x => ({ ...x, blocked: r.blocked }));
            setBlockNames(n => ({ ...n, [person.id]: person.name }));
            loadPosts(); loadInbox(); loadMembers();
            if (after) after();
          } catch (e) {
            showDialog('Could not block', e.message);
          }
        }
      }
    ]);
  };

  const unblockPerson = async id => {
    try {
      const r = await api(`/api/users/${id}/block`, { method: 'POST', body: { block: false } });
      setSafety(x => ({ ...x, blocked: r.blocked }));
      loadPosts(); loadInbox(); loadMembers();
    } catch (e) {
      showDialog('Could not unblock', e.message);
    }
  };

  const answerRequest = async (person, action, after) => {
    try {
      await api(`/api/dm/${person.id}/respond`, { method: 'POST', body: { action } });
      setDmInfo(i => (i ? { ...i, status: action === 'accept' ? 'accepted' : 'ignored' } : i));
      await loadInbox(); loadStatus();
      if (after) after();
    } catch (e) {
      showDialog('Could not update request', e.message);
    }
  };

  const hoursUntil = ts => Math.max(1, Math.ceil((ts - Date.now() / 1000) / 3600));
  const explainRestriction = () => {
    if (safety.paused) return 'Private messages are paused on your account while the moderators review reports.';
    const h = hoursUntil(safety.unlocksAt);
    return `Private messages unlock for new members after a short wait, about ${h > 48 ? Math.ceil(h / 24) + ' days' : h + ' hour' + (h === 1 ? '' : 's')}. Meanwhile you can join the chat rooms and post in the community.`;
  };

  // Moderator: pick how long to suspend someone
  const askDuration = (name, onPick) => {
    showDialog(`Suspend ${name}?`, 'Their posts, comments and messages will be removed and they won’t be able to post or message. New accounts from the same network will also face a longer wait.', [
      { text: '24 hours', onPress: () => onPick(1) },
      { text: '7 days', onPress: () => onPick(7) },
      { text: '30 days', onPress: () => onPick(30) },
      { text: 'Permanent', primary: true, onPress: () => onPick(0) },
      { text: 'Cancel' }
    ]);
  };

  const adminSuspendUser = (person, after) => {
    askDuration(person.name, async days => {
      try {
        await api('/api/admin/suspend', { method: 'POST', admin: adminKey, body: { user_id: person.id, days, name: person.name } });
        if (after) after();
        refreshReports(); loadPosts();
      } catch (e) {
        showDialog('Could not suspend', e.message);
      }
    });
  };

  const unsuspendUser = async id => {
    try {
      await api('/api/admin/unsuspend', { method: 'POST', admin: adminKey, body: { user_id: id } });
      refreshReports();
    } catch (e) {
      showDialog('Could not unsuspend', e.message);
    }
  };

  /* ── Private messages ── */
  const loadInbox = async () => {
    if (!API_URL) return;
    try { setInbox((await api('/api/dm/inbox')).conversations); } catch (e) { /* offline */ }
  };

  const openDm = person => {
    if (!person || !person.id) {
      showDialog('Can’t message this profile', 'This member can’t be messaged right now.');
      return;
    }
    if (person.id === myId) { showDialog('That’s you', 'You can’t send a private message to yourself.'); return; }
    if (!requireServer()) return;
    const existing = inbox.some(c => c.user_id === person.id || c.to_id === person.id);
    if (safety.restricted && !existing) { showDialog('Private messages are locked for now', explainRestriction()); return; }
    setDmInfo(null);
    setDmPeer({ id: person.id, name: person.name });
    setDmMessages([]);
    lastDmId.current = 0;
    setDmDraft('');
    setTab('DM');
  };

  const sendDm = async () => {
    const text = dmDraft.trim();
    if (!dmPeer || !text || !requireServer()) return;
    setDmDraft('');
    try {
      const r = await api(`/api/dm/${dmPeer.id}/messages`, { method: 'POST', body: { text, name: profileName, toName: dmPeer.name } });
      lastDmId.current = Math.max(lastDmId.current, r.message.id);
      track('dm_sent');
      setDmMessages(old => (old.some(m => m.id === r.message.id) ? old : [...old, r.message]));
      setDmInfo(i => i || { status: 'pending', initiator: myId });
      loadInbox();
    } catch (e) {
      setDmDraft(text);
      showDialog('Message not sent', e.message);
    }
  };

  /* ── AI tutor ── */
  const sendTutor = async text => {
    const content = (typeof text === 'string' ? text : tutorDraft).trim();
    if (!content || tutorBusy || !requireServer()) return;
    const history = [...tutorMessages, { role: 'user', content }];
    setTutorMessages(history);
    setTutorDraft('');
    setTutorBusy(true);
    try {
      const r = await api('/api/tutor', { method: 'POST', body: { dialect: tutorDialect, messages: history.slice(-10) } });
      setTutorMessages(h => [...h, { role: 'assistant', content: r.reply }]);
    } catch (e) {
      showDialog('Tutor unavailable', e.message);
    }
    setTutorBusy(false);
  };

  /* ───────────── First-visit setup: welcome → dialect → level → goal → setting up. Full page, with Back on every step ───────────── */
  const renderOnboarding = () => {
    const step = onbStep;
    const nameError = validateName(nameDraft);
    const shownError = nameTouched && nameDraft.length > 0 ? nameError : '';
    const list = ALL_COURSES;
    const arName = { 'American English': 'الإنجليزية الأمريكية', 'British English': 'الإنجليزية البريطانية' };
    const next = () => setOnbStep(n => n + 1);
    const back = () => setOnbStep(n => Math.max(0, n - 1));
    const toDialects = () => {
      if (validateName(nameDraft)) { setNameTouched(true); return; }
      track('named', true);
      next();
    };
    const hear = (c, e) => { if (e && e.stopPropagation) e.stopPropagation(); say(c.lessons[0].phrase, c.name, false, true); };
    const pickDialect = c => { setOnbDialect(c.name); say(c.lessons[0].phrase, c.name, false, true); };
    const finish = () => {
      setProfileName(nameDraft.trim());
      const engPick = ENGLISH_COURSES.some(c => c.name === onbDialect);
      setMode(engPick ? 'english' : 'arabic');
      setUiEn(engPick && uiEnDraft);
      setProfileDialect(onbDialect);
      setCourse(onbDialect);
      setGoal(onbGoal);
      if (onbLevel === 'new') setLevels(l => ({ ...l, [onbDialect]: { start: 0, label: 'Beginner', skipped: true } }));
      onbPlaceRef.current = onbLevel === 'some';
      setOnboarded(true);
      setStartAfterName(true);
    };
    const dots = (
      <View style={[styles.rowWrap, { justifyContent: 'center', marginBottom: 6 }]}>
        {[0, 1].map(i => <View key={i} style={{ width: i === step ? 22 : 8, height: 8, borderRadius: 4, marginHorizontal: 3, backgroundColor: i <= step ? Y : '#5A5320' }} />)}
      </View>
    );
    const top = (
      <View style={{ marginBottom: 14 }}>
        {step > 0
          ? <TouchableOpacity onPress={back} style={{ paddingVertical: 4 }}><Text style={[styles.back, { marginBottom: 0 }]}>‹ Back</Text></TouchableOpacity>
          : <Text style={[styles.brand, { textAlign: 'center' }]}>BEYT <Text style={{ color: Y }}>AL-LAHJAT</Text></Text>}
        <View style={{ height: 10 }} />
        {dots}
      </View>
    );
    return (
      <View style={styles.onbFull}>
        <ScrollView contentContainerStyle={styles.onbContent} keyboardShouldPersistTaps="handled">
          {top}
          <OnbIn key={step}>
            {step === 0 && (
              <>
                <GreetingCycle />
                <OnbRise delay={60}><Text style={styles.onbTitle}>What should we call you?</Text></OnbRise>
                <OnbRise delay={160}>
                <View style={[styles.rowWrap, { marginBottom: 6 }]}>
                  <Button small active={modeDraft === 'arabic'} onPress={() => setModeDraft('arabic')}>I’m learning Arabic</Button>
                  <Button small active={modeDraft === 'english'} onPress={() => setModeDraft('english')}>أتعلّم الإنجليزية · English</Button>
                </View>
                {modeDraft === 'english' && (
                  <View style={[styles.rowWrap, { marginBottom: 6 }]}>
                    <Button small active={!uiEnDraft} onPress={() => setUiEnDraft(false)}>التطبيق بالعربية</Button>
                    <Button small active={uiEnDraft} onPress={() => setUiEnDraft(true)}>App in English</Button>
                  </View>
                )}
                {modeDraft === 'arabic' && (
                  <>
                    <Text style={[styles.muted, { marginTop: 6 }]}>Can you read Arabic letters?</Text>
                    <View style={[styles.rowWrap, { marginBottom: 6 }]}>
                      <Button small active={readHelp} onPress={() => setReadHelp(true)}>Not yet · show me Latin letters</Button>
                      <Button small active={!readHelp} onPress={() => setReadHelp(false)}>Yes, I can read it</Button>
                    </View>
                  </>
                )}
                </OnbRise>
                <OnbRise delay={280}>
                <TextInput
                  style={[styles.input, { marginTop: 10, marginBottom: 6 }]} value={nameDraft}
                  onChangeText={t => { setNameDraft(t); setNameTouched(true); }}
                  maxLength={30} placeholder="Your name" placeholderTextColor={MUTED}
                  returnKeyType="go" onSubmitEditing={toDialects}
                />
                {!!shownError && <Text style={styles.errorText}>{shownError}</Text>}
                <TouchableOpacity onPress={() => { setNameDraft(suggestName()); setNameTouched(true); }}>
                  <Text style={[styles.linkSmall, { marginTop: 0, marginBottom: 12 }]}>Suggest a name</Text>
                </TouchableOpacity>
                {!nameError && nameDraft.trim().length > 0 && (
                  <View key={nameDraft.trim().slice(0, 1).toLowerCase()} style={{ alignItems: 'center', marginBottom: 12 }}>
                    <PopIn><Text style={{ color: Y, fontSize: 20, fontWeight: '900' }}>Ahlan, {nameDraft.trim()}!</Text></PopIn>
                  </View>
                )}
                </OnbRise>
                <OnbRise delay={400}>
                <Breathe active={!nameError}><Button active disabled={!!nameError} onPress={toDialects}>Continue →</Button></Breathe>
                <TouchableOpacity onPress={() => setShowRestore(v => !v)}>
                  <Text style={[styles.linkSmall, { marginTop: 8 }]}>Already have a backup code?</Text>
                </TouchableOpacity>
                {showRestore && <RestoreBox onCancel={() => setShowRestore(false)} />}
                <Text style={[styles.tiny, { marginTop: 10 }]}>Free. No email, password or phone number needed.</Text>
                <Text style={styles.tiny}>Posts and chats are public, so please be kind and keep private details private.</Text>
                </OnbRise>
              </>
            )}
            {step === 1 && (
              <>
                <Text style={styles.onbTitle}>What do you want to learn?</Text>
                <Text style={[styles.muted, { marginBottom: 4 }]}>Tap one to hear it. You can add more later.</Text>
                <Text style={[styles.tiny, { marginTop: 0, marginBottom: 12 }]}>A free prototype. It won’t stay free forever.</Text>
                {list.map(c => (
                  <OnbChoice key={c.name} selected={onbDialect === c.name} onPress={() => pickDialect(c)}
                    right={<TouchableOpacity onPress={e => hear(c, e)} style={styles.onbHear}><Text style={{ fontSize: 18 }}>🔊</Text></TouchableOpacity>}>
                    <Text style={styles.onbChoiceTitle}>{c.flag}  {c.name}{arName[c.name] ? `  ·  ${arName[c.name]}` : ''}</Text>
                    <Text style={[styles.arabic, { fontSize: c.lang === 'ar' ? 22 : 16, textAlign: 'left', marginTop: 4 }]}>{c.lessons[0].phrase}</Text>
                    <Text style={styles.tiny}>{c.lessons[0].meaning}</Text>
                  </OnbChoice>
                ))}
                <Button active disabled={!onbDialect} onPress={finish}>{onbLevel === 'some' ? 'Take the quick check →' : 'Start Lesson 1 →'}</Button>
                <TouchableOpacity onPress={() => setOnbLevel(v => (v === 'some' ? 'new' : 'some'))}>
                  <Text style={[styles.linkSmall, { marginTop: 10, textAlign: 'center' }]}>{onbLevel === 'some' ? '✓ I’ll take a quick check first (tap to undo)' : 'I already know some · take a quick check instead'}</Text>
                </TouchableOpacity>
                <Text style={[styles.tiny, { textAlign: 'center' }]}>You can change your daily goal after your first lesson.</Text>
              </>
            )}
          </OnbIn>
        </ScrollView>
      </View>
    );
  };

  /* ───────────── Screens (called as functions so inputs keep focus) ───────────── */
  const renderBanner = () => {
    if (online !== false) return null;
    return (
      <View style={styles.banner}>
        <Text style={styles.bannerText}>
          {API_URL ? 'Offline. Community posts will appear when you reconnect.' : 'Sharing is off — set API_URL in App.js.'}
        </Text>
        {!!API_URL && <TouchableOpacity onPress={loadPosts}><Text style={styles.bannerLink}>Retry</Text></TouchableOpacity>}
      </View>
    );
  };

  const renderHome = () => {
    const msg = goalReached
      ? 'Goal reached. Come back tomorrow to keep your streak growing.'
      : streak > 0 && todayXp === 0
        ? `Do a lesson today to keep your ${streak}-day streak.`
        : streak === 0 && habit.xp === 0
          ? 'Finish a lesson to start your streak.'
          : 'A lesson is worth 10 XP and a test 15–25 XP.';
    const rc = pickResumeCourse();
    const rIdx = nextLessonOf(rc);
    const rLesson = rc.lessons[rIdx];
    const goalLeft = Math.max(0, habit.goal - todayXp);
    // Only one tip at a time, so the screen stays calm
    const tip = (!!inAppBrowserName() && !inappHide) ? 'inapp'
      : (level >= PROFILE_FROM && !myStyle.avatar) ? 'newlook'
      : (onboarded && done >= 3 && !hints.backup && !hints.backupSkip) ? 'backup'
      : (isWeb && !installed && !hints.install && done >= 1) ? 'install'
      : (isWeb && pushSupported() && !notif.on && notifPermission() === 'default' && !hints.notif && done >= 1) ? 'notif'
      : (isWeb && done >= 1 && !hints.invite) ? 'invite'
      : (!survey.done && Date.now() > (survey.later || 0) && (done >= 2 || habit.xp >= 30)) ? 'survey'
      : (level < PROFILE_FROM) ? 'lockedlook' : '';
    return (
      <ScrollView contentContainerStyle={styles.content}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <View style={{ flex: 1 }}>
            <Text style={styles.greeting}>{onboarded ? `Hi, ${profileName}` : 'Welcome'}</Text>
            <Text style={styles.muted}>{goalReached ? 'Great work today.' : 'Ready for today’s lesson?'}</Text>
          </View>
          <View style={{ flexDirection: 'row' }}>
            <HomeChip>{`🔥 ${streak}`}</HomeChip>
            <HomeChip>{`Lvl ${level}`}</HomeChip>
          </View>
        </View>
        {!!hints.unlockNote && (
          <View style={{ backgroundColor: '#3A3210', borderWidth: 2, borderColor: Y, borderRadius: 18, padding: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: Y, alignItems: 'center', justifyContent: 'center', marginRight: 10 }}><Text style={{ fontSize: 22 }}>{hints.unlockNote.icon || '🎁'}</Text></View>
            <TouchableOpacity style={{ flex: 1 }} activeOpacity={0.8} onPress={openLook}>
              <Text style={{ color: Y, fontWeight: '900', fontSize: 11, letterSpacing: 1 }}>NEW UNLOCK</Text>
              <Text style={{ color: '#fff', fontWeight: '800' }} numberOfLines={1}>{hints.unlockNote.label}</Text>
              <Text style={{ color: MUTED, fontSize: 11 }}>Tap to wear it now</Text>
            </TouchableOpacity>
            <Button small active onPress={() => { wearNote(); }}>Wear</Button>
          </View>
        )}

        <Card style={styles.todayCard}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <GoalRing value={habit.goal ? todayXp / habit.goal : 0} big={String(Math.min(todayXp, 999))} small={`/ ${habit.goal} XP`} />
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={styles.eyebrow}>CONTINUE</Text>
              <Text style={{ color: '#fff', fontSize: 17, fontWeight: '900', marginTop: 2 }}>{rc.flag} {rc.name}</Text>
              <Text style={styles.muted}>{rLesson ? `Lesson ${rIdx + 1} · ${rLesson.title}` : ''}</Text>
            </View>
          </View>
          <View style={{ marginTop: 14 }}>
            <Button active onPress={continueLearning}>{goalReached ? 'Keep going →' : 'Continue lesson →'}</Button>
          </View>
          <Text style={[styles.tiny, { textAlign: 'center' }]}>{goalReached ? 'Daily goal reached. Come back tomorrow to keep your streak growing.' : streak > 0 && todayXp === 0 ? `Do a lesson today to keep your ${streak}-day streak.` : streak === 0 && habit.xp === 0 ? 'Finish a lesson to start your streak.' : `${goalLeft} XP to your daily goal${streak > 0 ? ` · keep your ${streak}-day streak` : ''}`}</Text>
        </Card>

        <Card>
          <WeekStrip habit={habit} today={today} />
          <Text style={[styles.tiny, { textAlign: 'center' }]}>❄ {habit.freezes} streak freeze{habit.freezes === 1 ? '' : 's'} · {habit.xp} XP in total</Text>
        </Card>

        {!potd ? (
          <Card>
            <Text style={styles.eyebrow}>PHRASE OF THE DAY</Text>
            <Text style={styles.cardTitle}>Choose a dialect to start this feature!</Text>
            <Text style={styles.muted}>Every day you’ll get a real idiom or native expression from the dialects you’re learning.</Text>
            <View style={[styles.rowWrap, { marginTop: 10 }]}>
              <Button small active onPress={() => goTab('Learn')}>Choose a dialect →</Button>
            </View>
          </Card>
        ) : (
        <Card>
          <Text style={styles.eyebrow}>PHRASE OF THE DAY · {potd.course.flag} {potd.course.name.toUpperCase()}</Text>
          <Text style={potd.course.lang === 'en' ? styles.phraseEn : styles.arabic}>{potd.lesson.phrase}</Text>
          <Text style={trStyle()}>{potd.lesson.latin}</Text>
          <Text style={styles.meaning}>{potd.lesson.meaning}</Text>
          <View style={[styles.rowWrap, { marginTop: 10, justifyContent: 'center' }]}>
            <Button small onPress={() => say(potd.lesson.phrase, potd.course.name)}>🔊 Listen</Button>
            {habit.potd === today
              ? <Text style={[styles.tiny, { alignSelf: 'center' }]}>✓ Learned today</Text>
              : <Button small active onPress={gotPhrase}>✓ Got it · +5 XP</Button>}
          </View>
        </Card>
        )}

        <Text style={[styles.sectionTitleFirst, { marginTop: 4 }]}>Play</Text>
        <View style={{ flexDirection: 'row' }}>
          <PlayTile icon="⚔️" title="Quiz battle" sub={pendingChal > 0 ? `${pendingChal} waiting` : 'Challenge a member'} hot={pendingChal > 0} onPress={() => openChallenges(null)} />
          <View style={{ width: 10 }} />
          <PlayTile icon="⚡" title="Speed round" sub="60 seconds" onPress={() => startSpeed(rc.name)} />
        </View>
        <View style={{ flexDirection: 'row' }}>
          <PlayTile icon="📖" title="Words" sub="Practice" onPress={() => openWords(rc.name)} />
          <View style={{ width: 10 }} />
          <PlayTile icon="👥" title="Group battle" sub={grp.open.length > 0 ? `${grp.open.length} open` : 'Play with friends'} hot={grp.open.length > 0} onPress={openGroupBattles} />
        </View>

        <WeeklyBoard data={lb} rows={3} onPlay={() => startSpeed(rc.name)} />

        {tip === 'inapp' && (
          <Card style={styles.todayCard}>
            <Text style={styles.eyebrow}>OPEN IN YOUR BROWSER</Text>
            <Text style={styles.body}>You’re inside another app’s browser, where installing and reminders don’t work. Open this page in {isIOSWeb() ? 'Safari' : 'Chrome'} instead: tap the ••• menu at the top or bottom, then “Open in browser”.</Text>
            <View style={[styles.rowWrap, { marginTop: 8 }]}>
              <Button small active onPress={shareApp}>Copy link</Button>
              <Button small onPress={() => setInappHide(true)}>Got it</Button>
            </View>
          </Card>
        )}

        {tip === 'backup' && (
          <Card style={styles.todayCard}>
            <Text style={styles.eyebrow}>BACK UP YOUR PROGRESS</Text>
            <Text style={styles.body}>There are no accounts, so save a backup code in case you change phone or reinstall.</Text>
            <View style={[styles.rowWrap, { marginTop: 8 }]}>
              <Button small active onPress={async () => { const r = await copyBackup(); if (r.ok) { setHints(h => ({ ...h, backup: true })); showDialog('Backup code copied', 'Paste it into Notes or send it to yourself. Keep it private.'); } else setTab('Profile'); }}>Copy backup code</Button>
              <Button small onPress={() => setHints(h => ({ ...h, backupSkip: true }))}>Not now</Button>
            </View>
          </Card>
        )}

        {tip === 'invite' && (
          <Card style={styles.todayCard}>
            <Text style={styles.eyebrow}>SHARE & EARN</Text>
            <Text style={styles.body}>Invite a friend: you get +{REF_XP} XP, they get +{WELCOME_XP} XP, and you unlock special badges and avatars.</Text>
            <View style={[styles.rowWrap, { marginTop: 8 }]}>
              <Button small active onPress={() => setTab('Invite')}>See rewards</Button>
              <Button small onPress={() => setHints(h => ({ ...h, invite: true }))}>Not now</Button>
            </View>
          </Card>
        )}

        {tip === 'install' && (
          <Card style={styles.todayCard}>
            <Text style={styles.eyebrow}>GET THE APP</Text>
            <Text style={styles.body}>Put Beyt Al-Lahjat on your home screen. It opens full-screen like any app, with no app store.{isIOSWeb() ? ' Reminders work once it’s installed.' : ''}</Text>
            <Text style={styles.tiny}>Installing doesn’t give us access to your phone, contacts, camera or microphone.</Text>
            <View style={[styles.rowWrap, { marginTop: 10 }]}>
              <Button small active onPress={doInstall}>{installEvt ? 'Install' : 'How to install'}</Button>
              <Button small onPress={() => setTab('Privacy')}>Privacy and safety</Button>
              <Button small onPress={() => setHints(h => ({ ...h, install: true }))}>Not now</Button>
            </View>
          </Card>
        )}

        {tip === 'notif' && (
          <Card style={styles.todayCard}>
            <Text style={styles.eyebrow}>DAILY REMINDER</Text>
            <Text style={styles.body}>Want a gentle nudge to keep your streak? We’ll send at most one reminder a day, and tell you when someone messages you. You can turn it off any time in Profile.</Text>
            <View style={[styles.rowWrap, { marginTop: 10 }]}>
              <Button small active disabled={notifBusy} onPress={enableNotifications}>{notifBusy ? 'Turning on…' : 'Turn on'}</Button>
              <Button small onPress={() => setHints(h => ({ ...h, notif: true }))}>Not now</Button>
            </View>
          </Card>
        )}

        {tip === 'lockedlook' ? (
          <Card>
            <Text style={styles.eyebrow}>YOUR LOOK · LOCKED</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ marginRight: 14 }}><Avatar id="" size={58} fallback="🌍" /></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.body}>Earn avatars, ring colours and badges as you level up. Other members see them next to your name.</Text>
              </View>
            </View>
            <ProgressBar value={habit.xp / xpForLevel(PROFILE_FROM)} />
            <Text style={styles.tiny}>Your first avatar unlocks at level {PROFILE_FROM} · {Math.max(0, xpForLevel(PROFILE_FROM) - habit.xp)} XP to go</Text>
            <View style={[styles.rowWrap, { marginTop: 10 }]}><Button small onPress={() => openLook()}>Preview what you’ll get</Button></View>
          </Card>
        ) : tip === 'newlook' ? (
          <Card style={styles.todayCard}>
            <Text style={styles.eyebrow}>NEW · YOUR LOOK</Text>
            <Text style={styles.body}>You’ve unlocked profile customizing! Pick an avatar, ring colour and badge.</Text>
            <View style={[styles.rowWrap, { marginTop: 10 }]}><Button small active onPress={() => openLook()}>Pick your look →</Button></View>
          </Card>
        ) : null}

        {tip === 'survey' && (
          <Card style={styles.todayCard}>
            <Text style={styles.eyebrow}>HELP SHAPE THE APP · 1 MINUTE</Text>
            <Text style={styles.body}>Tell us what you think and earn <Text style={{ fontWeight: '800', color: Y }}>{SURVEY_REWARD_XP} XP</Text>, a free streak freeze and a Founding tester badge.</Text>
            <View style={styles.rowWrap}>
              <Button small active onPress={openSurvey}>Take the survey →</Button>
              <Button small onPress={() => setSurvey(x => ({ ...x, later: Date.now() + 3 * 86400000 }))}>Maybe later</Button>
            </View>
          </Card>
        )}

        <View style={[styles.row, { marginTop: 8, marginBottom: 8 }]}>
          <Text style={styles.sectionTitleFirst}>From the community</Text>
          <TouchableOpacity onPress={() => goTab('Community')}><Text style={styles.linkSmall}>See all ›</Text></TouchableOpacity>
        </View>
        {renderBanner()}
        {feedPosts.slice(0, 1).map(p => (
          <Card key={p.id}>
            <TouchableOpacity onPress={() => openProfile({ id: p.authorId, name: p.user }, 'Home')}>
              <Text style={styles.postMeta}>{p.flag} {deco(p.user, p)} · {p.dialect}</Text>
            </TouchableOpacity>
            <Text style={styles.body}>{p.text}</Text>
            <Text style={styles.tiny}>♥ {p.likes} likes · {p.comments.length} comments</Text>
          </Card>
        ))}
        {online && feedPosts.length === 0 && <Card><Text style={styles.body}>No posts yet. Be the first to share something in Community.</Text></Card>}
      </ScrollView>
    );
  };

  const modeSwitch = (
    <View style={{ flexDirection: 'row', backgroundColor: CARD, borderWidth: 1.5, borderColor: '#4A431A', borderRadius: 999, padding: 3, marginBottom: 12 }}>
      {[['arabic', 'I’m learning Arabic'], ['english', 'أتعلّم الإنجليزية']].map(([m, label]) => (
        <TouchableOpacity key={m} activeOpacity={0.8} style={{ flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 999, backgroundColor: mode === m ? Y : 'transparent' }}
          onPress={() => { setMode(m); setCourse(null); setPathOf(null); setProfileDialect('None'); }}>
          <Text style={{ color: mode === m ? BG : MUTED, fontWeight: '800', fontSize: 12 }}>{label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderLearn = () => {
    if (pathOf && ALL_COURSES.find(x => x.name === pathOf)) return renderPath();
    const rc = pickResumeCourse();
    const rIdx = nextLessonOf(rc);
    const rDone = rc.lessons.filter((_, i) => completed[`${rc.name}-${i}`]).length;
    const stat = (n, label) => (
      <View style={{ flex: 1, backgroundColor: CARD, borderWidth: 1.5, borderColor: '#4A431A', borderRadius: 14, paddingVertical: 8, alignItems: 'center', marginHorizontal: 4 }}>
        <Text style={{ color: Y, fontWeight: '900', fontSize: 18 }}>{n}</Text>
        <Text style={{ color: MUTED, fontSize: 9, fontWeight: '700' }}>{label}</Text>
      </View>
    );
    return (
      <ScrollView contentContainerStyle={styles.content}>
        <Header title="Learn" sub={mode === 'english' ? 'Choose a course to learn English.' : 'Choose a dialect and start learning.'} />
        {modeSwitch}
        <View style={{ backgroundColor: '#2E2A12', borderWidth: 2, borderColor: Y, borderRadius: 22, padding: 14, marginBottom: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <GoalRing value={rDone / LESSONS_PER_COURSE} big={rDone} small={`/${LESSONS_PER_COURSE}`} size={64} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={{ color: Y, fontWeight: '800', fontSize: 10, letterSpacing: 1.2 }}>{rDone === 0 ? 'START HERE' : 'CONTINUE'}</Text>
              <Text style={{ color: '#fff', fontWeight: '900', fontSize: 16 }}>{rc.flag} {rc.name}</Text>
              <Text style={{ color: MUTED, fontSize: 11 }} numberOfLines={1}>{`Lesson ${rIdx + 1} · ${rc.lessons[rIdx].title}`}</Text>
            </View>
          </View>
          <View style={{ marginTop: 12 }}><Button active onPress={continueLearning}>▶ Continue</Button></View>
        </View>
        <Card>
          <Text style={styles.sectionTitleFirst}>Your progress</Text>
          <Text style={styles.progressText}>{done} of {totalLessons} lessons completed</Text>
          <ProgressBar value={done / totalLessons} />
        </Card>
        <View style={{ flexDirection: 'row', marginHorizontal: -4, marginBottom: 12 }}>
          {stat(done, 'LESSONS DONE')}
          {stat(Object.keys(bestScores).length, 'TESTS TAKEN')}
          {stat(Object.keys(wordsDone).length, 'WORD SETS')}
        </View>
        {mode === 'arabic' && (
          <View style={{ borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#4A431A', borderRadius: 16, padding: 12, marginBottom: 12 }}>
            <Text style={{ color: '#fff', fontWeight: '800', fontSize: 13 }}>New to Arabic script?</Text>
            <Text style={{ color: MUTED, fontSize: 11, marginTop: 2 }}>Every phrase shows Latin letters for how to say it. Learn the 28 letters when you’re ready.</Text>
            <View style={[styles.rowWrap, { marginTop: 8 }]}>
              <Button small active onPress={() => setLettersOpen(true)}>The Arabic letters</Button>
              <Button small onPress={() => setReadHelp(r => !r)}>{readHelp ? 'Latin letters: on' : 'Latin letters: off'}</Button>
            </View>
          </View>
        )}
        <Text style={styles.sectionTitle}>{mode === 'english' ? 'English courses' : 'Available dialects'}</Text>
        {courseList.map(c => {
          const n = c.lessons.filter((_, i) => completed[`${c.name}-${i}`]).length;
          const lv = levels[c.name] && levels[c.name].label;
          const mini = (icon, label, onPress) => (
            <TouchableOpacity key={label} onPress={onPress} activeOpacity={0.8} style={{ flex: 1, borderWidth: 1.5, borderColor: '#4A431A', borderRadius: 12, paddingVertical: 6, alignItems: 'center', marginHorizontal: 3 }}>
              <Text style={{ fontSize: 14 }}>{icon}</Text>
              <Text style={{ color: '#fff', fontSize: 10, fontWeight: '700' }}>{label}</Text>
            </TouchableOpacity>
          );
          return (
            <View key={c.name} style={{ backgroundColor: CARD, borderWidth: 2, borderColor: c.name === rc.name && rDone > 0 ? Y : '#4A431A', borderRadius: 20, padding: 12, marginBottom: 10 }}>
              <TouchableOpacity activeOpacity={0.8} onPress={() => (n > 0 || levels[c.name] ? setPathOf(c.name) : startCourse(c.name))} style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ fontSize: 30, marginRight: 10 }}>{c.flag}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: '#fff', fontWeight: '900', fontSize: 15 }}>{c.name}</Text>
                  <Text style={{ color: MUTED, fontSize: 11 }}>{c.lang === 'en' ? `${c.region} English` : `${c.region} Arabic`} · {LESSONS_PER_COURSE} lessons{lv ? ` · ${lv}` : ''}</Text>
                </View>
                {n > 0
                  ? <GoalRing value={n / LESSONS_PER_COURSE} big={n} small={`/${LESSONS_PER_COURSE}`} size={46} />
                  : <View style={{ borderWidth: 1.5, borderColor: Y, borderRadius: 999, paddingVertical: 5, paddingHorizontal: 10 }}><Text style={{ color: Y, fontWeight: '900', fontSize: 11 }}>NEW</Text></View>}
              </TouchableOpacity>
              <View style={{ marginTop: 10 }}>
                <ProgressBar value={n / LESSONS_PER_COURSE} />
                <Text style={styles.tiny}>{n}/{LESSONS_PER_COURSE} lessons completed{bestScores[c.name] !== undefined ? ` · best test ${bestScores[c.name]}%` : ''}</Text>
              </View>
              <View style={{ flexDirection: 'row', marginTop: 10, marginHorizontal: -3 }}>
                {mini('📝', 'Test', () => startTest(c.name))}
                {mini('⚡', 'Speed', () => startSpeed(c.name))}
                {WORD_BANK[c.name] ? mini('📚', 'Words', () => openWords(c.name)) : null}
              </View>
            </View>
          );
        })}
      </ScrollView>
    );
  };

  const renderPath = () => {
    const c = ALL_COURSES.find(x => x.name === pathOf);
    const n = c.lessons.filter((_, i) => completed[`${c.name}-${i}`]).length;
    const cur = nextLessonOf(c);
    const UNIT = PRACTICE_UNIT;
    const units = Array.from({ length: Math.ceil(c.lessons.length / UNIT) }, (_, u) => u);
    const hasPractice = u => !!buildPracticeLesson(c.name, u);
    const lessonsDone = u => c.lessons.slice(u * UNIT, (u + 1) * UNIT).every((_, k) => completed[`${c.name}-${u * UNIT + k}`]);
    const openBattleNode = () => showDialog('Friend battle', 'Quiz a friend on what you have both learned. Passing the unit never depends on a friend.', [
      { text: 'Challenge a friend', primary: true, onPress: () => openChallenges(null) },
      { text: 'Join with a code', onPress: () => openGroupBattles() },
      { text: 'Practise alone first', onPress: () => startSpeed(c.name) }
    ]);
    const Node = ({ glyph, label, sub, state, onPress, off, a11y }) => (
      <TouchableOpacity activeOpacity={0.8} accessibilityLabel={a11y} onPress={onPress}
        style={{ flexDirection: off < 0 ? 'row' : 'row-reverse', alignItems: 'center', justifyContent: 'center', marginBottom: 12, transform: [{ translateX: off }] }}>
        <View style={{ width: state === 'cur' ? 54 : 44, height: state === 'cur' ? 54 : 44, borderRadius: state === 'cur' ? 27 : 22, alignItems: 'center', justifyContent: 'center', backgroundColor: state === 'done' || state === 'cur' ? Y : CARD, borderWidth: state === 'cur' ? 4 : 3, borderColor: state === 'cur' ? '#fff' : state === 'done' ? '#B89F00' : '#4A431A', opacity: state === 'lock' ? 0.55 : 1 }}>
          <Text style={{ color: state === 'done' || state === 'cur' ? BG : MUTED, fontWeight: '900', fontSize: 16 }}>{glyph}</Text>
        </View>
        <View style={{ marginHorizontal: 10, maxWidth: 130, alignItems: off < 0 ? 'flex-start' : 'flex-end' }}>
          {state === 'cur' && <View style={{ backgroundColor: Y, borderRadius: 8, paddingHorizontal: 7, paddingVertical: 2, marginBottom: 2 }}><Text style={{ color: BG, fontSize: 9, fontWeight: '900' }}>START</Text></View>}
          <Text style={{ color: state === 'cur' || state === 'done' ? '#fff' : MUTED, fontWeight: state === 'cur' ? '800' : '600', fontSize: 11 }}>{label}</Text>
          {!!sub && <Text style={{ color: MUTED, fontSize: 9.5, marginTop: 1 }}>{sub}</Text>}
        </View>
      </TouchableOpacity>
    );
    return (
      <View style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 90 }]}>
          <TouchableOpacity onPress={() => setPathOf(null)}><Text style={styles.back}>‹ Back to dialects</Text></TouchableOpacity>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
            <Text style={{ fontSize: 30, marginRight: 10 }}>{c.flag}</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ color: '#fff', fontWeight: '900', fontSize: 18 }}>{c.name}</Text>
              <Text style={{ color: MUTED, fontSize: 11 }}>{`${n} of ${c.lessons.length} lessons`}</Text>
            </View>
            <GoalRing value={n / c.lessons.length} big={n} small={`/${c.lessons.length}`} size={48} />
          </View>
          <View style={{ marginBottom: 10 }}>
            <ProgressBar value={n / c.lessons.length} />
            <Text style={styles.tiny}>{n}/{c.lessons.length} lessons completed</Text>
          </View>
          <View style={[styles.rowWrap, { marginBottom: 10 }]}>
            <Button small onPress={() => startSpeed(c.name)}>⚡ Speed</Button>
            {WORD_BANK[c.name] ? <Button small onPress={() => openWords(c.name)}>📚 Words</Button> : null}
            <Button small onPress={() => startTest(c.name)}>📝 Test</Button>
          </View>
          <GrammarList course={c.name} completed={completed} onOpen={i => setGram({ course: c.name, idx: i })} />
          {units.map(u => {
            const lessons = c.lessons.slice(u * UNIT, (u + 1) * UNIT);
            const ready = lessonsDone(u);
            const pDone = !!completed[`${c.name}-p${u}`];
            const unitDone = ready && (pDone || !hasPractice(u));
            const curPractice = ready && !pDone && hasPractice(u) && !completed[`${c.name}-${(u + 1) * UNIT}`];
            return (
              <View key={u}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 8 }}>
                  <View style={{ flex: 1, height: 1, backgroundColor: '#4A431A' }} />
                  <Text style={{ color: unitDone ? Y : MUTED, fontWeight: '800', fontSize: 10, letterSpacing: 1, marginHorizontal: 8 }}>{`UNIT ${u + 1}${unitDone ? ' ✓' : ''}`}</Text>
                  <View style={{ flex: 1, height: 1, backgroundColor: '#4A431A' }} />
                </View>
                {lessons.map((l, k) => {
                  const i = u * UNIT + k;
                  const isDone = !!completed[`${c.name}-${i}`];
                  const isCur = i === cur;
                  return (
                    <Node key={i} a11y={`Lesson ${i + 1}`} glyph={isDone ? '✓' : isCur ? '▶' : String(i + 1)} label={l.title} state={isDone ? 'done' : isCur ? 'cur' : 'todo'}
                      off={k % 2 === 0 ? -40 : 40}
                      onPress={() => { setCourse(c.name); setLessonIndex(i); setSelected(null); setTab('Lesson'); }} />
                  );
                })}
                {hasPractice(u) && (
                  <Node a11y={`Build sentences ${u + 1}`} glyph={pDone ? '✓' : '✎'} label="Build sentences" sub={ready ? (pDone ? 'Done. Tap to practise again' : 'Tiles, gaps and typing') : 'Finish the 2 lessons first'}
                    state={pDone ? 'done' : ready ? 'cur' : 'lock'} off={-40}
                    onPress={() => (ready ? setGram({ course: c.name, idx: 0, practice: u }) : showDialog('Almost there', 'Finish the two lessons in this unit first. Then you can build sentences with the words you learned.'))} />
                )}
                <Node a11y={`Friend battle ${u + 1}`} glyph="⚔" label="Friend battle" sub={ready ? 'Optional · quiz a friend' : 'Unlocks after the lessons'}
                  state={ready && (pDone || !hasPractice(u)) ? 'cur' : 'lock'} off={40}
                  onPress={() => (ready ? openBattleNode() : showDialog('Almost there', 'Finish this unit’s lessons first. Then you can quiz a friend on what you have learned.'))} />
              </View>
            );
          })}
        </ScrollView>
        <View style={styles.stickyBar}>
          <Button active onPress={() => beginLesson(c.name, cur)}>{`▶ Play lesson ${cur + 1}`}</Button>
        </View>
      </View>
    );
  };

  const renderLesson = () => {
    if (!lesson || !current) return renderLearn();
    const en = current.lang === 'en';
    return (
      <View style={{ flex: 1 }}>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={[styles.content, { paddingBottom: 150 }]} keyboardShouldPersistTaps="handled">
        <TouchableOpacity onPress={() => { setPathOf(current.name); setTab('Learn'); }}>
          <Text style={styles.back}>‹ All lessons</Text>
        </TouchableOpacity>
        <Header title={`Lesson ${lessonIndex + 1} · ${lesson.title}`} sub={current.name} />
        <View style={styles.phraseBox}>
          <Text style={styles.eyebrow}>YOUR PHRASE</Text>
          <Text style={en ? styles.phraseEn : styles.arabic}>{lesson.phrase}</Text>
          <Text style={trStyle()}>{lesson.latin}</Text>
          <Text style={styles.meaning}>{lesson.meaning}</Text>
          <View style={[styles.rowWrap, { marginTop: 12 }]}>
            <Button small active onPress={() => say(lesson.phrase, current.name)}>🔊 Listen</Button>
            <Button small onPress={() => say(lesson.phrase, current.name, true)}>Slow</Button>
          </View>
        </View>
        <View style={{ backgroundColor: CARD, borderWidth: 1.5, borderColor: '#4A431A', borderRadius: 16, padding: 12, marginBottom: 10 }}>
          <Text style={{ color: MUTED, fontSize: 10, fontWeight: '800', letterSpacing: 1 }}>THE SITUATION</Text>
          <Text style={{ color: '#fff', fontWeight: '700', fontSize: 14, marginTop: 2 }}>{lesson.title}</Text>
          <Text style={{ color: MUTED, fontSize: 11, marginTop: 2 }}>Imagine yourself in this everyday situation and learn what to say.</Text>
        </View>
        <View style={{ backgroundColor: CARD, borderWidth: 1.5, borderColor: '#4A431A', borderRadius: 16, padding: 12, marginBottom: 10 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ color: MUTED, fontSize: 10, fontWeight: '800', letterSpacing: 1 }}>A POSSIBLE REPLY</Text>
            <TouchableOpacity onPress={() => say(lesson.reply, current.name)} accessibilityLabel="Listen to the reply"><Text style={{ color: Y, fontWeight: '800' }}>🔊</Text></TouchableOpacity>
          </View>
          <Text style={[en ? styles.phraseEnSmall : styles.arabicSmall, { textAlign: 'center' }]}>{lesson.reply}</Text>
          <Text style={trStyle()}>{lesson.replyLatin}</Text>
          <Text style={[styles.body, { textAlign: 'center' }]}>{lesson.replyMeaning}</Text>
        </View>
        {(() => {
          const sibs = ALL_COURSES.filter(x => x.lang === current.lang && x.lessons[lessonIndex]);
          if (sibs.length < 2) return null;
          const playAll = async () => { for (const x of sibs) { say(x.lessons[lessonIndex].phrase, x.name); await new Promise(r => setTimeout(r, 2600)); } };
          return (
            <View style={{ backgroundColor: CARD, borderWidth: 1.5, borderColor: '#4A431A', borderRadius: 16, padding: 12, marginBottom: 10 }}>
              <TouchableOpacity onPress={() => setCmpOpen(v => !v)} accessibilityLabel="Hear it in other dialects">
                <Text style={{ color: Y, fontSize: 12, fontWeight: '900', letterSpacing: 1 }}>{current.lang === 'en' ? 'HEAR THE ACCENTS' : 'HEAR IT IN EVERY DIALECT'}  {cmpOpen ? '▴' : '▾'}</Text>
              </TouchableOpacity>
              {cmpOpen && (
                <View style={{ marginTop: 8 }}>
                  {sibs.map(x => {
                    const lx = x.lessons[lessonIndex];
                    return (
                      <TouchableOpacity key={x.name} activeOpacity={0.8} onPress={() => say(lx.phrase, x.name)} accessibilityLabel={`Hear ${x.name}`}
                        style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderTopWidth: 1, borderTopColor: '#3A3414' }}>
                        <Text style={{ fontSize: 20, marginRight: 10 }}>{x.flag}</Text>
                        <View style={{ flex: 1 }}>
                          <Text style={{ color: x.name === current.name ? Y : '#fff', fontWeight: '800', fontSize: 12 }}>{x.name}</Text>
                          <Text style={{ color: '#fff', fontSize: 15, marginTop: 2, textAlign: 'left' }}>{lx.phrase}</Text>
                          {x.lang !== 'en' && <Text style={{ color: MUTED, fontSize: 11 }}>{lx.latin}</Text>}
                        </View>
                        <Text style={{ fontSize: 18 }}>🔊</Text>
                      </TouchableOpacity>
                    );
                  })}
                  <View style={[styles.rowWrap, { marginTop: 8 }]}>
                    <Button small active onPress={playAll}>Play all in order</Button>
                  </View>
                  <Text style={styles.tiny}>Computer voices. Some phones don’t have every dialect, so we play the closest one. You can add more voices in your phone’s text-to-speech settings.</Text>
                </View>
              )}
            </View>
          );
        })()}
        <Text style={{ color: MUTED, fontSize: 11, textAlign: 'center', fontWeight: '700' }}>Learn › Listen › Build › Match › Check</Text>
        <Text style={{ color: MUTED, fontSize: 11, textAlign: 'center', marginTop: 3 }}>About 3 minutes · +10 XP · +5 for no mistakes</Text>
        <TouchableOpacity onPress={() => setAutoVoice(v => !v)} style={{ marginTop: 10 }}>
          <Text style={{ color: MUTED, fontSize: 12, textAlign: 'center', fontWeight: '700' }}>{autoVoice ? '🔊 Auto-play voice: on' : '🔇 Auto-play voice: off'}</Text>
        </TouchableOpacity>
      </ScrollView>
      <View style={styles.stickyBar}>
        <Button active onPress={startFlow}>▶ Play this lesson</Button>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8, paddingHorizontal: 4 }}>
          <TouchableOpacity disabled={lessonIndex === 0} onPress={() => changeLesson(lessonIndex - 1)}><Text style={{ color: lessonIndex === 0 ? '#4A431A' : MUTED, fontWeight: '700' }}>‹ Previous</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => startSpeed(course)}><Text style={{ color: MUTED, fontWeight: '700' }}>Speed round</Text></TouchableOpacity>
          <TouchableOpacity disabled={lessonIndex === LESSONS_PER_COURSE - 1} onPress={() => changeLesson(lessonIndex + 1)}><Text style={{ color: lessonIndex === LESSONS_PER_COURSE - 1 ? '#4A431A' : MUTED, fontWeight: '700' }}>Next lesson ›</Text></TouchableOpacity>
        </View>
      </View>
      </View>
    );
  };

  const renderPractice = () => {
    if (!flow) return renderLesson();
    const c = ALL_COURSES.find(x => x.name === flow.course);
    const l = c.lessons[flow.idx];
    if (flow.summary) {
      const sm = flow.summary;
      if (!celeDone) return <Celebration sm={sm} sfxOff={!!hints.sfxOff} onSkip={() => setCeleDone(true)} />;
      if (sm.moment && !streakDone) {
        const mon = (() => { const d = new Date(`${today}T00:00:00`); const wd = (d.getDay() + 6) % 7; return addDays(today, -wd); })();
        const week = [0, 1, 2, 3, 4, 5, 6].map(i => { const k = addDays(mon, i); return { done: dayDone(habit, k), today: k === today }; });
        const nextFreezeAt = (habit.freezes || 0) < 2 ? (Math.floor(sm.moment.n / 7) + 1) * 7 : 0;
        return <StreakMoment n={sm.moment.n} name={profileName && profileName !== 'Guest learner' ? profileName : ''} week={week} freezeEarned={sm.moment.freezeEarned} nextFreezeAt={nextFreezeAt} onContinue={() => setStreakDone(true)} />;
      }
      return (
        <View style={styles.stageFull}>
        <ScrollView contentContainerStyle={[styles.content, { maxWidth: 560, width: '100%', alignSelf: 'center', paddingTop: 28 }]}>
          <FinishHero sm={sm} mistakes={flow.mistakes} sfxOff={!!hints.sfxOff} />
          <LevelProgress key={`${flow.course}-${flow.idx}-${sm.before}`} before={sm.before} after={sm.after} onCustomize={goCustomize} />
          {(done <= 1 && !hints.firstFlowDone && onboarded)
            ? (
              <Breathe active><Button active onPress={() => { setAboutDraft({ country: hints.country || '', speaks: hints.speaks || (mode === 'english' ? 'ar' : 'en') }); setFirstStep('about'); }}>Keep my streak going</Button></Breathe>
            )
            : sm.last
            ? (
              <>
                <Button active onPress={() => { setFlow(null); setCourse(null); setTab('Learn'); }}>Back to courses</Button>
                <Button onPress={() => { setFlow(null); setCourse(null); openChallenges(null); }}>Challenge a friend</Button>
              </>
            )
            : (
              <>
                <Button active onPress={() => beginLesson(flow.course, flow.idx + 1)}>Next lesson ›</Button>
                <Button onPress={() => { setFlow(null); setCourse(null); openChallenges(null); }}>Challenge a friend</Button>
                <Button onPress={() => { setFlow(null); setCourse(null); setTab('Learn'); }}>Finish for now</Button>
              </>
            )}
          <Card style={styles.todayCard}>
            <Text style={styles.eyebrow}>SAY IT TO THE COMMUNITY</Text>
            <Text style={styles.body}>{`Post “${l.phrase}” and native speakers will tell you if it sounds right.`}</Text>
            <Button small active onPress={() => askNative(flow.course, l)}>Post it</Button>
          </Card>
          {done <= 1 && !hints.firstWin && (
            <Card style={styles.todayCard}>
              <Text style={styles.eyebrow}>NICE START</Text>
              <Text style={styles.body}>You finished your first lesson. Pick a daily goal to keep your streak going:</Text>
              <View style={[styles.rowWrap, { marginTop: 8 }]}>
                {GOALS.map(([label, xp]) => <Button key={label} small active={habit.goal === xp} onPress={() => setGoal(xp)}>{`${label} · ${xp} XP`}</Button>)}
              </View>
              {isWeb && !installed && !inAppBrowserName() && (
                <View style={[styles.rowWrap, { marginTop: 10, alignItems: 'center' }]}>
                  <Text style={[styles.body, { flex: 1 }]}>Add to your home screen for one-tap access</Text>
                  <Button small active onPress={doInstall}>{installEvt ? 'Install' : 'How to install'}</Button>
                </View>
              )}
              {isWeb && pushSupported() && !notif.on && notifPermission() === 'default' && (
                <View style={[styles.rowWrap, { marginTop: 10, alignItems: 'center' }]}>
                  <Text style={[styles.body, { flex: 1 }]}>Get one gentle reminder a day</Text>
                  <Button small active disabled={notifBusy} onPress={enableNotifications}>{notifBusy ? 'Turning on…' : 'Turn on'}</Button>
                </View>
              )}
              <View style={[styles.rowWrap, { marginTop: 10 }]}>
                <Button small onPress={() => setHints(h => ({ ...h, firstWin: true }))}>Done</Button>
              </View>
            </Card>
          )}
          {done > 1 && isWeb && !installed && !hints.install && !inAppBrowserName() && (
            <Card style={styles.todayCard}>
              <View style={[styles.rowWrap, { alignItems: 'center' }]}>
                <Text style={[styles.body, { flex: 1 }]}>Add to your home screen for one-tap access</Text>
                <Button small active onPress={doInstall}>{installEvt ? 'Install' : 'How to install'}</Button>
                <Button small onPress={() => setHints(h => ({ ...h, install: true }))}>Not now</Button>
              </View>
            </Card>
          )}
          <Button onPress={() => setMoreOpen(o => !o)}>{moreOpen ? 'Less ▴' : 'More ▾'}</Button>
          {moreOpen && (
            <>
              <Card>
                <Text style={styles.body}>Share how it went.</Text>
                <Button small onPress={() => shareResult(flow.course, `${sm.perfect ? 'Finished' : 'Completed'} “${l.title}”${sm.perfect ? ' with no mistakes' : ''}`)}>Share my result</Button>
                {isWeb && <Button small onPress={() => setTab('Invite')}>Invite a friend, you both earn XP</Button>}
              </Card>
              <Button onPress={() => startSpeed(flow.course)}>Try the speed round</Button>
              <Button onPress={() => { setFlow(null); setTab('Lesson'); }}>Review the lesson</Button>
            </>
          )}
        </ScrollView>
        <Confetti />
        </View>
      );
    }
    return <View />; // the lesson itself is drawn full-screen by LessonStage
  };

  const renderSpeed = () => {
    if (!speed) return renderLearn();
    const c = ALL_COURSES.find(x => x.name === speed.course);
    if (speed.over) {
      return (
        <ScrollView contentContainerStyle={styles.content}>
          <TouchableOpacity onPress={() => setTab('Learn')}><Text style={styles.back}>‹ Back to courses</Text></TouchableOpacity>
          <View style={styles.hero}>
            <Text style={styles.heroEyebrow}>SPEED ROUND · {c.name.toUpperCase()}</Text>
            <Text style={styles.heroTitle}>{speed.score} points</Text>
            <Text style={styles.heroText}>{speed.right} right · {speed.wrong} wrong · best combo {speed.bestCombo}{speed.isBest ? ' · New personal best!' : ''}</Text>
            {!!speed.reward && <Text style={[styles.body, { color: BG, fontWeight: '900' }]}>{rewardText(speed.reward)}</Text>}
          </View>
          {speed.after != null && <LevelProgress key={`speed-${speed.before}`} before={speed.before} after={speed.after} onCustomize={goCustomize} />}
          <WeeklyBoard data={lb} rows={10} />
          <Button active onPress={() => startSpeed(speed.course)}>Play again</Button>
          <Button onPress={() => shareResult(speed.course, `Scored ${speed.score} in the 60-second speed round`)}>Share my score</Button>
          <Button onPress={() => setTab('Learn')}>Back to courses</Button>
        </ScrollView>
      );
    }
    const q = speed.qs[speed.i % speed.qs.length];
    return (
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={() => showDialog('Leave the speed round?', 'Your score for this round will be lost.', [{ text: 'Stay' }, { text: 'Leave', primary: true, onPress: () => { setSpeed(null); setTab('Learn'); } }])}>
          <Text style={styles.back}>‹ Leave</Text>
        </TouchableOpacity>
        <View style={styles.row}>
          <Text style={styles.cardTitle}>{Math.max(0, speed.left)}s</Text>
          <Text style={styles.cardTitle}>{speed.score}</Text>
          <Text style={[styles.cardTitle, { color: speed.combo >= 3 ? Y : MUTED }]}>🔥 x{speed.combo}</Text>
        </View>
        <ProgressBar value={Math.max(0, speed.left) / 60} />
        <Card style={{ marginTop: 14 }}>
          <Text style={styles.body}>{q.prompt}</Text>
          {!!q.arabic && <Text style={c.lang === 'en' ? styles.phraseEn : styles.arabic}>{q.arabic}</Text>}
          {!!q.transliteration && <Text style={trStyle()}>{q.transliteration}</Text>}
          {!!q.context && <Text style={styles.meaning}>{q.context}</Text>}
          <View style={{ marginTop: 10 }}>
            {q.options.map((option, k) => {
              const locked = speed.picked !== null;
              return <AnswerTile key={`${speed.i}-${option}`} idx={k} text={option} course={c.name} disabled={locked} onPress={() => speedAnswer(option)}
                status={!locked ? 'idle' : option === q.correct ? 'right' : speed.picked === option ? 'wrong' : 'dim'} />;
            })}
          </View>
        </Card>
        <Text style={[styles.tiny, { textAlign: 'center' }]}>3 right in a row = bonus points. Wrong answers reset your combo.</Text>
      </ScrollView>
    );
  };

  const renderSurvey = () => {
    const back = (
      <TouchableOpacity onPress={() => setTab('Home')}><Text style={styles.back}>‹ Back</Text></TouchableOpacity>
    );
    if (svThanks) {
      return (
        <ScrollView contentContainerStyle={styles.content}>
          <Header title="Thank you!" sub="Your answers help decide what we build next." />
          <View style={styles.hero}>
            <Text style={styles.heroEyebrow}>YOUR REWARD</Text>
            <Text style={styles.heroTitle}>+{SURVEY_REWARD_XP} XP · ❄ Streak freeze</Text>
            <Text style={styles.heroText}>Founding tester badge added to your profile</Text>
          </View>
          {survey.tester && <Text style={styles.body}>We’ll be in touch about testing new features. You can remove your contact details any time in Profile.</Text>}
          <Button active onPress={() => setTab('Home')}>Back to learning</Button>
        </ScrollView>
      );
    }
    const pick = (key, value) => setSv(x => ({ ...x, [key]: value }));
    const toggleLike = k => setSv(x => ({ ...x, likes: x.likes.includes(k) ? x.likes.filter(y => y !== k) : [...x.likes, k] }));
    return (
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {back}
        <Header title="Help shape the app" sub="One minute. Be honest, the reward is the same however you answer." />
        <Card>
          <Text style={styles.label}>1. Overall, how do you find Beyt Al-Lahjat? *</Text>
          <View style={styles.rowWrap}>
            {[1, 2, 3, 4, 5].map(n => <Button key={n} small active={sv.rating === n} onPress={() => pick('rating', n)}>{n}</Button>)}
          </View>
          <Text style={styles.tiny}>1 = not good · 5 = excellent</Text>

          <Text style={styles.label}>2. How likely are you to recommend it to a friend? *</Text>
          <View style={styles.rowWrap}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => <Button key={n} small active={sv.nps === n} onPress={() => pick('nps', n)}>{n}</Button>)}
          </View>
          <Text style={styles.tiny}>0 = not at all · 10 = definitely</Text>

          <Text style={styles.label}>3. Which best describes you? *</Text>
          <View style={styles.rowWrap}>
            {SURVEY_ROLES.map(([k, label]) => <Button key={k} small active={sv.role === k} onPress={() => pick('role', k)}>{label}</Button>)}
          </View>

          <Text style={styles.label}>4. What do you like most? (choose any)</Text>
          <View style={styles.rowWrap}>
            {SURVEY_LIKES.map(([k, label]) => <Button key={k} small active={sv.likes.includes(k)} onPress={() => toggleLike(k)}>{label}</Button>)}
          </View>

          <Text style={styles.label}>5. What’s one thing we should add or fix?</Text>
          <TextInput
            style={[styles.input, { height: 90, textAlignVertical: 'top' }]} multiline maxLength={500}
            value={sv.missing} onChangeText={v => pick('missing', v)}
            placeholder="Anything at all: features, bugs, dialects, expressions…" placeholderTextColor={MUTED}
          />
        </Card>

        <Card>
          <Text style={styles.sectionTitleFirst}>Join the Founding testers list? (optional)</Text>
          <Text style={styles.body}>Get invited to try new features first and help shape the app.</Text>
          <View style={styles.rowWrap}>
            <Button small active={sv.tester} onPress={() => pick('tester', !sv.tester)}>{sv.tester ? '✓ Yes, contact me' : 'Yes, contact me'}</Button>
          </View>
          {sv.tester && (
            <>
              <TextInput
                style={styles.input} value={sv.contact} onChangeText={v => pick('contact', v)}
                autoCapitalize="none" autoCorrect={false} maxLength={100}
                placeholder="Email or social handle" placeholderTextColor={MUTED}
              />
              <Text style={styles.tiny}>We’ll only use this to invite you to test features and ask for feedback. We’ll never sell or share it, and you can delete it any time in Profile.</Text>
            </>
          )}
        </Card>
        <Button active disabled={svBusy} onPress={submitSurvey}>{svBusy ? 'Sending…' : `Send and claim ${SURVEY_REWARD_XP} XP`}</Button>
        <Text style={styles.tiny}>Your answers are stored with an anonymous app ID, not your name. Contact details, if you add them, are seen only by the app’s creator.</Text>
      </ScrollView>
    );
  };

  const renderPlacement = () => {
    const pl = placement;
    const c = ALL_COURSES.find(x => x.name === (pl && pl.course));
    if (!pl || !c) return renderLearn();
    const en = c.lang === 'en';
    const back = (
      <TouchableOpacity onPress={() => { setPlacement(null); setTab('Learn'); }}>
        <Text style={styles.back}>‹ Back to {en ? 'courses' : 'dialects'}</Text>
      </TouchableOpacity>
    );
    if (pl.step === 'intro') {
      return (
        <ScrollView contentContainerStyle={styles.content}>
          {back}
          <Header title="Test your level" sub={c.name} />
          <Card>
            <Text style={styles.body}>Answer 6 quick questions and we’ll start you at the right lesson. It takes about a minute and nothing is lost if you get them wrong.</Text>
            <Button active onPress={() => beginPlacement(c.name)}>Test my level →</Button>
            <Button onPress={() => skipPlacement(c.name)}>I’m a beginner — start from lesson 1</Button>
          </Card>
        </ScrollView>
      );
    }
    if (pl.step === 'result') {
      const first = c.lessons[pl.start];
      return (
        <ScrollView contentContainerStyle={styles.content}>
          <Header title="Your level" sub={c.name} />
          <View style={styles.hero}>
            <Text style={styles.heroEyebrow}>YOUR LEVEL</Text>
            <Text style={styles.heroTitle}>{pl.label}</Text>
            <Text style={styles.heroText}>{pl.score} / {pl.qs.length} correct</Text>
            <Text style={[styles.body, { color: BG }]}>
              {pl.start === 0 ? 'We’ll start from the very first lesson.' : `We’ll start you at lesson ${pl.start + 1}: ${first.title}. You can go back to earlier lessons any time.`}
            </Text>
          </View>
          <Button active onPress={() => openLesson(c.name, pl.start)}>Start lesson {pl.start + 1} →</Button>
          {pl.start > 0 && <Button onPress={() => openLesson(c.name, 0)}>Start from lesson 1 instead</Button>}
        </ScrollView>
      );
    }
    const q = pl.qs[pl.i];
    const options = [...q.options, NOT_SURE];
    return (
      <ScrollView key={`pq${pl.i}`} contentContainerStyle={styles.content}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => {
            if (pl.i > 0) setPlacement({ ...pl, i: pl.i - 1, choice: pl.answers[pl.i - 1] != null ? pl.answers[pl.i - 1] : null, answers: pl.answers.slice(0, pl.i - 1) });
            else if (onbPlaceRef.current) { setPlacement(null); setOnbStep(1); setOnboarded(false); }
            else { setPlacement(null); setTab('Learn'); }
          }}>
            <Text style={styles.back}>‹ Back</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => skipPlacement(c.name)}>
            <Text style={styles.back}>Skip — I’m a beginner ›</Text>
          </TouchableOpacity>
        </View>
        <Header title="Test your level" sub={c.name} />
        <Card>
          <Text style={styles.tiny}>QUESTION {pl.i + 1} OF {pl.qs.length}</Text>
          <ProgressBar value={(pl.i + 1) / pl.qs.length} />
          <Text style={[styles.body, { marginTop: 14 }]}>{q.prompt}</Text>
          {!!q.phrase && <Text style={en ? styles.phraseEn : styles.arabic}>{q.phrase}</Text>}
          {!!q.phrase && !en && <TouchableOpacity onPress={() => say(q.phrase, c.name, false, true)} style={[styles.onbHear, { alignSelf: 'center', marginLeft: 0 }]}><Text style={{ fontSize: 18 }}>🔊</Text></TouchableOpacity>}
          {!!q.latin && <Text style={trStyle()}>{q.latin}</Text>}
          <View style={{ marginTop: 10 }}>
            {options.map((option, k) => (
              <AnswerTile key={`${pl.i}-${option}`} idx={k} text={option} course={c.name} status={pl.choice === option ? 'picked' : 'idle'} onPress={() => setPlacement({ ...pl, choice: option })} />
            ))}
          </View>
          <Button active={pl.choice !== null} disabled={pl.choice === null} onPress={nextPlacement}>
            {pl.i === pl.qs.length - 1 ? 'See my level' : 'Next →'}
          </Button>
          <Text style={styles.tiny}>Not sure? Choose “{NOT_SURE}” — that’s perfectly fine.</Text>
        </Card>
      </ScrollView>
    );
  };

  const renderTest = () => {
    if (!testQuestions.length) {
      return (
        <ScrollView contentContainerStyle={styles.content}>
          <Header title="End-of-unit test" />
          <Text style={styles.body}>Choose a dialect course before starting your test.</Text>
          <Button active onPress={() => setTab('Learn')}>Choose a dialect</Button>
        </ScrollView>
      );
    }
    const n = testQuestions.length;

    if (testFinished) {
      const pct = Math.round(testScore / n * 100);
      return (
        <ScrollView contentContainerStyle={styles.content}>
          <Header title="Test results" sub={course} />
          <View style={styles.hero}>
            <Text style={styles.heroEyebrow}>END-OF-UNIT ASSESSMENT</Text>
            <Text style={styles.heroTitle}>{testScore} / {n}</Text>
            <Text style={styles.heroText}>{pct}% correct</Text>
            {!!testReward && (
              <Text style={[styles.body, { color: BG, fontWeight: '900', marginBottom: 8 }]}>
                {rewardText(testReward)}{pct >= 80 ? ' (includes +10 bonus for 80%+)' : ''}
              </Text>
            )}
            <Text style={[styles.body, { color: BG }]}>
              {pct >= 80 ? 'Excellent work. You have demonstrated a strong understanding of this unit.'
                : pct >= 55 ? 'Good effort. Review the questions below to strengthen your understanding.'
                : 'Keep practising. Use the answer review to revisit the lessons and try again.'}
            </Text>
          </View>
          <Text style={styles.sectionTitle}>Your answer review</Text>
          {testQuestions.map((q, i) => {
            const right = testAnswers[i] === q.correct;
            return (
              <Card key={i}>
                <Text style={styles.tiny}>QUESTION {i + 1} · {q.type}</Text>
                <Text style={styles.body}>{q.prompt}</Text>
                {!!q.arabic && <Text style={(current && current.lang === 'en') ? styles.phraseEnSmall : styles.arabicSmall}>{q.arabic}</Text>}
                <Text style={[styles.body, { color: right ? GOOD : BAD }]}>Your answer: {testAnswers[i] || 'No answer'}</Text>
                {!right && <Text style={styles.body}>Correct answer: {q.correct}</Text>}
                <Text style={styles.muted}>{q.explanation}</Text>
              </Card>
            );
          })}
          <Button active onPress={() => startTest(course)}>Retake test</Button>
          <Button onPress={() => setTab('Learn')}>Back to courses</Button>
        </ScrollView>
      );
    }

    const q = testQuestions[testIndex];
    const isLast = testIndex === n - 1;
    return (
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={() => showDialog('Leave test?', 'Your current attempt will be lost.', [
          { text: 'Stay' },
          { text: 'Leave', primary: true, onPress: () => setTab('Learn') }
        ])}>
          <Text style={styles.back}>‹ Leave test</Text>
        </TouchableOpacity>
        <Header title="End-of-unit test" sub={course} />
        <Card>
          <Text style={styles.tiny}>QUESTION {testIndex + 1} OF {n}</Text>
          <ProgressBar value={(testIndex + 1) / n} />
          <Text style={[styles.eyebrow, { marginTop: 14 }]}>{q.type}</Text>
          <Text style={styles.body}>{q.prompt}</Text>
          {!!q.arabic && <Text style={(current && current.lang === 'en') ? styles.phraseEn : styles.arabic}>{q.arabic}</Text>}
          {!!q.arabic && <Button small onPress={() => say(q.arabic, course)}>🔊 Listen</Button>}
          {!!q.transliteration && <Text style={trStyle()}>{q.transliteration}</Text>}
          {!!q.context && <Text style={styles.meaning}>{q.context}</Text>}
          <View style={{ marginTop: 10 }}>
            {q.options.map((option, k) => {
              const locked = testChoice !== null;
              return <AnswerTile key={`${testIndex}-${option}`} idx={k} text={option} course={course} disabled={locked} onPress={() => { if (!locked) { setTestChoice(option); playSfx(option === q.correct ? 'correct' : 'wrong'); } }}
                status={!locked ? 'idle' : option === q.correct ? 'right' : option === testChoice ? 'wrong' : 'dim'} />;
            })}
          </View>
          {testChoice !== null && (
            <View style={[styles.feedbackBox, testChoice === q.correct ? styles.feedbackCorrect : styles.feedbackWrong]}>
              <Text style={[styles.feedbackTitle, { color: testChoice === q.correct ? GOOD : BAD }]}>
                {testChoice === q.correct ? '✓ CORRECT' : '✕ NOT QUITE'}
              </Text>
              <Text style={styles.feedbackText}>
                {testChoice === q.correct ? 'Well done. Your answer is correct.' : `The correct answer is: ${q.correct}`}
              </Text>
              <Text style={styles.feedbackText}>{q.explanation}</Text>
            </View>
          )}
          <Button active={testChoice !== null} disabled={testChoice === null} onPress={nextTestQuestion}>
            {isLast ? 'Finish test' : 'Next question →'}
          </Button>
        </Card>
        <Text style={styles.tiny}>The test covers the main expressions, meanings and replies from all eight lessons.</Text>
      </ScrollView>
    );
  };

  /* ── Quiz battles ── */
  const loadChallenges = async () => {
    if (!API_URL) return;
    try {
      const r = await api('/api/challenges');
      setChal(c => ({ ...c, list: r.challenges, loaded: true }));
      if (typeof r.stats.wins === 'number') setDuelWins(r.stats.wins);
    } catch (e) { setChal(c => ({ ...c, loaded: true })); }
  };
  const pendingChal = chal.list.filter(c => (c.status === 'open' && c.i_am_challenged && !c.my_done) || (c.status === 'done' && !c.seen)).length;
  const hasOpenChal = chal.list.some(c => c.status === 'open');
  const incomingChal = chal.list.filter(c => c.status === 'open' && c.i_am_challenged && !c.my_done);
  // Register quietly so friends can find and challenge you (battles only)
  useEffect(() => {
    if (!hydrated || !API_URL || !onboarded || !profileName) return;
    const key = `${profileName}|${profileDialect}`;
    if (hints.playerSync === key) return;
    const dialect = ALL_COURSES.some(c => c.name === profileDialect && c.lang !== 'en') ? profileDialect : '';
    api('/api/player', { method: 'POST', body: { name: profileName, dialect } })
      .then(() => setHints(h => ({ ...h, playerSync: key }))).catch(() => {});
  }, [hydrated, onboarded, profileName, profileDialect, hints.playerSync]);
  // Check for new challenges every 20 seconds and whenever the app comes back to the front
  useEffect(() => {
    if (!hydrated || !API_URL || !onboarded) return undefined;
    const busyTab = tab === 'Practice' || tab === 'Speed' || tab === 'Test' || tab === 'Placement';
    const tick = () => { if (!busyTab && (typeof document === 'undefined' || document.visibilityState !== 'hidden')) loadChallenges(); };
    const t = setInterval(tick, hasOpenChal ? 8000 : 25000);
    const onVis = () => { if (typeof document !== 'undefined' && document.visibilityState === 'visible') tick(); };
    if (typeof document !== 'undefined') document.addEventListener('visibilitychange', onVis);
    return () => { clearInterval(t); if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', onVis); };
  }, [hydrated, onboarded, tab, hasOpenChal]);
  // A new challenge arrives: banner and a short sound
  useEffect(() => {
    if (!chal.loaded) return;
    const ids = incomingChal.map(c => c.id);
    if (seenChalRef.current === null) { seenChalRef.current = new Set(ids); if (ids.length) setChalAlert({ id: incomingChal[0].id, kind: 'new', c: incomingChal[0] }); return; }
    const fresh = incomingChal.filter(c => !seenChalRef.current.has(c.id));
    ids.forEach(id => seenChalRef.current.add(id));
    if (fresh.length) { setChalAlert({ id: fresh[0].id, kind: 'new', c: fresh[0] }); playSfx('win'); try { if (navigator.vibrate) navigator.vibrate([60, 40, 60]); } catch (e) { /* ignore */ } }
  }, [chal.list, chal.loaded]);
  // A battle you started has been played: tell me straight away
  useEffect(() => {
    if (!chal.loaded) return;
    const doneNew = chal.list.filter(c => c.status === 'done' && !c.seen);
    if (seenResRef.current === null) { seenResRef.current = new Set(doneNew.map(c => c.id)); return; }
    const fresh = doneNew.filter(c => !seenResRef.current.has(c.id));
    doneNew.forEach(c => seenResRef.current.add(c.id));
    if (fresh.length) {
      setChalAlert({ id: fresh[0].id, kind: 'result', c: fresh[0] });
      playSfx(fresh[0].result === 'win' ? 'win' : 'tick');
      try { if (navigator.vibrate) navigator.vibrate([60, 40, 60]); } catch (e) { /* ignore */ }
    }
  }, [chal.list, chal.loaded]);
  const loadPlayers = async (q = '') => {
    if (!API_URL) return;
    try { setPlayers((await api(`/api/players${q ? `?q=${encodeURIComponent(q)}` : ''}`)).players || []); } catch (e) { /* offline: keep list */ }
  };
  useEffect(() => {
    if (!hydrated || !API_URL || tab !== 'Community' || communityView !== 'Challenges') return undefined;
    const t = setTimeout(() => loadPlayers(battleQ.trim()), battleQ ? 300 : 0);
    return () => clearTimeout(t);
  }, [hydrated, tab, communityView, battleQ]);
  // Finishing every lesson of a course: a big one-time celebration and a push to use what you've learnt
  useEffect(() => {
    if (!hydrated || !onboarded || dialog || unlock || courseCele) return;
    if (tab === 'Practice' || tab === 'Speed' || tab === 'Test' || tab === 'Placement') return;
    if (level > seenLevel) return; // the level-up comes first
    const fin = ALL_COURSES.find(c => !(hints.courseDone || {})[c.name] && c.lessons.every((_, i) => completed[`${c.name}-${i}`]));
    if (!fin) return;
    setHints(h => ({ ...h, courseDone: { ...(h.courseDone || {}), [fin.name]: Date.now() } }));
    setHints(h => ({ ...h, unlockNote: { patch: { badge: 'graduate', avatar: 'scroll' }, label: 'Graduate badge · Scroll avatar', icon: '🎖️' } }));
    setCourseStep(0);
    setCourseCele({ course: fin.name, flag: fin.flag, lessons: fin.lessons.length, xp: habit.xp, best: bestScores[fin.name], name: profileName,
      date: new Date().toLocaleDateString(uiAr ? 'ar' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) });
  }, [hydrated, onboarded, dialog, unlock, courseCele, tab, completed, hints.courseDone, level, seenLevel]);
  const shareChallenge = (name, course) => {
    const link = (typeof window !== 'undefined' && window.location && window.location.origin) || '';
    const text = `${profileName || 'A friend'} challenged ${name || 'you'} to a ${course} quiz battle on Beyt Al-Lahjat! Open the app and play within 24 hours: ${link}`;
    try {
      if (typeof navigator !== 'undefined' && navigator.share) { navigator.share({ text }).catch(() => {}); return; }
    } catch (e) { /* fall through */ }
    if (typeof window !== 'undefined') window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };
  const openChallenges = (target) => {
    setGrp(g => ({ ...g, mode: 'solo' }));
    setChal(c => ({ ...c, view: target ? 'new' : 'list', target: target || null, active: null, result: null }));
    setCommunityView('Challenges');
    setTab('Community');
    loadChallenges();
  };
  const openGroupBattles = () => {
    setGrp(g => ({ ...g, mode: 'group', view: 'list' }));
    setChal(c => ({ ...c, view: 'list', target: null, active: null, result: null }));
    setCommunityView('Challenges');
    setTab('Community');
  };
  const startChallengePlay = async (id) => {
    if (!requireServer()) return;
    setChal(c => ({ ...c, busy: true }));
    try {
      const r = await api(`/api/challenges/${id}/play`, { method: 'POST' });
      setChal(c => ({ ...c, busy: false, view: 'play', active: { id, course: r.course, questions: r.questions, i: 0, answers: [], picked: null, info: { otherName: r.other && r.other.name } } }));
    } catch (e) {
      setChal(c => ({ ...c, busy: false }));
      showDialog('Can’t start this one', e.message);
      loadChallenges();
    }
  };
  const sendChallenge = async (courseName) => {
    if (!requireServer() || !chal.target) return;
    const built = buildChallengeQs(courseName, qHist);
    const questions = built.questions;
    if (questions.length < 5) { showDialog('Not enough questions', 'This dialect doesn’t have enough questions for a battle yet.'); return; }
    setChal(c => ({ ...c, busy: true }));
    try {
      const r = await api('/api/challenges', { method: 'POST', body: { to: chal.target.id, toName: chal.target.name, name: profileName || 'Learner', course: courseName, questions } });
      setChal(c => ({ ...c, busy: false }));
      track('battle_sent');
      rememberQs(built.keys);
      await startChallengePlay(r.id);
    } catch (e) {
      setChal(c => ({ ...c, busy: false }));
      showDialog('Couldn’t send the challenge', e.message);
    }
  };
  const submitChallenge = async (a, answers) => {
    try {
      const r = await api(`/api/challenges/${a.id}/answer`, { method: 'POST', body: { answers } });
      const ch = r.challenge;
      track('battle_played');
      const win = ch.status === 'done' && ch.result === 'win';
      const bonus = ch.status === 'done' ? (win ? 10 : ch.result === 'draw' ? 3 : 0) : 0;
      const reward = award(5 + bonus);
      if (ch.status === 'done') api(`/api/challenges/${a.id}/seen`, { method: 'POST' }).catch(() => {});
      setChal(c => ({ ...c, view: 'result', active: null, result: { ...ch, xp: reward.xp } }));
      loadChallenges();
    } catch (e) {
      setChal(c => ({ ...c, view: 'list', active: null }));
      showDialog('Couldn’t save your answers', e.message);
      loadChallenges();
    }
  };
  const viewChallengeResult = async (c0) => {
    try {
      const r = await api(`/api/challenges/${c0.id}`);
      const ch = r.challenge;
      let xp = 0;
      if (ch.status === 'done' && !ch.seen) {
        xp = ch.result === 'win' ? 10 : ch.result === 'draw' ? 3 : 0;
        if (xp) award(xp);
        api(`/api/challenges/${c0.id}/seen`, { method: 'POST' }).catch(() => {});
      }
      setChal(c => ({ ...c, view: 'result', result: { ...ch, xp, late: true } }));
      loadChallenges();
    } catch (e) { showDialog('Couldn’t open it', e.message); }
  };
  const declineChallenge = async (id) => {
    try { await api(`/api/challenges/${id}/decline`, { method: 'POST' }); } catch (e) { /* already closed */ }
    loadChallenges();
  };
  /* ── Group quiz battles ── */
  const loadGroups = async () => {
    if (!API_URL) return;
    try {
      const r = await api('/api/groups');
      setGrp(g => ({ ...g, mine: r.mine || [], open: r.open || [], wins: r.wins || 0, loaded: true }));
    } catch (e) { setGrp(g => ({ ...g, loaded: true })); }
  };
  const startGroupPlay = async (id) => {
    if (!requireServer()) return;
    setGrp(g => ({ ...g, busy: true }));
    try {
      const r = await api(`/api/groups/${id}/play`, { method: 'POST', body: { name: profileName || 'Learner' } });
      setGrp(g => ({ ...g, busy: false, view: 'play', active: { id, course: r.course, questions: r.questions, i: 0, answers: [], picked: null, group: true, info: { host: r.host, max: r.max_players, players: (r.players && r.players.includes(profileName || 'Learner')) ? r.players : [...(r.players || []), profileName || 'Learner'] } } }));
    } catch (e) {
      setGrp(g => ({ ...g, busy: false }));
      showDialog('Can’t join this one', e.message);
      loadGroups();
    }
  };
  const createGroupBattle = async (courseName) => {
    if (!requireServer()) return;
    const built = buildChallengeQs(courseName, qHist);
    if (built.questions.length < 5) { showDialog('Not enough questions', 'This dialect doesn’t have enough questions for a battle yet.'); return; }
    setGrp(g => ({ ...g, busy: true }));
    try {
      const r = await api('/api/groups', { method: 'POST', body: { name: profileName || 'Learner', course: courseName, questions: built.questions, maxPlayers: grp.maxPlayers, invite: grp.invite } });
      rememberQs(built.keys);
      track('group_started');
      await startGroupPlay(r.id);
    } catch (e) {
      setGrp(g => ({ ...g, busy: false }));
      showDialog('Couldn’t start the battle', e.message);
    }
  };
  const submitGroup = async (a, answers) => {
    try {
      const r = await api(`/api/groups/${a.id}/answer`, { method: 'POST', body: { answers } });
      track('group_played');
      const reward = award(5);
      setGrp(g => ({ ...g, view: 'board', active: null, detail: { ...r.group, xp: reward.xp } }));
      loadGroups();
    } catch (e) {
      setGrp(g => ({ ...g, view: 'list', active: null }));
      showDialog('Couldn’t save your answers', e.message);
      loadGroups();
    }
  };
  const openGroup = async (id) => {
    try {
      const r = await api(`/api/groups/${id}`);
      const gr = r.group;
      let xp = 0;
      if (gr.status === 'done' && gr.my_done && !gr.seen) {
        xp = gr.i_won ? 15 : (gr.my_rank <= 3 && gr.played >= 3) ? 8 : 0;
        if (xp) award(xp);
        api(`/api/groups/${id}/seen`, { method: 'POST' }).catch(() => {});
      }
      setGrp(g => ({ ...g, view: 'board', detail: { ...gr, xp } }));
      loadGroups();
    } catch (e) { showDialog('Couldn’t open it', e.message); }
  };
  const endGroupBattle = (id) => {
    showDialog('End this battle now?', 'Everyone who has played will see the final results. People who haven’t played yet can no longer join.', [
      { text: 'Keep it open' },
      { text: 'End it now', onPress: async () => {
        try { await api(`/api/groups/${id}/end`, { method: 'POST' }); openGroup(id); }
        catch (e) { showDialog('Can’t end it yet', e.message); }
      } }
    ]);
  };
  useEffect(() => { if (hydrated && API_URL && tab === 'Community' && communityView === 'Challenges' && grp.mode === 'group') loadGroups(); }, [hydrated, tab, communityView, grp.mode]);
  // Home shows how many group battles are open
  useEffect(() => { if (hydrated && API_URL && onboarded && myId && tab === 'Home') loadGroups(); }, [hydrated, onboarded, myId, tab]);
  useEffect(() => { if (hydrated && onboarded && tab === 'Community' && communityView === 'Challenges' && !hints.tourBattles && hints.tourCommunity) setHowOpen(true); }, [hydrated, onboarded, tab, communityView, hints.tourCommunity]);
  useEffect(() => { if (hydrated && API_URL && tab === 'Home' && onboarded) loadGroups(); }, [hydrated, tab, onboarded]);
  useEffect(() => { if (hydrated && API_URL && (tab === 'Home' || tab === 'Community')) loadChallenges(); }, [hydrated, tab]);
  useEffect(() => { if (hydrated && API_URL && tab === 'Community' && communityView === 'Challenges') { loadChallenges(); loadMembers(); } }, [hydrated, tab, communityView]);

  const battleModeBar = (
    <View style={[styles.rowWrap, { marginBottom: 10 }]}>
      <Button small active={grp.mode === 'solo'} onPress={() => setGrp(g => ({ ...g, mode: 'solo', view: 'list' }))}>1 v 1</Button>
      <Button small active={grp.mode === 'group'} onPress={() => { setGrp(g => ({ ...g, mode: 'group', view: 'list' })); setChal(c => ({ ...c, view: 'list' })); }}>Group</Button>
      <Button small onPress={() => setHowOpen(true)}>How it works</Button>
    </View>
  );

  const renderGroupBattles = () => {
    const nowS = Math.floor(Date.now() / 1000);
    const { view, mine, open, detail, active, busy } = grp;
    const backList = () => setGrp(g => ({ ...g, view: 'list', detail: null, active: null }));
    if (view === 'play' && active) return <View style={{ height: 200 }} />;
    if (view === 'board' && detail) {
      const d = detail;
      const medal = r => `${r}.`;
      const finished = d.status === 'done';
      const headline = !d.my_done ? 'Group battle' : finished ? (d.i_won ? 'You won!' : d.my_rank <= 3 && d.played >= 3 ? `${medal(d.my_rank)} Top three!` : 'Well played') : 'Your answers are in';
      return (
        <View>
          <View style={styles.hero}>
            <Text style={styles.heroEyebrow}>{d.course.toUpperCase()} · {d.joined} PLAYER{d.joined === 1 ? '' : 'S'}</Text>
            <Text style={styles.heroTitle}>{headline}</Text>
            <Text style={styles.heroText}>
              {d.my_done ? `You scored ${d.my_score}/${d.total}${d.my_rank ? ` · rank ${d.my_rank} of ${d.played}` : ''}.` : 'Play to see where everyone stands.'}
              {!finished ? `\n${timeLeft(d.expires_at - nowS)}. Players can still join until it is full or time runs out.` : d.winner ? `\nWinner: ${d.winner}` : ''}
            </Text>
            {!!d.xp && <Text style={styles.heroText}>+{d.xp} XP</Text>}
          </View>
          <Card>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={styles.eyebrow}>LEADERBOARD</Text>
              <Text style={{ color: MUTED, fontSize: 9, fontWeight: '800', letterSpacing: 0.8 }}>SCORE, THEN TIME</Text>
            </View>
            {(() => {
              const fmtT = sec => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
              const timed = d.players.filter(p => p.done && p.score != null && p.ms != null);
              const maxMs = Math.max(1000, ...timed.map(p => p.ms));
              // players on the same score are split by time: the faster one ranks higher
              const byScore = {};
              timed.forEach(p => { (byScore[p.score] = byScore[p.score] || []).push(p); });
              const tieOf = p => (byScore[p.score] || []).length > 1 ? byScore[p.score].slice().sort((a, b) => a.rank - b.rank) : null;
              const tag = p => {
                const g = tieOf(p); if (!g || g.every(x => x.ms === g[0].ms)) return '';
                if (!g.some(x => x.rank === 1)) return '';   // tags only mark the tie that decides first place
                return g[0].id === p.id ? (finished ? 'WON ON TIME' : 'AHEAD ON TIME') : 'SAME SCORE';
              };
              const nameOf = p => (p.me ? 'You' : p.name);
              // one sentence on why the top spot went the way it did
              let why = '';
              if (finished) {
                const top = timed.find(p => p.rank === 1);
                const g = top ? tieOf(top) : null;
                if (g && g[1] && g[1].ms > g[0].ms) {
                  const gap = Math.max(1, Math.round((g[1].ms - g[0].ms) / 1000));
                  const me = g.find(x => x.me);
                  if (g.length === 2) {
                    why = top.me ? `You and ${g[1].name} both scored ${top.score}. You won by finishing ${gap}s faster.`
                      : me ? `${top.name} and you both scored ${top.score}. ${top.name} won by finishing ${gap}s faster.`
                      : `${g[0].name} and ${g[1].name} both scored ${top.score}. ${top.name} won by finishing ${gap}s faster.`;
                  } else {
                    why = top.me ? `${g.length} players scored ${top.score}. You won by finishing ${gap}s faster than the next one.` : `${g.length} players scored ${top.score}. ${top.name} won by finishing ${gap}s faster than the next one.`;
                  }
                }
              }
              return (
                <>
                  {d.players.map(p => {
                    const t = p.done && p.score != null && p.ms != null ? Math.round(p.ms / 1000) : null;
                    const tg = t != null ? tag(p) : '';
                    return (
                      <View key={p.id} style={{ backgroundColor: p.me ? '#3A3210' : BG, borderWidth: p.me ? 2 : 1, borderColor: p.me ? Y : '#4A431A', borderRadius: 14, paddingVertical: 9, paddingHorizontal: 10, marginTop: 8, flexDirection: 'row', alignItems: 'center' }}>
                        <View style={{ width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: p.rank === 1 ? Y : 'transparent', borderWidth: p.rank === 1 ? 0 : 1.5, borderColor: '#4A431A', marginRight: 10 }}>
                          <Text style={{ color: p.rank === 1 ? BG : MUTED, fontWeight: '900', fontSize: 12 }}>{p.rank ? medal(p.rank) .replace('.', '') : '·'}</Text>
                        </View>
                        <View style={{ flex: 1 }}>
                          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                            <Text style={{ color: '#fff', fontWeight: '800', fontSize: 13, flexShrink: 1 }} numberOfLines={1}>{p.name}{p.me ? ' (you)' : ''}</Text>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                              {!!tg && <View style={{ backgroundColor: tg === 'SAME SCORE' ? '#4A431A' : Y, borderRadius: 7, paddingHorizontal: 6, paddingVertical: 2, marginRight: 8 }}><Text style={{ color: tg === 'SAME SCORE' ? Y : BG, fontSize: 8, fontWeight: '900', letterSpacing: 0.4 }}>{tg}</Text></View>}
                              {p.done && p.score != null && <Text style={{ color: Y, fontWeight: '900', fontSize: 13 }}>{`${p.score}/${d.total}`}</Text>}
                            </View>
                          </View>
                          {t != null ? (
                            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
                              <View style={{ flex: 1, height: 10, borderRadius: 5, backgroundColor: '#2A2610', overflow: 'hidden' }}>
                                <View style={{ width: `${Math.round(Math.max(0.08, Math.min(1, p.ms / maxMs)) * 100)}%`, height: '100%', borderRadius: 5, backgroundColor: p.me ? Y : '#96791A' }} />
                              </View>
                              <Text style={{ width: 44, textAlign: 'right', color: '#fff', fontSize: 12, fontWeight: '800' }}>{fmtT(t)}</Text>
                            </View>
                          ) : (
                            <Text style={styles.tiny}>{p.done ? (p.score != null ? `${p.score}/${d.total}` : 'Played') : 'Not played yet'}</Text>
                          )}
                        </View>
                      </View>
                    );
                  })}
                  {!!why && <Text style={{ color: '#fff', fontSize: 12, textAlign: 'center', marginTop: 12 }}>{why}</Text>}
                  {timed.length > 1 && <Text style={[styles.tiny, { textAlign: 'center', marginTop: 8 }]}>Ranked by score first. Same score? The faster time ranks higher.</Text>}
                </>
              );
            })()}
            {Array.from({ length: Math.max(0, d.max_players - d.players.length) }).slice(0, 3).map((_, i) => (
              <View key={`e${i}`} style={styles.wordRow}><Text style={{ width: 38, fontSize: 18, color: MUTED }}>＋</Text><Text style={styles.muted}>Open seat</Text></View>
            ))}
            {!d.my_done && <Text style={styles.tiny}>Scores appear once you have played.</Text>}
          </Card>
          {!!d.review && (
            <Card>
              <Text style={styles.eyebrow}>REVIEW</Text>
              {d.review.map((q, i) => (
                <View key={i} style={{ marginBottom: 12 }}>
                  <Text style={styles.body}>{i + 1}. {q.q}{q.ar ? `  ${withRoman(d.course || d.dialect, q.ar)}` : ''}</Text>
                  <Text style={{ color: q.mine === q.answer ? GOOD : BAD, fontSize: 13, marginTop: 3 }}>{q.mine === q.answer ? '✓ ' : '✕ '}Your answer: {q.mine >= 0 && q.options[q.mine] ? withRoman(d.course || d.dialect, q.options[q.mine]) : 'No answer'}</Text>
                  {q.mine !== q.answer && <Text style={{ color: GOOD, fontSize: 13 }}>Correct: {withRoman(d.course || d.dialect, q.options[q.answer])}</Text>}
                </View>
              ))}
            </Card>
          )}
          {!d.my_done && d.status === 'open' && <Button active disabled={busy} onPress={() => startGroupPlay(d.id)}>Play ▶</Button>}
          {d.status === 'open' && d.i_am_host && d.played >= 2 && <Button onPress={() => endGroupBattle(d.id)}>End the battle now</Button>}
          <Button onPress={() => openGroup(d.id)}>↻ Refresh</Button>
          <Button onPress={backList}>‹ Back to battles</Button>
        </View>
      );
    }
    if (view === 'new') {
      const courses = [...ALL_COURSES].sort((a, b) => (a.name === profileDialect ? -1 : b.name === profileDialect ? 1 : 0));
      const people = members.filter(m => m.user_id !== myId && !blockedIds.includes(m.user_id)).slice(0, 12);
      const toggle = id => setGrp(g => ({ ...g, invite: g.invite.includes(id) ? g.invite.filter(x => x !== id) : [...g.invite, id].slice(0, 9) }));
      return (
        <View>
          <TouchableOpacity onPress={backList}><Text style={styles.back}>‹ Back</Text></TouchableOpacity>
          <Card>
            <Text style={styles.sectionTitleFirst}>Start a group battle</Text>
            <Text style={styles.muted}>Everyone gets the same 5 questions. You play first, then others have 24 hours to join and play.</Text>
            <Text style={[styles.eyebrow, { marginTop: 12 }]}>HOW MANY PLAYERS?</Text>
            <View style={styles.rowWrap}>
              {[4, 6, 8, 10].map(n => <Button key={n} small active={grp.maxPlayers === n} onPress={() => setGrp(g => ({ ...g, maxPlayers: n }))}>{n}</Button>)}
            </View>
            {people.length > 0 && (
              <>
                <Text style={[styles.eyebrow, { marginTop: 12 }]}>TELL SOME MEMBERS (OPTIONAL)</Text>
                <View style={styles.rowWrap}>
                  {people.map(m => <Button key={m.user_id} small active={grp.invite.includes(m.user_id)} onPress={() => toggle(m.user_id)}>{m.name}</Button>)}
                </View>
                <Text style={styles.tiny}>They get a notification. The battle is also listed for every member to join.</Text>
              </>
            )}
            <Text style={[styles.eyebrow, { marginTop: 12 }]}>PICK A DIALECT TO START</Text>
          </Card>
          {courses.map(c => (
            <TouchableOpacity key={c.name} disabled={busy} activeOpacity={0.8} onPress={() => createGroupBattle(c.name)} style={styles.courseCard}>
              <View style={styles.courseTop}>
                <Text style={styles.flag}>{c.flag}</Text>
                <View style={{ flex: 1 }}><Text style={styles.cardTitle}>{c.name}</Text></View>
                <Text style={styles.arrow}>›</Text>
              </View>
            </TouchableOpacity>
          ))}
          {busy && <Text style={styles.muted}>Starting…</Text>}
        </View>
      );
    }
    const myOpen = mine.filter(g => g.status === 'open');
    const myDone = mine.filter(g => g.status === 'done');
    return (
      <View>
        {battleModeBar}
        <Card>
          <Text style={styles.eyebrow}>GROUP BATTLES</Text>
          <Text style={styles.body}>3 to 10 people, the same 5 questions, one winner. Group wins: {grp.wins}</Text>
          <View style={[styles.rowWrap, { marginTop: 8 }]}><Button small active onPress={() => setGrp(g => ({ ...g, view: 'new', invite: [] }))}>Start a group battle</Button></View>
        </Card>
        {!grp.loaded && <Text style={styles.muted}>Loading…</Text>}
        {open.length > 0 && <Text style={styles.sectionTitle}>Open to join</Text>}
        {open.map(g => (
          <Card key={g.id}>
            <Text style={styles.postMeta}>{g.host.name}’s battle · {g.course}</Text>
            <Text style={styles.muted}>{g.joined} of {g.max_players} players · {timeLeft(g.expires_at - nowS)}</Text>
            <View style={styles.rowWrap}><Button small active disabled={busy} onPress={() => startGroupPlay(g.id)}>Join and play ▶</Button></View>
          </Card>
        ))}
        {grp.loaded && open.length === 0 && myOpen.length === 0 && <Card><Text style={styles.body}>No battles to join right now. Start one and let others come to you!</Text></Card>}
        {myOpen.length > 0 && <Text style={styles.sectionTitle}>Your battles</Text>}
        {myOpen.map(g => (
          <Card key={g.id}>
            <Text style={styles.postMeta}>{g.i_am_host ? 'Your' : `${g.host.name}’s`} battle · {g.course}</Text>
            <Text style={styles.muted}>{g.joined} of {g.max_players} players · {g.played} played · {timeLeft(g.expires_at - nowS)}</Text>
            <View style={styles.rowWrap}>
              {!g.my_done && <Button small active disabled={busy} onPress={() => startGroupPlay(g.id)}>Play ▶</Button>}
              <Button small onPress={() => openGroup(g.id)}>Leaderboard</Button>
            </View>
          </Card>
        ))}
        {myDone.length > 0 && <Text style={styles.sectionTitle}>Results</Text>}
        {myDone.map(g => (
          <TouchableOpacity key={g.id} activeOpacity={0.8} onPress={() => openGroup(g.id)} style={styles.courseCard}>
            <Text style={styles.postMeta}>{g.i_won ? 'Won' : g.my_done ? `${g.my_rank ? `Finished ${g.my_rank} of ${g.played}` : 'Played'}` : 'Did not play'} · {g.course}{g.my_done && !g.seen ? '  · NEW' : ''}</Text>
            <Text style={styles.muted}>{g.joined} players · tap for the leaderboard</Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const renderChallenges = () => {
    if (grp.mode === 'group' && chal.view === 'list') return renderGroupBattles();
    const { view, list, target, active, result, busy } = chal;
    const names = c => c.other.name || 'Someone';
    const recordNow = (() => {
      const fin = (list || []).filter(c => c.status === 'done');
      const w = fin.filter(c => c.result === 'win').length;
      const l = fin.filter(c => c.result === 'lose' || c.result === 'loss' || c.result === 'lost').length;
      let streak = 0;
      for (const c of fin) { if (c.result === 'win') streak += 1; else break; }
      return { w, l, streak };
    })();
    const back = () => { setRevOpen(false); setChal(c => ({ ...c, view: 'list', target: null, active: null, result: null })); };
    if (view === 'play' && active) return <View style={{ height: 200 }} />;
    if (view === 'result' && result) {
      const r = result;
      const headline = r.status !== 'done' ? 'Your answers are in' : r.result === 'win' ? 'You won!' : r.result === 'draw' ? 'A draw' : 'So close!';
      return (
        <View>
          {r.status === 'done' ? (() => {
            const won = r.result === 'win'; const draw = r.result === 'draw';
            const mineOk = (r.review || []).map(q => q.mine === q.answer);
            const oppOk = r.opp_correct || [];
            const dot = ok => (<View style={{ width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginHorizontal: 3, backgroundColor: ok ? Y : '#3A1D17', borderWidth: ok ? 0 : 1.5, borderColor: '#E5604A' }}><Text style={{ color: ok ? BG : '#E5604A', fontWeight: '900', fontSize: 12 }}>{ok ? '✓' : '✕'}</Text></View>);
            const row = (lab, arr) => !!arr.length && (<View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}><Text style={{ width: 52, color: MUTED, fontSize: 10, fontWeight: '800' }} numberOfLines={1}>{lab}</Text>{arr.map((ok, i) => <View key={i}>{dot(ok)}</View>)}</View>);
            const tile = (v, label) => (<View style={{ backgroundColor: BG, borderWidth: 1.5, borderColor: '#4A431A', borderRadius: 14, paddingVertical: 7, paddingHorizontal: 12, alignItems: 'center', marginHorizontal: 4 }}><Text style={{ color: Y, fontWeight: '900', fontSize: 16 }}>{v}</Text><Text style={{ color: MUTED, fontSize: 9, fontWeight: '700' }}>{label}</Text></View>);
            const fasterBy = r.my_ms && r.opp_ms && r.my_ms < r.opp_ms ? Math.round((r.opp_ms - r.my_ms) / 1000) : 0;
            const nxt = xpForLevel(level + 1); const cur = xpForLevel(level);
            const lvlPct = Math.max(0, Math.min(1, (habit.xp - cur) / Math.max(1, nxt - cur)));
            const missed = (r.review || []).filter(q => q.mine !== q.answer);
            const diff = Math.abs(r.my_score - r.opp_score);
            // How long each player took for the 5 questions (older battles may have no times saved)
            const haveTimes = r.my_ms != null && r.opp_ms != null;
            const mySecs = Math.round((r.my_ms || 0) / 1000); const opSecs = Math.round((r.opp_ms || 0) / 1000);
            const gapSecs = Math.round(Math.abs((r.opp_ms || 0) - (r.my_ms || 0)) / 1000);
            const maxSecs = Math.max(mySecs, opSecs, 1);
            const fmtT = sec => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
            const iFaster = r.my_ms < r.opp_ms; const oppFaster = r.opp_ms < r.my_ms;
            const oppName = names(r);
            const timeVerdict = (() => {
              if (r.my_score === r.opp_score) {
                if (gapSecs < 1 || r.my_ms === r.opp_ms) return 'Same score and the same time. It’s a draw.';
                return iFaster ? `Same score (${r.my_score} and ${r.opp_score}). You were ${gapSecs}s faster, so you win.` : `Same score (${r.my_score} and ${r.opp_score}). ${oppName} was ${gapSecs}s faster, so they win.`;
              }
              if (r.my_score > r.opp_score) return oppFaster && gapSecs >= 1 ? `You scored higher, even though ${oppName} was ${gapSecs}s faster.` : iFaster && gapSecs >= 1 ? `You scored higher and finished ${gapSecs}s faster.` : 'You scored higher.';
              return iFaster && gapSecs >= 1 ? `${oppName} scored higher. You were ${gapSecs}s faster, but score comes first.` : oppFaster && gapSecs >= 1 ? `${oppName} scored higher and finished ${gapSecs}s faster.` : `${oppName} scored higher.`;
            })();
            const timeBar = (lab, secs, faster, mine) => {
              const pct = Math.max(0.28, Math.min(1, secs / maxSecs));
              return (
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 9 }}>
                  <Text style={{ width: 58, color: '#fff', fontSize: 12, fontWeight: '800' }} numberOfLines={1}>{lab}</Text>
                  <View style={{ flex: 1, height: 16, borderRadius: 8, backgroundColor: '#2A2610', overflow: 'hidden' }}>
                    <View style={{ width: `${Math.round(pct * 100)}%`, height: '100%', borderRadius: 8, backgroundColor: mine ? Y : '#96791A', justifyContent: 'center', alignItems: 'flex-end' }}>
                      {faster && <Text style={{ color: BG, fontSize: 8, fontWeight: '900', letterSpacing: 0.6, paddingRight: 8 }}>FASTER</Text>}
                    </View>
                  </View>
                  <Text style={{ width: 44, textAlign: 'right', color: '#fff', fontSize: 13, fontWeight: '800' }}>{fmtT(secs)}</Text>
                </View>
              );
            };
            return (
              <View style={{ backgroundColor: won ? '#3A3210' : CARD, borderWidth: 2, borderColor: won ? Y : '#4A431A', borderRadius: 24, padding: 16, alignItems: 'center', overflow: 'hidden', marginBottom: 12 }}>
                {won && <Confetti count={36} />}
                <Text style={{ color: MUTED, fontWeight: '800', fontSize: 11, letterSpacing: 1 }}>{r.course.toUpperCase()} · vs {names(r).toUpperCase()}</Text>
                <View style={{ backgroundColor: won ? Y : '#4A431A', borderRadius: 12, paddingVertical: 6, paddingHorizontal: 20, marginTop: 12, transform: [{ rotate: '-2deg' }] }}>
                  <Text style={{ color: won ? BG : '#fff', fontWeight: '900', fontSize: 26, letterSpacing: 3 }}>{won ? 'VICTORY' : draw ? 'DRAW' : 'SO CLOSE'}</Text>
                </View>
                <Text style={{ color: MUTED, fontSize: 12, marginTop: 8, textAlign: 'center' }}>{won ? 'Well played! You both did great.' : draw ? 'Evenly matched. Good game!' : `Lost by just ${diff} point${diff === 1 ? '' : 's'}. Well played, you’ll get the next one.`}</Text>
                {draw && r.my_score === r.opp_score && <Text style={{ color: MUTED, fontSize: 11, marginTop: 2 }}>Same score, so it’s a draw.</Text>}
                <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', marginTop: 14 }}>
                  <CrownAvatar look={myStyle} name="You" crown={won} score={r.my_score} win={won} />
                  <Text style={{ color: Y, fontWeight: '900', fontSize: 18, marginHorizontal: 8, marginBottom: 14 }}>VS</Text>
                  <CrownAvatar look={r.other} name={names(r)} crown={!won && !draw} score={r.opp_score} win={!won && !draw} />
                </View>
                <View style={{ alignSelf: 'center', marginTop: 10 }}>{row('YOU', mineOk)}{row(names(r).toUpperCase().slice(0, 7), oppOk)}</View>
                {haveTimes && (
                  <View style={{ width: '100%', backgroundColor: BG, borderWidth: 2, borderColor: Y, borderRadius: 16, padding: 12, marginTop: 14 }}>
                    <Text style={{ color: Y, fontSize: 10, fontWeight: '800', letterSpacing: 1.2 }}>HOW LONG IT TOOK</Text>
                    {timeBar('You', mySecs, iFaster && gapSecs >= 1, true)}
                    {timeBar(oppName.slice(0, 8), opSecs, oppFaster && gapSecs >= 1, false)}
                    <View style={{ height: 1, backgroundColor: '#4A431A', marginTop: 12 }} />
                    <Text style={{ color: '#fff', fontSize: 12, textAlign: 'center', marginTop: 10 }}>{timeVerdict}</Text>
                  </View>
                )}
                <View style={{ flexDirection: 'row', marginTop: 14 }}>
                  {tile(r.xp ? `+${r.xp} XP` : '+0 XP', won ? 'EARNED' : 'FOR PLAYING')}
                  {won && recordNow.streak > 1 ? tile(`${recordNow.streak} 🔥`, 'WIN STREAK') : null}
                  {won && fasterBy > 0 ? tile(`${fasterBy}s`, 'FASTER') : null}
                </View>
                {nxt > cur && (
                  <View style={{ width: '100%', marginTop: 12 }}>
                    <Text style={{ color: '#fff', fontSize: 11, fontWeight: '700' }}>{`Level ${level} · ${Math.max(0, nxt - habit.xp)} XP to level ${level + 1}`}</Text>
                    <View style={{ height: 9, borderRadius: 6, backgroundColor: BG, borderWidth: 1, borderColor: '#4A431A', marginTop: 4, overflow: 'hidden' }}><View style={{ width: `${Math.round(lvlPct * 100)}%`, height: '100%', backgroundColor: Y }} /></View>
                  </View>
                )}
                {duelWins < 3 && (
                  <View style={{ width: '100%', marginTop: 10 }}>
                    <Text style={{ color: '#fff', fontSize: 11, fontWeight: '700' }}>{`⚔️ Duelist badge · ${duelWins}/3 wins`}</Text>
                    <View style={{ height: 9, borderRadius: 6, backgroundColor: BG, borderWidth: 1, borderColor: '#4A431A', marginTop: 4, overflow: 'hidden' }}><View style={{ width: `${Math.round(duelWins / 3 * 100)}%`, height: '100%', backgroundColor: Y }} /></View>
                  </View>
                )}
                {duelWins >= 3 && won && <Text style={{ color: Y, fontWeight: '800', marginTop: 10 }}>⚔️ Duelist badge unlocked</Text>}
                {!won && missed.length > 0 && (
                  <View style={{ width: '100%', backgroundColor: BG, borderWidth: 1.5, borderColor: '#4A431A', borderRadius: 14, padding: 10, marginTop: 12 }}>
                    <Text style={{ color: Y, fontSize: 10, fontWeight: '800', letterSpacing: 1 }}>{`YOU MISSED ${missed.length} PHRASE${missed.length === 1 ? '' : 'S'}`}</Text>
                    {missed.slice(0, 3).map((q, i) => (
                      <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 }}>
                        <Text style={{ color: '#fff', fontSize: 13, flex: 1 }} numberOfLines={1}>{q.ar ? withRoman(r.course, q.ar) : q.q}</Text>
                        <Text style={{ color: MUTED, fontSize: 12, marginLeft: 8 }} numberOfLines={1}>{withRoman(r.course, q.options[q.answer])}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            );
          })() : (
            <View style={styles.hero}>
              <Text style={styles.heroEyebrow}>{r.course.toUpperCase()} · vs {names(r).toUpperCase()}</Text>
              <Text style={styles.heroTitle}>{headline}</Text>
              <Text style={styles.heroText}>{`You scored ${r.my_score}/${r.total}. ${names(r)} has 24 hours to play. We’ll tell you the result.`}</Text>
              {!!r.xp && <Text style={styles.heroText}>+{r.xp} XP</Text>}
            </View>
          )}
          {!!r.review && revOpen && (
            <Card>
              <Text style={styles.eyebrow}>REVIEW</Text>
              {r.review.map((q, i) => (
                <View key={i} style={{ marginBottom: 12 }}>
                  <Text style={styles.body}>{i + 1}. {q.q}{q.ar ? `  ${withRoman(r.course, q.ar)}` : ''}</Text>
                  <Text style={{ color: q.mine === q.answer ? GOOD : BAD, fontSize: 13, marginTop: 3 }}>{q.mine === q.answer ? '✓ ' : '✕ '}Your answer: {q.mine >= 0 && q.options[q.mine] ? withRoman(r.course, q.options[q.mine]) : 'none'}</Text>
                  {q.mine !== q.answer && <Text style={{ color: GOOD, fontSize: 13 }}>Correct: {withRoman(r.course, q.options[q.answer])}</Text>}
                </View>
              ))}
            </Card>
          )}
          {r.status !== 'done' && <Button active onPress={() => shareChallenge(names(r), r.course)}>📲 Tell them on WhatsApp</Button>}
          {r.status === 'done' && r.other.id && <Button active onPress={() => setChal(c => ({ ...c, view: 'new', target: { id: r.other.id, name: r.other.name }, result: null }))}>{r.result === 'win' ? '⚔️ Rematch' : '⚔️ Play again'}</Button>}
          {r.status === 'done' && !!r.review && <Button onPress={() => setRevOpen(v => !v)}>{revOpen ? 'Hide answers' : 'Review answers'}</Button>}
          {r.status === 'done' && r.result !== 'win' && <Button onPress={() => startSpeed(r.course)}>Practise with a speed round</Button>}
          <Button onPress={back}>‹ Back to battles</Button>
        </View>
      );
    }
    if (view === 'new' && target) {
      const pref = profileDialect;
      const courses = [...ALL_COURSES].sort((a, b) => (a.name === pref ? -1 : b.name === pref ? 1 : 0));
      return (
        <View>
          <TouchableOpacity onPress={back}><Text style={styles.back}>‹ Back</Text></TouchableOpacity>
          <Card>
            <Text style={styles.sectionTitleFirst}>Challenge {target.name}</Text>
            <Text style={styles.muted}>Pick a dialect. You both get the same 5 questions. You play now, and they have 24 hours to answer.</Text>
          </Card>
          {courses.map(c => (
            <TouchableOpacity key={c.name} disabled={busy} activeOpacity={0.8} onPress={() => sendChallenge(c.name)} style={styles.courseCard}>
              <View style={styles.courseTop}>
                <Text style={styles.flag}>{c.flag}</Text>
                <View style={{ flex: 1 }}><Text style={styles.cardTitle}>{c.name}</Text></View>
                <Text style={styles.arrow}>›</Text>
              </View>
            </TouchableOpacity>
          ))}
          {busy && <Text style={styles.muted}>Sending…</Text>}
        </View>
      );
    }
    // the list
    const nowS = Math.floor(Date.now() / 1000);
    const forMe = list.filter(c => c.status === 'open' && c.i_am_challenged && !c.my_done);
    const waitingThem = list.filter(c => c.status === 'open' && !forMe.includes(c));
    const finished = list.filter(c => c.status === 'done');
    const closed = list.filter(c => c.status === 'expired' || c.status === 'declined');
    const seenP = new Set();
    const people = [...players, ...members].filter(m => m.user_id !== myId && !seenP.has(m.user_id) && seenP.add(m.user_id)
      && (!battleQ.trim() || (m.name || '').toLowerCase().includes(battleQ.trim().toLowerCase()))).slice(0, 40);
    if (view === 'pick') {
      return (
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <TouchableOpacity onPress={back}><Text style={styles.back}>‹ Back to battles</Text></TouchableOpacity>
          <Header title="Who do you want to challenge?" sub="Pick a friend, then choose a dialect. They have 24 hours to play." />
          <TextInput value={battleQ} onChangeText={setBattleQ} placeholder="Search by name" placeholderTextColor={MUTED} style={[styles.input, { marginBottom: 10 }]} />
          {people.length === 0 && <Text style={styles.muted}>{battleQ.trim() ? 'Nobody found with that name.' : 'No one is here yet. Invite a friend to join, then challenge them.'}</Text>}
          {people.map(m => (
            <TouchableOpacity key={m.user_id} activeOpacity={0.8} onPress={() => setChal(c => ({ ...c, view: 'new', target: { id: m.user_id, name: m.name } }))}
              style={[styles.courseCard, { flexDirection: 'row', alignItems: 'center' }]}>
              <Avatar id={m.avatar} ring={m.ring} size={40} fallback={(m.name || '?').slice(0, 1)} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.postMeta}>{deco(m.name, m)}</Text>
                <Text style={styles.muted}>{m.dialect || 'Beyt Al-Lahjat member'}</Text>
              </View>
              <Text style={{ color: Y, fontWeight: '900' }}>⚔️ Challenge ›</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      );
    }
    return (
      <View>
        {battleModeBar}
        <View style={{ backgroundColor: CARD, borderWidth: 2, borderColor: '#4A431A', borderRadius: 22, padding: 14, marginBottom: 12 }}>
          <Text style={styles.eyebrow}>QUIZ BATTLES</Text>
          <View style={{ flexDirection: 'row', marginTop: 8 }}>
            {[[Math.max(duelWins, recordNow.w), 'WINS', Y], [recordNow.l, 'LOSSES', '#fff'], [recordNow.streak, 'WIN STREAK', Y]].map(([n, lab, col]) => (
              <View key={lab} style={{ flex: 1, alignItems: 'center' }}>
                <Text style={{ color: col, fontWeight: '900', fontSize: 28 }}>{n}</Text>
                <Text style={{ color: MUTED, fontSize: 10, fontWeight: '800', letterSpacing: 1 }}>{lab}</Text>
              </View>
            ))}
          </View>
          <View style={{ marginTop: 12 }}>
            <Text style={{ color: MUTED, fontSize: 12 }}>{duelWins >= 3 ? '⚔️ Duelist badge unlocked' : `⚔️ Duelist badge · ${duelWins}/3 wins`}</Text>
            <View style={{ height: 8, borderRadius: 5, backgroundColor: BG, borderWidth: 1, borderColor: '#4A431A', marginTop: 5, overflow: 'hidden' }}><View style={{ width: `${Math.round(Math.min(duelWins, 3) / 3 * 100)}%`, height: '100%', backgroundColor: Y }} /></View>
          </View>
        </View>
        <View style={{ flexDirection: 'row', marginBottom: 12 }}>
          <View style={{ flex: 2, marginRight: 8 }}><Button active onPress={() => { setBattleQ(''); setChal(c => ({ ...c, view: 'pick' })); loadPlayers(''); loadMembers(); }}>⚔️ Challenge someone</Button></View>
          <View style={{ flex: 1 }}><Button onPress={() => { setGrp(g => ({ ...g, mode: 'group', view: 'list' })); setChal(c => ({ ...c, view: 'list' })); }}>Group battle</Button></View>
        </View>
        {chal.loaded && list.length === 0 && (
          <View style={{ backgroundColor: CARD, borderWidth: 1.5, borderColor: '#4A431A', borderRadius: 16, padding: 14, marginBottom: 12, alignItems: 'center' }}>
            <Text style={{ fontSize: 30 }}>⚔️</Text>
            <Text style={{ color: '#fff', fontWeight: '800', marginTop: 4 }}>No battles yet</Text>
            <Text style={{ color: MUTED, fontSize: 12, textAlign: 'center', marginTop: 2 }}>Tap “Challenge someone” to pick a friend and play a 5-question duel.</Text>
          </View>
        )}
        {isWeb && pushSupported() && !notif.on && notifPermission() === 'default' && (
          <View style={{ backgroundColor: CARD, borderWidth: 1.5, borderColor: '#4A431A', borderRadius: 16, padding: 12, marginBottom: 12 }}>
            <Text style={{ color: '#fff', fontWeight: '800' }}>Never miss a challenge</Text>
            <Text style={{ color: MUTED, fontSize: 11, marginTop: 2 }}>Get a buzz on your phone the moment someone challenges you.</Text>
            <View style={{ marginTop: 8 }}><Button small active onPress={enableNotifications}>Turn on challenge alerts</Button></View>
          </View>
        )}
        {!chal.loaded && <Text style={styles.muted}>Loading…</Text>}
        {forMe.length > 0 && <Text style={styles.sectionTitle}>Your turn</Text>}
        {forMe.map(c => (
          <View key={c.id} style={{ backgroundColor: '#3A3210', borderWidth: 2, borderColor: Y, borderRadius: 20, padding: 14, marginBottom: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ color: Y, fontWeight: '900', fontSize: 11, letterSpacing: 1 }}>YOUR TURN</Text>
              <View style={{ backgroundColor: BG, borderRadius: 10, paddingVertical: 3, paddingHorizontal: 9 }}><Text style={{ color: '#fff', fontSize: 11, fontWeight: '800' }}>⏱ {timeLeft(c.expires_at - nowS)}</Text></View>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 12 }}>
              <View style={{ alignItems: 'center', width: 90 }}><Avatar id={myStyle.avatar} ring={myStyle.ring} size={52} /><Text style={{ color: '#fff', fontWeight: '800', fontSize: 12, marginTop: 4 }} numberOfLines={1}>You</Text></View>
              <Text style={{ color: Y, fontWeight: '900', fontSize: 22, marginHorizontal: 10 }}>VS</Text>
              <View style={{ alignItems: 'center', width: 90 }}><Avatar id={c.other.avatar} ring={c.other.ring} size={52} fallback={names(c).slice(0, 1)} /><Text style={{ color: '#fff', fontWeight: '800', fontSize: 12, marginTop: 4 }} numberOfLines={1}>{names(c)}</Text></View>
            </View>
            <Text style={{ color: MUTED, textAlign: 'center', fontSize: 12, marginBottom: 10 }}>{names(c)} challenged you · {c.course}</Text>
            <Button active disabled={busy} onPress={() => startChallengePlay(c.id)}>Play now ▶</Button>
            {!c.i_started && <TouchableOpacity onPress={() => declineChallenge(c.id)}><Text style={{ color: MUTED, fontWeight: '700', textAlign: 'center', marginTop: 10 }}>Decline</Text></TouchableOpacity>}
          </View>
        ))}
        {waitingThem.length > 0 && <Text style={styles.sectionTitle}>Waiting for them</Text>}
        {waitingThem.map(c => (
          <View key={c.id} style={{ backgroundColor: CARD, borderWidth: 1, borderColor: '#4A431A', borderRadius: 16, padding: 12, marginBottom: 8, opacity: c.my_done ? 0.85 : 1 }}>
            <Text style={styles.postMeta}>{names(c)} · {c.course}</Text>
            <Text style={styles.muted}>{c.my_done ? `You scored ${c.my_score}/${c.total}. ` : ''}{c.my_done ? 'Waiting for them to play' : 'You haven’t played yet'} · {timeLeft(c.expires_at - nowS)}</Text>
            {!c.my_done && <View style={styles.rowWrap}><Button small active disabled={busy} onPress={() => startChallengePlay(c.id)}>Play ▶</Button></View>}
            {c.my_done && <View style={styles.rowWrap}><Button small onPress={() => shareChallenge(names(c), c.course)}>📲 Nudge them</Button></View>}
          </View>
        ))}
        {finished.length > 0 && <Text style={styles.sectionTitle}>Results</Text>}
        {finished.map(c => {
          const tag = c.result === 'win' ? 'W' : c.result === 'draw' ? 'D' : 'L';
          const col = c.result === 'win' ? Y : c.result === 'draw' ? MUTED : '#E5604A';
          return (
            <TouchableOpacity key={c.id} activeOpacity={0.8} onPress={() => viewChallengeResult(c)} style={[styles.courseCard, { flexDirection: 'row', alignItems: 'center' }]}>
              <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: c.result === 'win' ? Y : BG, borderWidth: 2, borderColor: col, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}><Text style={{ color: c.result === 'win' ? BG : col, fontWeight: '900' }}>{tag}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.postMeta}>{c.result === 'win' ? 'Won' : c.result === 'draw' ? 'Draw' : 'Lost'} vs {names(c)}{!c.seen ? '  · NEW' : ''}</Text>
                <Text style={styles.muted}>{c.course} · tap to review</Text>
              </View>
              <Text style={{ color: '#fff', fontWeight: '900', fontSize: 16 }}>{c.my_score}–{c.opp_score}</Text>
            </TouchableOpacity>
          );
        })}
        {closed.length > 0 && <Text style={styles.tiny}>{closed.length} expired or declined challenge{closed.length === 1 ? '' : 's'} not shown.</Text>}
      </View>
    );
  };

  /* ── Word bank ── */
  const openWords = (name) => { setWb({ course: name, group: null, practice: null, search: '', msg: '' }); setTab('Words'); };
  const startWordPractice = (group) => {
    const usable = group.words.filter(w => !w.long);
    const seenAr = new Set(), seenEn = new Set();
    const pairs = [];
    shuffle(usable).forEach(w => {
      if (pairs.length >= 4 || seenAr.has(w.ar) || seenEn.has(w.en)) return;
      seenAr.add(w.ar); seenEn.add(w.en);
      pairs.push({ id: `w${pairs.length}`, left: w.ar, right: w.en });
    });
    if (pairs.length < 2) return;
    setWb(x => ({ ...x, practice: { groupId: group.id, round: Date.now(), pairs }, msg: '' }));
  };
  const finishWordPractice = (mistakes) => {
    const gid = wb.practice.groupId;
    const first = !wordsDone[gid];
    track('words');
    const r = award(first ? 5 : 1);
    if (first) setWordsDone(d => ({ ...d, [gid]: true }));
    setWb(x => ({ ...x, practice: null, msg: `+${r.xp} XP${mistakes === 0 ? ' · no mistakes!' : ''}` }));
    setTimeout(() => setWb(x => ({ ...x, msg: '' })), 2500);
  };
  const renderWords = () => {
    const groups = wordBankFor(wb.course);
    const course = ALL_COURSES.find(x => x.name === wb.course);
    const group = groups.find(g => g.id === wb.group);
    const q = wb.search.trim().toLowerCase();
    const Row = ({ w }) => (
      <View style={styles.wordRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.wordAr}>{w.ar}</Text>
          <Text style={styles.wordTr}>{w.tr}</Text>
          <Text style={styles.wordEn}>{w.en}</Text>
        </View>
        <Button small onPress={() => say(w.ar, wb.course)}>🔊</Button>
      </View>
    );
    if (wb.practice && group) {
      return (
        <ScrollView contentContainerStyle={styles.content}>
          <TouchableOpacity onPress={() => setWb(x => ({ ...x, practice: null }))}><Text style={styles.back}>‹ Leave practice</Text></TouchableOpacity>
          <Header title={group.title} sub="Match the words" />
          <Card><MatchStep key={wb.practice.round} step={{ pairs: wb.practice.pairs }} onSay={(t, slow, quiet) => say(t, wb.course, slow, quiet)} onDone={finishWordPractice} /></Card>
        </ScrollView>
      );
    }
    if (group) {
      const canPlay = group.words.filter(w => !w.long).length >= 2;
      return (
        <ScrollView contentContainerStyle={styles.content}>
          <TouchableOpacity onPress={() => setWb(x => ({ ...x, group: null, msg: '' }))}><Text style={styles.back}>‹ All word sets</Text></TouchableOpacity>
          <Header title={group.title} sub={`${group.words.length} words`} />
          {!!wb.msg && <View style={styles.xpToast}><Text style={styles.xpToastText}>{wb.msg}</Text></View>}
          {!!group.tip && <Card><Text style={styles.eyebrow}>TIP</Text><Text style={styles.body}>{group.tip}</Text></Card>}
          {canPlay && <Button active onPress={() => startWordPractice(group)}>Practise 4 words · {wordsDone[group.id] ? '+1 XP' : '+5 XP'}</Button>}
          <Card>{group.words.map(w => <Row key={w.id} w={w} />)}</Card>
        </ScrollView>
      );
    }
    const hits = q ? groups.flatMap(g => g.words.filter(w => (w.tr + ' ' + w.en + ' ' + w.ar).toLowerCase().includes(q)).map(w => ({ ...w, g: g.title }))) : [];
    return (
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <TouchableOpacity onPress={() => setTab('Learn')}><Text style={styles.back}>‹ Back to dialects</Text></TouchableOpacity>
        <Header title={`${course ? course.flag + ' ' : ''}Word bank`} sub={`${wb.course} · extra vocabulary`} />
        <TextInput style={styles.input} placeholder="Search words…" placeholderTextColor={MUTED} value={wb.search} onChangeText={v => setWb(x => ({ ...x, search: v }))} />
        {q ? (
          hits.length ? <Card>{hits.slice(0, 40).map(w => <Row key={w.id} w={w} />)}</Card> : <Text style={styles.muted}>No words match “{wb.search}”.</Text>
        ) : groups.map(g => (
          <TouchableOpacity key={g.id} activeOpacity={0.8} onPress={() => setWb(x => ({ ...x, group: g.id, msg: '' }))} style={styles.courseCard}>
            <View style={styles.courseTop}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{g.title}{wordsDone[g.id] ? '  ✓' : ''}</Text>
                <Text style={styles.muted}>{g.words.length} words</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  };

  const renderInvite = () => {
    const have = Math.max(refInfo.credited, refClaimed);
    const ladder = [
      { n: 1, it: BADGES.find(b => b.id === 'ambassador'), kind: 'Badge' },
      { n: 3, it: RINGS.find(b => b.id === 'rose'), kind: 'Ring colour' },
      { n: 5, it: AVATARS.find(b => b.id === 'fanous'), kind: 'Avatar' },
      { n: 10, it: BADGES.find(b => b.id === 'builder'), kind: 'Badge' }
    ];
    return (
      <ScrollView contentContainerStyle={styles.content}>
        <Header title="Invite a friend" sub="You both earn rewards." />
        <Card style={styles.todayCard}>
          <Text style={styles.body}>When a friend joins with your link and finishes their first lesson, you get +{REF_XP} XP and they get +{WELCOME_XP} XP. You also unlock special looks no one can buy.</Text>
          <Text style={styles.cardTitle}>{have} / {REF_CAP} friends joined</Text>
          <ProgressBar value={have / REF_CAP} />
          {refInfo.pending > 0 && <Text style={styles.tiny}>{refInfo.pending} {refInfo.pending === 1 ? 'friend has' : 'friends have'} opened your link and not finished a lesson yet.</Text>}
          <View style={[styles.rowWrap, { marginTop: 10 }]}>
            <Button active onPress={shareApp}>Share my link</Button>
            <Button small onPress={copyInvite}>Copy link</Button>
          </View>
        </Card>
        <Text style={styles.sectionTitle}>Rewards</Text>
        {ladder.map(r => {
          const ok = have >= r.n;
          return (
            <Card key={r.n}>
              <Text style={styles.cardTitle}>{r.it ? r.it.icon : ''} {r.it ? r.it.name : ''} {ok ? '✓' : ''}</Text>
              <Text style={styles.body}>{r.kind} · {ok ? 'Unlocked' : `Invite ${r.n} friend${r.n === 1 ? '' : 's'}`}</Text>
            </Card>
          );
        })}
        <Button onPress={() => openLook()}>Pick your look →</Button>
        <Text style={styles.tiny}>Fair play: only new people who really start learning count, and up to {REF_CAP} friends. Your link contains your anonymous ID, not your name.</Text>
      </ScrollView>
    );
  };

  const renderPrivacy = () => {
    const Item = ({ title, children }) => (
      <Card>
        <Text style={styles.sectionTitleFirst}>{title}</Text>
        <Text style={styles.body}>{children}</Text>
      </Card>
    );
    const mail = () => { if (isWeb) window.location.href = `mailto:${CONTACT_EMAIL}`; };
    return (
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.rowWrap}><Button small onPress={() => setTab('Profile')}>← Back</Button></View>
        <Header title="Privacy and safety" sub="Plain words, no small print." />
        <Item title="No account needed">You don’t sign up with an email, phone number or password. Your progress is saved on this device. We never ask for your contacts, camera, microphone or location.</Item>
        <Item title="What we store">Only what you choose to share: your display name, bio and dialect, your posts, comments and chat messages, your private messages, and the look you picked. They are linked to a random anonymous ID made on your device, not to your real identity.</Item>
        <Item title="Simple usage counts">We count how the app is used so we can make it better: how many people open it each day, roughly how long it’s open on screen, which features get used, and which link or app brought you here (for example Instagram). If you join through a friend’s invite link, we note which friend’s anonymous ID invited you so they can be thanked. This is tied to the same random anonymous ID, with no name, email or network address, and we only look at it as totals.</Item>
        <Item title="Being honest about one thing">To stop abuse, we keep a scrambled version of your network address (it can’t be turned back into your address). If someone is suspended for harassment, that scrambled address is remembered for about 30 days so they can’t just return under a new name.</Item>
        <Item title="Surveys">If you answer the feedback survey, your answers are saved. Your contact details are only kept if you tick the box that allows it, and you can delete your survey from the Feedback section in Profile.</Item>
        <Item title="Notifications">They’re optional and off until you turn them on. Notifications never contain the text of your messages, and you get at most one reminder a day.</Item>
        <Item title="No ads, no selling">There are no ads, and we don’t sell or share your information. The app and its data are hosted on Cloudflare.</Item>
        <Item title="Staying safe">New members can’t send private messages for their first day. Anyone can report or block a member, and message requests let you decide who can write to you. Moderators review reports and remove people who break the rules. Nobody can see your private messages except you and the person you’re writing to, unless a message is reported.</Item>
        <Item title="Delete your data">There’s no delete button yet. Email us and we’ll remove your information. Please include your anonymous ID: {myId || 'ask us how to find it'}.</Item>
        <Card>
          <Text style={styles.sectionTitleFirst}>Contact</Text>
          <Text style={styles.body}>Questions, problems or something that doesn’t feel right? Write to {CONTACT_NAME}.</Text>
          <Text style={[styles.body, { color: Y, fontWeight: '800' }]}>{CONTACT_EMAIL}</Text>
          {isWeb && <View style={styles.rowWrap}><Button small onPress={mail}>✉️ Email us</Button></View>}
        </Card>
      </ScrollView>
    );
  };

  const renderProfile = () => {
    const wrap = children => <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">{children}</ScrollView>;
    const backBar = (title, to = 'main') => (
      <TouchableOpacity onPress={() => setProfView(to)} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
        <Text style={{ color: '#fff', fontSize: 22 }}>‹  </Text><Text style={{ color: '#fff', fontSize: 17, fontWeight: '900' }}>{title}</Text>
      </TouchableOpacity>
    );
    if (profView === 'edit') {
      return wrap(<>
        {backBar('Edit profile')}
        <Text style={styles.muted}>Saved on this device. Press Save to share it in Language exchange.</Text>
      <Card>
        <Avatar id={myStyle.avatar} ring={myStyle.ring} size={84} />
        <Text style={[styles.cardTitle, { textAlign: 'center' }]}>{deco(profileName, myStyle)}</Text>
        <Text style={styles.label}>Display name</Text>
        <TextInput style={styles.input} value={profileName} onChangeText={setProfileName} maxLength={30} placeholder="Your name" placeholderTextColor={MUTED} />
        <Text style={styles.label}>About you</Text>
        <TextInput
          style={[styles.input, { height: 90, textAlignVertical: 'top' }]}
          multiline value={bio} onChangeText={setBio} maxLength={200}
          placeholder="Tell the community about yourself" placeholderTextColor={MUTED}
        />
        <Text style={styles.label}>Dialect you speak or are learning</Text>
        <View style={styles.rowWrap}>
          {['None', ...modeNames].map(t => <Button key={t} small active={profileDialect === t} onPress={() => setProfileDialect(t)}>{t}</Button>)}
        </View>
        <Button active onPress={saveProfile}>Save profile</Button>
      </Card>
      </>);
    }
    if (profView === 'look') {
      const shown = { ...myStyle, ...(preview || {}) };
      const items = lookTab === 'Avatar' ? AVATARS : lookTab === 'Ring' ? RINGS : BADGES;
      const key = lookTab === 'Avatar' ? 'avatar' : lookTab === 'Ring' ? 'ring' : 'badge';
      const next = [...AVATARS, ...RINGS, ...BADGES.filter(b => b.level)].filter(x => x.level > level).sort((a, b) => a.level - b.level)[0];
      return wrap(<>
        {backBar('Customize your look')}
        <View style={{ alignItems: 'center' }}>
          <Avatar id={shown.avatar} ring={shown.ring} size={92} fallback="🌍" />
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: '900' }}>{deco(profileName, shown)}</Text>
          {preview ? (
            <>
              <Text style={[styles.tiny, { textAlign: 'center', marginTop: 4 }]}>Preview only · {preview.need} to unlock it</Text>
              <View style={{ marginTop: 8 }}><Button small onPress={() => setPreview(null)}>Stop previewing</Button></View>
            </>
          ) : <Text style={styles.tiny}>This is how others see you</Text>}
        </View>
        <View style={{ flexDirection: 'row', marginTop: 14 }}>
          {['Avatar', 'Ring', 'Badge'].map((t, i) => (
            <TouchableOpacity key={t} onPress={() => setLookTab(t)} style={{ flex: 1, marginRight: i < 2 ? 8 : 0, alignItems: 'center', borderRadius: 999, paddingVertical: 8, backgroundColor: lookTab === t ? Y : CARD, borderWidth: 1.5, borderColor: lookTab === t ? Y : '#4A431A' }}>
              <Text style={{ color: lookTab === t ? BG : '#fff', fontWeight: '800', fontSize: 13 }}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 12, marginHorizontal: -4 }}>
          {lookTab === 'Badge' && (
            <TouchableOpacity onPress={() => chooseStyle({ badge: '' })} style={{ width: '25%', padding: 4 }}>
              <View style={{ backgroundColor: CARD, borderWidth: 2.5, borderColor: !myStyle.badge ? Y : '#4A431A', borderRadius: 18, paddingVertical: 12, alignItems: 'center' }}>
                <Text style={{ fontSize: 22, color: MUTED }}>∅</Text><Text style={{ color: MUTED, fontSize: 9, marginTop: 2 }}>None</Text>
              </View>
            </TouchableOpacity>
          )}
          {items.map(it => {
            const ok = unlockedBy(it, styleState);
            const on = preview && preview[key] ? preview[key] === it.id : myStyle[key] === it.id;
            return (
              <TouchableOpacity key={it.id} onPress={() => (ok ? chooseStyle({ [key]: it.id }) : tryOn({ [key]: it.id, need: unlockHint(it) }))} style={{ width: '25%', padding: 4 }}>
                <View style={{ backgroundColor: CARD, borderWidth: 2.5, borderColor: on ? Y : '#4A431A', borderRadius: 18, paddingVertical: 12, alignItems: 'center', opacity: ok ? 1 : 0.6 }}>
                  {lookTab === 'Ring' ? <Text style={{ fontSize: 22, color: ok ? it.color : MUTED }}>●</Text> : <Text style={{ fontSize: 22 }}>{ok ? it.icon : '🔒'}</Text>}
                  <Text style={{ color: on ? Y : MUTED, fontSize: 9, marginTop: 2 }} numberOfLines={1}>{ok ? (on ? 'Selected' : it.name) : lockTag(it)}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
        {next ? <Text style={[styles.tiny, { textAlign: 'center', marginTop: 12 }]}>Next unlock: {next.icon} {next.name} at level {next.level} · {Math.max(0, xpForLevel(next.level) - habit.xp)} XP to go</Text> : <Text style={styles.tiny}>You’ve unlocked every level reward.</Text>}
        <Text style={[styles.tiny, { textAlign: 'center' }]}>Your choice saves automatically. Other members see it next to your name.</Text>
      </>);
    }
    if (profView === 'settings') {
      return wrap(<>
        {backBar('Settings')}
      <Text style={{ color: MUTED, fontSize: 11, fontWeight: '800', letterSpacing: 1.2, marginTop: 18, marginBottom: 8 }}>LEARNING</Text>
      <Card>
        <Text style={styles.sectionTitleFirst}>I’m learning</Text>
        <View style={styles.rowWrap}>
          <Button small active={mode === 'arabic'} onPress={() => { setMode('arabic'); setCourse(null); setProfileDialect('None'); }}>Arabic</Button>
          <Button small active={mode === 'english'} onPress={() => { setMode('english'); setCourse(null); setProfileDialect('None'); }}>English · الإنجليزية</Button>
        </View>
        <Text style={styles.tiny}>Switching only changes the courses you see. Community stays the same for everyone.</Text>
      </Card>
      {mode === 'english' && (
        <Card>
          <Text style={styles.sectionTitleFirst}>App language</Text>
          <View style={styles.rowWrap}>
            <Button small active={!uiEn} onPress={() => setUiEn(false)}>التطبيق بالعربية</Button>
            <Button small active={uiEn} onPress={() => setUiEn(true)}>App in English</Button>
          </View>
          <Text style={styles.tiny}>Choose English if you understand the lessons in English. Your courses stay the same.</Text>
        </Card>
      )}
      <Card>
        <Text style={styles.sectionTitleFirst}>Your progress</Text>
        <View style={styles.stats}>
          <View style={styles.stat}><Text style={styles.statNumber}>{streak}</Text><Text style={styles.tiny}>🔥 Streak</Text></View>
          <View style={styles.stat}><Text style={styles.statNumber}>{level}</Text><Text style={styles.tiny}>Level</Text></View>
          <View style={styles.stat}><Text style={styles.statNumber}>{done}</Text><Text style={styles.tiny}>of {totalLessons} lessons</Text></View>
        </View>
        <ProgressBar value={done / totalLessons} />
        {courseList.map(c => (
          <Text key={c.name} style={styles.body}>
            {c.flag} {c.name}: {c.lessons.filter((_, i) => completed[`${c.name}-${i}`]).length}/{LESSONS_PER_COURSE}
            {bestScores[c.name] !== undefined ? ` · best test ${bestScores[c.name]}%` : ''}
          </Text>
        ))}
        <Text style={styles.label}>Daily goal</Text>
        <View style={styles.rowWrap}>
          {GOALS.map(([label, xp]) => (
            <Button key={label} small active={habit.goal === xp} onPress={() => setGoal(xp)}>{label} · {xp} XP</Button>
          ))}
        </View>
        <Text style={styles.tiny}>Best streak: {habit.best} days · {habit.xp} XP total</Text>
        {!!hints.streakMedal && <Text style={[styles.tiny, { color: Y, fontWeight: '800' }]}>{`Streak medal: ${hints.streakMedal} days`}</Text>}
        <Text style={styles.label}>Achievements</Text>
        <View style={styles.rowWrap}>
          {STREAK_BADGES.map(n => (
            <View key={n} style={[styles.badge, habit.best >= n && styles.badgeOn]}>
              <Text style={[styles.badgeText, habit.best >= n && { color: BG }]}>{habit.best >= n ? '🏅' : '🔒'} {n}-day streak</Text>
            </View>
          ))}
          <View style={[styles.badge, survey.done && styles.badgeOn]}>
            <Text style={[styles.badgeText, survey.done && { color: BG }]}>{survey.done ? '⭐' : '🔒'} Founding tester</Text>
          </View>
        </View>
      </Card>


      {mode === 'arabic' && (
        <Card>
          <Text style={styles.sectionTitleFirst}>Reading Arabic</Text>
          <Text style={styles.muted}>Choose how phrases are shown in lessons and games.</Text>
          <View style={[styles.rowWrap, { marginTop: 8 }]}>
            <Button small active={readHelp} onPress={() => setReadHelp(true)}>Latin letters first</Button>
            <Button small active={!readHelp} onPress={() => setReadHelp(false)}>Arabic script first</Button>
            <Button small onPress={() => setLettersOpen(true)}>The Arabic letters</Button>
          </View>
        </Card>
      )}
      <Text style={{ color: MUTED, fontSize: 11, fontWeight: '800', letterSpacing: 1.2, marginTop: 18, marginBottom: 8 }}>SOUND</Text>
      <Card>
        <Text style={styles.sectionTitleFirst}>Can’t listen right now?</Text>
        <Text style={styles.muted}>Turn this on if you’re somewhere quiet or your sound isn’t working. Listening games become reading games and voices stop playing by themselves. You can turn it off any time.</Text>
        <View style={[styles.rowWrap, { marginTop: 8 }]}>
          <Button small active={noListen} onPress={() => setNoListen(true)}>Listening off</Button>
          <Button small active={!noListen} onPress={() => setNoListen(false)}>Listening on</Button>
        </View>
      </Card>
      <Card>
        <Text style={styles.sectionTitleFirst}>Voices</Text>
        <Text style={styles.muted}>Not hearing the Arabic voice? See what your device has installed.</Text>
        <Button small onPress={checkVoices}>🔊 Check voices</Button>
      </Card>
      <Card>
        <Text style={styles.sectionTitleFirst}>Where you’re from</Text>
        <Text style={styles.muted}>{hints.country ? `${countryFlag(hints.country)} ${countryName(hints.country) || hints.country}${hints.speaks ? ` · ${speaksLabel(hints.speaks)}` : ''}` : 'Not set. Members see your country next to your name.'}</Text>
        <View style={[styles.rowWrap, { marginTop: 8 }]}>
          <Button small active onPress={() => openAbout(true)}>{hints.country ? 'Change country' : 'Choose country'}</Button>
        </View>
      </Card>
      <Text style={{ color: MUTED, fontSize: 11, fontWeight: '800', letterSpacing: 1.2, marginTop: 18, marginBottom: 8 }}>REMINDERS</Text>
      {isWeb && (
        <Card>
          <Text style={styles.sectionTitleFirst}>App and notifications</Text>
          {!installed ? (
            <>
              <Text style={styles.muted}>Add Beyt Al-Lahjat to your home screen so it opens like an app.</Text>
              <View style={styles.rowWrap}><Button small active onPress={doInstall}>{installEvt ? 'Install' : 'How to install'}</Button></View>
            </>
          ) : <Text style={styles.muted}>Installed on this device.</Text>}
          <Text style={[styles.label, { marginTop: 14 }]}>Notifications</Text>
          {notif.on ? (
            <>
              <Text style={styles.muted}>On. At most one reminder a day.</Text>
              <View style={styles.rowWrap}>
                <Button small active={notif.remind} onPress={() => setNotif(n => ({ ...n, remind: !n.remind }))}>{notif.remind ? '✓ Daily reminder' : 'Daily reminder'}</Button>
                <Button small active={notif.dm} onPress={() => setNotif(n => ({ ...n, dm: !n.dm }))}>{notif.dm ? '✓ Messages and challenges' : 'Messages and challenges'}</Button>
              </View>
              {notif.remind && (
                <>
                  <Text style={styles.label}>Remind me around</Text>
                  <View style={styles.rowWrap}>
                    {[[8, '8 am'], [12, '12 pm'], [17, '5 pm'], [19, '7 pm'], [21, '9 pm']].map(([h, l]) => (
                      <Button key={h} small active={notif.hour === h} onPress={() => setNotif(n => ({ ...n, hour: h }))}>{l}</Button>
                    ))}
                  </View>
                </>
              )}
              <View style={[styles.rowWrap, { marginTop: 8 }]}>
                <Button small onPress={sendTestNotification}>Send a test</Button>
                <Button small onPress={disableNotifications}>Turn off</Button>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.muted}>{pushSupported() ? 'Get a daily reminder to keep your streak, and a heads-up when someone messages you.' : isIOSWeb() ? 'On iPhone, notifications work once the app is on your home screen.' : 'This browser can’t show notifications.'}</Text>
              <View style={styles.rowWrap}><Button small active={pushSupported()} disabled={notifBusy} onPress={enableNotifications}>{notifBusy ? 'Turning on…' : 'Turn on notifications'}</Button></View>
            </>
          )}
          <View style={[styles.rowWrap, { marginTop: 12 }]}><Button small onPress={() => setTab('Invite')}>Share the app, earn XP</Button></View>
        </Card>
      )}
      <Text style={{ color: MUTED, fontSize: 11, fontWeight: '800', letterSpacing: 1.2, marginTop: 18, marginBottom: 8 }}>YOUR DATA</Text>
      <BackupCard onBacked={() => setHints(h => ({ ...h, backup: true }))} />
      {!!lb && (
        <Card>
          <Text style={styles.sectionTitleFirst}>Weekly leaderboard</Text>
          <Text style={styles.muted}>{lb.hidden ? 'You are hidden from the weekly speed-round leaderboard.' : 'Your name and best score can appear on the weekly speed-round leaderboard.'}</Text>
          <Button small onPress={async () => { try { await api('/api/speed/hide', { method: 'POST', body: { hidden: !lb.hidden } }); loadLb(); } catch (e) { showDialog('Could not change this', e.message); } }}>{lb.hidden ? 'Show me on the leaderboard' : 'Hide me from the leaderboard'}</Button>
        </Card>
      )}
      <Card>
        <Text style={styles.sectionTitleFirst}>Privacy and safety</Text>
        <Text style={styles.muted}>What we keep, what we don’t, and how to reach us.</Text>
        <View style={styles.rowWrap}><Button small onPress={() => setTab('Privacy')}>Read more</Button></View>
      </Card>
      <Card>
        <Text style={styles.sectionTitleFirst}>Blocked people</Text>
        {safety.blocked.length === 0 && <Text style={styles.muted}>You haven’t blocked anyone. You can block someone from their profile, a chat or a post.</Text>}
        {safety.blocked.map(id => (
          <View key={id} style={[styles.row, { marginTop: 8 }]}>
            <Text style={styles.body}>{blockNames[id] || 'Member'}</Text>
            <Button small onPress={() => unblockPerson(id)}>Unblock</Button>
          </View>
        ))}
      </Card>
      <Text style={{ color: MUTED, fontSize: 11, fontWeight: '800', letterSpacing: 1.2, marginTop: 18, marginBottom: 8 }}>HELP</Text>
      <Card>
        <Text style={styles.sectionTitleFirst}>Feedback</Text>
        {survey.done ? (
          <>
            <Text style={styles.body}>Founding tester — thank you for helping shape the app.</Text>
            {!survey.removed && <TouchableOpacity onPress={deleteSurveyData}><Text style={styles.reportText}>Remove my answers and contact details</Text></TouchableOpacity>}
          </>
        ) : (
          <>
            <Text style={styles.body}>A one-minute survey. You’ll earn {SURVEY_REWARD_XP} XP, a streak freeze and a Founding tester badge, however you answer.</Text>
            <Button small active onPress={openSurvey}>Take the survey</Button>
          </>
        )}
      </Card>
      <TouchableOpacity onPress={() => setShowAdminCard(v => !v)} style={{ alignItems: 'center', padding: 10 }}>
        <Text style={styles.linkSmall}>{isAdmin ? 'Moderator tools are on' : 'Moderator sign-in'}</Text>
      </TouchableOpacity>
      {(showAdminCard || isAdmin) && (
        <Card>
          <Text style={styles.sectionTitleFirst}>Moderator access</Text>
          {isAdmin ? (
            <>
              <Text style={styles.body}>Moderator tools are on. You will see a Remove button on posts, comments and chat messages, and a Moderation tab in Community.</Text>
              <Button small onPress={lockModeration}>Turn off</Button>
            </>
          ) : (
            <>
              <Text style={styles.muted}>Moderators can enter the admin key to remove posts, comments and messages.</Text>
              <TextInput
                style={[styles.input, { marginTop: 10 }]} value={adminKey} onChangeText={setAdminKey}
                secureTextEntry autoCapitalize="none" autoCorrect={false}
                placeholder="Admin key" placeholderTextColor={MUTED}
              />
              <Button small active onPress={unlockModeration}>Unlock moderator tools</Button>
            </>
          )}
        </Card>
      )}
      <Text style={[styles.tiny, { textAlign: 'center' }]}>Beyt Al-Lahjat · Learn. Connect. Share.</Text>

      </>);
    }
    // main
    const nextU = [...AVATARS, ...RINGS, ...BADGES.filter(b => b.level)].filter(x => x.level > level).sort((a, b) => a.level - b.level)[0];
    const lvStart = xpForLevel(level); const lvEnd = xpForLevel(level + 1);
    const inLv = Math.max(0, habit.xp - lvStart); const spanLv = Math.max(1, lvEnd - lvStart);
    const flag = (ALL_COURSES.find(c => c.name === profileDialect) || {}).flag;
    return wrap(<>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
        <TouchableOpacity onPress={() => setProfView('settings')} style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: CARD, borderWidth: 1.5, borderColor: '#4A431A', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 16, color: '#fff' }}>⚙</Text>
        </TouchableOpacity>
      </View>
      <View style={{ alignItems: 'center' }}>
        <Avatar id={myStyle.avatar} ring={myStyle.ring} size={88} />
        <Text style={{ color: '#fff', fontSize: 21, fontWeight: '900' }}>{deco(profileName || 'Your name', myStyle)}</Text>
        <Text style={styles.muted}>{profileDialect !== 'None' ? `${flag || '🌍'} ${mode === 'english' ? 'Speaks' : 'Learning'} ${profileDialect}` : 'Choose a dialect in Edit profile'}</Text>
        {!!bio && <Text style={[styles.body, { textAlign: 'center', marginTop: 6, paddingHorizontal: 20 }]}>{bio}</Text>}
      </View>
      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ color: '#fff', fontSize: 13, fontWeight: '800' }}>Level {level}</Text>
          <Text style={styles.tiny}>{inLv} / {spanLv} XP to level {level + 1}</Text>
        </View>
        <View style={{ height: 9, borderRadius: 5, backgroundColor: BG, borderWidth: 1, borderColor: '#4A431A', marginTop: 8, overflow: 'hidden' }}>
          <View style={{ width: `${Math.min(100, Math.round((inLv / spanLv) * 100))}%`, height: '100%', backgroundColor: Y }} />
        </View>
        {!!nextU && <Text style={{ color: Y, fontSize: 11, marginTop: 7 }}>Level {nextU.level} unlocks {nextU.icon} {nextU.name}</Text>}
      </Card>
      <View style={{ flexDirection: 'row' }}>
        {[['🔥', streak, 'DAY STREAK'], ['⭐', habit.xp, 'TOTAL XP'], ['📘', done, 'LESSONS']].map(([ic, v, l], i) => (
          <View key={l} style={{ flex: 1, marginRight: i < 2 ? 8 : 0, backgroundColor: CARD, borderWidth: 2, borderColor: '#4A431A', borderRadius: 16, paddingVertical: 10, alignItems: 'center' }}>
            <Text style={{ fontSize: 15 }}>{ic}</Text><Text style={{ color: '#fff', fontSize: 18, fontWeight: '900' }}>{v}</Text><Text style={{ color: MUTED, fontSize: 9, letterSpacing: 0.6 }}>{l}</Text>
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', marginTop: 14 }}>
        <View style={{ flex: 1, marginRight: 8 }}><Button onPress={() => setProfView('edit')}>Edit profile</Button></View>
        <View style={{ flex: 1 }}><Button active onPress={() => setProfView('look')}>Customize look</Button></View>
      </View>
      <Text style={{ color: MUTED, fontSize: 11, fontWeight: '800', letterSpacing: 1.2, marginTop: 18, marginBottom: 8 }}>BADGES</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {BADGES.map(b => {
          const ok = unlockedBy(b, styleState);
          return (
            <View key={b.id} style={{ width: 66, alignItems: 'center', opacity: ok ? 1 : 0.45 }}>
              <View style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: CARD, borderWidth: 2, borderColor: ok ? Y : '#4A431A', alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontSize: 24 }}>{ok ? b.icon : '🔒'}</Text></View>
              <Text style={{ color: MUTED, fontSize: 9, marginTop: 4, textAlign: 'center' }} numberOfLines={2}>{b.name}</Text>
            </View>
          );
        })}
      </ScrollView>
    </>);
  };

  const renderProfileView = () => {
    if (!viewing) return renderCommunity();
    if (viewing.id && viewing.id === myId) return renderProfile();
    const member = members.find(m => viewing.id && m.user_id === viewing.id);
    const flag = (ALL_COURSES.find(c => member && c.name === member.dialect) || {}).flag || '🌍';
    const about = (member && member.bio) || 'Community member sharing language and culture.';
    const dialectLabel = (member && member.dialect) || 'Beyt Al-Lahjat member';
    const theirPosts = feedPosts.filter(p => (viewing.id ? p.authorId === viewing.id : p.user === viewing.name));
    return (
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={() => setTab(profileBack)}>
          <Text style={styles.back}>‹ Back</Text>
        </TouchableOpacity>
        <Header title="Member profile" sub="Open community profile" />
        <Card>
          {(() => { const st = member && member.avatar ? member : theirPosts.find(x => x.avatar) || {}; return st.avatar
            ? <><Avatar id={st.avatar} ring={st.ring} size={84} /><Text style={styles.sectionTitleFirst}>{deco(viewing.name, { badge: st.badge })}</Text></>
            : <><Text style={styles.profileIcon}>{flag}</Text><Text style={styles.sectionTitleFirst}>{viewing.name}</Text></>; })()}
          <Text style={styles.muted}>{dialectLabel}</Text>
          <Text style={styles.body}>{about}</Text>
          <Text style={styles.tiny}>Profiles are open to community members.</Text>
          {viewing.id ? (
            <>
              <Button active onPress={() => openDm({ id: viewing.id, name: viewing.name })}>✉ Send a private message</Button>
              <Button onPress={() => openChallenges({ id: viewing.id, name: viewing.name })}>Challenge to a quiz battle</Button>
              <View style={styles.rowWrap}>
                <Button small onPress={() => reportUser({ id: viewing.id, name: viewing.name })}>⚑ Report this user</Button>
                {safety.blocked.includes(viewing.id)
                  ? <Button small onPress={() => unblockPerson(viewing.id)}>Unblock</Button>
                  : <Button small onPress={() => blockPerson({ id: viewing.id, name: viewing.name })}>Block</Button>}
              </View>
            </>
          ) : null}
        </Card>
        <Text style={styles.sectionTitle}>Posts by {viewing.name}</Text>
        {theirPosts.length === 0 && <Text style={styles.muted}>No recent posts.</Text>}
        {theirPosts.map(p => (
          <Card key={p.id}>
            <Text style={styles.tiny}>{p.dialect} · {p.tag}</Text>
            <Text style={styles.body}>{p.text}</Text>
            <Text style={styles.tiny}>♥ {p.likes} likes · {p.comments.length} comments</Text>
          </Card>
        ))}
      </ScrollView>
    );
  };

  const renderModeration = () => (
    <>
      <Text style={styles.sectionTitleFirst}>Moderation centre</Text>
      <Text style={styles.muted}>Reports from the community are reviewed here. Only moderators with the admin key can open this.</Text>
      {adminReports === null ? (
        <Card style={{ marginTop: 12 }}>
          <Text style={styles.label}>Admin key</Text>
          <TextInput
            style={styles.input} value={adminKey} onChangeText={setAdminKey}
            secureTextEntry autoCapitalize="none" autoCorrect={false}
            placeholder="Enter admin key" placeholderTextColor={MUTED}
          />
          <Button active onPress={unlockModeration}>Open moderation</Button>
        </Card>
      ) : (
        <>
          <Text style={styles.sectionTitle}>Post reports · {adminReports.length}</Text>
          {adminReports.length === 0 && <Card><Text style={styles.body}>There are no reported posts at the moment.</Text></Card>}
          {adminReports.map(r => (
            <Card key={r.id}>
              <Text style={styles.postMeta}>Reported post · {r.user_name}{r.auto_hidden ? ' · AUTO-HIDDEN (3+ reports)' : ''}</Text>
              <Text style={styles.body}>{r.text}</Text>
              <Text style={styles.tiny}>Reason: {r.reason}</Text>
              <Text style={styles.tiny}>Status: {r.status}</Text>
              {r.status === 'Under review' && (
                <View style={styles.rowWrap}>
                  <Button small active onPress={() => resolveReport(r.id, 'hide')}>Remove post</Button>
                  <Button small onPress={() => resolveReport(r.id, 'dismiss')}>{r.auto_hidden ? 'Restore post' : 'Dismiss'}</Button>
                  {!!r.user_id && <Button small onPress={() => askDuration(r.user_name, d => resolveReport(r.id, 'suspend', d))}>Suspend author</Button>}
                </View>
              )}
            </Card>
          ))}
          <Text style={styles.sectionTitle}>User reports · {adminUserReports.length}</Text>
          {adminUserReports.length === 0 && <Card><Text style={styles.body}>There are no reported users at the moment.</Text></Card>}
          {adminUserReports.map(r => (
            <Card key={r.id}>
              <Text style={styles.postMeta}>Reported user · {r.reported_name}</Text>
              <Text style={styles.tiny}>Reason: {r.reason}</Text>
              <View style={styles.rowWrap}>
                <Button small active onPress={() => askDuration(r.reported_name, d => resolveUserReport(r.id, 'suspend', d))}>Suspend user</Button>
                <Button small onPress={() => resolveUserReport(r.id, 'dismiss')}>Dismiss</Button>
              </View>
            </Card>
          ))}
          <Text style={styles.sectionTitle}>Survey results</Text>
          {!adminSurvey ? <Card><Text style={styles.body}>Loading…</Text></Card> : (
            <Card>
              <Text style={styles.cardTitle}>{adminSurvey.count} responses · {adminSurvey.avg_rating}/5 · NPS {adminSurvey.nps}</Text>
              <Text style={styles.tiny}>Who: {Object.entries(adminSurvey.roles || {}).map(([k, v]) => `${k} ${v}`).join(' · ') || '—'}</Text>
              <Text style={styles.tiny}>Liked most: {Object.entries(adminSurvey.likes || {}).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(' · ') || '—'}</Text>
              {(adminSurvey.comments || []).length > 0 && <Text style={styles.label}>What people want</Text>}
              {(adminSurvey.comments || []).slice(0, 15).map((c, i) => <Text key={i} style={styles.body}>“{c.text}” <Text style={styles.tiny}>({c.rating}/5, {c.role})</Text></Text>)}
              <Text style={styles.label}>Founding testers who opted in · {(adminSurvey.testers || []).length}</Text>
              {(adminSurvey.testers || []).map((t, i) => <Text key={i} style={styles.body}>{t.name} · {t.contact}{t.dialect ? ` · ${t.dialect}` : ''}</Text>)}
              <Button small onPress={loadSurveyResults}>Refresh</Button>
            </Card>
          )}
          <Text style={styles.sectionTitle}>Suspended · {adminSuspended.length}</Text>
          {adminSuspended.length === 0 && <Card><Text style={styles.body}>Nobody is suspended right now.</Text></Card>}
          {adminSuspended.map(u => (
            <Card key={u.user_id}>
              <Text style={styles.postMeta}>{u.name || 'Member'}</Text>
              <Text style={styles.tiny}>{u.until === 0 ? 'Permanent' : `Until ${new Date(u.until * 1000).toLocaleString()}`}</Text>
              <Button small onPress={() => unsuspendUser(u.user_id)}>Unsuspend</Button>
            </Card>
          ))}
          <Text style={styles.tiny}>Handled reports disappear from this list. Suspending removes the person’s posts, comments and messages and stops them posting. Posts reported by 3 established members are hidden automatically until you review them.</Text>
          <Button small onPress={lockModeration}>Lock</Button>
        </>
      )}
    </>
  );

  const renderStats = () => (
    <ScrollView contentContainerStyle={styles.content}>
      <Header title="Usage" sub="Private to moderators. Totals only, no names." />
      {adminReports === null ? (
        <Card>
          <Text style={styles.body}>Sign in as a moderator (Profile → Moderator sign-in) to see usage.</Text>
          <Button small active onPress={() => setTab('Profile')}>Go to Profile</Button>
        </Card>
      ) : (
        <>
          {!adminStats ? <Card><Text style={styles.body}>Loading…</Text></Card> : (() => {
            const st = adminStats;
            const pct = (a, b) => (b ? `${Math.round(100 * a / b)}%` : '–');
            const CH = { direct: 'Direct link or typed', instagram: 'Instagram', tiktok: 'TikTok', facebook: 'Facebook', whatsapp: 'WhatsApp', x: 'X / Twitter', google: 'Google', youtube: 'YouTube', reddit: 'Reddit', snapchat: 'Snapchat', telegram: 'Telegram', linkedin: 'LinkedIn', search: 'Other search', existing: 'Already using it before counting began' };
            const chName = k => CH[k] || (String(k).startsWith('web:') ? String(k).slice(4) : k);
            const FT = { voice_fail: 'Voice didn’t work', no_listen: 'Turned listening off', named: 'Chose a name', lesson_start: 'Started lessons', lesson_done: 'Finished lessons', words: 'Word practice', battle_sent: 'Battles sent', battle_played: 'Battles played', group_started: 'Group battles started', group_played: 'Group battles played', post: 'Community posts', chat: 'Chat messages', dm_sent: 'Private messages', install: 'Added to home screen', notif_on: 'Turned on notifications', survey: 'Answered the survey', share: 'Shared the app' };
            const maxA = Math.max(1, ...st.series.map(d => d.active));
            const STEP_NAME = { teach: 'Learning card', listen: 'Listening question', build: 'Building a sentence', words: 'Expressions card', match: 'Matching game', check: 'Final question', done: 'Finished' };
            const Row = ({ r }) => (
              <View style={{ marginTop: 8 }}>
                <Text style={styles.body}>{chName(r.k)} · {r.people} {r.people === 1 ? 'person' : 'people'}</Text>
                <Text style={styles.tiny}>Started a lesson {r.started} ({pct(r.started, r.people)}) · finished one {r.finished} ({pct(r.finished, r.people)}) · installed {r.installed} · came back {r.returned} ({pct(r.returned, r.people)})</Text>
              </View>
            );
            // ── plain-words summary, worked out from the numbers ──
            const ser = st.series || [];
            const todayD = ser[ser.length - 1] || { active: 0, fresh: 0 };
            const yestD = ser[ser.length - 2] || { active: 0, fresh: 0 };
            const fn = st.funnel || [];
            const STEPS = ['opening the app', 'choosing a name', 'starting a lesson', 'finishing a lesson'];
            let leakIdx = -1, leakRatio = 1;
            if (fn.length >= 4 && fn[0].n >= 10) {
              for (let i = 1; i <= 3; i++) { const prev = fn[i - 1].n; if (prev > 0) { const r = fn[i].n / prev; if (r < leakRatio) { leakRatio = r; leakIdx = i; } } }
            }
            const retD = (st.retention || [])[0] || { back: 0, people: 0 };
            const roughGuide = (st.retention || []).some(r => r.people < 20);
            const peak = ser.reduce((b, d) => (d.active > b.active ? d : b), { active: 0, day: '' });
            const barH = 104;
            const feat = st.features || [];
            const featMax = Math.max(1, ...feat.map(f => f.people));
            const chRows = [...(st.channels || []).map(r => ({ ...r, name: chName(r.k) })), ...(st.labels || []).map(r => ({ ...r, name: `Tagged link: ${r.k}` }))];
            const chMax = Math.max(1, ...chRows.map(r => r.people));
            const vers = [...(st.versions || [])].reverse().slice(-4);
            const lessonCols = ((st.lessons && st.lessons.by_lesson) || []).slice(0, 8);
            return (
              <>
                {st.nextday ? (() => {
                  const N = st.nextday;
                  const pct = x => (x && x.people ? Math.round((x.back / x.people) * 100) : null);
                  const show = x => (x.people ? `${pct(x)}%` : '–');
                  const cur = pct(N.this_week), prev = pct(N.last_week);
                  const diff = cur !== null && prev !== null ? cur - prev : null;
                  const small = N.this_week.people < 30;
                  return (
                    <Card style={{ borderColor: Y, marginBottom: 12 }}>
                      <Text style={{ color: Y, fontSize: 10, fontWeight: '800', letterSpacing: 1.2 }}>CAME BACK NEXT DAY</Text>
                      <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 6 }}>
                        <Text style={{ color: '#fff', fontSize: 56, fontWeight: '900' }}>{show(N.this_week)}</Text>
                        <Text style={{ color: MUTED, fontSize: 14, marginLeft: 10 }}>{N.this_week.people ? `${N.this_week.back} of ${N.this_week.people} new people, last 7 days` : 'no new people yet this week'}</Text>
                      </View>
                      <View style={{ flexDirection: 'row', marginTop: 8 }}>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.tiny}>Week before</Text>
                          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 18 }}>{show(N.last_week)}</Text>
                          <Text style={styles.tiny}>{N.last_week.people ? `${N.last_week.back} of ${N.last_week.people}` : ''}</Text>
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.tiny}>All time</Text>
                          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 18 }}>{show(N.all)}</Text>
                          <Text style={styles.tiny}>{N.all.people ? `${N.all.back} of ${N.all.people}` : ''}</Text>
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.tiny}>Finished a lesson</Text>
                          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 18 }}>{show(N.finished.all)}</Text>
                          <Text style={styles.tiny}>{N.finished.all.people ? `${N.finished.all.back} of ${N.finished.all.people}` : ''}</Text>
                        </View>
                      </View>
                      {diff !== null && <Text style={{ color: diff >= 0 ? Y : '#FF8FB1', fontWeight: '800', fontSize: 13, marginTop: 8 }}>{diff === 0 ? 'Same as the week before' : `${diff > 0 ? '+' : ''}${diff} points vs the week before`}</Text>}
                      <Text style={[styles.tiny, { marginTop: 4 }]}>{small ? 'Fewer than 30 new people this week, so treat this as a rough guide. ' : ''}Counts people who opened the app on the day after their first visit. Today’s new people aren’t counted yet.</Text>
                      <View style={{ marginTop: 10, borderTopWidth: 1, borderTopColor: '#4A431A', paddingTop: 10 }}>
                        <Text style={{ color: Y, fontSize: 10, fontWeight: '800', letterSpacing: 1.2 }}>WHO CAME BACK</Text>
                        <Text style={styles.tiny}>New people from the last 14 days who opened the app the day after their first visit.</Text>
                        {(N.people || []).length === 0
                          ? <Text style={[styles.tiny, { marginTop: 6 }]}>Nobody yet.</Text>
                          : (N.people || []).map((p, i) => {
                            const did = [p.lessons && `${p.lessons} ${p.lessons === 1 ? 'lesson' : 'lessons'} finished`, p.words && `${p.words} words saved`, p.battles && `${p.battles} ${p.battles === 1 ? 'battle' : 'battles'}`, p.posts && `${p.posts} ${p.posts === 1 ? 'post' : 'posts'}`, p.chats && `${p.chats} ${p.chats === 1 ? 'message' : 'messages'}`].filter(Boolean);
                            return (
                              <View key={i} style={{ marginTop: 10 }}>
                                <Text style={{ color: '#fff', fontWeight: '800', fontSize: 14 }}>{p.name || 'No username yet'}</Text>
                                <Text style={styles.tiny}>{`Joined ${String(p.first_day || '').slice(5)} · used the app on ${p.days} ${p.days === 1 ? 'day' : 'days'}${p.course ? ` · learning ${p.course}` : ''}`}</Text>
                                <Text style={styles.tiny}>{did.length ? `So far: ${did.join(' · ')}` : 'Has not finished a lesson or joined in yet'}</Text>
                              </View>
                            );
                          })}
                      </View>
                    </Card>
                  );
                })() : null}
                {st.notifs ? (() => {
                  const NT = st.notifs;
                  const NAMES = { keep: 'Keep your streak', warn: 'Streak ends tonight', warnfreeze: 'Streak on a freeze tonight', freeze: 'A freeze saved your streak', lost: 'Your streak ended', phrase: 'Phrase of the day', xp: 'Close to the next level' };
                  const rows = NT.kinds || [];
                  const askedPct = NT.asked ? Math.round((NT.said_yes / NT.asked) * 100) : null;
                  return (
                    <Card style={{ borderColor: Y, marginBottom: 12 }}>
                      <Text style={{ color: Y, fontSize: 10, fontWeight: '800', letterSpacing: 1.2 }}>NOTIFICATIONS, LAST 7 DAYS</Text>
                      <Text style={[styles.tiny, { marginTop: 6 }]}>{`${NT.subscribed} ${NT.subscribed === 1 ? 'person has' : 'people have'} notifications on. ${NT.asked ? `Asked ${NT.asked}, ${NT.said_yes} said yes${askedPct !== null ? ` (${askedPct}%)` : ''}.` : 'Nobody has been asked yet.'}`}</Text>
                      {rows.length === 0 ? <Text style={[styles.muted, { marginTop: 8 }]}>No notifications sent yet this week.</Text> : rows.map(r => (
                        <View key={r.kind} style={{ marginTop: 10 }}>
                          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 14 }}>{NAMES[r.kind] || r.kind}</Text>
                          <Text style={styles.tiny}>{`${r.sent} sent · ${r.tapped} opened the app from it (${r.sent ? Math.round((r.tapped / r.sent) * 100) : 0}%) · ${r.active} used the app that day`}</Text>
                        </View>
                      ))}
                      <Text style={[styles.tiny, { marginTop: 10 }]}>Notifications only go to people who have not learned yet that day. “Opened from it” counts taps on the notification. “Used the app that day” also includes people who would have opened it anyway.</Text>
                    </Card>
                  );
                })() : null}
                {st.online ? (() => {
                  const O = st.online;
                  const when = s => (s < 45 ? 'now' : `${Math.max(1, Math.round(s / 60))} min ago`);
                  const chips = [`iPhone ${O.ios}`, `Android ${O.android}`, `Web ${O.web}`];
                  return (
                    <Card style={{ borderColor: Y, marginBottom: 12 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#785C0A', alignItems: 'center', justifyContent: 'center', marginRight: 8 }}>
                            <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: Y }} />
                          </View>
                          <Text style={{ color: Y, fontSize: 10, fontWeight: '800', letterSpacing: 1.2 }}>ONLINE NOW</Text>
                        </View>
                        <Text style={{ color: MUTED, fontSize: 11 }}>updates every 30 s</Text>
                      </View>
                      <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 6 }}>
                        <Text style={{ color: '#fff', fontSize: 56, fontWeight: '900' }}>{O.count}</Text>
                        <Text style={{ color: MUTED, fontSize: 16, marginLeft: 10 }}>{O.count === 1 ? 'person' : 'people'}</Text>
                      </View>
                      <Text style={[styles.tiny, { marginTop: 2 }]}>seen in the last {Math.round((O.window || 180) / 60)} minutes</Text>
                      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 }}>
                        {chips.map(c => (
                          <View key={c} style={{ borderWidth: 2, borderColor: '#5A5320', backgroundColor: '#3A3010', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 5, marginRight: 8, marginBottom: 6 }}>
                            <Text style={{ color: '#FFF6DA', fontWeight: '800', fontSize: 13 }}>{c}</Text>
                          </View>
                        ))}
                        <View style={{ backgroundColor: Y, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 5, marginBottom: 6 }}>
                          <Text style={{ color: BG, fontWeight: '800', fontSize: 13 }}>{O.new_today} new today</Text>
                        </View>
                      </View>
                      {(O.people || []).map((pp, i) => (
                        <View key={i} style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
                          <Text style={{ color: pp.name ? '#fff' : MUTED, fontWeight: '800', fontSize: 13, width: 78 }} numberOfLines={1}>{pp.name || 'Guest'}</Text>
                          <Text style={{ color: MUTED, fontSize: 12.5, flex: 1 }} numberOfLines={1}>{pp.course || ''}</Text>
                          <Text style={{ color: pp.ago < 45 ? Y : MUTED, fontWeight: '800', fontSize: 12.5 }}>{when(pp.ago)}</Text>
                        </View>
                      ))}
                      {O.count > (O.people || []).length && <Text style={[styles.tiny, { marginTop: 6 }]}>and {O.count - O.people.length} more</Text>}
                      {O.count === 0 && <Text style={[styles.tiny, { marginTop: 6 }]}>Nobody is using the app right now.</Text>}
                    </Card>
                  );
                })() : null}
                {st.loyal ? (() => {
                  const L = st.loyal;
                  const tr = L.trend || [];
                  const trMax = Math.max(1, L.goal / 4, ...tr.map(t => t.n));
                  const tiers = [
                    { k: `Loyal (${L.need_days}+ of the last ${L.window} days)`, n: L.now, c: Y },
                    { k: 'Regular (3 to 4 days)', n: L.regular, c: ST_DIM },
                    { k: 'Occasional (1 to 2 days)', n: L.occasional, c: '#4A431A' }
                  ];
                  const tierMax = Math.max(1, ...tiers.map(t => t.n));
                  const personRow = (p, i) => {
                    const did = [p.lessons && `${p.lessons} ${p.lessons === 1 ? 'lesson' : 'lessons'} finished`, p.words && `${p.words} words saved`, p.battles && `${p.battles} ${p.battles === 1 ? 'battle' : 'battles'}`, p.posts && `${p.posts} ${p.posts === 1 ? 'post' : 'posts'}`, p.chats && `${p.chats} ${p.chats === 1 ? 'message' : 'messages'}`].filter(Boolean);
                    return (
                      <View key={i} style={{ marginTop: 10 }}>
                        <Text style={{ color: '#fff', fontWeight: '800', fontSize: 14 }}>{p.name || 'No username yet'}</Text>
                        <Text style={styles.tiny}>{`${p.days} of the last 7 days · ${p.mins} min in the app${p.course ? ` · learning ${p.course}` : ''}`}</Text>
                        <Text style={styles.tiny}>{did.length ? `So far: ${did.join(' · ')}` : 'Has not finished a lesson or joined in yet'}</Text>
                      </View>
                    );
                  };
                  return (
                    <Card style={{ borderColor: Y, marginBottom: 12 }}>
                      <Text style={{ color: Y, fontSize: 10, fontWeight: '800', letterSpacing: 1.2 }}>LOYAL USERS</Text>
                      <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 4 }}>
                        <Text style={{ color: Y, fontSize: 40, fontWeight: '900' }}>{L.now}</Text>
                        <Text style={{ color: MUTED, fontSize: 14, marginLeft: 8 }}>of {L.goal} goal</Text>
                      </View>
                      <View style={{ height: 8, backgroundColor: '#4A431A', borderRadius: 4, marginTop: 6, overflow: 'hidden' }}>
                        <View style={{ height: 8, width: `${Math.min(100, Math.round(L.now / L.goal * 100))}%`, backgroundColor: Y, borderRadius: 4 }} />
                      </View>
                      <Text style={[styles.tiny, { marginTop: 6 }]}>People who really used the app (at least {L.min_secs} seconds on screen) on {L.need_days} or more of the last {L.window} days.</Text>
                      <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: 64, marginTop: 12 }}>
                        {tr.map((t, i) => (
                          <View key={t.end} style={{ flex: 1, marginHorizontal: 4, justifyContent: 'flex-end', height: 64 }}>
                            <Text style={{ color: i === tr.length - 1 ? Y : MUTED, fontSize: 10, fontWeight: '800', textAlign: 'center' }}>{t.n}</Text>
                            <View style={{ height: Math.max(3, t.n / trMax * 44), backgroundColor: i === tr.length - 1 ? Y : '#4A431A', borderRadius: 4, marginTop: 2 }} />
                          </View>
                        ))}
                      </View>
                      <View style={{ flexDirection: 'row' }}>
                        {tr.map((t, i) => <Text key={t.end} style={{ flex: 1, textAlign: 'center', color: MUTED, fontSize: 9, marginHorizontal: 4 }}>{i === tr.length - 1 ? 'Now' : `${tr.length - 1 - i} wk${tr.length - 1 - i === 1 ? '' : 's'} ago`}</Text>)}
                      </View>
                      <View style={{ marginTop: 12 }}>
                        {tiers.map(t => (
                          <View key={t.k} style={{ marginBottom: 8 }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                              <Text style={styles.body}>{t.k}</Text>
                              <Text style={[styles.body, { fontWeight: '900' }]}>{t.n}</Text>
                            </View>
                            <View style={{ height: 6, backgroundColor: '#1C1A0E', borderRadius: 3, marginTop: 3 }}>
                              <View style={{ height: 6, width: `${Math.round(t.n / tierMax * 100)}%`, backgroundColor: t.c, borderRadius: 3 }} />
                            </View>
                          </View>
                        ))}
                      </View>
                      <View style={{ marginTop: 6, borderTopWidth: 1, borderTopColor: '#4A431A', paddingTop: 10 }}>
                        <Text style={{ color: Y, fontSize: 10, fontWeight: '800', letterSpacing: 1.2 }}>WHO THEY ARE</Text>
                        {(L.people || []).length === 0
                          ? <Text style={[styles.tiny, { marginTop: 6 }]}>Nobody is loyal yet. People appear here once they have used the app on {L.need_days} or more of the last {L.window} days.</Text>
                          : (L.people || []).map(personRow)}
                        <Text style={{ color: Y, fontSize: 10, fontWeight: '800', letterSpacing: 1.2, marginTop: 18 }}>REGULARS</Text>
                        {(L.regulars || []).length === 0
                          ? <Text style={[styles.tiny, { marginTop: 6 }]}>Nobody is a regular yet. People appear here once they have used the app on 3 or 4 of the last {L.window} days.</Text>
                          : (L.regulars || []).map(personRow)}
                        <Text style={[styles.tiny, { marginTop: 10 }]}>Only you can see this. Usernames come from battles, posts and chat, so someone who has not joined those shows as “No username yet”.</Text>
                      </View>
                    </Card>
                  );
                })() : (
                  <Card style={{ borderColor: Y, marginBottom: 12 }}>
                    <Text style={{ color: Y, fontSize: 10, fontWeight: '800', letterSpacing: 1.2 }}>LOYAL USERS</Text>
                    <Text style={styles.body}>Waiting for the updated server. Paste the new server file into Cloudflare and this fills in.</Text>
                  </Card>
                )}
                <Card style={{ borderColor: Y }}>
                  <Text style={{ color: Y, fontSize: 10, fontWeight: '800', letterSpacing: 1.2 }}>IN PLAIN WORDS</Text>
                  <Text style={[styles.body, { marginTop: 6 }]}>
                    <Text style={{ fontWeight: '900' }}>{st.fresh.week} new {st.fresh.week === 1 ? 'person' : 'people'} this week.</Text> {yestD.active} used the app yesterday, {todayD.active} so far today.
                    {leakIdx > 0 ? <Text> The biggest drop is between {STEPS[leakIdx - 1]} and {STEPS[leakIdx]}: only {Math.round(leakRatio * 100)}% go on.</Text> : <Text> There are too few new people yet to say where they drop off.</Text>}
                  </Text>
                  {st.generated ? <Text style={styles.tiny}>Updated {new Date(st.generated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} · refreshes by itself while this screen is open · {st.total} people counted ({st.existing_before_tracking} were already using it before counting began)</Text> : null}
                </Card>
                <View style={{ flexDirection: 'row', marginHorizontal: -4, marginBottom: 12 }}>
                  <StatKpi value={st.active.week} label="people this week" vals={ser.slice(-10).map(d => d.active)} />
                  <StatKpi value={st.fresh.week} label="new this week" vals={ser.slice(-10).map(d => d.fresh)} />
                  <StatKpi value={pct(retD.back, retD.people)} label={`came back (${retD.back} of ${retD.people})`} />
                </View>
                <Card>
                  <Text style={styles.cardTitle}>People per day</Text>
                  <Text style={styles.tiny}>{peak.active ? `Best day: ${peak.active} ${peak.active === 1 ? 'person' : 'people'} on ${String(peak.day).slice(5)}` : 'Nobody counted yet'} · {st.active.today} today · {st.avg_mins.week} min per person per day this week</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: barH + 16, marginTop: 8, borderBottomWidth: 1, borderBottomColor: '#4A431A' }}>
                    {ser.map(d => {
                      const back = Math.max(0, d.active - d.fresh);
                      return (
                        <View key={d.day} style={{ flex: 1, marginHorizontal: 1.5, justifyContent: 'flex-end', alignItems: 'stretch', height: barH + 16 }}>
                          <Text style={{ color: '#fff', fontSize: 9, fontWeight: '800', textAlign: 'center', height: 14 }}>{d.active === peak.active && d.active > 0 ? d.active : ''}</Text>
                          {d.fresh > 0 ? <View style={{ height: Math.max(3, d.fresh / maxA * barH), backgroundColor: Y, borderTopLeftRadius: 4, borderTopRightRadius: 4 }} /> : null}
                          {back > 0 ? <View style={{ height: Math.max(3, back / maxA * barH), backgroundColor: ST_DIM, marginTop: d.fresh > 0 ? 2 : 0, borderTopLeftRadius: d.fresh > 0 ? 0 : 4, borderTopRightRadius: d.fresh > 0 ? 0 : 4 }} /> : null}
                        </View>
                      );
                    })}
                  </View>
                  <View style={{ flexDirection: 'row' }}>
                    {ser.map(d => <Text key={d.day} style={{ flex: 1, textAlign: 'center', color: MUTED, fontSize: 8, marginHorizontal: 1.5 }}>{d.day.slice(8)}</Text>)}
                  </View>
                  <View style={{ flexDirection: 'row', marginTop: 6 }}>
                    <View style={{ width: 9, height: 9, borderRadius: 2, backgroundColor: Y, marginRight: 4, marginTop: 2 }} /><Text style={[styles.tiny, { marginRight: 12 }]}>New</Text>
                    <View style={{ width: 9, height: 9, borderRadius: 2, backgroundColor: ST_DIM, marginRight: 4, marginTop: 2 }} /><Text style={styles.tiny}>Came back</Text>
                  </View>
                </Card>
                <Card>
                  <Text style={styles.cardTitle}>Where new people drop off</Text>
                  <Text style={styles.tiny}>Out of everyone who opened the app (they count once they tap something)</Text>
                  {fn.slice(0, 5).map((f, i) => (
                    <StatHBar key={f.k} label={f.k} shown={`${f.n} · ${pct(f.n, fn[0].n)}`} frac={fn[0].n ? f.n / fn[0].n : 0} color={i === leakIdx ? BAD : Y} tag={i === leakIdx ? '▼ BIGGEST DROP' : ''} />
                  ))}
                  {fn.length >= 7 ? <Text style={[styles.tiny, { marginTop: 8 }]}>{fn[5].k}: {fn[5].n} ({pct(fn[5].n, fn[0].n)}) · {fn[6].k}: {fn[6].n} ({pct(fn[6].n, fn[0].n)})</Text> : null}
                </Card>
                <Card>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={styles.cardTitle}>Are people coming back?</Text>
                    {roughGuide ? <StatBadge text="Rough guide" /> : null}
                  </View>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 8 }}>
                    {(st.retention || []).map(r => (
                      <View key={r.day} style={{ alignItems: 'center', flex: 1 }}>
                        <GoalRing value={r.people ? r.back / r.people : 0} big={pct(r.back, r.people)} small="" size={70} />
                        <Text style={{ color: '#fff', fontSize: 10, fontWeight: '800', marginTop: 4, textAlign: 'center' }}>{r.day === 1 ? 'Next day or later' : `After ${r.day}+ days`}</Text>
                        <Text style={styles.tiny}>{r.back} of {r.people}</Text>
                      </View>
                    ))}
                  </View>
                  <Text style={styles.tiny}>New people only, and only those who joined long enough ago to judge. Under 20 people is a hint, not a result.</Text>
                </Card>
                <Card>
                  <Text style={styles.cardTitle}>Where people came from</Text>
                  {chRows.length === 0 && <Text style={styles.body}>Nobody counted yet.</Text>}
                  {chRows.map(r => (
                    <StatHBar key={r.name} label={r.name} shown={r.people} frac={r.people / chMax} sub={`${r.started} started · ${r.finished} finished · ${r.returned} came back`} />
                  ))}
                  <Text style={styles.tiny}>Worked out automatically from the page or app they came from. Add ?src=name to a link to tag it.</Text>
                  {st.existing_before_tracking > 0 ? <Text style={styles.tiny}>Not shown here: {st.existing_before_tracking} people who were already using it before counting began.</Text> : null}
                </Card>
                {vers.length > 0 && (
                  <Card>
                    <Text style={styles.cardTitle}>Did a change help?</Text>
                    <Text style={styles.tiny}>Share who started a lesson, by the app version they joined on. Left is oldest.</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: 80, marginTop: 8, borderBottomWidth: 1, borderBottomColor: '#4A431A' }}>
                      {vers.map((v, i) => {
                        const f = v.people ? v.started / v.people : 0; const enough = v.people >= 5;
                        return (
                          <View key={v.k} style={{ flex: 1, marginHorizontal: 6, justifyContent: 'flex-end', alignItems: 'stretch', height: 80 }}>
                            <Text style={{ color: '#fff', fontSize: 10, fontWeight: '800', textAlign: 'center' }}>{enough ? pct(v.started, v.people) : '–'}</Text>
                            <View style={{ height: enough ? Math.max(4, f * 52) : 5, backgroundColor: i === vers.length - 1 ? Y : ST_DIM, borderTopLeftRadius: 5, borderTopRightRadius: 5, marginTop: 2 }} />
                          </View>
                        );
                      })}
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                      {vers.map(v => <Text key={v.k} style={{ flex: 1, marginHorizontal: 6, textAlign: 'center', color: MUTED, fontSize: 9, marginTop: 3 }}>{v.k === 'earlier' ? 'Before versions were recorded' : v.k}{'\n'}({v.people} {v.people === 1 ? 'person' : 'people'}{v.people < 5 ? ', too few yet' : ''})</Text>)}
                    </View>
                    <Text style={styles.tiny}>Under about 100 people per version, treat a difference as a hint, not a result.</Text>
                  </Card>
                )}
                {st.lessons && st.lessons.rows > 0 && (
                  <Card>
                    <Text style={styles.cardTitle}>Lessons people finish</Text>
                    <Text style={styles.tiny}>{st.lessons.rows} started a tracked lesson · {st.lessons.done} finished ({pct(st.lessons.done, st.lessons.rows)}) · {st.lessons.never_finished} people never finished one</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: 76, marginTop: 8, borderBottomWidth: 1, borderBottomColor: '#4A431A' }}>
                      {lessonCols.map(r => {
                        const f = r.started ? r.done / r.started : 0;
                        return (
                          <View key={r.idx} style={{ flex: 1, marginHorizontal: 3, justifyContent: 'flex-end', alignItems: 'stretch', height: 76 }}>
                            <Text style={{ color: '#fff', fontSize: 9, fontWeight: '800', textAlign: 'center' }}>{Math.round(f * 100)}%</Text>
                            <View style={{ height: Math.max(4, f * 48), backgroundColor: f >= 1 ? Y : ST_DIM, borderTopLeftRadius: 4, borderTopRightRadius: 4, marginTop: 2 }} />
                          </View>
                        );
                      })}
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                      {lessonCols.map(r => <Text key={r.idx} style={{ flex: 1, marginHorizontal: 3, textAlign: 'center', color: MUTED, fontSize: 9, marginTop: 3 }}>L{r.idx + 1}</Text>)}
                    </View>
                    <Text style={styles.tiny}>One count per person per lesson.</Text>
                  </Card>
                )}
                <Button small onPress={() => setStatsDetails(v => !v)}>{statsDetails ? 'Hide detailed lists' : 'Show detailed lists'}</Button>
                {statsDetails && (
                  <>
                <Card>
                  <Text style={styles.cardTitle}>{st.active.today} today · {st.active.week} this week · {st.active.month} this month</Text>
                  <Text style={styles.body}>{st.fresh.today} new today · {st.fresh.week} new this week · {st.returning_today} returning today</Text>
                  <Text style={styles.body}>Time in the app: {st.avg_mins.today} min per person today · {st.avg_mins.week} min per person per day this week</Text>
                  {st.generated ? <Text style={styles.tiny}>Updated {new Date(st.generated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} · refreshes by itself while this screen is open</Text> : null}
                  <Text style={styles.tiny}>{st.total} people counted so far ({st.existing_before_tracking} were already using it before counting began). Time counts only while the app is on screen and being used. Updated when you open or refresh this page.</Text>
                </Card>
                <Card>
                  <Text style={styles.cardTitle}>People per day · last 14 days</Text>
                  {st.series.map(d => (
                    <View key={d.day} style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                      <Text style={[styles.tiny, { width: 46 }]}>{d.day.slice(5)}</Text>
                      <View style={{ flex: 1 }}><View style={{ height: 10, borderRadius: 5, backgroundColor: Y, width: `${Math.max(2, Math.round(100 * d.active / maxA))}%` }} /></View>
                      <Text style={[styles.tiny, { width: 70, textAlign: 'right' }]}>{d.active}{d.fresh ? ` (+${d.fresh} new)` : ''}</Text>
                    </View>
                  ))}
                </Card>
                <Card>
                  <Text style={styles.cardTitle}>Where people came from</Text>
                  <Text style={styles.tiny}>Worked out automatically from the page or app they came from. It works with your normal link.</Text>
                  {st.channels.length === 0 && <Text style={styles.body}>Nobody counted yet.</Text>}
                  {st.channels.map(r => <Row key={r.k} r={r} />)}
                </Card>
                {st.labels.length > 0 && (
                  <Card>
                    <Text style={styles.cardTitle}>Your tagged links (?src=)</Text>
                    {st.labels.map(r => <Row key={r.k} r={{ ...r, k: r.k }} />)}
                  </Card>
                )}
                <Card>
                  <Text style={styles.cardTitle}>Where new people drop off</Text>
                  {st.funnel.map(f => (
                    <Text key={f.k} style={styles.body}>{f.k}: {f.n} <Text style={styles.tiny}>({pct(f.n, st.funnel[0].n)})</Text></Text>
                  ))}
                  <Text style={styles.tiny}>New people only. Percentages are of everyone who opened the app. “Opened” now means they actually tapped something, so this number will look lower than before. That is the honest number.</Text>
                </Card>
                {(st.versions || []).length > 0 && (
                  <Card>
                    <Text style={styles.cardTitle}>By app version</Text>
                    <Text style={styles.tiny}>New people grouped by the version they first opened. Use it to compare before and after a change.</Text>
                    {st.versions.map(v => (
                      <Text key={v.k} style={styles.body}>{v.k === 'earlier' ? 'Before versions were recorded' : v.k}: {v.people} {v.people === 1 ? 'person' : 'people'} <Text style={styles.tiny}>· from {String(v.from_day || '').slice(5)} · named {v.named} · started {v.started} · finished {v.finished} · came back {v.returned}</Text></Text>
                    ))}
                    <Text style={styles.tiny}>Under about 100 people per version, treat a difference as a hint, not a result.</Text>
                  </Card>
                )}
                <Card>
                  <Text style={styles.cardTitle}>Are people coming back?</Text>
                  {(st.retention || []).map(r => (
                    <Text key={r.day} style={styles.body}>{r.day === 1 ? 'Back the next day or later' : `Back ${r.day}+ days after joining`}: {r.back} of {r.people} <Text style={styles.tiny}>({pct(r.back, r.people)})</Text></Text>
                  ))}
                  <Text style={styles.tiny}>New people only, and only those who joined long enough ago to judge. Under 20 people is a rough guide, not a result.</Text>
                </Card>
                {st.lessons && (
                  <Card>
                    <Text style={styles.cardTitle}>Lessons: where people stop</Text>
                    {st.lessons.rows === 0 ? <Text style={styles.body}>No lesson steps recorded yet. This fills in as people use the newest version of the app.</Text> : (
                      <>
                        <Text style={styles.body}>Lessons started: {st.lessons.rows} · finished: {st.lessons.done} <Text style={styles.tiny}>({pct(st.lessons.done, st.lessons.rows)})</Text> · left on purpose: {st.lessons.quit}</Text>
                        <Text style={styles.body}>People who started a lesson but never finished one: {st.lessons.never_finished}</Text>
                        <Text style={[styles.tiny, { marginTop: 8 }]}>WHERE THE UNFINISHED ONES STOPPED</Text>
                        {st.lessons.stop_at.map(r => <Text key={`${r.type}-${r.step}`} style={styles.body}>Step {r.step + 1} · {STEP_NAME[r.type] || r.type}: {r.n} <Text style={styles.tiny}>({pct(r.n, st.lessons.rows - st.lessons.done)})</Text></Text>)}
                        {st.lessons.first_lesson_stops.length > 0 && (
                          <>
                            <Text style={[styles.tiny, { marginTop: 8 }]}>LESSON 1 ONLY, THE LAST STEP SEEN</Text>
                            {st.lessons.first_lesson_stops.map(r => <Text key={r.type} style={styles.body}>{STEP_NAME[r.type] || r.type}: {r.n}</Text>)}
                          </>
                        )}
                        <Text style={[styles.tiny, { marginTop: 8 }]}>FINISHED BY LESSON NUMBER</Text>
                        {st.lessons.by_lesson.map(r => <Text key={r.idx} style={styles.body}>Lesson {r.idx + 1}: {r.done} of {r.started} <Text style={styles.tiny}>({pct(r.done, r.started)})</Text></Text>)}
                        <Text style={[styles.tiny, { marginTop: 8 }]}>BY COURSE</Text>
                        {st.lessons.by_course.map(r => <Text key={r.course} style={styles.body}>{r.course}: {r.done} of {r.started} finished <Text style={styles.tiny}>({r.people} {r.people === 1 ? 'person' : 'people'})</Text></Text>)}
                      </>
                    )}
                    <Text style={styles.tiny}>One count per person per lesson. “Stopped at” is the furthest step they reached.</Text>
                  </Card>
                )}
                <Card>
                  <Text style={styles.cardTitle}>What the people who stayed did</Text>
                  <Text style={styles.tiny}>Of new people who did each thing, how many came back on a later day. Everyone: {pct((st.new_total || {}).back || 0, (st.new_total || {}).people || 0)}. This shows what goes together with staying, not what causes it.</Text>
                  {(st.sticky || []).filter(f => f.people >= 3).map(f => <Text key={f.name} style={styles.body}>{FT[f.name] || f.name}: {f.back} of {f.people} came back <Text style={styles.tiny}>({pct(f.back, f.people)})</Text></Text>)}
                </Card>
                  </>
                )}
                <Card>
                  <Text style={styles.cardTitle}>What people use</Text>
                  {st.features.length === 0 && <Text style={styles.body}>Nothing counted yet.</Text>}
                  {st.features.map(f => <StatHBar key={f.name} label={FT[f.name] || f.name} shown={`${f.people} ${f.people === 1 ? 'person' : 'people'}`} frac={f.people / Math.max(1, ...st.features.map(x => x.people))} sub={`${f.total} times`} />)}
                  {st.referrals && <Text style={styles.body}>Invite links opened: {st.referrals.opened} · friends who finished a lesson: {st.referrals.finished}</Text>}
                  <Button small onPress={() => loadStats()}>Refresh</Button>
                  <Text style={styles.cardTitle}>Leave my own accounts out</Text>
                  <Text style={styles.tiny}>{st.left_out ? `${st.left_out} of your accounts are left out of these numbers.` : 'Your own accounts are counted in these numbers.'}</Text>
                  <View style={styles.rowWrap}>
                    <Button small onPress={() => leaveOut('names')}>Leave out Tester and Aadam</Button>
                    <Button small onPress={() => leaveOut('device')}>Leave out this device</Button>
                    {st.left_out > 0 && <Button small onPress={() => leaveOut('clear')}>Count everyone again</Button>}
                  </View>
                  <Text style={styles.tiny}>To leave out a friend’s or tester’s phone, send them your link with ?test=1 on the end{isWeb ? ` (${window.location.origin}/?test=1)` : ''}. They open it once and that phone is left out from then on. ?test=0 counts it again.</Text>
                  <Text style={styles.cardTitle}>Share the numbers</Text>
                  <Text style={styles.tiny}>One anonymous row per person: when they joined, where from, which version, which days they were active and what they did. No names or messages.</Text>
                  <View style={styles.rowWrap}>
                    <Button small onPress={() => exportStats('file')}>Download the data</Button>
                    <Button small onPress={() => exportStats('copy')}>Copy the data</Button>
                  </View>
                  <Text style={styles.cardTitle}>Invites</Text>
                  <View style={styles.rowWrap}>
                    <Button small onPress={checkInvites}>Check invites</Button>
                  </View>
                  <Text style={styles.cardTitle}>Reminders</Text>
                  <View style={styles.rowWrap}>
                    <Button small onPress={() => checkReminders(false)}>Check reminders</Button>
                    <Button small onPress={() => checkReminders(true)}>Send due reminders now</Button>
                  </View>
                </Card>
              </>
            );
          })()}
        </>
      )}
    </ScrollView>
  );

  const renderCommunity = () => {
    const q = feedSearch.toLowerCase();
    const cv = communityView === 'Moderation' && !isAdmin ? 'Feed' : communityView;
    const filtered = feedPosts.filter(p =>
      (feedFilter === 'All' || p.dialect === feedFilter) &&
      (p.text.toLowerCase().includes(q) || p.user.toLowerCase().includes(q))
    );
    const postMenu = p => {
      const own = p.authorId && p.authorId === myId;
      const buttons = own
        ? [{ text: 'Delete my post', primary: true, onPress: () => deleteOwn('post', `/api/posts/${p.id}/delete`, () => { setPosts(old => old.filter(x => x.id !== p.id)); setOpenPostId(null); }) }]
        : [{ text: 'Report', onPress: () => reportPost(p) }, ...(p.authorId ? [{ text: `Block ${p.user}`, onPress: () => blockPerson({ id: p.authorId, name: p.user }) }] : [])];
      if (isAdmin) buttons.push({ text: 'Remove post', onPress: () => adminRemove('post', p.id, () => { setPosts(old => old.filter(x => x.id !== p.id)); setOpenPostId(null); }) });
      buttons.push({ text: 'Close' });
      showDialog('Post options', `Post by ${p.user}`, buttons);
    };
    const commentMenu = (p, c) => {
      const own = c.authorId && c.authorId === myId;
      const buttons = [];
      if (own) buttons.push({ text: 'Delete my comment', primary: true, onPress: () => deleteOwn('comment', `/api/comments/${c.id}/delete`, () => setPosts(old => old.map(x => (x.id === p.id ? { ...x, comments: x.comments.filter(y => y.id !== c.id) } : x)))) });
      if (!own && c.authorId) buttons.push({ text: `Block ${c.user}`, onPress: () => blockPerson({ id: c.authorId, name: c.user }) });
      if (isAdmin) buttons.push({ text: 'Remove comment', onPress: () => adminRemove('comment', c.id, () => setPosts(old => old.map(x => (x.id === p.id ? { ...x, comments: x.comments.filter(y => y.id !== c.id) } : x)))) });
      buttons.push({ text: 'Close' });
      showDialog('Comment options', `Comment by ${c.user}`, buttons);
    };
    if (cv === 'Feed' && showComposer) {
      return (
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <TouchableOpacity onPress={() => setShowComposer(false)}><Text style={{ color: MUTED, fontSize: 15 }}>Cancel</Text></TouchableOpacity>
            <Text style={{ color: '#fff', fontSize: 17, fontWeight: '900' }}>New post</Text>
            <View style={{ width: 50 }} />
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 16 }}>
            <Avatar id={myStyle.avatar} ring={myStyle.ring} size={40} flat />
            <Text style={{ color: '#fff', fontSize: 14, marginLeft: 10 }}><Text style={{ fontWeight: '800' }}>{profileName || 'You'}</Text> · posting publicly</Text>
          </View>
          <TextInput
            style={[styles.input, { height: 130, textAlignVertical: 'top', marginTop: 14 }]}
            multiline maxLength={500} placeholder="What would you like to ask or share?"
            placeholderTextColor={MUTED} value={postText} onChangeText={setPostText}
          />
          <Text style={[styles.tiny, { textAlign: 'right' }]}>{postText.length} / 500</Text>
          <Text style={styles.label}>Type</Text>
          <View style={styles.rowWrap}>
            {POST_KINDS.map(([val, ic, label]) => <Button key={val} small active={postTag === val} onPress={() => setPostTag(val)}>{`${ic} ${label}`}</Button>)}
          </View>
          <Text style={styles.label}>Dialect</Text>
          <View style={styles.rowWrap}>
            {['General', ...DIALECT_NAMES].map(t => <Button key={t} small active={postDialect === t} onPress={() => setPostDialect(t)}>{t}</Button>)}
          </View>
          <Card><Text style={styles.muted}>Posts are public to everyone using the app. Please don’t share private details.</Text></Card>
          <Button active disabled={busy} onPress={addPost}>{busy ? 'Publishing…' : 'Post'}</Button>
        </ScrollView>
      );
    }
    const openP = cv === 'Feed' && openPostId ? feedPosts.find(x => x.id === openPostId) : null;
    if (openP) {
      const p = openP;
      return (
        <View style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 90 }]} keyboardShouldPersistTaps="handled">
            <TouchableOpacity onPress={() => setOpenPostId(null)} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
              <Text style={{ color: '#fff', fontSize: 22 }}>‹  </Text><Text style={{ color: '#fff', fontSize: 17, fontWeight: '900' }}>Post</Text>
            </TouchableOpacity>
            <View style={{ backgroundColor: CARD, borderRadius: 20, borderWidth: 2, borderColor: p.tag === 'Question' ? Y : '#4A431A', padding: 14 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Avatar id={p.avatar} ring={p.ring} size={40} flat />
                <TouchableOpacity style={{ flex: 1, marginLeft: 10 }} onPress={() => openProfile({ id: p.authorId, name: p.user }, 'Community')}>
                  <Text style={{ color: '#fff', fontSize: 14, fontWeight: '800' }}>{deco(p.user, p)}{p.authorId && p.authorId === myId ? ' (you)' : ''}</Text>
                  <Text style={styles.tiny}>{p.flag} {p.dialect}{whoLine(p)}{p.at ? ` · ${timeAgo(p.at)}` : ''}</Text>
                </TouchableOpacity>
                <Text style={styles.tag}>{kindLabel(p.tag).toUpperCase()}</Text>
                <TouchableOpacity onPress={() => postMenu(p)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}><Text style={{ color: MUTED, fontSize: 20, marginLeft: 8 }}>⋯</Text></TouchableOpacity>
              </View>
              <Text style={[styles.body, { fontSize: 16, marginTop: 12 }]}>{p.text}</Text>
              <View style={{ flexDirection: 'row', marginTop: 12 }}>
                <TouchableOpacity onPress={() => toggleLike(p)}><Text style={{ color: p.liked ? Y : MUTED, fontSize: 13, fontWeight: '700' }}>{p.liked ? '♥' : '♡'} {p.likes}</Text></TouchableOpacity>
                <Text style={{ color: MUTED, fontSize: 13, marginLeft: 18 }}>💬 {p.comments.length}</Text>
              </View>
            </View>
            <Text style={[styles.eyebrow, { marginTop: 16, color: MUTED }]}>{p.comments.length} {p.tag === 'Question' ? (p.comments.length === 1 ? 'ANSWER' : 'ANSWERS') : (p.comments.length === 1 ? 'COMMENT' : 'COMMENTS')}</Text>
            {p.comments.length === 0 && <Text style={[styles.muted, { marginTop: 8 }]}>{p.tag === 'Question' ? 'No answers yet. Be the first to help.' : 'No comments yet.'}</Text>}
            {p.comments.map(c => (
              <View key={c.id} style={{ flexDirection: 'row', marginTop: 12 }}>
                <Avatar id={c.avatar} ring={c.ring} size={32} flat />
                <View style={{ flex: 1, marginLeft: 9, backgroundColor: BG, borderRadius: 14, padding: 10 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <TouchableOpacity onPress={() => openProfile({ id: c.authorId, name: c.user }, 'Community')}><Text style={{ color: '#fff', fontSize: 12, fontWeight: '800' }}>{deco(c.user, c)}</Text></TouchableOpacity>
                    <TouchableOpacity onPress={() => commentMenu(p, c)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}><Text style={{ color: MUTED, fontSize: 16 }}>⋯</Text></TouchableOpacity>
                  </View>
                  <Text style={[styles.body, { marginTop: 2 }]}>{c.text}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
          <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, flexDirection: 'row', alignItems: 'center', padding: 12, backgroundColor: BG, borderTopWidth: 1, borderTopColor: '#4A431A' }}>
            <TextInput
              style={[styles.input, { flex: 1, marginTop: 0, marginBottom: 0 }]}
              placeholder={p.tag === 'Question' ? 'Write an answer…' : 'Write a comment…'} placeholderTextColor={MUTED} maxLength={300}
              value={commentDrafts[p.id] || ''} onChangeText={v => setCommentDrafts(old => ({ ...old, [p.id]: v }))}
              onSubmitEditing={() => addComment(p.id)} returnKeyType="send"
            />
            <TouchableOpacity onPress={() => addComment(p.id)} style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: Y, alignItems: 'center', justifyContent: 'center', marginLeft: 8 }}>
              <Text style={{ color: BG, fontSize: 17, fontWeight: '900' }}>➤</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }
    return (
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flex: 1 }}>
            <Text style={{ color: '#fff', fontSize: 22, fontWeight: '900' }}>Community</Text>
            <Text style={styles.muted}>Ask, share and learn from native speakers</Text>
          </View>
          {cv === 'Feed' && (
            <TouchableOpacity onPress={() => setSearchOpen(v => !v)} style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: CARD, borderWidth: 1.5, borderColor: '#4A431A', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 15 }}>🔍</Text>
            </TouchableOpacity>
          )}
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10, borderBottomWidth: 1, borderBottomColor: '#4A431A', flexGrow: 0 }}>
          {[['Feed', 'Feed', 0], ['Chat rooms', 'Chat rooms', 0], ['Messages', 'Messages', unread], ['Challenges', 'Battles', pendingChal], ...(isAdmin ? [['Moderation', 'Moderation', 0]] : [])].map(([v, label, n]) => (
            <TouchableOpacity key={v} onPress={() => { setOpenPostId(null); setShowComposer(false); setCommunityView(v); }} style={{ paddingVertical: 10, marginRight: 20, borderBottomWidth: 3, borderBottomColor: cv === v ? Y : 'transparent', flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ color: cv === v ? '#fff' : MUTED, fontSize: 14, fontWeight: cv === v ? '800' : '600' }}>{label}</Text>
              {n > 0 && <View style={{ backgroundColor: Y, borderRadius: 9, paddingHorizontal: 6, paddingVertical: 1, marginLeft: 5 }}><Text style={{ color: BG, fontSize: 10, fontWeight: '900' }}>{n}</Text></View>}
            </TouchableOpacity>
          ))}
        </ScrollView>
        {cv !== 'Moderation' && renderBanner()}

        {cv === 'Feed' && !hints.feed && (
          <Card style={styles.todayCard}>
            <Text style={styles.body}>Members earn avatars, ring colours and badges as they level up. You’ll see them next to names. Yours unlock at level {PROFILE_FROM}.</Text>
            <View style={[styles.rowWrap, { marginTop: 8 }]}><Button small onPress={() => setHints(h => ({ ...h, feed: true }))}>Got it</Button></View>
          </Card>
        )}

        {cv === 'Feed' && (
          <>
            <Card style={[styles.todayCard, { marginTop: 12 }]}>
              <Text style={styles.eyebrow}>QUESTION OF THE DAY</Text>
              <Text style={[styles.body, { fontWeight: '800' }]}>{questionOfTheDay(mode === 'english')}</Text>
              <View style={[styles.rowWrap, { marginTop: 8 }]}>
                <Button small active onPress={() => { setPostTag('Discussion'); setPostText(`${questionOfTheDay(mode === 'english')}\n\n`); setShowComposer(true); }}>Share your answer</Button>
              </View>
            </Card>
            {searchOpen && <TextInput style={[styles.input, { marginTop: 12 }]} placeholder="Search conversations..." placeholderTextColor={MUTED} value={feedSearch} onChangeText={setFeedSearch} autoFocus />}
            <TouchableOpacity activeOpacity={0.9} onPress={() => setShowComposer(true)} style={{ marginTop: 12, backgroundColor: CARD, borderRadius: 20, borderWidth: 2, borderColor: '#4A431A', padding: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Avatar id={myStyle.avatar} ring={myStyle.ring} size={36} flat />
                <Text style={{ color: MUTED, fontSize: 14, marginLeft: 10, flex: 1 }}>Ask a question or share a phrase…</Text>
              </View>
              <View style={{ flexDirection: 'row', marginTop: 10 }}>
                {POST_KINDS.slice(0, 3).map(([val, ic, label], i) => (
                  <TouchableOpacity key={val} onPress={() => { setPostTag(val); setShowComposer(true); }} style={{ flex: 1, marginRight: i < 2 ? 8 : 0, borderWidth: 1.5, borderColor: '#4A431A', borderRadius: 999, paddingVertical: 7, alignItems: 'center' }}>
                    <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700' }}>{ic} {label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </TouchableOpacity>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 14, marginBottom: 12, flexGrow: 0 }}>
              {['All', ...DIALECT_NAMES].map(t => {
                const fl = (ALL_COURSES.find(c => c.name === t) || {}).flag;
                return (
                  <TouchableOpacity key={t} onPress={() => setFeedFilter(t)} style={[styles.filter, feedFilter === t && styles.filterActive]}>
                    <Text style={{ color: feedFilter === t ? BG : WHITE, fontWeight: '700' }}>{fl ? `${fl} ${t.split(' ')[0]}` : t}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {filtered.map(p => {
              const needs = p.tag === 'Question' && p.comments.length === 0;
              const first = p.comments[0];
              return (
                <TouchableOpacity key={p.id} activeOpacity={0.92} onPress={() => setOpenPostId(p.id)} style={{ backgroundColor: CARD, borderRadius: 20, borderWidth: 2, borderColor: p.tag === 'Question' ? Y : '#4A431A', padding: 14, marginBottom: 12 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Avatar id={p.avatar} ring={p.ring} size={38} flat />
                    <View style={{ flex: 1, marginLeft: 10 }}>
                      <Text style={{ color: '#fff', fontSize: 14, fontWeight: '800' }}>{deco(p.user, p)}{p.authorId && p.authorId === myId ? ' (you)' : ''}</Text>
                      <Text style={styles.tiny}>{p.flag} {p.dialect}{whoLine(p)}{p.at ? ` · ${timeAgo(p.at)}` : ''}</Text>
                    </View>
                    <Text style={styles.tag}>{kindLabel(p.tag).toUpperCase()}</Text>
                    <TouchableOpacity onPress={() => postMenu(p)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}><Text style={{ color: MUTED, fontSize: 20, marginLeft: 8 }}>⋯</Text></TouchableOpacity>
                  </View>
                  <Text style={[styles.body, { marginTop: 10 }]} numberOfLines={6}>{p.text}</Text>
                  {needs && <Text style={{ color: Y, fontSize: 11, fontWeight: '800', marginTop: 8 }}>NEEDS AN ANSWER</Text>}
                  {!!first && (
                    <View style={{ marginTop: 10, backgroundColor: BG, borderRadius: 12, padding: 10 }}>
                      <Text style={{ color: '#fff', fontSize: 12, fontWeight: '800' }}>{deco(first.user, first)}</Text>
                      <Text style={[styles.body, { fontSize: 13 }]} numberOfLines={2}>{first.text}</Text>
                    </View>
                  )}
                  <View style={{ flexDirection: 'row', marginTop: 12, alignItems: 'center' }}>
                    <TouchableOpacity onPress={() => toggleLike(p)}><Text style={{ color: p.liked ? Y : MUTED, fontSize: 13, fontWeight: '700' }}>{p.liked ? '♥' : '♡'} {p.likes}</Text></TouchableOpacity>
                    <Text style={{ color: MUTED, fontSize: 13, marginLeft: 18 }}>💬 {p.comments.length}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
            {filtered.length === 0 && <Text style={styles.muted}>No posts found. Try another filter or search.</Text>}
          </>
        )}

        {cv === 'Chat rooms' && (
          <>
            <Text style={styles.sectionTitleFirst}>Community chat rooms</Text>
            <Text style={[styles.muted, { marginBottom: 12 }]}>Join a room to discuss a dialect, ask questions and chat with other learners in real time.</Text>
            {ROOMS.map(r => (
              <TouchableOpacity key={r.id} style={styles.courseCard} onPress={() => openRoom(r)} activeOpacity={0.8}>
                <View style={styles.courseTop}>
                  <Text style={styles.flag}>{r.flag}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cardTitle}>{r.name}</Text>
                    <Text style={styles.muted}>{r.dialect}</Text>
                    <Text style={styles.tiny}>{r.description}</Text>
                  </View>
                  <Text style={styles.arrow}>›</Text>
                </View>
              </TouchableOpacity>
            ))}
          </>
        )}

        {cv === 'Messages' && renderInbox()}
        {cv === 'Challenges' && renderChallenges()}
        {cv === 'Moderation' && renderModeration()}
      </ScrollView>
    );
  };

  const renderChat = () => {
    if (!room) return renderCommunity();
    return (
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView ref={chatScroll} onContentSizeChange={() => chatScroll.current && chatScroll.current.scrollToEnd({ animated: true })} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <TouchableOpacity onPress={() => { setCommunityView('Chat rooms'); setTab('Community'); }}>
            <Text style={styles.back}>‹ Back to chat rooms</Text>
          </TouchableOpacity>
          <Header title={room.name} sub={room.description} />
          {renderBanner()}
          {chatMessages.length === 0 && <Card><Text style={styles.body}>Welcome to the room. Start the conversation!</Text></Card>}
          {chatMessages.filter(m => !blockedIds.includes(m.user_id)).map(m => (
            <Card key={m.id}>
              <TouchableOpacity onPress={() => openProfile({ id: m.user_id, name: m.user_name }, 'Community')}>
                <Text style={styles.commentUser}>{deco(m.user_name, m)}{m.user_id === myId ? ' (you)' : ''}</Text>
              </TouchableOpacity>
              <Text style={styles.body}>{m.text}</Text>
              {m.user_id === myId && (
                <TouchableOpacity onPress={() => deleteOwn('message', `/api/messages/${m.id}/delete`, () => setChatMessages(old => old.filter(x => x.id !== m.id)))}>
                  <Text style={styles.reportText}>Delete my message</Text>
                </TouchableOpacity>
              )}
              {m.user_id !== myId && (
                <View style={{ flexDirection: 'row' }}>
                  <TouchableOpacity onPress={() => reportUser({ id: m.user_id, name: m.user_name })}>
                    <Text style={styles.reportText}>⚑ Report</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => blockPerson({ id: m.user_id, name: m.user_name })} style={{ marginLeft: 16 }}>
                    <Text style={styles.reportText}>Block</Text>
                  </TouchableOpacity>
                </View>
              )}
              {isAdmin && (
                <View style={{ flexDirection: 'row' }}>
                  <TouchableOpacity onPress={() => adminRemove('message', m.id, () => setChatMessages(old => old.filter(x => x.id !== m.id)))}>
                    <Text style={styles.reportText}>Remove message</Text>
                  </TouchableOpacity>
                  {m.user_id !== myId && (
                    <TouchableOpacity onPress={() => adminSuspendUser({ id: m.user_id, name: m.user_name }, () => setChatMessages(old => old.filter(x => x.user_id !== m.user_id)))} style={{ marginLeft: 16 }}>
                      <Text style={styles.reportText}>Suspend user</Text>
                    </TouchableOpacity>
                  )}
                </View>
              )}
            </Card>
          ))}
        </ScrollView>
        <View style={styles.chatComposer}>
          <TextInput
            style={[styles.input, { flex: 1, marginBottom: 0 }]}
            placeholder="Write a message..." placeholderTextColor={MUTED} maxLength={300}
            value={messageDraft} onChangeText={setMessageDraft}
            onSubmitEditing={sendMessage} returnKeyType="send"
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    );
  };

  const sendHi = async () => {
    const t = hiTarget; const text = hiText.trim();
    if (!t || !text || !requireServer()) { if (t && !text) showDialog('Write a message', 'Pick a question or write your own first.'); return; }
    const existing = inbox.some(c => c.user_id === t.user_id || c.to_id === t.user_id);
    if (safety.restricted && !existing) { showDialog('Private messages are locked for now', explainRestriction()); return; }
    try {
      await api(`/api/dm/${t.user_id}/messages`, { method: 'POST', body: { text, name: profileName, toName: t.name } });
      track('dm_sent');
      setHiTarget(null); setHiText(''); setExView('partners');
      loadInbox();
      showDialog('Request sent', `Nothing is shared until ${t.name} accepts. You’ll see the chat under My partners.`);
    } catch (e) {
      showDialog('Message not sent', e.message);
    }
  };
  const renderExchange = () => {
    const q = exchangeSearch.toLowerCase();
    const fits = (name, dialect) =>
      (exchangeFilter === 'All' || dialect === exchangeFilter) &&
      (name.toLowerCase().includes(q) || (dialect || '').toLowerCase().includes(q));
    const real = members.filter(m => m.user_id !== myId && !blockedIds.includes(m.user_id) && fits(m.name, m.dialect));
    const flagOf = d => (ALL_COURSES.find(c => c.name === d) || {}).flag || '🌍';
    const myDialect = profileDialect !== 'None' ? profileDialect : pickResumeCourse().name;
    const suggested = [...real].sort((a, b) => (b.dialect === myDialect) - (a.dialect === myDialect) || (b.bio ? 1 : 0) - (a.bio ? 1 : 0)).slice(0, 4);
    const profileSteps = [!!profileName, profileDialect !== 'None', !!bio];
    const stepsDone = profileSteps.filter(Boolean).length;
    const seg = (id, label) => (
      <TouchableOpacity key={id} onPress={() => setExView(id)} style={{ flex: 1, alignItems: 'center', borderRadius: 999, paddingVertical: 8, backgroundColor: exView === id ? Y : 'transparent' }}>
        <Text style={{ color: exView === id ? BG : MUTED, fontSize: 13, fontWeight: '800' }}>{label}</Text>
      </TouchableOpacity>
    );

    if (hiTarget) {
      const t = hiTarget;
      const dn = t.dialect && t.dialect !== 'General' ? t.dialect.replace(/ Arabic$/, '') : 'your';
      const starters = [`How do you say “see you soon” in ${dn === 'your' ? 'your dialect' : dn}?`, 'Can you teach me one phrase you use every day?', 'What’s a polite way to say thank you for food?'];
      return (
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <TouchableOpacity onPress={() => { setHiTarget(null); setHiText(''); }} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <Text style={{ color: '#fff', fontSize: 22 }}>‹  </Text><Text style={{ color: '#fff', fontSize: 17, fontWeight: '900' }}>Say hi to {t.name}</Text>
          </TouchableOpacity>
          <View style={{ alignItems: 'center' }}>
            <Avatar id={t.avatar} ring={t.ring} size={72} fallback={flagOf(t.dialect)} />
            <Text style={{ color: '#fff', fontSize: 19, fontWeight: '900' }}>{deco(t.name, t)}</Text>
            <Text style={styles.muted}>{flagOf(t.dialect)} {t.dialect || 'Dialect not set'}</Text>
            {!!t.bio && <Text style={[styles.body, { textAlign: 'center', marginTop: 8 }]}>{t.bio}</Text>}
            <TouchableOpacity onPress={() => openProfile({ id: t.user_id, name: t.name }, 'Exchange')}><Text style={{ color: Y, fontSize: 13, marginTop: 8, fontWeight: '700' }}>View full profile</Text></TouchableOpacity>
          </View>
          <Text style={[styles.eyebrow, { color: MUTED, marginTop: 18 }]}>START WITH A QUESTION</Text>
          {starters.map(x => (
            <TouchableOpacity key={x} onPress={() => setHiText(x)} style={{ backgroundColor: CARD, borderWidth: 1.5, borderColor: hiText === x ? Y : '#4A431A', borderRadius: 14, padding: 12, marginTop: 8, flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ color: '#fff', fontSize: 14, flex: 1 }}>{x}</Text>
              <Text style={{ color: Y, fontSize: 12, fontWeight: '800', marginLeft: 8 }}>{hiText === x ? '✓' : 'Use'}</Text>
            </TouchableOpacity>
          ))}
          <TextInput style={[styles.input, { height: 90, textAlignVertical: 'top', marginTop: 12 }]} multiline maxLength={300} placeholder="Or write your own message…" placeholderTextColor={MUTED} value={hiText} onChangeText={setHiText} />
          <Button active onPress={sendHi}>Send request</Button>
          <Text style={[styles.tiny, { textAlign: 'center' }]}>Nothing is shared until {t.name} accepts. You can block or report anyone from their profile.</Text>
        </ScrollView>
      );
    }

    const partners = inbox.filter(c => !(c.status === 'pending' && c.initiator_id && c.initiator_id !== myId));
    const otherOf = c => { const mine = c.user_id === myId; return { id: mine ? c.to_id : c.user_id, name: mine ? c.to_name : c.user_name }; };
    return (
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={{ color: '#fff', fontSize: 22, fontWeight: '900' }}>Language exchange</Text>
        <Text style={styles.muted}>Practise with real speakers</Text>
        <View style={{ flexDirection: 'row', backgroundColor: CARD, borderWidth: 1.5, borderColor: '#4A431A', borderRadius: 999, padding: 3, marginTop: 12 }}>
          {seg('find', 'Find people')}{seg('partners', partners.length ? `My partners (${partners.length})` : 'My partners')}
        </View>

        {exView === 'partners' && (
          <>
            {partners.length === 0 && (
              <Card>
                <Text style={styles.body}>No partners yet. Say hi to someone in Find people and your chat will appear here.</Text>
                <Button small active onPress={() => setExView('find')}>Find people</Button>
              </Card>
            )}
            {partners.map(c => {
              const o = otherOf(c); const mine = c.user_id === myId;
              const isNew = !mine && c.id > (dmSeen[c.convo_id] || 0);
              return (
                <TouchableOpacity key={c.convo_id} onPress={() => openDm(o)} style={{ backgroundColor: CARD, borderRadius: 18, borderWidth: 2, borderColor: isNew ? Y : '#4A431A', padding: 12, marginTop: 12, flexDirection: 'row', alignItems: 'center' }}>
                  <Avatar id="" ring="" size={40} flat fallback="🌍" />
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={{ color: '#fff', fontSize: 14, fontWeight: '800' }}>{o.name}{isNew ? '  •' : ''}</Text>
                    <Text style={styles.muted} numberOfLines={1}>{mine ? 'You: ' : ''}{c.text}</Text>
                    {c.status === 'pending' && c.initiator_id === myId && <Text style={styles.tiny}>Waiting for them to accept</Text>}
                  </View>
                  <Text style={styles.arrow}>›</Text>
                </TouchableOpacity>
              );
            })}
          </>
        )}

        {exView === 'find' && (
          <>
            {suggested.length > 0 && (
              <>
                <Text style={[styles.eyebrow, { color: MUTED, marginTop: 16 }]}>SUGGESTED FOR YOU</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 8, flexGrow: 0 }}>
                  {suggested.map((m, i) => (
                    <View key={m.user_id} style={{ width: 150, marginRight: 10, backgroundColor: CARD, borderRadius: 20, borderWidth: 2, borderColor: i === 0 ? Y : '#4A431A', padding: 12, alignItems: 'center' }}>
                      <Avatar id={m.avatar} ring={m.ring} size={46} fallback={flagOf(m.dialect)} flat />
                      <Text style={{ color: '#fff', fontSize: 14, fontWeight: '800', marginTop: 8 }} numberOfLines={1}>{deco(m.name, m)}</Text>
                      <Text style={[styles.tiny, { marginTop: 4 }]}>Speaks</Text>
                      <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700', marginBottom: 10 }} numberOfLines={1}>{flagOf(m.dialect)} {(m.dialect || 'Not set').replace(/ Arabic$/, '')}</Text>
                      <Button small active onPress={() => { setHiTarget(m); setHiText(''); }}>Say hi</Button>
                    </View>
                  ))}
                </ScrollView>
              </>
            )}
            <TextInput style={[styles.input, { marginTop: 16 }]} placeholder="🔍  Search people or dialects…" placeholderTextColor={MUTED} value={exchangeSearch} onChangeText={setExchangeSearch} />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12, flexGrow: 0 }}>
              {['All', ...DIALECT_NAMES].map(t => {
                const fl = (ALL_COURSES.find(c => c.name === t) || {}).flag;
                return (
                  <TouchableOpacity key={t} onPress={() => setExchangeFilter(t)} style={[styles.filter, exchangeFilter === t && styles.filterActive]}>
                    <Text style={{ color: exchangeFilter === t ? BG : WHITE, fontWeight: '700' }}>{fl ? `${fl} ${t.split(' ')[0]}` : t}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {real.length === 0 && (
              <View style={{ alignItems: 'center', padding: 14 }}>
                <Text style={{ fontSize: 44 }}>🤝</Text>
                <Text style={{ color: '#fff', fontSize: 17, fontWeight: '900', marginTop: 8 }}>Be one of the first</Text>
                <Text style={[styles.muted, { textAlign: 'center', marginTop: 6 }]}>The exchange grows with every member. Invite a friend: you both earn XP when they finish a lesson.</Text>
                <View style={{ alignSelf: 'stretch', marginTop: 12 }}><Button active onPress={() => setTab('Invite')}>Invite a friend</Button></View>
              </View>
            )}
            {real.map(m => (
              <View key={m.user_id} style={{ backgroundColor: CARD, borderRadius: 20, borderWidth: 2, borderColor: '#4A431A', padding: 12, marginBottom: 10 }}>
                <TouchableOpacity activeOpacity={0.85} onPress={() => openProfile({ id: m.user_id, name: m.name }, 'Exchange')} style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Avatar id={m.avatar} ring={m.ring} size={42} fallback={flagOf(m.dialect)} flat />
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={{ color: '#fff', fontSize: 14, fontWeight: '800' }}>{deco(m.name, m)}</Text>
                    <Text style={styles.muted}>{flagOf(m.dialect)} {m.dialect || 'Dialect not set'}{whoLine(m)}</Text>
                  </View>
                  <View style={{ width: 88 }}><Button small active onPress={() => { setHiTarget(m); setHiText(''); }}>Say hi</Button></View>
                </TouchableOpacity>
                {!!m.bio && <Text style={[styles.body, { marginTop: 8 }]}>{m.bio}</Text>}
              </View>
            ))}

            {stepsDone < 3 && (
              <Card>
                <Text style={styles.eyebrow}>COMPLETE YOUR PROFILE</Text>
                <Text style={[styles.body, { marginTop: 6 }]}>Add your dialect and a short bio so people know who to say hi to.</Text>
                <View style={{ flexDirection: 'row', marginTop: 10 }}>
                  {profileSteps.map((d, i) => <View key={i} style={{ flex: 1, height: 7, borderRadius: 4, marginRight: i < 2 ? 6 : 0, backgroundColor: d ? Y : '#4A431A' }} />)}
                </View>
                <Text style={[styles.tiny, { marginTop: 6 }]}>{stepsDone} of 3 done{!bio ? ' · add a bio' : profileDialect === 'None' ? ' · choose a dialect' : ''}</Text>
                <Button small onPress={() => { setProfView('edit'); setTab('Profile'); }}>Edit profile</Button>
              </Card>
            )}
          </>
        )}
      </ScrollView>
    );
  };

  const renderInbox = () => {
    const other = c => { const mine = c.user_id === myId; return { id: mine ? c.to_id : c.user_id, name: mine ? c.to_name : c.user_name }; };
    const requests = inbox.filter(c => c.status === 'pending' && c.initiator_id && c.initiator_id !== myId);
    const chats = inbox.filter(c => !requests.includes(c));
    return (
      <>
        <Text style={styles.sectionTitleFirst}>Private messages</Text>
        <Text style={[styles.muted, { marginBottom: 12 }]}>One-to-one chats. To start one, open someone’s profile and tap Send a private message.</Text>
        {safety.restricted && (
          <Card>
            <Text style={styles.eyebrow}>{safety.paused ? 'MESSAGES PAUSED' : 'NEW MEMBER'}</Text>
            <Text style={styles.body}>{explainRestriction()}</Text>
          </Card>
        )}
        {requests.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Message requests · {requests.length}</Text>
            <Text style={[styles.tiny, { marginBottom: 8 }]}>People you haven’t chatted with yet. Nothing is shared with them until you accept.</Text>
            {requests.map(c => {
              const o = other(c);
              return (
                <Card key={c.convo_id}>
                  <Text style={styles.cardTitle}>{o.name} wants to message you</Text>
                  <Text style={styles.muted} numberOfLines={2}>{c.text}</Text>
                  <View style={styles.rowWrap}>
                    <Button small active onPress={() => answerRequest(o, 'accept', () => openDm(o))}>Accept</Button>
                    <Button small onPress={() => answerRequest(o, 'ignore')}>Ignore</Button>
                    <Button small onPress={() => blockPerson(o, () => loadInbox())}>Block</Button>
                    <Button small onPress={() => reportUser(o)}>⚑ Report</Button>
                  </View>
                </Card>
              );
            })}
          </>
        )}
        {requests.length > 0 && <Text style={styles.sectionTitle}>Chats</Text>}
        {chats.length === 0 && <Card><Text style={styles.body}>No private messages yet.</Text></Card>}
        {chats.map(c => {
          const mine = c.user_id === myId;
          const o = other(c);
          const isNew = !mine && c.id > (dmSeen[c.convo_id] || 0);
          const waiting = c.status === 'pending' && c.initiator_id === myId;
          return (
            <View key={c.convo_id} style={styles.courseCard}>
              <TouchableOpacity onPress={() => openDm(o)} activeOpacity={0.8}>
                <View style={styles.courseTop}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cardTitle}>{o.name}{isNew ? '  •' : ''}</Text>
                    <Text style={styles.muted} numberOfLines={1}>{mine ? 'You: ' : ''}{c.text}</Text>
                    {waiting && <Text style={styles.tiny}>Request sent — waiting for them to accept</Text>}
                  </View>
                  <Text style={styles.arrow}>›</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => clearChat(o)}>
                <Text style={styles.reportText}>Delete chat</Text>
              </TouchableOpacity>
            </View>
          );
        })}
        <Text style={styles.tiny}>Messages are stored on the app’s server so they can be delivered. Please don’t share passwords or private details. If someone bothers you, use Block or Report on their profile or in the chat.</Text>
      </>
    );
  };

  const renderDM = () => {
    if (!dmPeer) return renderCommunity();
    return (
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView ref={chatScroll} onContentSizeChange={() => chatScroll.current && chatScroll.current.scrollToEnd({ animated: true })} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <TouchableOpacity onPress={() => { setCommunityView('Messages'); setTab('Community'); }}>
            <Text style={styles.back}>‹ Back to messages</Text>
          </TouchableOpacity>
          <Header title={dmPeer.name} sub="Private conversation. Only the two of you can see it." />
          <View style={styles.rowWrap}>
            <Button small onPress={() => clearChat(dmPeer, () => { setDmMessages([]); setCommunityView('Messages'); setTab('Community'); })}>Delete chat</Button>
            <Button small onPress={() => reportUser(dmPeer)}>⚑ Report user</Button>
            <Button small onPress={() => blockPerson(dmPeer, () => { setDmMessages([]); setCommunityView('Messages'); setTab('Community'); })}>Block</Button>
          </View>
          {dmInfo && dmInfo.status === 'pending' && dmInfo.initiator !== myId && (
            <Card>
              <Text style={styles.cardTitle}>{dmPeer.name} wants to message you</Text>
              <Text style={styles.muted}>Accept to start chatting, or ignore if you don’t know them.</Text>
              <View style={styles.rowWrap}>
                <Button small active onPress={() => answerRequest(dmPeer, 'accept')}>Accept</Button>
                <Button small onPress={() => answerRequest(dmPeer, 'ignore', () => { setCommunityView('Messages'); setTab('Community'); })}>Ignore</Button>
              </View>
            </Card>
          )}
          {dmMessages.length === 0 && <Card><Text style={styles.body}>Say hello to {dmPeer.name}!</Text></Card>}
          {dmMessages.map(m => (
            <View key={m.id} style={m.user_id === myId ? styles.userBubble : styles.botBubble}>
              <Text style={styles.body}>{m.text}</Text>
            </View>
          ))}
        </ScrollView>
        {dmInfo && dmInfo.initiator === myId && (dmInfo.status === 'ignored' || (dmInfo.status === 'pending' && dmMessages.some(m => m.user_id === myId))) ? (
          <View style={styles.chatComposer}>
            <Text style={styles.tiny}>{dmInfo.status === 'ignored' ? 'This person isn’t accepting messages from you.' : 'Message request sent. You can send more once they accept.'}</Text>
          </View>
        ) : (
          <View style={styles.chatComposer}>
            <TextInput
              style={[styles.input, { flex: 1, marginBottom: 0 }]}
              placeholder="Write a private message..." placeholderTextColor={MUTED} maxLength={300}
              value={dmDraft} onChangeText={setDmDraft} onSubmitEditing={sendDm} returnKeyType="send"
            />
            <TouchableOpacity style={styles.sendButton} onPress={sendDm}>
              <Text style={styles.sendButtonText}>Send</Text>
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAvoidingView>
    );
  };

  const renderTutor = () => (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView ref={chatScroll} onContentSizeChange={() => chatScroll.current && chatScroll.current.scrollToEnd({ animated: true })} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Header title="AI tutor" sub="Practise conversation and get gentle corrections." />
        <Text style={styles.label}>Dialect</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
          {COURSES.map(c => c.name).map(t => (
            <TouchableOpacity
              key={t} style={[styles.filter, tutorDialect === t && styles.filterActive]}
              onPress={() => { if (t !== tutorDialect) { setTutorDialect(t); setTutorMessages([]); } }}
            >
              <Text style={{ color: tutorDialect === t ? BG : WHITE, fontWeight: '700' }}>{t}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        {!API_URL && <Card><Text style={styles.body}>The tutor needs the server. Add your Worker address to API_URL in App.js.</Text></Card>}
        {tutorMessages.length === 0 && (
          <Card>
            <Text style={styles.body}>Ask me anything about {tutorDialect}, or pick a starter:</Text>
            <View style={[styles.rowWrap, { marginTop: 8 }]}>
              {TUTOR_STARTERS.map(t => <Button key={t} small onPress={() => sendTutor(t)}>{t}</Button>)}
            </View>
          </Card>
        )}
        {tutorMessages.map((m, i) => (m.role === 'user' ? (
          <View key={i} style={styles.userBubble}><Text style={styles.body}>{m.content}</Text></View>
        ) : (
          <View key={i} style={styles.botBubble}>
            {m.content.split('\n').map((line, j) => (line.trim().startsWith('AR:')
              ? <Text key={j} style={styles.arabicSmall}>{line.trim().slice(3).trim()}</Text>
              : <Text key={j} style={styles.body}>{line}</Text>))}
            {!!arLines(m.content) && <Button small onPress={() => say(arLines(m.content), tutorDialect)}>🔊 Listen</Button>}
          </View>
        )))}
        {tutorBusy && <View style={styles.botBubble}><Text style={styles.muted}>Thinking…</Text></View>}
        <Text style={styles.tiny}>The tutor is an AI. It can make mistakes, and dialects vary by country, city and family, so check with native speakers in Language exchange.</Text>
      </ScrollView>
      <View style={styles.chatComposer}>
        <TextInput
          style={[styles.input, { flex: 1, marginBottom: 0 }]}
          placeholder="Write to your tutor..." placeholderTextColor={MUTED} maxLength={500}
          value={tutorDraft} onChangeText={setTutorDraft} onSubmitEditing={() => sendTutor()} returnKeyType="send"
        />
        <TouchableOpacity style={styles.sendButton} onPress={() => sendTutor()}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );

  // All hooks are above this line, so it is safe to return early here.
  if (showIntro || !hydrated) return <Splash />;

  /* ───────────── Screen routing ───────────── */
  const screens = {
    Home: renderHome, Survey: renderSurvey, Learn: renderLearn, Placement: renderPlacement, Lesson: renderLesson, Practice: () => (flow ? <View /> : renderLesson()), Speed: renderSpeed, Test: renderTest,
    Community: renderCommunity, Chat: renderChat, DM: renderDM, Tutor: renderTutor, Exchange: renderExchange,
    ProfileView: renderProfileView, Profile: renderProfile, Privacy: renderPrivacy, Words: renderWords, Stats: renderStats, Invite: renderInvite
  };
  const screen = hydrated ? (screens[tab] || renderHome)() : null;

  // Highlight the parent tab when inside a sub-screen
  const activeTab = { Survey: 'Home', Lesson: 'Learn', Practice: 'Learn', Speed: 'Learn', Test: 'Learn', Placement: 'Learn', Chat: 'Community', DM: 'Community', Privacy: 'Profile', Words: 'Learn', Invite: 'Home', ProfileView: profileBack }[tab] || tab;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={BG} />
      <LettersGuide visible={lettersOpen} onClose={() => setLettersOpen(false)} onSay={t => say(t, 'Egyptian Arabic', false, true)} />
      <View style={[styles.topbar, isIOSWeb() && isStandalone() ? { paddingTop: 36 } : null]}>
        {LOGO && USE_IMAGE_LOGO ? (
          <Image source={LOGO} style={styles.topLogo} resizeMode="contain" accessibilityLabel="Beyt Al-Lahjat" />
        ) : (
          <>
            <Text style={styles.brand}>BEYT <Text style={{ color: Y }}>AL-LAHJAT</Text></Text>
            <Text style={styles.topSub}>LEARN · CONNECT · SHARE</Text>
          </>
        )}
      </View>
      {!!chalAlert && !['Practice', 'Speed', 'Test', 'Placement'].includes(tab) && !(tab === 'Community' && communityView === 'Challenges' && chal.view === 'list')
        && chal.list.some(c => c.id === chalAlert.id && (chalAlert.kind === 'result' ? c.status === 'done' && !c.seen : c.status === 'open' && c.i_am_challenged && !c.my_done)) && (() => {
        const ac = chalAlert.c; const who = (ac.other && ac.other.name) || 'Someone';
        const go = () => { setChalAlert(null); openChallenges(null); if (chalAlert.kind === 'result') viewChallengeResult(ac); };
        const res = ac.result === 'win' ? 'You won! 🏆' : ac.result === 'draw' ? 'It’s a draw' : 'So close, see the result';
        return (
          <View style={{ marginHorizontal: 12, marginTop: 6, backgroundColor: '#3A3210', borderWidth: 2, borderColor: Y, borderRadius: 16, paddingVertical: 8, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ fontSize: 22, marginRight: 10 }}>⚔️</Text>
            <TouchableOpacity style={{ flex: 1 }} activeOpacity={0.8} onPress={go}>
              <Text style={{ color: '#fff', fontWeight: '800' }} numberOfLines={1}>{chalAlert.kind === 'result' ? `${who} played your challenge` : `${who} challenged you`}</Text>
              <Text style={{ color: MUTED, fontSize: 11 }}>{chalAlert.kind === 'result' ? res : `${ac.course} · tap to play`}</Text>
            </TouchableOpacity>
            <Button small active onPress={go}>{chalAlert.kind === 'result' ? 'See' : 'Play'}</Button>
            <TouchableOpacity onPress={() => setChalAlert(null)} style={{ paddingLeft: 10 }}><Text style={{ color: MUTED, fontSize: 18 }}>✕</Text></TouchableOpacity>
          </View>
        );
      })()}
      <View style={{ flex: 1 }}>{screen}</View>
      <View style={styles.nav}>
        {(isAdmin ? [...NAV, ['Stats', '▥']] : NAV).map(([name, icon]) => (
          <TouchableOpacity key={name} onPress={() => goTab(name)} style={styles.navItem}>
            <View style={styles.navIconBox}><NavIcon name={name} glyph={icon} color={activeTab === name ? Y : MUTED} /></View>
            <Text numberOfLines={1} style={[styles.navText, { color: activeTab === name ? Y : MUTED }]}>{name}{name === 'Community' && unread > 0 ? ' •' : ''}{name === 'Community' && pendingChal > 0 ? <Text style={{ color: '#E5604A' }}> ⚔️{pendingChal}</Text> : null}{name === 'Profile' && hints.unlockNote ? <Text style={{ color: '#E5604A' }}> •</Text> : null}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {onboarded && tab === 'Practice' && flow && (flow.summary
        ? renderPractice()
        : (() => {
          const fc = ALL_COURSES.find(x => x.name === flow.course);
          return <LessonStage onAsk={askAbout} key={`${flow.course}-${flow.idx}`} flow={flow} c={fc} l={fc.lessons[flow.idx]} say={say} autoVoice={autoVoice} noListen={noListen} onToggleListen={() => setNoListen(v => !v)} sfxOff={!!hints.sfxOff}
            onToggleSfx={() => setHints(h => ({ ...h, sfxOff: !h.sfxOff }))} onLeave={leaveFlow} onNext={flowNext} onCombo={n => setFlow(f => (f ? { ...f, maxCombo: Math.max(f.maxCombo || 0, n) } : f))} />;
        })())}
      {onboarded && gram && (
        <GrammarStage key={`${gram.course}-${gram.practice != null ? 'p' + gram.practice : 'g' + gram.idx}`} course={gram.course} lessonIdx={gram.idx}
          lessonOverride={gram.practice != null ? buildPracticeLesson(gram.course, gram.practice) : undefined} sfxOff={!!hints.sfxOff} onToggleSfx={() => setHints(h => ({ ...h, sfxOff: !h.sfxOff }))}
          award={award} onComplete={() => setCompleted(p => ({ ...p, [gram.practice != null ? `${gram.course}-p${gram.practice}` : `${gram.course}-g${gram.idx}`]: true }))} onBack={() => setGram(null)}
          onLeave={() => showDialog(gl('leaveT'), gl('leaveB'), [{ text: gl('stay') }, { text: gl('leave'), primary: true, onPress: () => setGram(null) }])} />
      )}
      {!onboarded && renderOnboarding()}
      {onboarded && tab === 'Community' && chal.view === 'play' && chal.active && (
        <BattleGame key={`c${chal.active.id}`} kind="solo" active={chal.active} flag={(ALL_COURSES.find(c => c.name === chal.active.course) || {}).flag || ''}
          youName={profileName || 'You'} info={chal.active.info || {}} say={say} sfxOff={!!hints.sfxOff} onToggleSfx={() => setHints(h => ({ ...h, sfxOff: !h.sfxOff }))}
          check={(q, pick) => api(`/api/challenges/${chal.active.id}/check`, { method: 'POST', body: { q, pick } })}
          onDone={answers => submitChallenge(chal.active, answers)}
          onExit={() => showDialog('Leave the battle?', 'Answers you have already locked in stay locked. You can come back and finish it before it expires.', [{ text: 'Keep playing' }, { text: 'Leave', onPress: () => setChal(c => ({ ...c, view: 'list', active: null })) }])} />
      )}
      {onboarded && tab === 'Community' && grp.view === 'play' && grp.active && (
        <BattleGame key={`g${grp.active.id}`} kind="group" active={grp.active} flag={(ALL_COURSES.find(c => c.name === grp.active.course) || {}).flag || ''}
          youName={profileName || 'You'} info={grp.active.info || {}} say={say} sfxOff={!!hints.sfxOff} onToggleSfx={() => setHints(h => ({ ...h, sfxOff: !h.sfxOff }))}
          check={(q, pick) => api(`/api/groups/${grp.active.id}/check`, { method: 'POST', body: { q, pick } })}
          onDone={answers => submitGroup(grp.active, answers)}
          onExit={() => showDialog('Leave the battle?', 'Answers you have already locked in stay locked. You can come back and finish it before it expires.', [{ text: 'Keep playing' }, { text: 'Leave', onPress: () => setGrp(g => ({ ...g, view: 'list', active: null })) }])} />
      )}
      {onboarded && howOpen && <BattleHow onClose={() => { setHowOpen(false); setHints(h => ({ ...h, tourBattles: true })); }} />}
      {onboarded && (tab === 'Community' || tab === 'Exchange') && !hints['tour' + tab] && (() => {
        const cc = ALL_COURSES.find(c => c.name === (profileDialect || course)) || ALL_COURSES[0];
        return <TabIntro key={tab} kind={tab} phrase={cc.lessons[0].phrase} meaning={cc.lessons[0].meaning} onClose={() => setHints(h => ({ ...h, ['tour' + tab]: true }))} />;
      })()}
      {!!unlock && (
        <UnlockCelebration data={unlock} step={unlockStep} setStep={setUnlockStep} look={myStyle}
          onWear={wearNote} onMore={() => { setUnlock(null); setFlow(null); setSpeed(null); setCourse(null); openLook(); }} onClose={() => setUnlock(null)} />
      )}
      {!!courseCele && (
        <CourseComplete data={courseCele} step={courseStep} setStep={setCourseStep}
          onClose={() => setCourseCele(null)}
          onContinue={() => { award(100); setCourseStep(1); }}
          onWear={() => { chooseStyle({ badge: 'graduate', avatar: 'scroll' }); setHints(h => (h.unlockNote ? { ...h, unlockNote: null } : h)); }}
          onGames={() => { const c = courseCele.course; setCourseCele(null); setFlow(null); startSpeed(c); }}
          onNatives={() => { setCourseCele(null); goTab('Exchange'); }}
          onChallenge={() => { setCourseCele(null); openChallenges(null); }} />
      )}
      <Modal transparent visible={!!ask} animationType="fade" onRequestClose={() => setAsk(null)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Ask the community</Text>
            <Text style={styles.muted}>This posts a question in Community. Edit it first if you like. Your lesson stays where it is.</Text>
            <TextInput style={[styles.input, { minHeight: 110, textAlignVertical: 'top', marginTop: 8 }]} multiline maxLength={500} placeholderTextColor={MUTED}
              value={ask ? ask.text : ''} onChangeText={t => setAsk(a => (a ? { ...a, text: t } : a))} />
            <View style={styles.modalActions}>
              <Button small onPress={() => setAsk(null)}>Cancel</Button>
              <Button small active disabled={busy} onPress={sendAsk}>{busy ? 'Posting…' : 'Post question'}</Button>
            </View>
          </View>
        </View>
      </Modal>
      {!!cToast && (
        <View pointerEvents="none" style={{ position: 'absolute', top: 70, left: 0, right: 0, alignItems: 'center', zIndex: 90 }}>
          <PopIn key={`ct${cToast.id}`}><View style={{ backgroundColor: Y, borderRadius: 18, paddingHorizontal: 16, paddingVertical: 8 }}><Text style={{ color: BG, fontWeight: '900', fontSize: 14 }}>{cToast.text}</Text></View></PopIn>
        </View>
      )}
      {!!firstStep && onboarded && (
        <>
          {firstStep === 'about' && (
            <AboutStep name={profileName} nameLocked country={aboutDraft.country} speaks={aboutDraft.speaks}
              onPick={c => setAboutDraft(d => ({ country: c[0], speaks: c[2] }))}
              onSpeaks={v => setAboutDraft(d => ({ ...d, speaks: v }))}
              onContinue={saveAbout} onSkip={skipAbout} skipLabel={aboutOnly ? 'I’d rather not say' : undefined} />
          )}
          {firstStep === 'remind' && (
            <RemindStep hour={remindHour} onHour={setRemindHour} busy={notifBusy} streak={streak}
              onYes={remindYes} onLater={() => { if (remindOnly) { setRemindOnly(false); setFirstStep(null); } else setFirstStep('friend'); }} />
          )}
          {firstStep === 'install' && (
            <InstallStep platform={isIOSWeb() ? 'ios' : 'android'} canPrompt={!!installEvt}
              onInstall={async () => { await doInstall(); endFirst(); }} onDone={endFirst} onSkip={endFirst} />
          )}
          {firstStep === 'friend' && (
            <StepShell bottom={(
              <>
                <Button active onPress={() => { const u = inviteUrl(); const t = encodeURIComponent(`Come and learn Arabic dialects with me on Beyt Al-Lahjat. A free prototype: ${u}`); if (isWeb) window.open(`https://wa.me/?text=${t}`, '_blank'); giveShareBonus(); endFirst(); }}>Send a friend a challenge</Button>
                <TouchableOpacity onPress={() => (iosNeedsInstall() || (isWeb && installEvt && !isStandalone()) ? afterRemind() : endFirst())}><Text style={[styles.linkSmall, { textAlign: 'center', color: MUTED }]}>Maybe later</Text></TouchableOpacity>
              </>
            )}>
              <Text style={[styles.onbTitle, { textAlign: 'center', marginTop: 20 }]}>Learning is easier with a friend</Text>
              <Text style={[styles.muted, { textAlign: 'center', marginBottom: 18 }]}>Send a link. When they join, you both get XP, and you can battle each other.</Text>
              <Card style={{ alignItems: 'center' }}>
                <Text style={styles.eyebrow}>TOMORROW</Text>
                <Text style={styles.body}>Lesson 2 is waiting for you. Come back to keep your streak.</Text>
              </Card>
            </StepShell>
          )}
        </>
      )}
      <Dialog dialog={dialog} onClose={closeDialog} />
    </SafeAreaView>
  );
}

/* ───────────── Styles ───────────── */
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  topLogo: { width: 150, height: 54, marginLeft: -6 },
  topbar: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: '#4A431A' },
  brand: { fontSize: 20, fontWeight: '900', letterSpacing: 1.5, color: WHITE },
  topSub: { fontSize: 9, color: MUTED, letterSpacing: 2, marginTop: 4 },
  content: { padding: 18, paddingBottom: 35 },
  wordRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#3A3416' },
  wordAr: { fontSize: 20, color: WHITE, fontWeight: '700', textAlign: 'left' },
  wordTr: { fontSize: 13, color: Y, marginTop: 2 },
  wordEn: { fontSize: 13, color: MUTED, marginTop: 2 },
  xpToast: { alignSelf: 'center', marginTop: 10, backgroundColor: Y, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 6 },
  xpToastText: { color: BG, fontWeight: '900', fontSize: 15 },
  stickyBar: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 18, paddingTop: 8, paddingBottom: 8, backgroundColor: BG, borderTopWidth: 1, borderTopColor: '#3A3416' },
  header: { marginBottom: 20 },
  heading: { fontSize: 32, fontWeight: '900', color: WHITE, marginTop: 4, letterSpacing: -0.5 },
  stepQuestion: { fontSize: 20, fontWeight: '900', color: WHITE, lineHeight: 27, marginTop: 4 },
  stageFull: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, zIndex: 55, backgroundColor: BG },
  stageCard: { backgroundColor: CARD, borderRadius: 16, borderWidth: 1, borderColor: '#4A431A', padding: 16 },
  muted: { fontSize: 13, color: MUTED, lineHeight: 20, marginTop: 4 },
  tiny: { fontSize: 11, color: MUTED, marginTop: 7, lineHeight: 17 },
  hero: { backgroundColor: Y, borderRadius: 18, padding: 22, marginBottom: 16 },
  onbFull: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: BG, zIndex: 50 },
  onbYellow: { flex: 1, backgroundColor: Y },
  onbContent: { padding: 20, paddingTop: 28, paddingBottom: 40, maxWidth: 520, width: '100%', alignSelf: 'center' },
  onbTitle: { fontSize: 26, fontWeight: '900', color: WHITE, marginBottom: 14, lineHeight: 32 },
  onbChoice: { flexDirection: 'row', alignItems: 'center', backgroundColor: CARD, borderWidth: 2, borderColor: '#5A5320', borderRadius: 14, padding: 14, marginBottom: 10 },
  onbChoiceOn: { borderColor: Y },
  onbChoiceTitle: { fontSize: 17, fontWeight: '900', color: WHITE },
  onbTick: { fontSize: 20, color: Y, fontWeight: '900', marginLeft: 10 },
  tabIntroBack: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, zIndex: 40, backgroundColor: BG },
  tabIntroSheet: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center' },
  onbHear: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#3A3416', alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  heroEyebrow: { fontSize: 10, fontWeight: '900', letterSpacing: 1.4, color: BG },
  heroTitle: { fontSize: 30, fontWeight: '900', color: BG, marginTop: 13, lineHeight: 35 },
  heroText: { fontSize: 14, color: '#252525', lineHeight: 22, marginTop: 10, marginBottom: 18 },
  button: { backgroundColor: '#383214', paddingVertical: 14, paddingHorizontal: 16, borderRadius: 14, alignItems: 'center', marginTop: 9, marginRight: 7, borderWidth: 1, borderColor: '#5A5320', borderBottomWidth: 3 },
  smallButton: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 12 },
  activeButton: { backgroundColor: Y, borderColor: '#B89F00' },
  disabledButton: { opacity: 0.4 },
  buttonText: { color: WHITE, fontWeight: '900', fontSize: 14 },
  stats: { flexDirection: 'row', marginBottom: 22 },
  stat: { flex: 1, backgroundColor: CARD, padding: 13, borderRadius: 12, alignItems: 'center', marginRight: 9 },
  statNumber: { fontSize: 25, fontWeight: '900', color: Y },
  sectionTitle: { fontSize: 19, fontWeight: '900', color: WHITE, marginTop: 17, marginBottom: 10 },
  sectionTitleFirst: { fontSize: 19, fontWeight: '900', color: WHITE, marginBottom: 6 },
  card: { backgroundColor: CARD, borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#4A431A' },
  courseCard: { backgroundColor: CARD, borderRadius: 14, padding: 15, marginBottom: 10, borderWidth: 1, borderColor: '#4A431A' },
  courseTop: { flexDirection: 'row', alignItems: 'center' },
  flag: { fontSize: 29, marginRight: 12 },
  cardTitle: { fontSize: 16, fontWeight: '800', color: WHITE },
  arrow: { fontSize: 28, color: Y },
  progressTrack: { height: 10, backgroundColor: '#3A3416', borderRadius: 10, overflow: 'hidden', marginTop: 13 },
  progressFill: { height: 10, backgroundColor: Y, borderRadius: 10 },
  progressText: { fontSize: 13, color: WHITE },
  back: { fontSize: 14, color: Y, marginBottom: 12 },
  eyebrow: { fontSize: 11, color: Y, fontWeight: '900', letterSpacing: 2, marginBottom: 10 },
  phraseBox: { backgroundColor: '#242000', borderWidth: 1, borderColor: Y, borderRadius: 16, padding: 20, marginBottom: 12, alignItems: 'center' },
  arabic: { fontSize: 34, color: WHITE, textAlign: 'center', marginVertical: 10, writingDirection: 'rtl' },
  phraseEn: { fontSize: 30, fontWeight: '800', color: WHITE, textAlign: 'center', marginVertical: 10 },
  phraseEnSmall: { fontSize: 22, fontWeight: '700', color: WHITE, textAlign: 'left', marginBottom: 8 },
  arabicSmall: { fontSize: 27, color: WHITE, textAlign: 'right', marginBottom: 8, writingDirection: 'rtl' },
  arabicOption: { fontSize: 18, writingDirection: 'rtl', textAlign: 'right' },
  translit: { fontSize: 15, color: Y, textAlign: 'center', marginBottom: 7 },
  translitBig: { fontSize: 20, fontWeight: '800', color: Y, textAlign: 'center', marginBottom: 7 },
  translitHero: { fontSize: 32, fontWeight: '900', color: Y, textAlign: 'center', marginTop: 8, marginBottom: 4 },
  meaning: { fontSize: 16, color: WHITE, textAlign: 'center' },
  body: { fontSize: 14, color: WHITE, lineHeight: 22, marginTop: 7 },
  quizCard: { backgroundColor: '#2E2A12', borderWidth: 3, borderColor: '#6E6630', borderRadius: 16, padding: 16, marginBottom: 14 },
  correctGlow: { backgroundColor: '#06391C', borderColor: '#00FF66' },
  wrongGlow: { backgroundColor: '#3D1010', borderColor: '#FF3030' },
  option: { padding: 14, borderWidth: 1, borderColor: '#6E6630', borderRadius: 10, marginTop: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#383214' },
  optionPicked: { borderColor: Y, backgroundColor: '#3A3010' },
  optionCorrect: { backgroundColor: '#08752D', borderColor: '#00FF66', borderWidth: 2 },
  optionWrong: { backgroundColor: '#8A1717', borderColor: '#FF3030', borderWidth: 2 },
  optionSelected: { backgroundColor: '#3D3500', borderColor: Y, borderWidth: 2 },
  optionText: { color: WHITE, fontSize: 14, fontWeight: '600', flex: 1 },
  optionChosenText: { color: WHITE, fontWeight: '900' },
  optionMark: { fontSize: 22, fontWeight: '900', color: WHITE, marginLeft: 10 },
  feedbackBox: { padding: 15, borderRadius: 10, marginTop: 15 },
  feedbackCorrect: { backgroundColor: '#064D22', borderWidth: 2, borderColor: '#00FF66' },
  feedbackWrong: { backgroundColor: '#651313', borderWidth: 2, borderColor: '#FF3030' },
  feedbackTitle: { fontSize: 19, fontWeight: '900', color: WHITE },
  feedbackText: { fontSize: 14, color: WHITE, lineHeight: 21, marginTop: 6 },
  gameTile: { padding: 12, borderWidth: 1, borderColor: '#6E6630', borderRadius: 10, marginTop: 8, backgroundColor: '#383214', minHeight: 50, justifyContent: 'center' },
  gameTileText: { color: WHITE, fontSize: 14, fontWeight: '700', textAlign: 'center' },
  gameTileAr: { fontSize: 18, writingDirection: 'rtl' },
  gameTileSub: { fontSize: 12, color: Y, textAlign: 'center', marginTop: 2 },
  gameTileSel: { borderColor: Y, borderWidth: 2, backgroundColor: '#2B2800' },
  gameTileDone: { borderColor: '#00FF66', backgroundColor: '#06391C', opacity: 0.7 },
  gameTileBad: { borderColor: '#FF3030', backgroundColor: '#651313' },
  gameChip: { paddingVertical: 10, paddingHorizontal: 14, margin: 4, marginTop: 4, minHeight: 0 },
  gameChipGhost: { borderWidth: 1, borderColor: '#4A431A', borderRadius: 10, backgroundColor: '#161616', opacity: 0.35, padding: 10, paddingHorizontal: 14 },
  buildLine: { minHeight: 64, flexWrap: 'wrap', alignItems: 'center', borderWidth: 2, borderColor: '#444', borderStyle: 'dashed', borderRadius: 12, padding: 6, marginBottom: 12 },
  buildOk: { borderColor: '#00FF66', backgroundColor: '#06391C' },
  buildBad: { borderColor: '#FF3030', backgroundColor: '#3D1010' },
  buildBank: { flexWrap: 'wrap', justifyContent: 'center', marginBottom: 8 },
  rtlText: { writingDirection: 'rtl', textAlign: 'right', fontSize: 17 },
  levelTrack: { height: 16, borderRadius: 8, backgroundColor: '#3A3416', overflow: 'hidden', borderWidth: 1, borderColor: '#444' },
  levelFill: { height: '100%', backgroundColor: Y, borderRadius: 8 },
  levelUpBanner: { backgroundColor: Y, borderRadius: 12, padding: 12, marginBottom: 12 },
  levelUpText: { color: BG, fontSize: 16, fontWeight: '900', textAlign: 'center' },
  levelUpSub: { color: BG, fontSize: 13, fontWeight: '700', textAlign: 'center', marginTop: 4 },
  closeText: { color: Y, fontWeight: '900', fontSize: 14, marginTop: 6 },
  rewardBox: { marginTop: 12, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#444', backgroundColor: '#202020' },
  rewardTitle: { color: MUTED, fontSize: 12, fontWeight: '800', letterSpacing: 0.5, marginBottom: 4 },
  rewardList: { color: WHITE, fontSize: 15, fontWeight: '800' },
  completeButton: { backgroundColor: '#353535', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 16 },
  completeButtonActive: { backgroundColor: Y },
  completeButtonText: { color: WHITE, fontWeight: '900', fontSize: 14 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowWrap: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10 },
  input: { backgroundColor: CARD, borderWidth: 1, borderColor: '#5A5320', borderRadius: 10, padding: 13, color: WHITE, fontSize: 16, marginBottom: 12 },
  label: { fontSize: 12, color: Y, fontWeight: '800', marginTop: 8, marginBottom: 5 },
  postHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  postMeta: { fontSize: 13, color: WHITE, fontWeight: '800' },
  tag: { fontSize: 10, color: BG, backgroundColor: Y, paddingHorizontal: 9, paddingVertical: 5, borderRadius: 20, fontWeight: '900', overflow: 'hidden' },
  like: { fontSize: 12, color: Y, marginTop: 13, fontWeight: '700' },
  reportText: { fontSize: 12, color: BAD, marginTop: 13, fontWeight: '700' },
  filter: { backgroundColor: CARD, padding: 10, borderRadius: 20, marginRight: 7, borderWidth: 1, borderColor: '#444' },
  filterActive: { backgroundColor: Y, borderColor: Y },
  personRow: { flexDirection: 'row', alignItems: 'center' },
  personFlag: { fontSize: 34, marginRight: 12 },
  profileIcon: { fontSize: 45, textAlign: 'center', marginBottom: 8 },
  yellowText: { fontSize: 15, color: Y, fontWeight: '900', marginTop: 14 },
  testLink: { marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#4A431A' },
  testLinkText: { color: Y, fontSize: 13, fontWeight: '800' },
  comment: { backgroundColor: '#383214', padding: 10, borderRadius: 9, marginTop: 8 },
  commentUser: { color: Y, fontSize: 12, fontWeight: '900' },
  chatComposer: { flexDirection: 'row', alignItems: 'center', padding: 12, backgroundColor: '#111', borderTopWidth: 1, borderTopColor: '#4A431A' },
  sendButton: { backgroundColor: Y, padding: 13, borderRadius: 10, marginLeft: 8 },
  sendButtonText: { color: BG, fontWeight: '900' },
  nav: { flexDirection: 'row', backgroundColor: '#111', borderTopWidth: 1, borderTopColor: '#303030', paddingTop: 8, paddingBottom: 8, paddingHorizontal: 2 },
  navItem: { alignItems: 'center', flex: 1, minWidth: 0 },
  navIconBox: { width: 30, height: 28, alignItems: 'center', justifyContent: 'center' },
  navText: { fontSize: 10, fontWeight: '700', marginTop: 3, textAlign: 'center' },
  userBubble: { backgroundColor: '#3D3500', borderColor: Y, borderWidth: 1, borderRadius: 14, padding: 12, marginBottom: 10, alignSelf: 'flex-end', maxWidth: '85%' },
  botBubble: { backgroundColor: CARD, borderColor: '#4A431A', borderWidth: 1, borderRadius: 14, padding: 12, marginBottom: 10, alignSelf: 'flex-start', maxWidth: '92%' },
  todayCard: { borderColor: Y, borderWidth: 1 },
  flame: { fontSize: 26, marginRight: 6 },
  streakNum: { fontSize: 36, fontWeight: '900', color: Y, lineHeight: 42 },
  streakLabel: { fontSize: 13, color: MUTED, fontWeight: '700' },
  xpLabel: { fontSize: 14, fontWeight: '900', color: WHITE },
  greeting: { fontSize: 26, fontWeight: '900', color: WHITE, marginTop: 4 },
  linkSmall: { fontSize: 13, color: Y, fontWeight: '800', marginTop: 12 },
  errorText: { color: BAD, fontSize: 12, marginTop: -6, marginBottom: 8 },
  levelText: { fontSize: 18, fontWeight: '900', color: WHITE },
  weekRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 },
  weekCol: { alignItems: 'center', flex: 1 },
  weekLetter: { fontSize: 10, color: MUTED, fontWeight: '800', marginBottom: 5 },
  dayDot: { width: 30, height: 30, borderRadius: 15, borderWidth: 1, borderColor: '#444', alignItems: 'center', justifyContent: 'center', backgroundColor: '#222' },
  dayDotOn: { backgroundColor: Y, borderColor: Y },
  dayDotFrozen: { borderColor: '#6EC6FF', backgroundColor: '#12222E' },
  dayDotToday: { borderColor: Y, borderWidth: 2 },
  dayDotText: { fontSize: 13, fontWeight: '900', color: '#9FD8FF' },
  badge: { borderWidth: 1, borderColor: '#444', borderRadius: 20, paddingHorizontal: 11, paddingVertical: 7, marginRight: 7, marginTop: 7, backgroundColor: '#222' },
  badgeOn: { backgroundColor: Y, borderColor: Y },
  badgeText: { color: MUTED, fontSize: 12, fontWeight: '800' },
  splash: { flex: 1, backgroundColor: SPLASH_BG, alignItems: 'center', justifyContent: 'center' },
  splashCenter: { width: '88%', alignItems: 'center' },
  splashLogo: { width: '100%', height: 130, maxWidth: 360 },
  splashArabic: { color: Y, fontSize: 40, fontWeight: '900', marginBottom: 10 },
  splashBrand: { color: WHITE, fontSize: 30, fontWeight: '900', letterSpacing: 3 },
  tagline: { color: Y, fontSize: 11, fontWeight: '800', letterSpacing: 3, marginTop: 22 },
  loadingTrack: { position: 'absolute', bottom: 55, width: 140, height: 4, borderRadius: 4, backgroundColor: '#4A431A', overflow: 'hidden' },
  loadingFill: { height: 4, backgroundColor: Y },
  banner: { backgroundColor: '#2A2400', borderWidth: 1, borderColor: Y, borderRadius: 10, padding: 12, marginBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  bannerText: { color: WHITE, fontSize: 12, lineHeight: 18, flex: 1 },
  bannerLink: { color: Y, fontWeight: '900', marginLeft: 12 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'center', padding: 24 },
  modalBox: { backgroundColor: CARD, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: '#4A431A' },
  modalTitle: { fontSize: 19, fontWeight: '900', color: WHITE },
  modalActions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end', marginTop: 14 }
});
