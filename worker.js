// ============================================================================
// Multi-Channel Giveaway Bot Pro (Perks-Style 9-Step Wizard)
// Cloudflare Workers + BOT_KV + Cron Auto-Winner Edition
// Features:
// - 4 Languages: English (en), বাংলা (bn), हिन्दी (hi), العربية (ar)
// - 9-Step Guided Wizard:
//   1/9 Chat (Native Pick Channel/Group or @username/ID)
//   2/9 Prize (Text or Photo/Video caption)
//   3/9 Winners (1 / 2 / 5 / custom)
//   4/9 Duration (1d / 3d / 7d / custom e.g. 10m, 12h, 5d)
//   5/9 Extra Required Chats (Required or Optional +1 bonus entry)
//   6/9 Who Can Enter (Referrals, Telegram Premium, Name Contains)
//   7/9 Entry Method (In Post / In Bot / In Bot + Math Captcha)
//   8/9 Post Customization (Language, Button text, Hosted by, Notes, Notify)
//   9/9 Review & Publish (Live preview + quick edit + Publish)
// - Mandatory Master Force-Join Channel (Bot Owner's channel on ALL giveaways)
// - Partner Admin Delegation (Manage Giveaways: End Now, Reroll, Delete)
// - Owner Global Panel (/admin: Stats, Master Force-Join, Broadcast)
// - Automatic Random Weighted Winner Selection via Cron (* * * * *)
// - Official Colored Telegram Buttons (primary, success, danger)
// ============================================================================

const MEM = new Map();

// ============================================================================
// Localization Dictionary (4 Languages)
// ============================================================================
const LANG_NAMES = {
  en: "🇬🇧 English",
  bn: "🇧🇩 বাংলা",
  hi: "🇮🇳 हिन्दी",
  ar: "🇸🇦 العربية",
};
const LANG_ORDER = ["en", "bn", "hi", "ar"];

