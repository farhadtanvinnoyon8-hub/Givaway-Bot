// Multi-Channel Giveaway Bot Pro (Cloudflare Workers + KV + Cron)
// Updated: Admin/Owner-only Chat Picker + Renamed Admin Settings Panel

const I18N = {
  en: {
    langName: "English",
    welcome: "🎉 <b>Welcome to Multi-Channel Giveaway Bot Pro!</b>\n<blockquote>Create professional giveaways with Force-Join, Referrals, Math Captcha & Auto-Winners.</blockquote>",
    btnCreate: "➕ Create Giveaway",
    btnManage: "📋 Manage Giveaways",
    btnLang: "🌐 Language",
    btnAdmin: "⚙️ Admin Settings",
    btnCancel: "❌ Cancel",
    btnBack: "⬅️ Back",
    btnSaveDraft: "💾 Save & Close",
    btnPublish: "🚀 Publish Giveaway",
    btnEnter: "🎉 Join Giveaway",
    step1: "<b>Step 1/9: Select Target Chat</b>\nUse the button below to pick a Group/Channel where you are Admin/Owner, or send its <code>@username</code> or <code>-100...</code> ID.",
    btnPickChannel: "📢 Pick Channel",
    btnPickGroup: "👥 Pick Group",
    step2: "<b>Step 2/9: Prize & Media</b>\nSend the prize description text, or send a Photo/Video with caption.",
    step3: "<b>Step 3/9: Number of Winners</b>\nChoose a preset or type a custom number (e.g. 3).",
    step4: "<b>Step 4/9: Duration</b>\nChoose a preset or type custom duration (e.g. <code>10m</code>, <code>12h</code>, <code>5d</code>).",
    step5: "<b>Step 5/9: Extra Required Chats (Force-Join)</b>\nSend <code>@channel</code> or <code>-100...</code> ID to add. Format for optional bonus: <code>@channel bonus</code>.\nSend /skip or tap Next when done.",
    btnNext: "➡️ Next Step",
    step6: "<b>Step 6/9: Who Can Enter & Bonuses</b>\nToggle rules below, then tap Next.",
    step7: "<b>Step 7/9: Entry Method</b>\nChoose how users enter the giveaway:",
    step8: "<b>Step 8/9: Post Customization</b>\nCustomize language, button label, Hosted by, notes, or winner notification.",
    step9: "<b>Step 9/9: Review & Publish</b>\nReview your giveaway below. Tap Edit to adjust or Publish to go live!",
    mustJoinMaster: "⚠️ You must join our Master Channel first to participate:",
    mustJoinExtra: "⚠️ Please join the required chat(s) first:",
    btnCheckJoin: "✅ I Joined / Verify",
    joinedSuccess: "✅ You have successfully entered the giveaway! Total tickets: ",
    alreadyJoined: "ℹ️ You are already in this giveaway!",
    captchaPrompt: "🧮 Solve this captcha to enter:\n<b>{q} = ?</b>\nReply with the number.",
    captchaWrong: "❌ Wrong answer. Please try again!",
    endedMsg: "🏁 <b>GIVEAWAY ENDED</b>",
    winnersTitle: "🏆 <b>Winner(s):</b>",
    noParticipants: "No participants joined this giveaway.",
    noGiveaways: "You have no active or past giveaways yet.",
    adminPanel: "⚙️ <b>Admin Settings</b>\n<blockquote>👥 Total Users: <b>{users}</b>\n🎁 Total Giveaways: <b>{total}</b>\n🟢 Active Giveaways: <b>{active}</b>\n🔒 Master Force-Join: <b>{master}</b></blockquote>",
    savedDraft: "💾 Draft saved! You can resume anytime from Manage Giveaways.",
    published: "✅ <b>Giveaway Published Successfully!</b>",
    invalidInput: "⚠️ Invalid input. Please try again."
  },
  bn: {
    langName: "বাংলা",
    welcome: "🎉 <b>Multi-Channel Giveaway Bot Pro-তে স্বাগতম!</b>\n<blockquote>Force-Join, রেফারেল বোনাস, ম্যাথ ক্যাপচা ও অটো-উইনারসহ প্রফেশনাল গিভঅ্যাওয়ে তৈরি করুন।</blockquote>",
    btnCreate: "➕ নতুন গিভঅ্যাওয়ে",
    btnManage: "📋 গিভঅ্যাওয়ে ম্যানেজ",
    btnLang: "🌐 ভাষা (Language)",
    btnAdmin: "⚙️ অ্যাডমিন সেটিংস",
    btnCancel: "❌ বাতিল",
    btnBack: "⬅️ পেছনে",
    btnSaveDraft: "💾 ড্রাফট সেভ করুন",
    btnPublish: "🚀 পাবলিশ করুন",
    btnEnter: "🎉 অংশগ্রহণ করুন",
    step1: "<b>ধাপ ১/৯: চ্যানেল বা গ্রুপ নির্বাচন</b>\nনিচের বাটনে ট্যাপ করে শুধু আপনি Admin/Owner আছেন এমন চ্যানেল/গ্রুপ সিলেক্ট করুন অথবা <code>@username</code> / <code>-100...</code> ID পাঠান।",
    btnPickChannel: "📢 চ্যানেল বেছে নিন",
    btnPickGroup: "👥 গ্রুপ বেছে নিন",
    step2: "<b>ধাপ ২/৯: পুরস্কার ও মিডিয়া</b>\nপুরস্কারের বিবরণ লিখুন, অথবা ক্যাপশনসহ ছবি/ভিডিও পাঠান।",
    step3: "<b>ধাপ ৩/৯: উইনার সংখ্যা</b>\nনিচের বাটন থেকে বাছাই করুন অথবা সংখ্যা লিখে পাঠান (যেমন: 3)।",
    step4: "<b>ধাপ ৪/৯: সময়সীমা (Duration)</b>\nবাটন বাছাই করুন অথবা কাস্টম সময় লিখুন (যেমন: <code>10m</code>, <code>12h</code>, <code>5d</code>)।",
    step5: "<b>ধাপ ৫/৯: অতিরিক্ত Force-Join চ্যানেল</b>\nচ্যানেলের <code>@username</code> বা <code>-100...</code> ID পাঠান। অপশনাল বোনাসের জন্য লিখুন: <code>@channel bonus</code>।",
    btnNext: "➡️ পরবর্তী ধাপ",
    step6: "<b>ধাপ ৬/৯: অংশগ্রহণের নিয়ম</b>\nনিচের অপশনগুলো অন/অফ করে Next চাপুন।",
    step7: "<b>ধাপ ৭/৯: এন্ট্রি মেথড</b>\nইউজাররা কীভাবে অংশ নেবে তা নির্বাচন করুন:",
    step8: "<b>ধাপ ৮/৯: পোস্ট কাস্টমাইজেশন</b>\nপোস্টের ভাষা, বাটনের নাম, Hosted by ও নোট সেট করুন।",
    step9: "<b>ধাপ ৯/৯: রিভিউ ও পাবলিশ</b>\nসব ঠিক থাকলে সবুজ Publish বাটনে ট্যাপ করুন!",
    mustJoinMaster: "⚠️ গিভঅ্যাওয়েতে অংশ নিতে আগে আমাদের মাস্টার চ্যানেলে জয়েন করুন:",
    mustJoinExtra: "⚠️ অনুগ্রহ করে নিচের চ্যানেল/গ্রুপে জয়েন করুন:",
    btnCheckJoin: "✅ জয়েন করেছি / যাচাই করুন",
    joinedSuccess: "✅ আপনি সফলভাবে অংশ নিয়েছেন! মোট টিকিট: ",
    alreadyJoined: "ℹ️ আপনি ইতিমধ্যেই অংশ নিয়েছেন!",
    captchaPrompt: "🧮 অংশ নিতে এই অঙ্কটির উত্তর দিন:\n<b>{q} = ?</b>",
    captchaWrong: "❌ ভুল উত্তর! আবার চেষ্টা করুন।",
    endedMsg: "🏁 <b>গিভঅ্যাওয়ে শেষ হয়েছে</b>",
    winnersTitle: "🏆 <b>বিজয়ী:</b>",
    noParticipants: "এই গিভঅ্যাওয়েতে কেউ অংশ নেয়নি।",
    noGiveaways: "আপনার এখনো কোনো গিভঅ্যাওয়ে নেই।",
    adminPanel: "⚙️ <b>অ্যাডমিন সেটিংস</b>\n<blockquote>👥 মোট ইউজার: <b>{users}</b>\n🎁 মোট গিভঅ্যাওয়ে: <b>{total}</b>\n🟢 চালু গিভঅ্যাওয়ে: <b>{active}</b>\n🔒 মাস্টার চ্যানেল: <b>{master}</b></blockquote>",
    savedDraft: "💾 ড্রাফট সেভ হয়েছে! Manage থেকে পরে আবার চালু করতে পারবেন।",
    published: "✅ <b>গিভঅ্যাওয়ে সফলভাবে পাবলিশ হয়েছে!</b>",
    invalidInput: "⚠️ সঠিক তথ্য দিন, আবার চেষ্টা করুন।"
  },
  hi: {
    langName: "हिन्दी",
    welcome: "🎉 <b>Multi-Channel Giveaway Bot Pro में आपका स्वागत है!</b>\n<blockquote>Force-Join, रेफ़रल बोनस, मैथ कैप्चा और ऑटो-विनर के साथ गिवअवे बनाएं।</blockquote>",
    btnCreate: "➕ नया गिवअवे",
    btnManage: "📋 गिवअवे मैनेज करें",
    btnLang: "🌐 भाषा",
    btnAdmin: "⚙️ एडमिन सेटिंग्स",
    btnCancel: "❌ रद्द करें",
    btnBack: "⬅️ पीछे",
    btnSaveDraft: "💾 ड्राफ्ट सेव करें",
    btnPublish: "🚀 पब्लिश करें",
    btnEnter: "🎉 भाग लें",
    step1: "<b>चरण 1/9: चैट चुनें</b>\nनीचे दिए बटन से ग्रुप/चैनल चुनें (जहाँ आप Admin/Owner हैं) या <code>@username</code> / <code>-100...</code> ID भेजें।",
    btnPickChannel: "📢 चैनल चुनें",
    btnPickGroup: "👥 ग्रुप चुनें",
    step2: "<b>चरण 2/9: पुरस्कार और मीडिया</b>\nपुरस्कार का विवरण लिखें या कैप्शन के साथ फ़ोटो/वीडियो भेजें।",
    step3: "<b>चरण 3/9: विजेताओं की संख्या</b>\nबटन चुनें या संख्या लिखें।",
    step4: "<b>चरण 4/9: अवधि</b>\nबटन चुनें या कस्टम समय लिखें (<code>10m</code>, <code>12h</code>, <code>5d</code>)।",
    step5: "<b>चरण 5/9: अतिरिक्त चैट (Force-Join)</b>\n<code>@channel</code> भेजें या बोनस के लिए <code>@channel bonus</code>।",
    btnNext: "➡️ अगला चरण",
    step6: "<b>चरण 6/9: नियम और बोनस</b>\nनीचे टॉगल करें और Next दबाएं।",
    step7: "<b>चरण 7/9: एंट्री मेथड</b>\nएंट्री का तरीका चुनें:",
    step8: "<b>चरण 8/9: पोस्ट कस्टमाइज़ेशन</b>\nभाषा, बटन नाम और नोट्स सेट करें।",
    step9: "<b>चरण 9/9: समीक्षा और पब्लिश</b>\nसब सही होने पर Publish दबाएं!",
    mustJoinMaster: "⚠️ भाग लेने के लिए पहले हमारे मास्टर चैनल से जुड़ें:",
    mustJoinExtra: "⚠️ कृपया आवश्यक चैट से जुड़ें:",
    btnCheckJoin: "✅ जुड़ गया / जांचें",
    joinedSuccess: "✅ आप सफलतापूर्वक शामिल हो गए! कुल टिकट: ",
    alreadyJoined: "ℹ️ आप पहले से शामिल हैं!",
    captchaPrompt: "🧮 कैप्चा हल करें:\n<b>{q} = ?</b>",
    captchaWrong: "❌ गलत उत्तर। पुनः प्रयास करें!",
    endedMsg: "🏁 <b>गिवअवे समाप्त</b>",
    winnersTitle: "🏆 <b>विजेता:</b>",
    noParticipants: "कोई प्रतिभागी शामिल नहीं हुआ।",
    noGiveaways: "अभी कोई गिवअवे नहीं है।",
    adminPanel: "⚙️ <b>एडमिन सेटिंग्स</b>\n<blockquote>👥 कुल यूज़र: <b>{users}</b>\n🎁 कुल गिवअवे: <b>{total}</b>\n🟢 सक्रिय: <b>{active}</b>\n🔒 मास्टर चैनल: <b>{master}</b></blockquote>",
    savedDraft: "💾 ड्राफ्ट सेव हो गया!",
    published: "✅ <b>गिवअवे पब्लिश हो गया!</b>",
    invalidInput: "⚠️ अमान्य इनपुट।"
  },
  ar: {
    langName: "العربية",
    welcome: "🎉 <b>مرحبًا بك في Multi-Channel Giveaway Bot Pro!</b>\n<blockquote>أنشئ مسابقات احترافية مع الاشتراك الإجباري، الإحالات، الكابتشا، واختيار الفائزين تلقائيًا.</blockquote>",
    btnCreate: "➕ إنشاء مسابقة",
    btnManage: "📋 إدارة المسابقات",
    btnLang: "🌐 اللغة",
    btnAdmin: "⚙️ إعدادات المشرف",
    btnCancel: "❌ إلغاء",
    btnBack: "⬅️ رجوع",
    btnSaveDraft: "💾 حفظ كمسودة",
    btnPublish: "🚀 نشر المسابقة",
    btnEnter: "🎉 اشترك الآن",
    step1: "<b>الخطوة 1/9: اختر القناة أو المجموعة</b>\nاستخدم الزر بالأسفل لاختيار قناة/مجموعة أنت مشرف بها أو أرسل <code>@username</code> أو <code>-100...</code> ID.",
    btnPickChannel: "📢 اختر قناة",
    btnPickGroup: "👥 اختر مجموعة",
    step2: "<b>الخطوة 2/9: الجائزة والوسائط</b>\nأرسل نص الجائزة أو صورة/فيديو مع وصف.",
    step3: "<b>الخطوة 3/9: عدد الفائزين</b>\nاختر رقمًا أو أرسل عددًا مخصصًا.",
    step4: "<b>الخطوة 4/9: المدة</b>\nاختر مدة أو أرسل (<code>10m</code>, <code>12h</code>, <code>5d</code>).",
    step5: "<b>الخطوة 5/9: قنوات الاشتراك الإجباري</b>\nأرسل <code>@channel</code> أو للمكافأة <code>@channel bonus</code>.",
    btnNext: "➡️ التالي",
    step6: "<b>الخطوة 6/9: شروط المشاركة</b>\nقم بتفعيل أو تعطيل الخيارات ثم اضغط التالي.",
    step7: "<b>الخطوة 7/9: طريقة الاشتراك</b>\nاختر طريقة دخول المستخدمين:",
    step8: "<b>الخطوة 8/9: تخصيص المنشور</b>\nعدل اللغة، اسم الزر، والملاحظات.",
    step9: "<b>الخطوة 9/9: المراجعة والنشر</b>\nراجع المسابقة واضغط نشر!",
    mustJoinMaster: "⚠️ يجب الاشتراك في القناة الرئيسية أولاً:",
    mustJoinExtra: "⚠️ يرجى الاشتراك في القنوات المطلوبة:",
    btnCheckJoin: "✅ اشتركت / تحقق",
    joinedSuccess: "✅ تم تسجيلك بنجاح! عدد التذاكر: ",
    alreadyJoined: "ℹ️ أنت مشترك بالفعل!",
    captchaPrompt: "🧮 حل المسألة للدخول:\n<b>{q} = ?</b>",
    captchaWrong: "❌ إجابة خاطئة، حاول مجددًا!",
    endedMsg: "🏁 <b>انتهت المسابقة</b>",
    winnersTitle: "🏆 <b>الفائزون:</b>",
    noParticipants: "لا يوجد مشاركون.",
    noGiveaways: "لا توجد مسابقات بعد.",
    adminPanel: "⚙️ <b>إعدادات المشرف</b>\n<blockquote>👥 المستخدمون: <b>{users}</b>\n🎁 المسابقات: <b>{total}</b>\n🟢 النشطة: <b>{active}</b>\n🔒 القناة الرئيسية: <b>{master}</b></blockquote>",
    savedDraft: "💾 تم حفظ المسودة!",
    published: "✅ <b>تم نشر المسابقة بنجاح!</b>",
    invalidInput: "⚠️ إدخال غير صالح."
  }
};