const I18N = {
  en: {
    welcome: (n) => `👋 <b>Welcome, ${esc(n)}!</b>\nCreate powerful giveaways in seconds with auto-winner selection & Force-Join.`,
    start_new: "🎁 Start New Giveaway",
    manage: "🔥 Manage Giveaways",
    admin_btn: "🛠 Owner Panel",
    lang_btn: "🌐 Language",
    back: "⬅️ Back",
    cont: "✅ Continue",
    cancel: "❌ Cancel",
    save_close: "💾 Save & Close",
    pick_group: "👥 Pick group",
    pick_channel: "📢 Pick channel",
    join_btn: "🎉 Join Giveaway",
    ended_btn: "🏆 Giveaway Ended",
    step1: "<b>1/9 | Chat</b>\nChoose where to post using the buttons below, or send a chat <code>@username</code> or ID (<code>-100...</code>).",
    step2: "<b>2/9 | Prize</b>\nSend the prize description as text, or send a <b>Photo/Video</b> with caption.",
    step3: (w) => `<b>3/9 | Winners</b>\n<b>${w}</b> selected. Tap below or type a number.`,
    step4: (d) => `<b>4/9 | Duration</b>\n<b>${d}</b> selected. Tap below or type a duration (e.g. <code>10m</code>, <code>12h</code>, <code>7d</code>).`,
    step5: "<b>5/9 | Other Required Chats</b>\nAdd extra channels/groups (send <code>@username</code> or ID). Owner's master channel is always enforced automatically.",
    step6: "<b>6/9 | Who Can Enter</b>\nConfigure optional rules and bonus entries:",
    step7: "<b>7/9 | Entry Method</b>\nChoose how users participate:\n<i>Bot entry works even on forwarded posts!</i>",
    step8: "<b>8/9 | Giveaway Post</b>\nCustomize the look, language, and notifications:",
    step9: "<b>9/9 | Review & Publish</b>\nCheck your giveaway below and tap <b>Publish</b> when ready:",
    to_participate: "To Participate",
    join_prefix: "Join",
    tap_join: "Tap the button below to join",
    participants: "Participants",
    winners: "Winners",
    ends_in: "Ends",
    hosted_by: "Hosted by",
    winners_title: "🏆 <b>GIVEAWAY ENDED — WINNERS!</b>",
    prize_lbl: "Prize",
    no_participants: "<i>No valid participants joined.</i>",
    entry_ok: "✅ Entry recorded! Good luck!",
    entry_dup: "ℹ️ You have already joined this giveaway!",
    gw_ended: "⛔ This giveaway has already ended.",
    must_join: "🔒 Please join the required channel(s) first:",
    need_premium: "⭐ This giveaway is for Telegram Premium users only.",
    need_name: (t) => `🏷 Your Telegram name must contain "${t}" to enter.`,
    captcha_prompt: (q) => `🤖 <b>Quick Check:</b> What is <b>${q}</b>?\nTap the right answer to confirm your entry:`,
    captcha_wrong: "❌ Wrong answer! Try again.",
    invite_friends: "👥 Invite Friends (+1 Entry)",
    ref_msg: (link) => `✅ <b>Entry recorded!</b>\n\n🔗 Share your referral link to earn extra chances:\n<code>${esc(link)}</code>`,
    published: (ch) => `🚀 <b>Giveaway published to <code>${esc(ch)}</code>!</b>`,
    saved_draft: "💾 Draft saved! You can resume later from Start New Giveaway.",
    no_active: "📭 You haven't created any giveaways yet.",
    manage_title: "🔥 <b>Your Giveaways</b>\nTap one to manage:",
    end_now: "🏁 End Now",
    reroll: "🔄 Reroll",
    del_gw: "🗑 Delete",
    active_lbl: "🟢 Active",
    ended_lbl: "🏁 Ended",
  },
  bn: {
    welcome: (n) => `👋 <b>স্বাগতম, ${esc(n)}!</b>\nকয়েক সেকেন্ডেই অটো-উইনার ও Force-Join সহ প্রফেশনাল গিভঅ্যাওয়ে তৈরি করুন।`,
    start_new: "🎁 নতুন গিভঅ্যাওয়ে",
    manage: "🔥 গিভঅ্যাওয়ে ম্যানেজ",
    admin_btn: "🛠 ওনার প্যানেল",
    lang_btn: "🌐 ভাষা (Language)",
    back: "⬅️ পেছনে",
    cont: "✅ পরবর্তী ধাপ",
    cancel: "❌ বাতিল",
    save_close: "💾 সেভ করে বন্ধ",
    pick_group: "👥 গ্রুপ সিলেক্ট",
    pick_channel: "📢 চ্যানেল সিলেক্ট",
    join_btn: "🎉 গিভঅ্যাওয়েতে জয়েন",
    ended_btn: "🏆 গিভঅ্যাওয়ে শেষ",
    step1: "<b>1/9 | চ্যানেল/গ্রুপ</b>\nনিচের বাটন থেকে চ্যানেল বা গ্রুপ সিলেক্ট করুন, অথবা <code>@username</code> / ID (<code>-100...</code>) পাঠান।",
    step2: "<b>2/9 | পুরস্কার (Prize)</b>\nপুরস্কারের বিবরণ লিখে পাঠান, অথবা ক্যাপশনসহ একটি <b>ছবি/ভিডিও</b> দিন।",
    step3: (w) => `<b>3/9 | উইনার সংখ্যা</b>\n<b>${w} জন</b> সিলেক্ট করা আছে। নিচে ট্যাপ করুন অথবা সংখ্যা লিখুন।`,
    step4: (d) => `<b>4/9 | সময়সীমা</b>\n<b>${d}</b> সিলেক্ট করা আছে। নিচে ট্যাপ করুন অথবা লিখুন (যেমন: <code>10m</code>, <code>12h</code>, <code>7d</code>)।`,
    step5: "<b>5/9 | অতিরিক্ত Force-Join চ্যানেল</b>\nচাইলে আরও চ্যানেল/গ্রুপের <code>@username</code> বা ID পাঠান। বট ওনারের মাস্টার চ্যানেল সবসময় অটো-যুক্ত থাকবে।",
    step6: "<b>6/9 | কারা অংশ নিতে পারবে</b>\nঐচ্ছিক শর্ত ও বোনাস এন্ট্রি সেট করুন:",
    step7: "<b>7/9 | এন্ট্রি পদ্ধতি</b>\nইউজাররা কীভাবে অংশ নেবে বেছে নিন:\n<i>বট এন্ট্রি ফরোয়ার্ড করা পোস্টেও কাজ করে!</i>",
    step8: "<b>8/9 | পোস্ট ডিজাইন</b>\nপোস্টের ভাষা, বাটনের নাম ও নোটিফিকেশন সেট করুন:",
    step9: "<b>9/9 | রিভিউ ও পাবলিশ</b>\nসবকিছু দেখে নিয়ে সবুজ <b>Publish</b> বাটনে ট্যাপ করুন:",
    to_participate: "অংশগ্রহণ করতে",
    join_prefix: "জয়েন করুন:",
    tap_join: "নিচের বাটনে ট্যাপ করে জয়েন করুন",
    participants: "অংশগ্রহণকারী",
    winners: "উইনার",
    ends_in: "শেষ হবে",
    hosted_by: "আয়োজক",
    winners_title: "🏆 <b>গিভঅ্যাওয়ে শেষ — বিজয়ীদের তালিকা!</b>",
    prize_lbl: "পুরস্কার",
    no_participants: "<i>কোনো অংশগ্রহণকারী পাওয়া যায়নি।</i>",
    entry_ok: "✅ আপনার এন্ট্রি সফল হয়েছে! শুভকামনা!",
    entry_dup: "ℹ️ আপনি আগেই এই গিভঅ্যাওয়েতে জয়েন করেছেন!",
    gw_ended: "⛔ এই গিভঅ্যাওয়েটি আগেই শেষ হয়ে গেছে।",
    must_join: "🔒 অংশ নিতে হলে আগে নিচের চ্যানেলগুলোতে জয়েন করুন:",
    need_premium: "⭐ এই গিভঅ্যাওয়েটি শুধু Telegram Premium ইউজারদের জন্য।",
    need_name: (t) => `🏷 অংশ নিতে আপনার নামে "${t}" লেখাটি থাকতে হবে।`,
    captcha_prompt: (q) => `🤖 <b>ছোট যাচাইকরণ:</b> <b>${q}</b> কত?\nসঠিক উত্তরে ট্যাপ করে এন্ট্রি নিশ্চিত করুন:`,
    captcha_wrong: "❌ ভুল উত্তর! আবার চেষ্টা করুন।",
    invite_friends: "👥 বন্ধুদের ইনভাইট (+1 এন্ট্রি)",
    ref_msg: (link) => `✅ <b>এন্ট্রি নিশ্চিত হয়েছে!</b>\n\n🔗 জেতার সুযোগ বাড়াতে এই লিংক বন্ধুদের শেয়ার করুন:\n<code>${esc(link)}</code>`,
    published: (ch) => `🚀 <b>গিভঅ্যাওয়ে পাবলিশ হয়েছে: <code>${esc(ch)}</code>!</b>`,
    saved_draft: "💾 ড্রাফট সেভ হয়েছে! পরে নতুন গিভঅ্যাওয়ে থেকে চালিয়ে নিতে পারবেন।",
    no_active: "📭 আপনার এখনো কোনো গিভঅ্যাওয়ে নেই।",
    manage_title: "🔥 <b>আপনার গিভঅ্যাওয়ে তালিকা</b>\nম্যানেজ করতে একটিতে ট্যাপ করুন:",
    end_now: "🏁 এখনই শেষ করুন",
    reroll: "🔄 নতুন উইনার (Reroll)",
    del_gw: "🗑 ডিলিট",
    active_lbl: "🟢 চালু",
    ended_lbl: "🏁 শেষ",
  },
  hi: {
    welcome: (n) => `👋 <b>स्वागत है, ${esc(n)}!</b>\nऑटो-विनर और Force-Join के साथ सेकंडों में गिवअवे बनाएं।`,
    start_new: "🎁 नया गिवअवे",
    manage: "🔥 गिवअवे मैनेज करें",
    admin_btn: "🛠 ओनर पैनल",
    lang_btn: "🌐 भाषा (Language)",
    back: "⬅️ पीछे",
    cont: "✅ आगे बढ़ें",
    cancel: "❌ रद्द करें",
    save_close: "💾 सेव और बंद",
    pick_group: "👥 ग्रुप चुनें",
    pick_channel: "📢 चैनल चुनें",
    join_btn: "🎉 गिवअवे में जुड़ें",
    ended_btn: "🏆 गिवअवे समाप्त",
    step1: "<b>1/9 | चैट</b>\nनीचे के बटन से चैनल/ग्रुप चुनें, या <code>@username</code> / ID भेजें।",
    step2: "<b>2/9 | इनाम (Prize)</b>\nइनाम का विवरण लिखें, या कैप्शन के साथ <b>फोटो/वीडियो</b> भेजें।",
    step3: (w) => `<b>3/9 | विजेता</b>\n<b>${w}</b> चुना गया। नीचे टैप करें या संख्या लिखें।`,
    step4: (d) => `<b>4/9 | समय</b>\n<b>${d}</b> चुना गया। नीचे टैप करें या लिखें (जैसे <code>10m</code>, <code>12h</code>, <code>7d</code>)।`,
    step5: "<b>5/9 | अतिरिक्त Force-Join चैट</b>\nअन्य चैनल/ग्रुप का <code>@username</code> भेजें। ओनर का मास्टर चैनल हमेशा अनिवार्य रहेगा।",
    step6: "<b>6/9 | कौन भाग ले सकता है</b>\nवैकल्पिक नियम और बोनस एंट्री सेट करें:",
    step7: "<b>7/9 | एंट्री तरीका</b>\nयूजर्स कैसे जुड़ेंगे चुनें:",
    step8: "<b>8/9 | पोस्ट डिज़ाइन</b>\nभाषा, बटन नाम और नोटिफिकेशन सेट करें:",
    step9: "<b>9/9 | रिव्यू और पब्लिश</b>\nसब कुछ चेक करके हरा <b>Publish</b> बटन दबाएं:",
    to_participate: "भाग लेने के लिए",
    join_prefix: "जॉइन करें:",
    tap_join: "नीचे बटन पर टैप करके जुड़ें",
    participants: "प्रतिभागी",
    winners: "विजेता",
    ends_in: "समाप्त होगा",
    hosted_by: "आयोजक",
    winners_title: "🏆 <b>गिवअवे समाप्त — विजेता!</b>",
    prize_lbl: "इनाम",
    no_participants: "<i>कोई प्रतिभागी नहीं मिला।</i>",
    entry_ok: "✅ आपकी एंट्री दर्ज हो गई! शुभकामनाएँ!",
    entry_dup: "ℹ️ आप पहले ही जुड़ चुके हैं!",
    gw_ended: "⛔ यह गिवअवे समाप्त हो चुका है।",
    must_join: "🔒 भाग लेने के लिए पहले इन चैनलों से जुड़ें:",
    need_premium: "⭐ यह गिवअवे केवल Telegram Premium यूजर्स के लिए है।",
    need_name: (t) => `🏷 भाग लेने के लिए आपके नाम में "${t}" होना चाहिए।`,
    captcha_prompt: (q) => `🤖 <b>सत्यापन:</b> <b>${q}</b> क्या है?`,
    captcha_wrong: "❌ गलत उत्तर! फिर से कोशिश करें।",
    invite_friends: "👥 दोस्तों को इनवाइट (+1 एंट्री)",
    ref_msg: (link) => `✅ <b>एंट्री दर्ज!</b>\n\n🔗 अधिक चांस के लिए शेयर करें:\n<code>${esc(link)}</code>`,
    published: (ch) => `🚀 <b>पब्लिश हो गया: <code>${esc(ch)}</code>!</b>`,
    saved_draft: "💾 ड्राफ्ट सेव हो गया।",
    no_active: "📭 अभी कोई गिवअवे नहीं है।",
    manage_title: "🔥 <b>आपके गिवअवे</b>\nमैनेज करने के लिए टैप करें:",
    end_now: "🏁 अभी समाप्त करें",
    reroll: "🔄 नया विजेता (Reroll)",
    del_gw: "🗑 हटाएं",
    active_lbl: "🟢 चालू",
    ended_lbl: "🏁 समाप्त",
  },
  ar: {
    welcome: (n) => `👋 <b>مرحبًا ${esc(n)}!</b>\nأنشئ مسابقات احترافية مع اختيار تلقائي للفائزين والانضمام الإجباري.`,
    start_new: "🎁 مسابقة جديدة",
    manage: "🔥 إدارة المسابقات",
    admin_btn: "🛠 لوحة المالك",
    lang_btn: "🌐 اللغة (Language)",
    back: "⬅️ رجوع",
    cont: "✅ متابعة",
    cancel: "❌ إلغاء",
    save_close: "💾 حفظ وإغلاق",
    pick_group: "👥 اختر مجموعة",
    pick_channel: "📢 اختر قناة",
    join_btn: "🎉 انضم للمسابقة",
    ended_btn: "🏆 انتهت المسابقة",
    step1: "<b>1/9 | القناة أو المجموعة</b>\nاختر من الأزرار أو أرسل <code>@username</code> أو ID.",
    step2: "<b>2/9 | الجائزة</b>\nأرسل وصف الجائزة كنص أو <b>صورة/فيديو</b> مع وصف.",
    step3: (w) => `<b>3/9 | الفائزون</b>\nتم اختيار <b>${w}</b>. اضغط أدناه أو اكتب رقمًا.`,
    step4: (d) => `<b>4/9 | المدة</b>\nتم اختيار <b>${d}</b>. اضغط أدناه أو اكتب مثل <code>12h</code> أو <code>7d</code>.`,
    step5: "<b>5/9 | قنوات إضافية مطلوبة</b>\nأرسل <code>@username</code> لقنوات إضافية. قناة المالك مطلوبة دائمًا تلقائيًا.",
    step6: "<b>6/9 | شروط المشاركة</b>\nفعّل القواعد الاختيارية والإحالات:",
    step7: "<b>7/9 | طريقة المشاركة</b>\nاختر كيف ينضم الأعضاء:",
    step8: "<b>8/9 | تصميم المنشور</b>\nخصص اللغة واسم الزر والإشعارات:",
    step9: "<b>9/9 | المراجعة والنشر</b>\nراجع التفاصيل واضغط <b>نشر</b>:",
    to_participate: "للمشاركة",
    join_prefix: "انضم إلى",
    tap_join: "اضغط على الزر أدناه للمشاركة",
    participants: "المشاركون",
    winners: "الفائزون",
    ends_in: "تنتهي في",
    hosted_by: "برعاية",
    winners_title: "🏆 <b>انتهت المسابقة — الفائزون!</b>",
    prize_lbl: "الجائزة",
    no_participants: "<i>لا يوجد مشاركون.</i>",
    entry_ok: "✅ تم تسجيل مشاركتك! بالتوفيق!",
    entry_dup: "ℹ️ لقد انضممت بالفعل!",
    gw_ended: "⛔ انتهت هذه المسابقة.",
    must_join: "🔒 يرجى الانضمام إلى القنوات المطلوبة أولاً:",
    need_premium: "⭐ هذه المسابقة لمشتركي Telegram Premium فقط.",
    need_name: (t) => `🏷 يجب أن يحتوي اسمك على "${t}".`,
    captcha_prompt: (q) => `🤖 <b>تحقق سريع:</b> كم يساوي <b>${q}</b>؟`,
    captcha_wrong: "❌ إجابة خاطئة! حاول مرة أخرى.",
    invite_friends: "👥 ادعُ أصدقاءك (+1 فرصة)",
    ref_msg: (link) => `✅ <b>تم تسجيلك!</b>\n\n🔗 شارك رابط الإحالة لزيادة فرصك:\n<code>${esc(link)}</code>`,
    published: (ch) => `🚀 <b>تم النشر في <code>${esc(ch)}</code>!</b>`,
    saved_draft: "💾 تم حفظ المسودة.",
    no_active: "📭 ليس لديك مسابقات بعد.",
    manage_title: "🔥 <b>مسابقاتك</b>\nاضغط للإدارة:",
    end_now: "🏁 إنهاء الآن",
    reroll: "🔄 إعادة السحب",
    del_gw: "🗑 حذف",
    active_lbl: "🟢 نشطة",
    ended_lbl: "🏁 منتهية",
  },
};