function getT(lang) {
  return I18N[lang] || I18N.en;
}

async function tg(env, method, body = {}) {
  const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  return res.json();
}

async function getKV(env, key, def = null) {
  const val = await env.BOT_KV.get(key, "json");
  return val !== null ? val : def;
}

async function setKV(env, key, val) {
  await env.BOT_KV.put(key, JSON.stringify(val));
}

function parseDuration(str) {
  const m = String(str || "").trim().toLowerCase().match(/^(\d+)([mhd])$/);
  if (!m) return null;
  const n = parseInt(m[1], 10);
  if (n <= 0) return null;
  if (m[2] === "m") return n * 60 * 1000;
  if (m[2] === "h") return n * 60 * 60 * 1000;
  if (m[2] === "d") return n * 24 * 60 * 60 * 1000;
  return null;
}

async function getUser(env, id) {
  let u = await getKV(env, `user:${id}`);
  if (!u) {
    u = { id, lang: "bn", joinedAt: Date.now() };
    await setKV(env, `user:${id}`, u);
    const list = await getKV(env, "all_users", []);
    if (!list.includes(id)) {
      list.push(id);
      await setKV(env, "all_users", list);
    }
  }
  return u;
}

function mainMenu(t, isOwner) {
  const rows = [
    [{ text: t.btnCreate, callback_data: "wiz:start", style: "success" }],
    [
      { text: t.btnManage, callback_data: "mgr:list", style: "primary" },
      { text: t.btnLang, callback_data: "lang:menu", style: "primary" }
    ]
  ];
  if (isOwner) {
    rows.push([{ text: t.btnAdmin, callback_data: "adm:panel", style: "danger" }]);
  }
  return { inline_keyboard: rows };
}

function buildPostText(gw, count = 0, ended = false, winners = []) {
  const t = getT(gw.postLang || "en");
  let txt = `🎁 <b>✨ GIVEAWAY ✨</b>\n`;
  txt += `━━━━━━━━━━━━━━━━━━\n`;
  if (gw.prizeText) {
    txt += `<blockquote><b>${gw.prizeText}</b></blockquote>\n\n`;
  }
  txt += `🏆 <b>Winners:</b> <code>${gw.winners}</code>\n`;
  txt += `👥 <b>Participants:</b> <code>${count}</code>\n`;
  if (gw.hostedBy) txt += `🎤 <b>Hosted by:</b> ${gw.hostedBy}\n`;
  if (gw.notes) txt += `📝 <i>${gw.notes}</i>\n`;

  const rules = [];
  if (gw.premiumOnly) rules.push(`⭐️ Telegram Premium Only`);
  if (gw.nameFilter) rules.push(`🔤 Name must contain: <code>${gw.nameFilter}</code>`);
  if (gw.referrals) rules.push(`🔗 Refer friends for +1 bonus ticket!`);
  if (rules.length) {
    txt += `\n📌 <b>Rules & Bonus:</b>\n<blockquote>${rules.join("\n")}</blockquote>\n`;
  }

  if (gw.extraChats && gw.extraChats.length) {
    txt += `\n📢 <b>Required Channels:</b>\n`;
    for (const c of gw.extraChats) {
      txt += `• ${c.chat} ${c.bonus ? "<i>(Optional +1)</i>" : "<b>(Required)</b>"}\n`;
    }
  }

  txt += `━━━━━━━━━━━━━━━━━━\n`;
  if (!ended) {
    txt += `⏳ <b>Ends:</b> <code>${new Date(gw.endsAt).toUTCString()}</code>`;
  } else {
    txt += `${t.endedMsg}\n\n${t.winnersTitle}\n`;
    if (winners.length === 0) {
      txt += `<blockquote>${t.noParticipants}</blockquote>`;
    } else {
      const list = winners.map((w, i) => `🥇 ${i + 1}. <a href="tg://user?id=${w.id}">${w.name || "User"}</a>`).join("\n");
      txt += `<blockquote>${list}</blockquote>`;
    }
  }
  return txt;
}