const T = (lang) => I18N[lang] || I18N.en;

// ============================================================================
// KV Storage Helpers
// ============================================================================
async function kvGet(env, key, fb = null) {
  try {
    if (env.BOT_KV) {
      const val = await env.BOT_KV.get(key, "json");
      return val ?? fb;
    }
    return MEM.has(key) ? MEM.get(key) : fb;
  } catch {
    return fb;
  }
}

async function kvPut(env, key, val) {
  if (env.BOT_KV) await env.BOT_KV.put(key, JSON.stringify(val));
  else MEM.set(key, val);
}

async function kvDel(env, key) {
  if (env.BOT_KV) await env.BOT_KV.delete(key);
  else MEM.delete(key);
}

async function getGlobalCfg(env) {
  return await kvGet(env, "gw:global", {
    owner_id: env.ADMIN_ID ? Number(env.ADMIN_ID) : null,
    bot_username: "",
    master_channel: "",
    master_invite: "",
    total_giveaways: 0,
  });
}

const saveGlobalCfg = async (env, c) => {
  await kvPut(env, "gw:global", c);
  return c;
};

async function trackUser(env, uid) {
  const users = await kvGet(env, "gw:users", []);
  if (!users.includes(uid)) {
    users.push(uid);
    await kvPut(env, "gw:users", users);
  }
  return users;
}

const getUserLang = async (env, uid) => (await kvGet(env, `gw:lang:${uid}`, "bn")) || "bn";
const setUserLang = (env, uid, l) => kvPut(env, `gw:lang:${uid}`, l);
const getSess = (env, uid) => kvGet(env, `gw:sess:${uid}`, null);
const saveSess = (env, uid, s) => kvPut(env, `gw:sess:${uid}`, s);
const clearSess = (env, uid) => kvDel(env, `gw:sess:${uid}`);

const getGw = (env, id) => kvGet(env, `gw:item:${id}`, null);
const saveGw = (env, gw) => kvPut(env, `gw:item:${gw.id}`, gw);
const getEntries = async (env, id) => {
  const list = await kvGet(env, `gw:ent:${id}`, []);
  return Array.isArray(list) ? list : [];
};
const saveEntries = (env, id, list) => kvPut(env, `gw:ent:${id}`, list);

const getActiveIds = async (env) => {
  const a = await kvGet(env, "gw:active", []);
  return Array.isArray(a) ? a : [];
};
const saveActiveIds = (env, a) => kvPut(env, "gw:active", a);

const getUserGwIds = async (env, uid) => {
  const a = await kvGet(env, `gw:mine:${uid}`, []);
  return Array.isArray(a) ? a : [];
};
const saveUserGwIds = (env, uid, a) => kvPut(env, `gw:mine:${uid}`, a);