async function isMember(env, chatId, userId) {
  const r = await tg(env, "getChatMember", { chat_id: chatId, user_id: userId });
  if (!r.ok) return false;
  const st = r.result.status;
  return ["creator", "administrator", "member", "restricted"].includes(st);
}

async function endGiveaway(env, gwId) {
  const gw = await getKV(env, `gw:${gwId}`);
  if (!gw || gw.status === "ended") return null;
  const parts = await getKV(env, `gw_parts:${gwId}`, {});
  const entries = Object.values(parts);

  const pool = [];
  for (const p of entries) {
    const tickets = Math.max(1, p.tickets || 1);
    for (let i = 0; i < tickets; i++) pool.push(p);
  }

  const winners = [];
  const used = new Set();
  while (winners.length < gw.winners && used.size < entries.length) {
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!used.has(pick.id)) {
      used.add(pick.id);
      winners.push(pick);
    }
  }

  gw.status = "ended";
  gw.winnersList = winners;
  await setKV(env, `gw:${gwId}`, gw);

  const postText = buildPostText(gw, entries.length, true, winners);
  if (gw.msgId) {
    if (gw.mediaType) {
      await tg(env, "editMessageCaption", {
        chat_id: gw.chatId,
        message_id: gw.msgId,
        caption: postText,
        parse_mode: "HTML"
      });
    } else {
      await tg(env, "editMessageText", {
        chat_id: gw.chatId,
        message_id: gw.msgId,
        text: postText,
        parse_mode: "HTML"
      });
    }
  }

  if (gw.notifyWinners && winners.length > 0) {
    for (const w of winners) {
      await tg(env, "sendMessage", {
        chat_id: w.id,
        text: `🎉 <b>Congratulations!</b>\n<blockquote>You won the giveaway: <b>${gw.prizeText || gw.id}</b>!</blockquote>`,
        parse_mode: "HTML"
      });
    }
  }
  return winners;
}

async function sendWizardStep(env, chatId, userId, wiz, msgId = null) {
  const u = await getUser(env, userId);
  const t = getT(u.lang);
  let text = "";
  let kb = [];

  if (wiz.step === 1) {
    text = t.step1;
    await tg(env, "sendMessage", {
      chat_id: chatId,
      text,
      parse_mode: "HTML",
      reply_markup: {
        keyboard: [
          [
            {
              text: t.btnPickChannel,
              request_chat: {
                request_id: 1,
                chat_is_channel: true,
                user_administrator_rights: { can_post_messages: true },
                bot_administrator_rights: { can_post_messages: true }
              }
            },
            {
              text: t.btnPickGroup,
              request_chat: {
                request_id: 2,
                chat_is_channel: false,
                user_administrator_rights: { can_manage_chat: true },
                bot_administrator_rights: { can_manage_chat: true }
              }
            }
          ],
          [{ text: t.btnCancel }]
        ],
        resize_keyboard: true,
        one_time_keyboard: true
      }
    });
    return;
  } else if (wiz.step === 2) {
    text = t.step2;
    kb = [[{ text: t.btnSaveDraft, callback_data: "wiz:draft", style: "primary" }, { text: t.btnCancel, callback_data: "wiz:cancel", style: "danger" }]];
  } else if (wiz.step === 3) {
    text = t.step3;
    kb = [
      [
        { text: "1", callback_data: "wiz:win:1", style: "primary" },
        { text: "2", callback_data: "wiz:win:2", style: "primary" },
        { text: "5", callback_data: "wiz:win:5", style: "primary" }
      ],
      [{ text: t.btnBack, callback_data: "wiz:step:2" }, { text: t.btnCancel, callback_data: "wiz:cancel", style: "danger" }]
    ];
  } else if (wiz.step === 4) {
    text = t.step4;
    kb = [
      [
        { text: "1d", callback_data: "wiz:dur:1d", style: "primary" },
        { text: "3d", callback_data: "wiz:dur:3d", style: "primary" },
        { text: "7d", callback_data: "wiz:dur:7d", style: "primary" }
      ],
      [{ text: t.btnBack, callback_data: "wiz:step:3" }, { text: t.btnCancel, callback_data: "wiz:cancel", style: "danger" }]
    ];
  } else if (wiz.step === 5) {
    const added = (wiz.extraChats || []).map(c => `• ${c.chat} ${c.bonus ? "(+1)" : "(Req)"}`).join("\n") || "None";
    text = `${t.step5}\n\n<blockquote><b>Added:</b>\n${added}</blockquote>`;
    kb = [
      [{ text: t.btnNext, callback_data: "wiz:step:6", style: "success" }],
      [{ text: t.btnBack, callback_data: "wiz:step:4" }, { text: t.btnCancel, callback_data: "wiz:cancel", style: "danger" }]
    ];
  } else if (wiz.step === 6) {
    text = t.step6;
    kb = [
      [{ text: `Referrals (+1): ${wiz.referrals ? "✅ ON" : "❌ OFF"}`, callback_data: "wiz:tog:referrals", style: wiz.referrals ? "success" : "primary" }],
      [{ text: `Premium Only: ${wiz.premiumOnly ? "✅ ON" : "❌ OFF"}`, callback_data: "wiz:tog:premiumOnly", style: wiz.premiumOnly ? "success" : "primary" }],
      [{ text: `Name Filter: ${wiz.nameFilter || "OFF"}`, callback_data: "wiz:ask:nameFilter", style: "primary" }],
      [{ text: t.btnNext, callback_data: "wiz:step:7", style: "success" }],
      [{ text: t.btnBack, callback_data: "wiz:step:5" }]
    ];
  } else if (wiz.step === 7) {
    text = t.step7;
    kb = [
      [{ text: `${wiz.entryMethod === "post" ? "✅ " : ""}In post (no captcha)`, callback_data: "wiz:ent:post", style: wiz.entryMethod === "post" ? "success" : "primary" }],
      [{ text: `${wiz.entryMethod === "bot" ? "✅ " : ""}In bot (no captcha)`, callback_data: "wiz:ent:bot", style: wiz.entryMethod === "bot" ? "success" : "primary" }],
      [{ text: `${wiz.entryMethod === "captcha" ? "✅ " : ""}In bot + Math Captcha`, callback_data: "wiz:ent:captcha", style: wiz.entryMethod === "captcha" ? "success" : "primary" }],
      [{ text: t.btnBack, callback_data: "wiz:step:6" }]
    ];
  } else if (wiz.step === 8) {
    text = t.step8 + `\n\n<blockquote>Post Lang: <b>${wiz.postLang}</b>\nButton: <b>${wiz.btnLabel || t.btnEnter}</b>\nHosted by: <b>${wiz.hostedBy || "-"}</b>\nNotes: <b>${wiz.notes || "-"}</b></blockquote>`;
    kb = [
      [
        { text: "EN", callback_data: "wiz:pl:en", style: wiz.postLang === "en" ? "success" : "primary" },
        { text: "BN", callback_data: "wiz:pl:bn", style: wiz.postLang === "bn" ? "success" : "primary" },
        { text: "HI", callback_data: "wiz:pl:hi", style: wiz.postLang === "hi" ? "success" : "primary" },
        { text: "AR", callback_data: "wiz:pl:ar", style: wiz.postLang === "ar" ? "success" : "primary" }
      ],
      [{ text: "✏️ Button Label", callback_data: "wiz:ask:btnLabel", style: "primary" }, { text: "🎤 Hosted by", callback_data: "wiz:ask:hostedBy", style: "primary" }],
      [{ text: "📝 Extra Notes", callback_data: "wiz:ask:notes", style: "primary" }, { text: `🔔 Notify: ${wiz.notifyWinners ? "ON" : "OFF"}`, callback_data: "wiz:tog:notifyWinners", style: wiz.notifyWinners ? "success" : "danger" }],
      [{ text: t.btnNext, callback_data: "wiz:step:9", style: "success" }],
      [{ text: t.btnBack, callback_data: "wiz:step:7" }]
    ];
  } else if (wiz.step === 9) {
    const preview = buildPostText({ ...wiz, endsAt: Date.now() + (wiz.durationMs || 86400000) }, 0);
    text = `${t.step9}\n\n${preview}`;
    kb = [
      [{ text: t.btnPublish, callback_data: "wiz:publish", style: "success" }],
      [
        { text: "Chat", callback_data: "wiz:step:1", style: "primary" },
        { text: "Prize", callback_data: "wiz:step:2", style: "primary" },
        { text: "Winners", callback_data: "wiz:step:3", style: "primary" }
      ],
      [
        { text: "Duration", callback_data: "wiz:step:4", style: "primary" },
        { text: "Chats", callback_data: "wiz:step:5", style: "primary" },
        { text: "Post", callback_data: "wiz:step:8", style: "primary" }
      ],
      [{ text: t.btnSaveDraft, callback_data: "wiz:draft", style: "primary" }, { text: t.btnCancel, callback_data: "wiz:cancel", style: "danger" }]
    ];
  }

  const payload = { chat_id: chatId, text, parse_mode: "HTML", reply_markup: { inline_keyboard: kb } };
  if (msgId) {
    payload.message_id = msgId;
    await tg(env, "editMessageText", payload);
  } else {
    await tg(env, "sendMessage", payload);
  }
}

async function handleUpdate(env, update) {
  const ownerId = String(env.OWNER_ID || "");

  if (update.callback_query) {
    const cq = update.callback_query;
    const fromId = String(cq.from.id);
    const chatId = cq.message.chat.id;
    const msgId = cq.message.message_id;
    const data = cq.data || "";
    const u = await getUser(env, fromId);
    const t = getT(u.lang);
    const isOwner = fromId === ownerId;

    await tg(env, "answerCallbackQuery", { callback_query_id: cq.id });

    if (data === "lang:menu") {
      await tg(env, "editMessageText", {
        chat_id: chatId,
        message_id: msgId,
        text: "🌐 <b>Select Language / ভাষা নির্বাচন করুন:</b>",
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [{ text: "English", callback_data: "lang:set:en", style: "primary" }, { text: "বাংলা", callback_data: "lang:set:bn", style: "primary" }],
            [{ text: "हिन्दी", callback_data: "lang:set:hi", style: "primary" }, { text: "العربية", callback_data: "lang:set:ar", style: "primary" }],
            [{ text: t.btnBack, callback_data: "home" }]
          ]
        }
      });
      return;
    }
    if (data.startsWith("lang:set:")) {
      u.lang = data.split(":")[2];
      await setKV(env, `user:${fromId}`, u);
      const nt = getT(u.lang);
      await tg(env, "editMessageText", {
        chat_id: chatId,
        message_id: msgId,
        text: nt.welcome,
        parse_mode: "HTML",
        reply_markup: mainMenu(nt, isOwner)
      });
      return;
    }

    if (data === "home") {
      await tg(env, "editMessageText", {
        chat_id: chatId,
        message_id: msgId,
        text: t.welcome,
        parse_mode: "HTML",
        reply_markup: mainMenu(t, isOwner)
      });
      return;
    }

    if (data === "wiz:start") {
      const wiz = {
        step: 1,
        ownerId: fromId,
        postLang: u.lang,
        winners: 1,
        durationMs: 86400000,
        extraChats: [],
        referrals: true,
        premiumOnly: false,
        nameFilter: "",
        entryMethod: "post",
        notifyWinners: true
      };
      await setKV(env, `wiz:${fromId}`, wiz);
      await sendWizardStep(env, chatId, fromId, wiz);
      return;
    }

    const wiz = await getKV(env, `wiz:${fromId}`);
    if (data.startsWith("wiz:") && wiz) {
      if (data === "wiz:cancel") {
        await env.BOT_KV.delete(`wiz:${fromId}`);
        await tg(env, "sendMessage", { chat_id: chatId, text: t.welcome, parse_mode: "HTML", reply_markup: mainMenu(t, isOwner) });
        return;
      }
      if (data === "wiz:draft") {
        const draftId = `draft_${Date.now()}`;
        await setKV(env, `gw:${draftId}`, { ...wiz, id: draftId, status: "draft" });
        const list = await getKV(env, `user_gws:${fromId}`, []);
        list.push(draftId);
        await setKV(env, `user_gws:${fromId}`, list);
        await env.BOT_KV.delete(`wiz:${fromId}`);
        await tg(env, "sendMessage", { chat_id: chatId, text: t.savedDraft, reply_markup: mainMenu(t, isOwner) });
        return;
      }
      if (data.startsWith("wiz:step:")) {
        wiz.step = parseInt(data.split(":")[2], 10);
        wiz.waiting = null;
        await setKV(env, `wiz:${fromId}`, wiz);
        await sendWizardStep(env, chatId, fromId, wiz, msgId);
        return;
      }
      if (data.startsWith("wiz:win:")) {
        wiz.winners = parseInt(data.split(":")[2], 10);
        wiz.step = 4;
        await setKV(env, `wiz:${fromId}`, wiz);
        await sendWizardStep(env, chatId, fromId, wiz, msgId);
        return;
      }
      if (data.startsWith("wiz:dur:")) {
        wiz.durationMs = parseDuration(data.split(":")[2]);
        wiz.step = 5;
        await setKV(env, `wiz:${fromId}`, wiz);
        await sendWizardStep(env, chatId, fromId, wiz, msgId);
        return;
      }
      if (data.startsWith("wiz:tog:")) {
        const key = data.split(":")[2];
        wiz[key] = !wiz[key];
        await setKV(env, `wiz:${fromId}`, wiz);
        await sendWizardStep(env, chatId, fromId, wiz, msgId);
        return;
      }
      if (data.startsWith("wiz:ent:")) {
        wiz.entryMethod = data.split(":")[2];
        wiz.step = 8;
        await setKV(env, `wiz:${fromId}`, wiz);
        await sendWizardStep(env, chatId, fromId, wiz, msgId);
        return;
      }
      if (data.startsWith("wiz:pl:")) {
        wiz.postLang = data.split(":")[2];
        await setKV(env, `wiz:${fromId}`, wiz);
        await sendWizardStep(env, chatId, fromId, wiz, msgId);
        return;
      }
      if (data.startsWith("wiz:ask:")) {
        wiz.waiting = data.split(":")[2];
        await setKV(env, `wiz:${fromId}`, wiz);
        await tg(env, "sendMessage", { chat_id: chatId, text: `Send text for <b>${wiz.waiting}</b>:`, parse_mode: "HTML" });
        return;
      }
      if (data === "wiz:publish") {
        const gwId = `gw_${Date.now()}`;
        const gw = {
          ...wiz,
          id: gwId,
          status: "active",
          createdAt: Date.now(),
          endsAt: Date.now() + (wiz.durationMs || 86400000)
        };
        const btnText = gw.btnLabel || getT(gw.postLang).btnEnter;
        const me = await tg(env, "getMe");
        const botUser = me.result?.username || "";
        const btn = gw.entryMethod === "post"
          ? { text: `${btnText} (0)`, callback_data: `join:${gwId}`, style: "success" }
          : { text: `${btnText} (0)`, url: `https://t.me/${botUser}?start=join_${gwId}` };

        const postText = buildPostText(gw, 0);
        let sent;
        if (gw.mediaType === "photo") {
          sent = await tg(env, "sendPhoto", { chat_id: gw.chatId, photo: gw.mediaId, caption: postText, parse_mode: "HTML", reply_markup: { inline_keyboard: [[btn]] } });
        } else if (gw.mediaType === "video") {
          sent = await tg(env, "sendVideo", { chat_id: gw.chatId, video: gw.mediaId, caption: postText, parse_mode: "HTML", reply_markup: { inline_keyboard: [[btn]] } });
        } else {
          sent = await tg(env, "sendMessage", { chat_id: gw.chatId, text: postText, parse_mode: "HTML", reply_markup: { inline_keyboard: [[btn]] } });
        }
        if (!sent.ok) {
          await tg(env, "sendMessage", { chat_id: chatId, text: `❌ Failed to post in ${gw.chatId}: ${sent.description}` });
          return;
        }
        gw.msgId = sent.result.message_id;
        await setKV(env, `gw:${gwId}`, gw);

        const active = await getKV(env, "active_gws", []);
        active.push(gwId);
        await setKV(env, "active_gws", active);

        const userGws = await getKV(env, `user_gws:${fromId}`, []);
        userGws.push(gwId);
        await setKV(env, `user_gws:${fromId}`, userGws);

        const allGws = await getKV(env, "all_gws", []);
        allGws.push(gwId);
        await setKV(env, "all_gws", allGws);

        await env.BOT_KV.delete(`wiz:${fromId}`);
        await tg(env, "sendMessage", { chat_id: chatId, text: t.published, parse_mode: "HTML", reply_markup: mainMenu(t, isOwner) });
        return;
      }
    }

    if (data.startsWith("join:")) {
      const gwId = data.split(":")[1];
      const gw = await getKV(env, `gw:${gwId}`);
      if (!gw || gw.status !== "active") {
        await tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Giveaway ended!", show_alert: true });
        return;
      }
      const master = await getKV(env, "master_channel");
      if (master && master.enabled && master.chatId) {
        const ok = await isMember(env, master.chatId, fromId);
        if (!ok) {
          await tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text: `${t.mustJoinMaster} ${master.chatId}`, show_alert: true });
          return;
        }
      }
      for (const c of (gw.extraChats || [])) {
        if (!c.bonus) {
          const ok = await isMember(env, c.chat, fromId);
          if (!ok) {
            await tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text: `${t.mustJoinExtra} ${c.chat}`, show_alert: true });
            return;
          }
        }
      }
      if (gw.premiumOnly && !cq.from.is_premium) {
        await tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Telegram Premium required!", show_alert: true });
        return;
      }
      if (gw.nameFilter && !(cq.from.first_name || "").toLowerCase().includes(gw.nameFilter.toLowerCase())) {
        await tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text: `Name must contain: ${gw.nameFilter}`, show_alert: true });
        return;
      }

      const parts = await getKV(env, `gw_parts:${gwId}`, {});
      if (parts[fromId]) {
        await tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text: t.alreadyJoined, show_alert: true });
        return;
      }
      let tickets = 1;
      for (const c of (gw.extraChats || [])) {
        if (c.bonus && await isMember(env, c.chat, fromId)) tickets++;
      }
      parts[fromId] = { id: fromId, name: cq.from.first_name || "User", tickets };
      await setKV(env, `gw_parts:${gwId}`, parts);

      const count = Object.keys(parts).length;
      const btnText = gw.btnLabel || getT(gw.postLang).btnEnter;
      await tg(env, "editMessageReplyMarkup", {
        chat_id: gw.chatId,
        message_id: gw.msgId,
        reply_markup: { inline_keyboard: [[{ text: `${btnText} (${count})`, callback_data: `join:${gwId}`, style: "success" }]] }
      });
      await tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text: t.joinedSuccess + tickets, show_alert: true });
      return;
    }

    if (data === "mgr:list") {
      const ids = await getKV(env, `user_gws:${fromId}`, []);
      if (!ids.length) {
        await tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: t.noGiveaways, reply_markup: { inline_keyboard: [[{ text: t.btnBack, callback_data: "home" }]] } });
        return;
      }
      const rows = [];
      for (const id of ids.slice(-10)) {
        const g = await getKV(env, `gw:${id}`);
        if (g) rows.push([{ text: `${g.status === "active" ? "🟢" : "⚪️"} ${String(g.prizeText || id).slice(0, 25)}`, callback_data: `mgr:view:${id}`, style: "primary" }]);
      }
      rows.push([{ text: t.btnBack, callback_data: "home" }]);
      await tg(env, "editMessageText", { chat_id: chatId, message_id: msgId, text: "📋 <b>Your Giveaways:</b>", parse_mode: "HTML", reply_markup: { inline_keyboard: rows } });
      return;
    }

    if (data.startsWith("mgr:view:")) {
      const id = data.split(":")[2];
      const g = await getKV(env, `gw:${id}`);
      if (!g || g.ownerId !== fromId) return;
      const kb = [];
      if (g.status === "active") kb.push([{ text: "⏹ End Now", callback_data: `mgr:end:${id}`, style: "danger" }]);
      if (g.status === "ended") kb.push([{ text: "🔄 Reroll Winners", callback_data: `mgr:reroll:${id}`, style: "primary" }]);
      kb.push([{ text: "🗑 Delete", callback_data: `mgr:del:${id}`, style: "danger" }]);
      kb.push([{ text: t.btnBack, callback_data: "mgr:list" }]);
      await tg(env, "editMessageText", {
        chat_id: chatId,
        message_id: msgId,
        text: `<b>${g.prizeText || id}</b>\n<blockquote>Status: <b>${g.status}</b>\nChat: <code>${g.chatId}</code></blockquote>`,
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: kb }
      });
      return;
    }
    if (data.startsWith("mgr:end:")) {
      const id = data.split(":")[2];
      await endGiveaway(env, id);
      await tg(env, "sendMessage", { chat_id: chatId, text: "✅ Giveaway ended & winners announced!" });
      return;
    }
    if (data.startsWith("mgr:reroll:")) {
      const id = data.split(":")[2];
      const g = await getKV(env, `gw:${id}`);
      if (g) { g.status = "active"; await setKV(env, `gw:${id}`, g); await endGiveaway(env, id); }
      await tg(env, "sendMessage", { chat_id: chatId, text: "🔄 Winners rerolled!" });
      return;
    }
    if (data.startsWith("mgr:del:")) {
      const id = data.split(":")[2];
      await env.BOT_KV.delete(`gw:${id}`);
      const list = (await getKV(env, `user_gws:${fromId}`, [])).filter(x => x !== id);
      await setKV(env, `user_gws:${fromId}`, list);
      await tg(env, "sendMessage", { chat_id: chatId, text: "🗑 Deleted!", reply_markup: mainMenu(t, isOwner) });
      return;
    }

    if (data === "adm:panel" && isOwner) {
      const users = (await getKV(env, "all_users", [])).length;
      const total = (await getKV(env, "all_gws", [])).length;
      const active = (await getKV(env, "active_gws", [])).length;
      const master = await getKV(env, "master_channel", { enabled: false, chatId: "" });
      const text = t.adminPanel
        .replace("{users}", users)
        .replace("{total}", total)
        .replace("{active}", active)
        .replace("{master}", master.enabled ? master.chatId : "OFF");
      await tg(env, "editMessageText", {
        chat_id: chatId,
        message_id: msgId,
        text,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [{ text: "🔒 Set Master Channel", callback_data: "adm:setmaster", style: "primary" }],
            [{ text: `Toggle Master: ${master.enabled ? "ON" : "OFF"}`, callback_data: "adm:togmaster", style: master.enabled ? "success" : "danger" }],
            [{ text: "📢 Broadcast", callback_data: "adm:broadcast", style: "primary" }],
            [{ text: t.btnBack, callback_data: "home" }]
          ]
        }
      });
      return;
    }
    if (data === "adm:togmaster" && isOwner) {
      const master = await getKV(env, "master_channel", { enabled: false, chatId: "" });
      master.enabled = !master.enabled;
      await setKV(env, "master_channel", master);
      await tg(env, "sendMessage", { chat_id: chatId, text: `Master Force-Join is now: ${master.enabled ? "ON" : "OFF"}` });
      return;
    }
    if (data === "adm:setmaster" && isOwner) {
      await setKV(env, `adm_state:${fromId}`, "setmaster");
      await tg(env, "sendMessage", { chat_id: chatId, text: "Send Master Channel @username or -100... ID:" });
      return;
    }
    if (data === "adm:broadcast" && isOwner) {
      await setKV(env, `adm_state:${fromId}`, "broadcast");
      await tg(env, "sendMessage", { chat_id: chatId, text: "Send the broadcast message text:" });
      return;
    }
    return;
  }

  const msg = update.message;
  if (!msg) return;
  const fromId = String(msg.from.id);
  const chatId = msg.chat.id;
  const text = (msg.text || "").trim();
  const u = await getUser(env, fromId);
  const t = getT(u.lang);
  const isOwner = fromId === ownerId;

  const admState = await getKV(env, `adm_state:${fromId}`);
  if (isOwner && admState && text) {
    await env.BOT_KV.delete(`adm_state:${fromId}`);
    if (admState === "setmaster") {
      await setKV(env, "master_channel", { enabled: true, chatId: text });
      await tg(env, "sendMessage", { chat_id: chatId, text: `✅ Master Channel set to: ${text}` });
      return;
    }
    if (admState === "broadcast") {
      const users = await getKV(env, "all_users", []);
      let sent = 0;
      for (const uid of users) {
        const r = await tg(env, "sendMessage", { chat_id: uid, text });
        if (r.ok) sent++;
      }
      await tg(env, "sendMessage", { chat_id: chatId, text: `✅ Broadcast sent to ${sent}/${users.length} users.` });
      return;
    }
  }

  const cap = await getKV(env, `cap:${fromId}`);
  if (cap && text) {
    if (parseInt(text, 10) === cap.ans) {
      await env.BOT_KV.delete(`cap:${fromId}`);
      const parts = await getKV(env, `gw_parts:${cap.gwId}`, {});
      parts[fromId] = { id: fromId, name: msg.from.first_name || "User", tickets: cap.tickets || 1 };
      await setKV(env, `gw_parts:${cap.gwId}`, parts);
      await tg(env, "sendMessage", { chat_id: chatId, text: t.joinedSuccess + (cap.tickets || 1) });
    } else {
      await tg(env, "sendMessage", { chat_id: chatId, text: t.captchaWrong });
    }
    return;
  }

  if (text.startsWith("/start")) {
    const param = text.split(" ")[1] || "";
    if (param.startsWith("join_")) {
      const gwId = param.replace("join_", "");
      const gw = await getKV(env, `gw:${gwId}`);
      if (!gw || gw.status !== "active") {
        await tg(env, "sendMessage", { chat_id: chatId, text: "Giveaway ended!" });
        return;
      }
      if (gw.entryMethod === "captcha") {
        const a = Math.floor(Math.random() * 10) + 1;
        const b = Math.floor(Math.random() * 10) + 1;
        await setKV(env, `cap:${fromId}`, { gwId, ans: a + b, tickets: 1 });
        await tg(env, "sendMessage", { chat_id: chatId, text: t.captchaPrompt.replace("{q}", `${a} + ${b}`), parse_mode: "HTML" });
        return;
      } else {
        const parts = await getKV(env, `gw_parts:${gwId}`, {});
        parts[fromId] = { id: fromId, name: msg.from.first_name || "User", tickets: 1 };
        await setKV(env, `gw_parts:${gwId}`, parts);
        await tg(env, "sendMessage", { chat_id: chatId, text: t.joinedSuccess + 1 });
        return;
      }
    }
    await tg(env, "sendMessage", { chat_id: chatId, text: t.welcome, parse_mode: "HTML", reply_markup: mainMenu(t, isOwner) });
    return;
  }

  if (text === "/admin" && isOwner) {
    const users = (await getKV(env, "all_users", [])).length;
    const total = (await getKV(env, "all_gws", [])).length;
    const active = (await getKV(env, "active_gws", [])).length;
    const master = await getKV(env, "master_channel", { enabled: false, chatId: "" });
    const txt = t.adminPanel.replace("{users}", users).replace("{total}", total).replace("{active}", active).replace("{master}", master.enabled ? master.chatId : "OFF");
    await tg(env, "sendMessage", { chat_id: chatId, text: txt, parse_mode: "HTML", reply_markup: { inline_keyboard: [[{ text: "Open Settings", callback_data: "adm:panel", style: "primary" }]] } });
    return;
  }

  if (text === t.btnCancel) {
    await env.BOT_KV.delete(`wiz:${fromId}`);
    await tg(env, "sendMessage", { chat_id: chatId, text: t.welcome, parse_mode: "HTML", reply_markup: { remove_keyboard: true } });
    return;
  }

  const wiz = await getKV(env, `wiz:${fromId}`);
  if (wiz) {
    if (wiz.waiting) {
      wiz[wiz.waiting] = text;
      wiz.waiting = null;
      await setKV(env, `wiz:${fromId}`, wiz);
      await sendWizardStep(env, chatId, fromId, wiz);
      return;
    }
    if (wiz.step === 1) {
      if (msg.chat_shared) {
        wiz.chatId = msg.chat_shared.chat_id;
        wiz.step = 2;
        await setKV(env, `wiz:${fromId}`, wiz);
        await tg(env, "sendMessage", { chat_id: chatId, text: `✅ Selected: <code>${wiz.chatId}</code>`, parse_mode: "HTML", reply_markup: { remove_keyboard: true } });
        await sendWizardStep(env, chatId, fromId, wiz);
        return;
      }
      if (text.startsWith("@") || text.startsWith("-100")) {
        wiz.chatId = text;
        wiz.step = 2;
        await setKV(env, `wiz:${fromId}`, wiz);
        await tg(env, "sendMessage", { chat_id: chatId, text: `✅ Selected: <code>${wiz.chatId}</code>`, parse_mode: "HTML", reply_markup: { remove_keyboard: true } });
        await sendWizardStep(env, chatId, fromId, wiz);
        return;
      }
    }
    if (wiz.step === 2) {
      if (msg.photo) {
        wiz.mediaType = "photo";
        wiz.mediaId = msg.photo[msg.photo.length - 1].file_id;
        wiz.prizeText = msg.caption || "";
      } else if (msg.video) {
        wiz.mediaType = "video";
        wiz.mediaId = msg.video.file_id;
        wiz.prizeText = msg.caption || "";
      } else {
        wiz.prizeText = text;
      }
      wiz.step = 3;
      await setKV(env, `wiz:${fromId}`, wiz);
      await sendWizardStep(env, chatId, fromId, wiz);
      return;
    }
    if (wiz.step === 3 && /^\d+$/.test(text)) {
      wiz.winners = Math.max(1, parseInt(text, 10));
      wiz.step = 4;
      await setKV(env, `wiz:${fromId}`, wiz);
      await sendWizardStep(env, chatId, fromId, wiz);
      return;
    }
    if (wiz.step === 4) {
      const ms = parseDuration(text);
      if (ms) {
        wiz.durationMs = ms;
        wiz.step = 5;
        await setKV(env, `wiz:${fromId}`, wiz);
        await sendWizardStep(env, chatId, fromId, wiz);
        return;
      }
    }
    if (wiz.step === 5 && text && text !== "/skip") {
      const parts = text.split(/\s+/);
      const chat = parts[0];
      const bonus = parts[1]?.toLowerCase() === "bonus";
      wiz.extraChats = wiz.extraChats || [];
      wiz.extraChats.push({ chat, bonus });
      await setKV(env, `wiz:${fromId}`, wiz);
      await sendWizardStep(env, chatId, fromId, wiz);
      return;
    }
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/setup") {
      const webhookUrl = `${url.origin}/webhook`;
      const r = await tg(env, "setWebhook", { url: webhookUrl });
      return new Response(JSON.stringify(r, null, 2), { headers: { "Content-Type": "application/json" } });
    }
    if (url.pathname === "/webhook" && request.method === "POST") {
      const update = await request.json();
      ctx.waitUntil(handleUpdate(env, update));
      return new Response("OK");
    }
    return new Response("Giveaway Bot Pro is running!");
  },

  async scheduled(event, env, ctx) {
    const active = await getKV(env, "active_gws", []);
    const now = Date.now();
    const stillActive = [];
    for (const id of active) {
      const gw = await getKV(env, `gw:${id}`);
      if (!gw || gw.status !== "active") continue;
      if (now >= gw.endsAt) {
        await endGiveaway(env, id);
      } else {
        stillActive.push(id);
      }
    }
    await setKV(env, "active_gws", stillActive);
  }
};