// ============================================================================
// Utilities & Telegram API
// ============================================================================
const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function genId(len = 7) {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let out = "g";
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function parseDuration(str = "") {
  const s = str.trim().toLowerCase();
  if (!s) return null;
  let totalSec = 0;
  let matched = false;
  const re = /(\d+)\s*([dhms])/g;
  let m;
  while ((m = re.exec(s))) {
    matched = true;
    const n = Number(m[1]);
    const u = m[2];
    if (u === "d") totalSec += n * 86400;
    else if (u === "h") totalSec += n * 3600;
    else if (u === "m") totalSec += n * 60;
    else if (u === "s") totalSec += n;
  }
  if (!matched && /^\d+$/.test(s)) {
    totalSec = Number(s) * 3600;
    matched = true;
  }
  if (!matched || totalSec < 60) return null;
  return totalSec;
}

function fmtDuration(sec) {
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const parts = [];
  if (d) parts.push(`${d}d`);
  if (h) parts.push(`${h}h`);
  if (m || !parts.length) parts.push(`${m}m`);
  return parts.join(" ");
}

function fmtRemaining(endsAt) {
  const left = Math.max(0, Math.floor((endsAt - Date.now()) / 1000));
  return left ? fmtDuration(left) : "0m";
}

function normChat(raw = "") {
  const v = raw.trim();
  if (!v) return null;
  if (v.startsWith("@") && v.length > 1 && !v.includes(" ")) return v;
  if (/^-?\d+$/.test(v)) return v;
  if (v.includes("t.me/")) {
    const h = v.replace(/\/+$/, "").split("/").pop();
    return h && !h.startsWith("+") ? `@${h}` : null;
  }
  return null;
}

async function tg(env, method, body = {}) {
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const d = await r.json();
  if (!d.ok) throw new Error(d.description || method);
  return d.result;
}

const sendTxt = (env, cid, text, rm) =>
  tg(env, "sendMessage", {
    chat_id: cid,
    text,
    parse_mode: "HTML",
    disable_web_page_preview: true,
    ...(rm ? { reply_markup: rm } : {}),
  });

const editTxt = (env, cid, mid, text, rm) =>
  tg(env, "editMessageText", {
    chat_id: cid,
    message_id: mid,
    text,
    parse_mode: "HTML",
    disable_web_page_preview: true,
    ...(rm ? { reply_markup: rm } : {}),
  });

async function ensureBotUsername(env, gcfg) {
  if (gcfg.bot_username) return gcfg.bot_username;
  try {
    const me = await tg(env, "getMe");
    if (me?.username) {
      gcfg.bot_username = me.username;
      await saveGlobalCfg(env, gcfg);
    }
  } catch {}
  return gcfg.bot_username || "";
}

async function isMember(env, uid, chatId) {
  if (!chatId) return true;
  try {
    const res = await tg(env, "getChatMember", { chat_id: chatId, user_id: uid });
    return ["member", "administrator", "creator"].includes(res.status);
  } catch {
    return false;
  }
}

// ============================================================================
// Giveaway Post Rendering & Keyboards
// ============================================================================
function defaultDraft(uid, lang) {
  return {
    step: 1,
    owner_id: uid,
    lang,
    chat_id: "",
    chat_title: "",
    prize_text: "",
    media_type: null,
    media_id: null,
    winners: 1,
    duration_sec: 86400, // 1d default
    extra_chats: [], // [{ id, optional: false }]
    require_premium: false,
    name_contains: "",
    referrals: true,
    entry_mode: "bot_captcha", // "post" | "bot" | "bot_captcha"
    btn_text: "",
    hosted_by: "",
    notes: "",
    notify_winners: true,
    awaiting_input: null, // null | "extra_chat" | "name_contains" | "btn_text" | "hosted_by" | "notes"
  };
}

function renderGwPost(gw, count, gcfg, isPreview = false) {
  const t = T(gw.lang || "en");
  const reqChats = [];
  if (gcfg.master_channel) reqChats.push(gcfg.master_channel);
  if (gw.chat_id && !reqChats.includes(gw.chat_id)) reqChats.push(gw.chat_id);
  for (const ec of gw.extra_chats || []) {
    if (!ec.optional && !reqChats.includes(ec.id)) reqChats.push(ec.id);
  }

  const reqLines = reqChats.map((c) => `• ${t.join_prefix} ${esc(c)}`);
  reqLines.push(`• ${t.tap_join}`);
  if (gw.require_premium) reqLines.push("• Telegram Premium Only");
  if (gw.name_contains) reqLines.push(`• Name contains: <code>${esc(gw.name_contains)}</code>`);
  if (gw.referrals) reqLines.push("• Invite friends for +1 bonus entry");

  const endsStr = gw.ends_at
    ? new Date(gw.ends_at).toLocaleString("en-GB", { timeZone: "Asia/Dhaka" })
    : `in ${fmtDuration(gw.duration_sec || 86400)}`;

  let out = `🎉 <b>${esc(gw.prize_text || "Giveaway Prize")}</b> 🎉\n\n`;
  out += `<blockquote><b>${t.to_participate}:</b>\n${reqLines.join("\n")}</blockquote>\n\n`;
  if (gw.hosted_by) out += `👤 <b>${t.hosted_by}:</b> ${esc(gw.hosted_by)}\n`;
  if (gw.notes) out += `ℹ️ ${esc(gw.notes)}\n\n`;
  out += `👥 <b>${t.participants}:</b> ${count}\n`;
  out += `🏆 <b>${t.winners}:</b> ${gw.winners}\n`;
  out += `⏰ <b>${t.ends_in}:</b> ${esc(endsStr)}`;
  if (isPreview) out = `<i>[PREVIEW]</i>\n\n${out}`;
  return out;
}

function gwJoinMarkup(gw, count, botUsername, ended = false) {
  const t = T(gw.lang || "en");
  if (ended) {
    return { inline_keyboard: [[{ text: t.ended_btn, callback_data: "noop", style: "danger" }]] };
  }
  const label = `${gw.btn_text || t.join_btn} (${count})`;
  if (gw.entry_mode === "post" || !botUsername) {
    return { inline_keyboard: [[{ text: label, callback_data: `join:${gw.id}`, style: "success" }]] };
  }
  return {
    inline_keyboard: [[{ text: label, url: `https://t.me/${botUsername}?start=join_${gw.id}`, style: "success" }]],
  };
}

function mainMenuKb(lang, isOwner) {
  const t = T(lang);
  const rows = [
    [{ text: t.start_new, callback_data: "menu:new", style: "success" }],
    [{ text: t.manage, callback_data: "menu:manage", style: "primary" }],
    [{ text: `${t.lang_btn}: ${LANG_NAMES[lang]}`, callback_data: "menu:lang", style: "primary" }],
  ];
  if (isOwner) {
    rows.push([{ text: t.admin_btn, callback_data: "adm:home", style: "danger" }]);
  }
  return { inline_keyboard: rows };
}

function chatPickerReplyKb(lang) {
  const t = T(lang);
  return {
    keyboard: [
      [
        {
          text: t.pick_group,
          request_chat: { request_id: 101, chat_is_channel: false, bot_is_member: true },
        },
        {
          text: t.pick_channel,
          request_chat: { request_id: 102, chat_is_channel: true, bot_is_member: true },
        },
      ],
      [{ text: t.cancel, style: "danger" }],
    ],
    resize_keyboard: true,
    one_time_keyboard: true,
  };
}

function ownerPanelKb(gcfg) {
  return {
    inline_keyboard: [
      [
        { text: "📊 Stats", callback_data: "adm:stats", style: "primary" },
        { text: "📣 Broadcast", callback_data: "adm:bc", style: "success" },
      ],
      [
        {
          text: gcfg.master_channel ? `📢 Master: ${gcfg.master_channel}` : "📢 Set Master Channel",
          callback_data: "adm:master",
          style: "primary",
        },
      ],
      [
        ...(gcfg.master_channel
          ? [{ text: "🗑 Clear Master Channel", callback_data: "adm:masteroff", style: "danger" }]
          : []),
        { text: "⬅️ Main Menu", callback_data: "menu:home", style: "primary" },
      ],
    ],
  };
}

// ============================================================================
// Wizard Step Renderer
// ============================================================================
async function showStep(env, cid, d, gcfg, mid = null) {
  const t = T(d.lang || "en");
  let text = "";
  let rm = null;

  if (d.step === 1) {
    await sendTxt(env, cid, t.step1, chatPickerReplyKb(d.lang));
    return;
  }
  if (d.step === 2) {
    text = t.step2;
    rm = {
      inline_keyboard: [
        [
          { text: t.back, callback_data: "wiz:go:1", style: "primary" },
          { text: t.save_close, callback_data: "wiz:saveclose", style: "primary" },
        ],
      ],
    };
  } else if (d.step === 3) {
    text = t.step3(d.winners);
    rm = {
      inline_keyboard: [
        [1, 2, 5].map((n) => ({
          text: `${d.winners === n ? "✅ " : ""}${n}`,
          callback_data: `wiz:win:${n}`,
          style: d.winners === n ? "success" : "primary",
        })),
        [{ text: t.cont, callback_data: "wiz:go:4", style: "success" }],
        [{ text: t.back, callback_data: "wiz:go:2", style: "primary" }],
      ],
    };
  } else if (d.step === 4) {
    text = t.step4(fmtDuration(d.duration_sec));
    const opts = [
      ["1d", 86400],
      ["3d", 259200],
      ["7d", 604800],
    ];
    rm = {
      inline_keyboard: [
        opts.map(([lbl, sec]) => ({
          text: `${d.duration_sec === sec ? "✅ " : ""}${lbl}`,
          callback_data: `wiz:dur:${sec}`,
          style: d.duration_sec === sec ? "success" : "primary",
        })),
        [{ text: t.cont, callback_data: "wiz:go:5", style: "success" }],
        [{ text: t.back, callback_data: "wiz:go:3", style: "primary" }],
      ],
    };
  } else if (d.step === 5) {
    const extraList = (d.extra_chats || [])
      .map((c, i) => `${i + 1}. <code>${esc(c.id)}</code> (${c.optional ? "Optional +1" : "Required"})`)
      .join("\n");
    text = `${t.step5}\n\n<b>Added:</b>\n${extraList || "<i>None</i>"}`;
    const rows = [
      [{ text: "➕ Add Channel / Group", callback_data: "wiz:ask:extra_chat", style: "primary" }],
    ];
    (d.extra_chats || []).forEach((c, i) => {
      rows.push([
        {
          text: `${c.id} (${c.optional ? "Opt +1" : "Req"})`,
          callback_data: `wiz:extog:${i}`,
          style: "primary",
        },
        { text: "🗑", callback_data: `wiz:exdel:${i}`, style: "danger" },
      ]);
    });
    rows.push([{ text: t.cont, callback_data: "wiz:go:6", style: "success" }]);
    rows.push([{ text: t.back, callback_data: "wiz:go:4", style: "primary" }]);
    rm = { inline_keyboard: rows };
  } else if (d.step === 6) {
    text = t.step6;
    rm = {
      inline_keyboard: [
        [
          {
            text: `👥 Referrals: ${d.referrals ? "ON (+1)" : "OFF"}`,
            callback_data: "wiz:tog:ref",
            style: d.referrals ? "success" : "primary",
          },
        ],
        [
          {
            text: `👑 Premium Only: ${d.require_premium ? "ON" : "OFF"}`,
            callback_data: "wiz:tog:prem",
            style: d.require_premium ? "success" : "primary",
          },
        ],
        [
          {
            text: `🏷 Name Contains: ${d.name_contains || "OFF"}`,
            callback_data: "wiz:ask:name_contains",
            style: d.name_contains ? "success" : "primary",
          },
        ],
        [{ text: t.cont, callback_data: "wiz:go:7", style: "success" }],
        [{ text: t.back, callback_data: "wiz:go:5", style: "primary" }],
      ],
    };
  } else if (d.step === 7) {
    text = t.step7;
    rm = {
      inline_keyboard: [
        [
          {
            text: `${d.entry_mode === "post" ? "✅ " : ""}In post (no captcha)`,
            callback_data: "wiz:mode:post",
            style: d.entry_mode === "post" ? "success" : "primary",
          },
        ],
        [
          {
            text: `${d.entry_mode === "bot" ? "✅ " : ""}In bot (no captcha)`,
            callback_data: "wiz:mode:bot",
            style: d.entry_mode === "bot" ? "success" : "primary",
          },
        ],
        [
          {
            text: `${d.entry_mode === "bot_captcha" ? "✅ " : ""}In bot + captcha`,
            callback_data: "wiz:mode:bot_captcha",
            style: d.entry_mode === "bot_captcha" ? "success" : "primary",
          },
        ],
        [{ text: t.cont, callback_data: "wiz:go:8", style: "success" }],
        [{ text: t.back, callback_data: "wiz:go:6", style: "primary" }],
      ],
    };
  } else if (d.step === 8) {
    text = t.step8;
    rm = {
      inline_keyboard: [
        [{ text: `🌐 Post Lang: ${LANG_NAMES[d.lang]}`, callback_data: "wiz:cyclelang", style: "primary" }],
        [
          { text: `🔘 Button: ${d.btn_text || "Default"}`, callback_data: "wiz:ask:btn_text", style: "primary" },
          { text: `👤 Hosted by`, callback_data: "wiz:ask:hosted_by", style: "primary" },
        ],
        [
          { text: `ℹ️ Extra Notes`, callback_data: "wiz:ask:notes", style: "primary" },
          {
            text: `🔔 Notify Winners: ${d.notify_winners ? "ON" : "OFF"}`,
            callback_data: "wiz:tog:notify",
            style: d.notify_winners ? "success" : "primary",
          },
        ],
        [{ text: t.cont, callback_data: "wiz:go:9", style: "success" }],
        [{ text: t.back, callback_data: "wiz:go:7", style: "primary" }],
      ],
    };
  } else if (d.step === 9) {
    text = `${t.step9}\n\n${renderGwPost(d, 0, gcfg, true)}`;
    rm = {
      inline_keyboard: [
        [{ text: `✅ Publish to ${d.chat_id}`, callback_data: "wiz:publish", style: "success" }],
        [
          { text: `🏆 Winners: ${d.winners}`, callback_data: "wiz:go:3", style: "primary" },
          { text: `⏰ ${fmtDuration(d.duration_sec)}`, callback_data: "wiz:go:4", style: "primary" },
        ],
        [
          { text: "📢 Extra Chats", callback_data: "wiz:go:5", style: "primary" },
          { text: "🔒 Entry Rules", callback_data: "wiz:go:6", style: "primary" },
        ],
        [
          { text: "🎨 Post Design", callback_data: "wiz:go:8", style: "primary" },
          { text: "🎁 Edit Prize", callback_data: "wiz:go:2", style: "primary" },
        ],
        [
          { text: t.save_close, callback_data: "wiz:saveclose", style: "primary" },
          { text: t.cancel, callback_data: "wiz:cancel", style: "danger" },
        ],
      ],
    };
  }

  if (mid) {
    return editTxt(env, cid, mid, text, rm).catch(() => sendTxt(env, cid, text, rm));
  }
  return sendTxt(env, cid, text, rm);
}

// ============================================================================
// Winner Selection & Channel Finalization
// ============================================================================
function pickWeightedWinners(entries, numWinners) {
  const pool = entries.map((e) => ({ ...e, weight: Math.max(1, 1 + (e.bonus || 0)) }));
  const winners = [];
  while (winners.length < numWinners && pool.length > 0) {
    const total = pool.reduce((s, x) => s + x.weight, 0);
    let r = Math.random() * total;
    let idx = 0;
    for (let i = 0; i < pool.length; i++) {
      r -= pool[i].weight;
      if (r <= 0) {
        idx = i;
        break;
      }
    }
    winners.push(pool[idx]);
    pool.splice(idx, 1);
  }
  return winners;
}

async function finishGiveaway(env, gw, gcfg, isReroll = false) {
  const t = T(gw.lang || "en");
  const entries = await getEntries(env, gw.id);
  const winners = pickWeightedWinners(entries, gw.winners || 1);

  gw.status = "ended";
  gw.winners_list = winners;
  await saveGw(env, gw);

  if (!isReroll) {
    const active = (await getActiveIds(env)).filter((x) => x !== gw.id);
    await saveActiveIds(env, active);
  }

  const winText = winners.length
    ? winners
        .map((w, i) => `${i + 1}. <a href="tg://user?id=${w.id}">${esc(w.name || "Winner")}</a>${w.username ? ` (@${esc(w.username)})` : ""}`)
        .join("\n")
    : t.no_participants;

  const announce =
    `${t.winners_title}\n\n` +
    `🎁 <b>${t.prize_lbl}:</b> ${esc(gw.prize_text)}\n` +
    `👥 <b>${t.participants}:</b> ${entries.length}\n\n` +
    `<b>${t.winners}:</b>\n${winText}`;

  try {
    await tg(env, "sendMessage", {
      chat_id: gw.chat_id,
      text: announce,
      parse_mode: "HTML",
      ...(gw.message_id ? { reply_to_message_id: gw.message_id } : {}),
    });
    if (gw.message_id) {
      await tg(env, "editMessageReplyMarkup", {
        chat_id: gw.chat_id,
        message_id: gw.message_id,
        reply_markup: gwJoinMarkup(gw, entries.length, gcfg.bot_username, true),
      }).catch(() => {});
    }
  } catch (e) {
    console.error("Failed to announce winners:", e);
  }

  if (gw.notify_winners) {
    for (const w of winners) {
      await sendTxt(
        env,
        w.id,
        `🎉 <b>Congratulations!</b>\nYou won the giveaway in <code>${esc(gw.chat_id)}</code>!\n\n🎁 <b>Prize:</b> ${esc(gw.prize_text)}`
      ).catch(() => {});
    }
  }

  await sendTxt(env, gw.owner_id, `✅ <b>Giveaway ${isReroll ? "Rerolled" : "Ended"}!</b>\n${announce}`).catch(() => {});
  return winners;
}

// ============================================================================
// Participant Entry Logic
// ============================================================================
async function checkAndRecordEntry(env, gw, user, gcfg, refId = null, skipCaptcha = false) {
  const t = T(gw.lang || "en");
  if (gw.status !== "active" || Date.now() >= gw.ends_at) {
    return { ok: false, alert: t.gw_ended };
  }

  const entries = await getEntries(env, gw.id);
  if (entries.some((e) => e.id === user.id)) {
    return { ok: false, alert: t.entry_dup };
  }

  // 1. Eligibility checks
  if (gw.require_premium && !user.is_premium) {
    return { ok: false, alert: t.need_premium };
  }
  if (gw.name_contains) {
    const fullName = `${user.first_name || ""} ${user.last_name || ""}`.toLowerCase();
    if (!fullName.includes(gw.name_contains.toLowerCase())) {
      return { ok: false, alert: t.need_name(gw.name_contains) };
    }
  }

  // 2. Mandatory Force-Join (Master Channel + Giveaway Channel + Extra Required)
  const required = [];
  if (gcfg.master_channel) required.push(gcfg.master_channel);
  if (gw.chat_id && !required.includes(gw.chat_id)) required.push(gw.chat_id);
  for (const ec of gw.extra_chats || []) {
    if (!ec.optional && !required.includes(ec.id)) required.push(ec.id);
  }

  const missing = [];
  for (const ch of required) {
    const ok = await isMember(env, user.id, ch);
    if (!ok) missing.push(ch);
  }
  if (missing.length) {
    return { ok: false, missing, alert: `${t.must_join}\n${missing.join(", ")}` };
  }

  // 3. Optional Captcha
  if (gw.entry_mode === "bot_captcha" && !skipCaptcha) {
    const a = 2 + Math.floor(Math.random() * 8);
    const b = 1 + Math.floor(Math.random() * 8);
    const ans = a + b;
    const wrong1 = ans + 1 + Math.floor(Math.random() * 3);
    const wrong2 = Math.max(1, ans - 1 - Math.floor(Math.random() * 2));
    const opts = [ans, wrong1, wrong2].sort(() => Math.random() - 0.5);
    return { ok: false, captcha: { q: `${a} + ${b}`, ans, opts, refId } };
  }

  // 4. Bonus entries from Optional chats
  let bonus = 0;
  for (const ec of gw.extra_chats || []) {
    if (ec.optional && (await isMember(env, user.id, ec.id))) bonus++;
  }

  entries.push({
    id: user.id,
    name: [user.first_name, user.last_name].filter(Boolean).join(" ") || "User",
    username: user.username || "",
    bonus,
  });

  // 5. Credit referrer
  if (gw.referrals && refId && refId !== user.id) {
    const refEntry = entries.find((e) => e.id === refId);
    if (refEntry) refEntry.bonus = (refEntry.bonus || 0) + 1;
  }

  await saveEntries(env, gw.id, entries);

  // Update live button count on channel post
  if (gw.message_id) {
    const botUser = await ensureBotUsername(env, gcfg);
    await tg(env, "editMessageReplyMarkup", {
      chat_id: gw.chat_id,
      message_id: gw.message_id,
      reply_markup: gwJoinMarkup(gw, entries.length, botUser, false),
    }).catch(() => {});
  }

  return { ok: true, count: entries.length, alert: t.entry_ok };
}

function missingJoinKb(missing, gwId, gcfg, lang, refId = null) {
  const rows = missing.map((ch) => {
    const url =
      ch === gcfg.master_channel && gcfg.master_invite
        ? gcfg.master_invite
        : ch.startsWith("@")
          ? `https://t.me/${ch.slice(1)}`
          : "";
    return url ? [{ text: `📢 Join ${ch}`, url, style: "primary" }] : null;
  }).filter(Boolean);
  const cbData = refId ? `join:${gwId}:${refId}` : `join:${gwId}`;
  rows.push([{ text: "✅ Check & Join", callback_data: cbData, style: "success" }]);
  return { inline_keyboard: rows };
}

// ============================================================================
// Message Handler
// ============================================================================
async function onMessage(env, msg) {
  if (msg.chat.type !== "private" || !msg.from?.id) return;
  const cid = msg.chat.id;
  const uid = msg.from.id;
  const txt = (msg.text || "").trim();

  const users = await trackUser(env, uid);
  const gcfg = await getGlobalCfg(env);
  if (!gcfg.owner_id) {
    gcfg.owner_id = uid;
    await saveGlobalCfg(env, gcfg);
  }
  const isOwner = uid === gcfg.owner_id;
  const botUser = await ensureBotUsername(env, gcfg);
  const lang = await getUserLang(env, uid);
  const t = T(lang);

  // Handle native Telegram Chat Picker (request_chat)
  if (msg.chat_shared) {
    const s = await getSess(env, uid);
    if (s) {
      s.chat_id = String(msg.chat_shared.chat_id);
      s.step = 2;
      await saveSess(env, uid, s);
      await sendTxt(env, cid, `✅ Selected: <code>${esc(s.chat_id)}</code>`, { remove_keyboard: true });
      return showStep(env, cid, s, gcfg);
    }
  }

  // Handle /start deep-links (join_gwId or ref_gwId_refUserId)
  if (txt.startsWith("/start")) {
    const param = (txt.split(/\s+/)[1] || "").trim();
    if (param.startsWith("join_") || param.startsWith("ref_")) {
      let gwId = "";
      let refId = null;
      if (param.startsWith("join_")) {
        gwId = param.slice(5);
      } else {
        const parts = param.slice(4).split("_");
        gwId = parts[0];
        refId = Number(parts[1]) || null;
      }
      const gw = await getGw(env, gwId);
      if (!gw) return sendTxt(env, cid, "❌ Giveaway not found.");
      const res = await checkAndRecordEntry(env, gw, msg.from, gcfg, refId, false);
      if (res.missing) {
        return sendTxt(env, cid, res.alert, missingJoinKb(res.missing, gw.id, gcfg, gw.lang, refId));
      }
      if (res.captcha) {
        const gt = T(gw.lang);
        return sendTxt(env, cid, gt.captcha_prompt(res.captcha.q), {
          inline_keyboard: [
            res.captcha.opts.map((v) => ({
              text: String(v),
              callback_data: `cap:${gw.id}:${v === res.captcha.ans ? 1 : 0}:${res.captcha.refId || 0}`,
              style: "primary",
            })),
          ],
        });
      }
      if (res.ok) {
        const gt = T(gw.lang);
        if (gw.referrals && botUser) {
          const refLink = `https://t.me/${botUser}?start=ref_${gw.id}_${uid}`;
          return sendTxt(env, cid, gt.ref_msg(refLink), {
            inline_keyboard: [
              [
                {
                  text: gt.invite_friends,
                  url: `https://t.me/share/url?url=${encodeURIComponent(refLink)}`,
                  style: "primary",
                },
              ],
            ],
          });
        }
        return sendTxt(env, cid, res.alert);
      }
      return sendTxt(env, cid, res.alert);
    }

    return sendTxt(env, cid, t.welcome(msg.from.first_name || "Friend"), mainMenuKb(lang, isOwner));
  }

  if (txt === t.cancel || txt === "/cancel") {
    await clearSess(env, uid);
    await kvDel(env, `gw:adm:${uid}`);
    return sendTxt(env, cid, t.cancel, { remove_keyboard: true }).then(() =>
      sendTxt(env, cid, t.welcome(msg.from.first_name || "Friend"), mainMenuKb(lang, isOwner))
    );
  }

  if (txt === "/admin" && isOwner) {
    const activeIds = await getActiveIds(env);
    return sendTxt(
      env,
      cid,
      `🛠 <b>Owner Global Panel</b>\n👥 Total Users: <b>${users.length}</b>\n🎁 Total Giveaways: <b>${gcfg.total_giveaways || 0}</b>\n🟢 Active: <b>${activeIds.length}</b>\n📢 Master Force-Join: <code>${gcfg.master_channel || "Off"}</code>`,
      ownerPanelKb(gcfg)
    );
  }

  // Owner admin input states
  const admState = isOwner ? await kvGet(env, `gw:adm:${uid}`, null) : null;
  if (admState === "SET_MASTER") {
    const parts = txt.split(/\s+/);
    const ch = normChat(parts[0]);
    if (!ch) return sendTxt(env, cid, "⚠️ Invalid channel. Send <code>@username</code> or <code>-100...</code> (or /cancel).");
    gcfg.master_channel = ch;
    gcfg.master_invite = parts[1] || "";
    await saveGlobalCfg(env, gcfg);
    await kvDel(env, `gw:adm:${uid}`);
    return sendTxt(env, cid, `✅ Master Force-Join set: <code>${esc(ch)}</code>`, ownerPanelKb(gcfg));
  }
  if (admState === "BROADCAST") {
    await kvDel(env, `gw:adm:${uid}`);
    let ok = 0;
    let fail = 0;
    for (const target of users) {
      try {
        await tg(env, "copyMessage", { chat_id: target, from_chat_id: cid, message_id: msg.message_id });
        ok++;
      } catch {
        fail++;
      }
    }
    return sendTxt(env, cid, `📣 <b>Broadcast Done!</b>\n✅ Sent: ${ok}\n❌ Failed: ${fail}`, ownerPanelKb(gcfg));
  }

  // Active 9-step wizard input handling
  const s = await getSess(env, uid);
  if (!s) {
    return sendTxt(env, cid, t.welcome(msg.from.first_name || "Friend"), mainMenuKb(lang, isOwner));
  }

  if (s.awaiting_input) {
    const kind = s.awaiting_input;
    s.awaiting_input = null;
    if (kind === "extra_chat") {
      const ch = normChat(txt);
      if (!ch) return sendTxt(env, cid, "⚠️ Invalid channel. Send <code>@username</code> or <code>-100...</code>.");
      s.extra_chats = s.extra_chats || [];
      if (!s.extra_chats.some((x) => x.id === ch)) s.extra_chats.push({ id: ch, optional: false });
      s.step = 5;
    } else if (kind === "name_contains") {
      s.name_contains = txt.toLowerCase() === "off" ? "" : txt.slice(0, 30);
      s.step = 6;
    } else if (kind === "btn_text") {
      s.btn_text = txt.toLowerCase() === "default" ? "" : txt.slice(0, 30);
      s.step = 8;
    } else if (kind === "hosted_by") {
      s.hosted_by = txt.toLowerCase() === "off" ? "" : txt.slice(0, 60);
      s.step = 8;
    } else if (kind === "notes") {
      s.notes = txt.toLowerCase() === "off" ? "" : txt.slice(0, 200);
      s.step = 8;
    }
    await saveSess(env, uid, s);
    return showStep(env, cid, s, gcfg);
  }

  if (s.step === 1) {
    const ch = normChat(txt);
    if (!ch) return sendTxt(env, cid, "⚠️ Send a valid <code>@username</code> or <code>-100...</code> ID.");
    s.chat_id = ch;
    s.step = 2;
    await saveSess(env, uid, s);
    await sendTxt(env, cid, `✅ Target: <code>${esc(ch)}</code>`, { remove_keyboard: true });
    return showStep(env, cid, s, gcfg);
  }
  if (s.step === 2) {
    if (msg.photo?.length) {
      s.media_type = "photo";
      s.media_id = msg.photo[msg.photo.length - 1].file_id;
      s.prize_text = (msg.caption || "Giveaway").trim();
    } else if (msg.video) {
      s.media_type = "video";
      s.media_id = msg.video.file_id;
      s.prize_text = (msg.caption || "Giveaway").trim();
    } else if (txt) {
      s.media_type = null;
      s.media_id = null;
      s.prize_text = txt;
    } else {
      return sendTxt(env, cid, "⚠️ Send text, photo, or video.");
    }
    s.step = 3;
    await saveSess(env, uid, s);
    return showStep(env, cid, s, gcfg);
  }
  if (s.step === 3) {
    const n = parseInt(txt, 10);
    if (!n || n < 1 || n > 100) return sendTxt(env, cid, "⚠️ Send a number between 1 and 100.");
    s.winners = n;
    s.step = 4;
    await saveSess(env, uid, s);
    return showStep(env, cid, s, gcfg);
  }
  if (s.step === 4) {
    const sec = parseDuration(txt);
    if (!sec) return sendTxt(env, cid, "⚠️ Use format like <code>10m</code>, <code>12h</code>, <code>3d</code>.");
    s.duration_sec = sec;
    s.step = 5;
    await saveSess(env, uid, s);
    return showStep(env, cid, s, gcfg);
  }
}

// ============================================================================
// Callback Handler
// ============================================================================
async function onCallback(env, cq) {
  const data = cq.data || "";
  const uid = cq.from.id;
  const cid = cq.message.chat.id;
  const mid = cq.message.message_id;
  const gcfg = await getGlobalCfg(env);
  const isOwner = uid === gcfg.owner_id;
  const lang = await getUserLang(env, uid);
  const t = T(lang);
  const botUser = await ensureBotUsername(env, gcfg);

  if (data === "noop") {
    return tg(env, "answerCallbackQuery", { callback_query_id: cq.id }).catch(() => {});
  }

  // Participant In-Post Join or Check Retry
  if (data.startsWith("join:")) {
    const parts = data.split(":");
    const gwId = parts[1];
    const refId = Number(parts[2]) || null;
    const gw = await getGw(env, gwId);
    if (!gw) {
      return tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Not found", show_alert: true }).catch(() => {});
    }
    const res = await checkAndRecordEntry(env, gw, cq.from, gcfg, refId, false);
    await tg(env, "answerCallbackQuery", {
      callback_query_id: cq.id,
      text: (res.alert || "").replace(/<[^>]+>/g, "").slice(0, 190),
      show_alert: true,
    }).catch(() => {});
    return;
  }

  // Captcha Answer
  if (data.startsWith("cap:")) {
    const [, gwId, okStr, refStr] = data.split(":");
    const gw = await getGw(env, gwId);
    if (!gw) return;
    if (okStr !== "1") {
      return tg(env, "answerCallbackQuery", {
        callback_query_id: cq.id,
        text: T(gw.lang).captcha_wrong,
        show_alert: true,
      }).catch(() => {});
    }
    await tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "✅ Verified!" }).catch(() => {});
    const res = await checkAndRecordEntry(env, gw, cq.from, gcfg, Number(refStr) || null, true);
    if (res.ok && gw.referrals && botUser) {
      const gt = T(gw.lang);
      const refLink = `https://t.me/${botUser}?start=ref_${gw.id}_${uid}`;
      return editTxt(env, cid, mid, gt.ref_msg(refLink), {
        inline_keyboard: [
          [{ text: gt.invite_friends, url: `https://t.me/share/url?url=${encodeURIComponent(refLink)}`, style: "primary" }],
        ],
      });
    }
    return editTxt(env, cid, mid, res.alert || "✅ Done!");
  }

  await tg(env, "answerCallbackQuery", { callback_query_id: cq.id }).catch(() => {});

  // Main Menu & Language
  if (data === "menu:home") {
    return editTxt(env, cid, mid, t.welcome(cq.from.first_name || "Friend"), mainMenuKb(lang, isOwner));
  }
  if (data === "menu:lang") {
    return editTxt(env, cid, mid, "🌐 <b>Choose Language / ভাষা নির্বাচন করুন:</b>", {
      inline_keyboard: [
        [
          { text: LANG_NAMES.en, callback_data: "lang:en", style: "primary" },
          { text: LANG_NAMES.bn, callback_data: "lang:bn", style: "success" },
        ],
        [
          { text: LANG_NAMES.hi, callback_data: "lang:hi", style: "primary" },
          { text: LANG_NAMES.ar, callback_data: "lang:ar", style: "primary" },
        ],
      ],
    });
  }
  if (data.startsWith("lang:")) {
    const next = data.slice(5);
    await setUserLang(env, uid, next);
    const nt = T(next);
    return editTxt(env, cid, mid, nt.welcome(cq.from.first_name || "Friend"), mainMenuKb(next, isOwner));
  }
  if (data === "menu:new") {
    let s = await getSess(env, uid);
    if (!s) s = defaultDraft(uid, lang);
    s.step = s.chat_id ? Math.max(2, s.step) : 1;
    await saveSess(env, uid, s);
    return showStep(env, cid, s, gcfg, s.step === 1 ? null : mid);
  }
  if (data === "menu:manage") {
    const ids = await getUserGwIds(env, uid);
    if (!ids.length) return editTxt(env, cid, mid, t.no_active, mainMenuKb(lang, isOwner));
    const rows = [];
    for (const id of ids.slice(-10).reverse()) {
      const gw = await getGw(env, id);
      if (!gw) continue;
      const stIcon = gw.status === "active" ? "🟢" : "🏁";
      rows.push([
        {
          text: `${stIcon} ${(gw.prize_text || id).slice(0, 26)} (${gw.chat_id})`,
          callback_data: `mng:v:${gw.id}`,
          style: gw.status === "active" ? "success" : "primary",
        },
      ]);
    }
    rows.push([{ text: t.back, callback_data: "menu:home", style: "primary" }]);
    return editTxt(env, cid, mid, t.manage_title, { inline_keyboard: rows });
  }

  // Manage Specific Giveaway (Partner Admin)
  if (data.startsWith("mng:")) {
    const [, act, id] = data.split(":");
    const gw = await getGw(env, id);
    if (!gw || (gw.owner_id !== uid && !isOwner)) return;
    const entries = await getEntries(env, id);
    if (act === "v") {
      const status = gw.status === "active" ? `${t.active_lbl} (${fmtRemaining(gw.ends_at)} left)` : t.ended_lbl;
      const rows = [];
      if (gw.status === "active") {
        rows.push([{ text: t.end_now, callback_data: `mng:end:${id}`, style: "success" }]);
      } else {
        rows.push([{ text: t.reroll, callback_data: `mng:reroll:${id}`, style: "primary" }]);
      }
      rows.push([
        { text: t.del_gw, callback_data: `mng:del:${id}`, style: "danger" },
        { text: t.back, callback_data: "menu:manage", style: "primary" },
      ]);
      return editTxt(
        env,
        cid,
        mid,
        `🎁 <b>${esc(gw.prize_text)}</b>\n📢 <code>${esc(gw.chat_id)}</code>\n📊 ${status}\n👥 ${t.participants}: <b>${entries.length}</b>`,
        { inline_keyboard: rows }
      );
    }
    if (act === "end") {
      await finishGiveaway(env, gw, gcfg, false);
      return editTxt(env, cid, mid, "✅ Giveaway ended & winners announced!", mainMenuKb(lang, isOwner));
    }
    if (act === "reroll") {
      await finishGiveaway(env, gw, gcfg, true);
      return editTxt(env, cid, mid, "🔄 Rerolled & new winners announced!", mainMenuKb(lang, isOwner));
    }
    if (act === "del") {
      await kvDel(env, `gw:item:${id}`);
      await saveActiveIds(env, (await getActiveIds(env)).filter((x) => x !== id));
      await saveUserGwIds(env, gw.owner_id, (await getUserGwIds(env, gw.owner_id)).filter((x) => x !== id));
      return editTxt(env, cid, mid, "🗑 Giveaway deleted.", mainMenuKb(lang, isOwner));
    }
  }

  // Owner Global Panel
  if (data.startsWith("adm:") && isOwner) {
    const act = data.slice(4);
    if (act === "home" || act === "stats") {
      const users = await kvGet(env, "gw:users", []);
      const activeIds = await getActiveIds(env);
      return editTxt(
        env,
        cid,
        mid,
        `🛠 <b>Owner Global Panel</b>\n👥 Total Users: <b>${users.length}</b>\n🎁 Total Giveaways: <b>${gcfg.total_giveaways || 0}</b>\n🟢 Active: <b>${activeIds.length}</b>\n📢 Master Force-Join: <code>${gcfg.master_channel || "Off"}</code>`,
        ownerPanelKb(gcfg)
      );
    }
    if (act === "master") {
      await kvPut(env, `gw:adm:${uid}`, "SET_MASTER");
      return sendTxt(env, cid, "📢 Send Master Channel <code>@username</code> (or <code>-100... https://t.me/+invite</code>). Send /cancel to stop.");
    }
    if (act === "masteroff") {
      gcfg.master_channel = "";
      gcfg.master_invite = "";
      await saveGlobalCfg(env, gcfg);
      return editTxt(env, cid, mid, "✅ Master Force-Join cleared.", ownerPanelKb(gcfg));
    }
    if (act === "bc") {
      await kvPut(env, `gw:adm:${uid}`, "BROADCAST");
      return sendTxt(env, cid, "📣 Send the message/photo/video to broadcast to all users (or /cancel).");
    }
  }

  // 9-Step Wizard Callbacks
  if (data.startsWith("wiz:")) {
    const s = await getSess(env, uid);
    if (!s) return editTxt(env, cid, mid, t.welcome(cq.from.first_name || "Friend"), mainMenuKb(lang, isOwner));
    const parts = data.split(":");
    const cmd = parts[1];

    if (cmd === "cancel") {
      await clearSess(env, uid);
      return editTxt(env, cid, mid, t.cancel, mainMenuKb(lang, isOwner));
    }
    if (cmd === "saveclose") {
      await saveSess(env, uid, s);
      return editTxt(env, cid, mid, t.saved_draft, mainMenuKb(lang, isOwner));
    }
    if (cmd === "go") {
      s.step = Number(parts[2]) || 1;
      await saveSess(env, uid, s);
      return showStep(env, cid, s, gcfg, s.step === 1 ? null : mid);
    }
    if (cmd === "win") {
      s.winners = Number(parts[2]) || 1;
      await saveSess(env, uid, s);
      return showStep(env, cid, s, gcfg, mid);
    }
    if (cmd === "dur") {
      s.duration_sec = Number(parts[2]) || 86400;
      await saveSess(env, uid, s);
      return showStep(env, cid, s, gcfg, mid);
    }
    if (cmd === "extog") {
      const i = Number(parts[2]);
      if (s.extra_chats?.[i]) s.extra_chats[i].optional = !s.extra_chats[i].optional;
      await saveSess(env, uid, s);
      return showStep(env, cid, s, gcfg, mid);
    }
    if (cmd === "exdel") {
      const i = Number(parts[2]);
      if (s.extra_chats?.[i]) s.extra_chats.splice(i, 1);
      await saveSess(env, uid, s);
      return showStep(env, cid, s, gcfg, mid);
    }
    if (cmd === "tog") {
      if (parts[2] === "ref") s.referrals = !s.referrals;
      if (parts[2] === "prem") s.require_premium = !s.require_premium;
      if (parts[2] === "notify") s.notify_winners = !s.notify_winners;
      await saveSess(env, uid, s);
      return showStep(env, cid, s, gcfg, mid);
    }
    if (cmd === "mode") {
      s.entry_mode = parts[2];
      await saveSess(env, uid, s);
      return showStep(env, cid, s, gcfg, mid);
    }
    if (cmd === "cyclelang") {
      s.lang = LANG_ORDER[(LANG_ORDER.indexOf(s.lang) + 1) % LANG_ORDER.length];
      await saveSess(env, uid, s);
      return showStep(env, cid, s, gcfg, mid);
    }
    if (cmd === "ask") {
      s.awaiting_input = parts[2];
      await saveSess(env, uid, s);
      const prompts = {
        extra_chat: "📢 Send extra channel/group <code>@username</code> or ID:",
        name_contains: "🏷 Send required text in user's name (or send <code>off</code>):",
        btn_text: "🔘 Send custom join button text (or send <code>default</code>):",
        hosted_by: "👤 Send host name/channel (or send <code>off</code>):",
        notes: "ℹ️ Send extra notes (or send <code>off</code>):",
      };
      return sendTxt(env, cid, prompts[parts[2]] || "Send value:");
    }
    if (cmd === "publish") {
      const gwId = genId();
      const gw = {
        ...s,
        id: gwId,
        status: "active",
        created_at: Date.now(),
        ends_at: Date.now() + (s.duration_sec || 86400) * 1000,
        message_id: null,
      };
      delete gw.step;
      delete gw.awaiting_input;

      const postHtml = renderGwPost(gw, 0, gcfg, false);
      const markup = gwJoinMarkup(gw, 0, botUser, false);
      try {
        let sent;
        if (gw.media_type === "photo" && gw.media_id) {
          sent = await tg(env, "sendPhoto", {
            chat_id: gw.chat_id,
            photo: gw.media_id,
            caption: postHtml,
            parse_mode: "HTML",
            reply_markup: markup,
          });
        } else if (gw.media_type === "video" && gw.media_id) {
          sent = await tg(env, "sendVideo", {
            chat_id: gw.chat_id,
            video: gw.media_id,
            caption: postHtml,
            parse_mode: "HTML",
            reply_markup: markup,
          });
        } else {
          sent = await tg(env, "sendMessage", {
            chat_id: gw.chat_id,
            text: postHtml,
            parse_mode: "HTML",
            disable_web_page_preview: true,
            reply_markup: markup,
          });
        }
        gw.message_id = sent.message_id;
        await saveGw(env, gw);
        await saveEntries(env, gwId, []);

        const active = await getActiveIds(env);
        active.push(gwId);
        await saveActiveIds(env, active);

        const mine = await getUserGwIds(env, uid);
        mine.push(gwId);
        await saveUserGwIds(env, uid, mine);

        gcfg.total_giveaways = (gcfg.total_giveaways || 0) + 1;
        await saveGlobalCfg(env, gcfg);
        await clearSess(env, uid);

        return editTxt(env, cid, mid, T(gw.lang).published(gw.chat_id), mainMenuKb(lang, isOwner));
      } catch (e) {
        return sendTxt(
          env,
          cid,
          `❌ Publish failed: <code>${esc(e.message)}</code>\n<i>Make sure the bot is Admin in ${esc(gw.chat_id)}!</i>`
        );
      }
    }
  }
}

// ============================================================================
// Worker Entrypoint (HTTP + Cron Auto-Winner)
// ============================================================================
export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);

    if (req.method === "GET" && (url.pathname === "/" || url.pathname === "/health")) {
      return new Response("OK - Multi-Channel Giveaway Bot Running!");
    }

    if (req.method === "GET" && url.pathname === "/setup") {
      if (!env.BOT_TOKEN) return new Response("Error: BOT_TOKEN missing", { status: 500 });
      try {
        await tg(env, "setWebhook", { url: `${url.origin}/webhook`, drop_pending_updates: true });
        return new Response(`✅ Success!\nWebhook: ${url.origin}/webhook\n\nOpen Telegram and send /start to your bot!`);
      } catch (e) {
        return new Response(`❌ ${e.message}`, { status: 500 });
      }
    }

    if (req.method === "POST" && url.pathname === "/webhook") {
      try {
        const u = await req.json();
        if (u.message) ctx.waitUntil(onMessage(env, u.message));
        else if (u.callback_query) ctx.waitUntil(onCallback(env, u.callback_query));
      } catch (e) {
        console.error(e);
      }
      return new Response("OK");
    }

    return new Response("Not Found", { status: 404 });
  },

  async scheduled(_event, env, _ctx) {
    const active = await getActiveIds(env);
    if (!active.length) return;
    const gcfg = await getGlobalCfg(env);
    const now = Date.now();
    for (const id of active) {
      const gw = await getGw(env, id);
      if (!gw || gw.status !== "active") {
        await saveActiveIds(env, (await getActiveIds(env)).filter((x) => x !== id));
        continue;
      }
      if (now >= gw.ends_at) {
        await finishGiveaway(env, gw, gcfg, false).catch((e) => console.error(e));
      }
    }
  },
};
```
