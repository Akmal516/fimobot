const { Telegraf, Markup } = require('telegraf');
const LocalSession = require('telegraf-session-local');

// BOT TOKENINI SHU YERGA YOZING
const BOT_TOKEN = '7981463650:AAH7LhUfgARjuvpVXaN1ZD6AQ0_5NIjWqUU';

const bot = new Telegraf(BOT_TOKEN);

// Local session middleware
bot.use(new LocalSession({ database: 'sessions.json' }).middleware());

// Ma'lumotlar bazasi
const database = {
  users: {},
  promoCodes: {
    'AKMAL10': { used: false, discount: 20, secret: true },
    'WELCOME10': { used: false, discount: 10, secret: false },
  },
  discountQuestions: [
    "1-savol: Online do'konimiz nomi nima? (Javob: FashionUz)",
    "2-savol: Eng ko'p sotiladigan mahsulot? (Javob: Futbolka)",
    "3-savol: Hozirgi oyning chegirmasi necha foiz? (Javob: 20)",
    "4-savol: Qaysi shaharda joylashganmiz? (Javob: Toshkent)",
    "5-savol: Bizning brendimiz necha yildan beri ishlaydi? (Javob: 5)",
    "6-savol: Eng qimmat mahsulot kategoriyasi? (Javob: Koylaklar)",
    "7-savol: Telefon raqamimiz? (Javob: +998901778951)",
    "8-savol: Yetkazib berish necha kun? (Javob: 3)",
    "9-savol: Qaysi to'lov turlari mavjud? (Javob: Naqd va karta)",
    "10-savol: Do'kon manzili? (Javob: Chorsu bozori)"
  ]
};

// Mahsulotlar
const products = {
  erkaklar: {
    koylak: [
      { id: 'ek1', name: '👕 Koylak 1', price: 200000, image: 'https://images.iimg.live/images/vibrant-scene-3736.webp' },
      { id: 'ek2', name: '👕 Koylak 2', price: 250000, image: 'https://images.iimg.live/images/cool-snap-9399.webp' },
      { id: 'ek3', name: '👕 Koylak 3', price: 180000, image: 'https://images.iimg.live/images/perfect-memory-1371.webp' },
      { id: 'ek4', name: '👕 Koylak 4', price: 220000, image: 'https://images.iimg.live/images/vibrant-scene-3736.webp' }
    ],
  
    hudiy: [
      { id: 'eh1', name: '🧥 Hudiy 1', price: 300000, image: 'https://images.iimg.live/images/ultimate-gallery-9639.webp' },
      { id: 'eh2', name: '🧥 Hudiy 2', price: 320000, image: 'https://images.iimg.live/images/glorious-moment-7164.webp' },
      { id: 'eh3', name: '🧥 Hudiy 3', price: 280000, image: 'https://images.iimg.live/images/fantastic-moment-2715.webp' },
      { id: 'eh4', name: '🧥 Hudiy 4', price: 310000, image: 'https://images.iimg.live/images/ultimate-masterpiece-9880.webp' }
    ],
    futbolka: [
      { id: 'ef1', name: '⚽ Futbolka 1', price: 100000, image: 'https://images.iimg.live/images/awesome-art-3684.webp' },
      { id: 'ef2', name: '⚽ Futbolka 2', price: 120000, image: 'https://images.iimg.live/images/stellar-art-6894.webp' },
      { id: 'ef3', name: '⚽ Futbolka 3', price: 90000, image: 'https://images.iimg.live/images/fantastic-art-6335.webp' },
      { id: 'ef4', name: '⚽ Futbolka 4', price: 110000, image: 'https://images.iimg.live/images/vibrant-shot-6282.webp' }
    ],
   
  },
  ayollar: {
    hudiy : [
      { id: 'ak1', name: '👚 Hudiy 1', price: 250000, image: 'https://images.iimg.live/images/perfect-collection-8393.webp' },
      { id: 'ak2', name: '👚 Futbolka 1', price: 280000, image: 'https://images.iimg.live/images/perfect-photo-2243.webp' },
      { id: 'ak3', name: '👚 Hudiylar 2', price: 230000, image: 'https://images.iimg.live/images/glorious-image-6771.webp' },
      { id: 'ak4', name: '👚 Futbolka 2', price: 260000, image: 'https://images.iimg.live/images/brilliant-photography-2487.webp' }
    ],
    kamzirlar: [
      { id: 'akm1', name: '🧥 Kamzir 1', price: 200000, image: 'https://images.iimg.live/images/stellar-vision-3633.webp' },
      { id: 'akm2', name: '🧥 Kamzir 2', price: 220000, image: 'https://images.iimg.live/images/glorious-image-6771.webp' },
      { id: 'akm3', name: '🧥 Kamzir 3', price: 180000, image: 'https://images.iimg.live/images/perfect-snap-7398.webp' },
      { id: 'akm4', name: '🧥 Kamzir 4', price: 210000, image: 'https://images.iimg.live/images/radiant-vision-6385.webp  ' }
    ],
   
    
  },
  bolalar: {
   
    futbolkalar: [
      { id: 'bf1', name: '⚽ Futbolka 1', price: 80000, image: 'https://images.iimg.live/images/fantastic-memory-1356.webp' },
      { id: 'bf2', name: '⚽ Futbolka 2', price: 90000, image: 'https://images.iimg.live/images/fantastic-shot-1022.webp' },
      { id: 'bf3', name: '⚽ Futbolka 3', price: 70000, image: 'https://images.iimg.live/images/cool-snap-5356.webp' },
      { id: 'bf4', name: '⚽ Futbolka 4', price: 85000, image: 'https://images.iimg.live/images/stellar-art-6894.webp' }
    ],
    combo_kiyimlar: [
      { id: 'bc1', name: '👕 Combo Kiyim 1', price: 150000, image: 'https://images.iimg.live/images/incredible-moment-5825.webp' },
      { id: 'bc2', name: '👕 Combo Kiyim 2', price: 160000, image: 'https://images.iimg.live/images/epic-moment-6099.webp' },
      { id: 'bc3', name: '👕 Combo Kiyim 3', price: 140000, image: 'https://images.iimg.live/images/supreme-portfolio-8727.webp' },
      { id: 'bc4', name: '👕 Combo Kiyim 4', price: 170000, image: 'https://images.iimg.live/images/epic-portfolio-9470.webp' }
    ]
  },
  yangilari: [
    { id: 'yn1', name: '🆕 Yangi Koleksiya 1', price: 200000, image: 'https://images.iimg.live/images/spectacular-collection-7808.webp' },
    { id: 'yn2', name: '🆕 Yangi Koleksiya 2', price: 250000, image: 'https://images.iimg.live/images/incredible-picture-8943.webp' },
    { id: 'yn3', name: '🆕 Yangi Koleksiya 3', price: 180000, image: 'https://images.iimg.live/images/wonderful-vision-5143.webp' },
    { id: 'yn4', name: '🆕 Yangi Koleksiya 4', price: 220000, image: 'https://images.iimg.live/images/glorious-moment-7164.webp' }
  ],
  chegirmalar: [
    { id: 'ch1', name: '🔥 Premium Futbolka (20%)', originalPrice: 200000, discountedPrice: 160000, discount: 20, image: 'https://images.iimg.live/images/vibrant-shot-6282.webp' },
    { id: 'ch2', name: '🔥 Classic Koylak (30%)', originalPrice: 250000, discountedPrice: 175000, discount: 30, image: 'https://images.iimg.live/images/perfect-collection-8393.webp' },
    { id: 'ch3', name: '🔥 Sport Kiyim (20%)', originalPrice: 180000, discountedPrice: 144000, discount: 20, image: 'https://images.iimg.live/images/dynamic-vision-6924.webp' },
    { id: 'ch4', name: '🔥 Moda Sumka (30%)', originalPrice: 220000, discountedPrice: 154000, discount: 30, image: 'https://images.iimg.live/images/brilliant-photography-2487.webp' },
    { id: 'ch5', name: '🎁 Aksiya: 3+1', description: '3 ta futbolka olsangiz, 1 ta kepka tekin!', special: '3+1' }
  ]
};

// Boshlash komandasi
bot.start((ctx) => {
  ctx.session = ctx.session || {};
  ctx.session.cart = ctx.session.cart || [];
  ctx.session.favorites = ctx.session.favorites || [];
  ctx.session.discountQuiz = ctx.session.discountQuiz || { active: false, questionIndex: 0, correctAnswers: 0 };
  
  return showMainMenu(ctx);
});

// Asosiy menyu
function showMainMenu(ctx) {
  const keyboard = Markup.keyboard([
    ['👔 Erkaklar', '👗 Ayollar', '🧒 Bolalar'],
    ['🎁 Sovg\'alar', '🛒 Savatim', '🏷 Promokodlar'],
    ['⭐ Sevimlilar', '🆕 Yangilari', '🔥 Chegirmalar'],
    ['🔍 Qidirish', '❓ Yordam', '⚙️ Sozlamalar']
  ]).resize();
  
  ctx.reply('Assalomu alaykum! FashionUz botiga xush kelibsiz! Quyidagi bo\'limlardan birini tanlang:', keyboard);
}

// Asosiy menyuga qaytish funksiyasi
function getBackToMainKeyboard() {
  return Markup.keyboard([
    ['🔙 Asosiy menyu']
  ]).resize();
}

// ==================== SAVAT BO'LIMI ====================
bot.hears('🛒 Savatim', (ctx) => {
  const cart = ctx.session.cart || [];
  
  if (cart.length === 0) {
    return ctx.reply('🛒 Savatingiz bo\'sh', getBackToMainKeyboard());
  }
  
  let total = 0;
  let message = '*🛒 SAVATINGIZ:*\n\n';
  
  cart.forEach((item, index) => {
    message += `${index + 1}. ${item.name} - ${item.price.toLocaleString()} so'm\n`;
    total += item.price;
  });
  
  message += `\n*Jami: ${total.toLocaleString()} so'm*`;
  
  const keyboard = Markup.inlineKeyboard([
    [Markup.button.callback('✅ Buyurtma berish', 'order')],
    [Markup.button.callback('🗑 Savatni tozalash', 'clear_cart')],
    [Markup.button.callback('🏷 Promokod qo\'shish', 'add_promo')]
  ]);
  
  ctx.reply(message, { parse_mode: 'Markdown', ...keyboard });
  ctx.reply('Pastdagi tugma orqali asosiy menyuga qaytishingiz mumkin:', getBackToMainKeyboard());
});

// Savatni tozalash
bot.action('clear_cart', (ctx) => {
  ctx.session.cart = [];
  ctx.answerCbQuery('🗑 Savat tozalandi');
  ctx.reply('Savat tozalandi', getBackToMainKeyboard());
});

// Promokod qo'shish
bot.action('add_promo', (ctx) => {
  ctx.reply('Promokodni kiriting:', Markup.forceReply());
  ctx.session.waitingForPromo = true;
});

// Buyurtma berish
bot.action('order', (ctx) => {
  const cart = ctx.session.cart || [];
  const promoDiscount = ctx.session.discount || 0;
  
  let total = cart.reduce((sum, item) => sum + item.price, 0);
  let discountAmount = 0;
  
  if (promoDiscount > 0) {
    discountAmount = Math.round(total * promoDiscount / 100);
    total -= discountAmount;
  }
  
  let message = '*📦 BUYURTMANGIZ:*\n\n';
  cart.forEach(item => {
    message += `• ${item.name}: ${item.price.toLocaleString()} so'm\n`;
  });
  
  if (discountAmount > 0) {
    message += `\n💰 Chegirma (${promoDiscount}%): -${discountAmount.toLocaleString()} so'm`;
  }
  
  message += `\n💵 *Umumiy: ${total.toLocaleString()} so'm*`;
  
  ctx.reply(message, { parse_mode: 'Markdown' });
  ctx.reply('✅ Buyurtmangiz qabul qilindi! Tez orada operator siz bilan bog\'lanadi.\n\nRahmat!', getBackToMainKeyboard());
  
  // Savatni tozalaymiz
  ctx.session.cart = [];
  ctx.session.discount = 0;
  ctx.session.activePromo = null;
});

// ==================== PROMOKODLAR BO'LIMI ====================
bot.hears('🏷 Promokodlar', (ctx) => {
  ctx.reply('Promokodni kiriting:', Markup.forceReply());
  ctx.session.waitingForPromo = true;
});

// ==================== CHEGIRMALAR BO'LIMI ====================
bot.hears('🔥 Chegirmalar', (ctx) => {
  if (products.chegirmalar.length === 0) {
    return ctx.reply('Hozircha chegirmalar mavjud emas', getBackToMainKeyboard());
  }
  
  products.chegirmalar.forEach(item => {
    if (item.special) {
      const keyboard = Markup.inlineKeyboard([
        [Markup.button.callback('✅ Aksiyadan foydalanish', 'special_offer')]
      ]);
      
      ctx.reply(`🔥 *${item.name}*\n${item.description}`, {
        parse_mode: 'Markdown',
        ...keyboard
      });
    } else {
      const keyboard = Markup.inlineKeyboard([
        [Markup.button.callback(`🛒 ${item.discount}% chegirma bilan olish`, `add_${item.id}`)]
      ]);
      
      ctx.replyWithPhoto(item.image, {
        caption: `🔥 ${item.name}\n💰 Eski narx: ${item.originalPrice.toLocaleString()} so'm\n💵 Yangi narx: ${item.discountedPrice.toLocaleString()} so'm\n📉 Chegirma: ${item.discount}%`,
        ...keyboard
      }).catch(err => {
        ctx.reply(`🔥 ${item.name}\n💰 Eski narx: ${item.originalPrice.toLocaleString()} so'm\n💵 Yangi narx: ${item.discountedPrice.toLocaleString()} so'm\n📉 Chegirma: ${item.discount}%`);
      });
    }
  });
  
  ctx.reply('Pastdagi tugma orqali asosiy menyuga qaytishingiz mumkin:', getBackToMainKeyboard());
});

// ==================== YANGILARI BO'LIMI ====================
bot.hears('🆕 Yangilari', (ctx) => {
  if (products.yangilari.length === 0) {
    return ctx.reply('Hozircha yangi mahsulotlar mavjud emas.', getBackToMainKeyboard());
  }
  
  products.yangilari.forEach(product => {
    const inlineKeyboard = Markup.inlineKeyboard([
      [Markup.button.callback(`🛒 Savatga qo'shish`, `add_${product.id}`)],
      [Markup.button.callback(`❤️ Sevimlilarga qo'shish`, `fav_${product.id}`)]
    ]);
    
    ctx.replyWithPhoto(product.image, {
      caption: `🆕 ${product.name}\n💰 Narxi: ${product.price.toLocaleString()} so'm`,
      ...inlineKeyboard
    }).catch(err => {
      ctx.reply(`🆕 ${product.name}\n💰 Narxi: ${product.price.toLocaleString()} so'm`);
    });
  });
  
  ctx.reply('Pastdagi tugma orqali asosiy menyuga qaytishingiz mumkin:', getBackToMainKeyboard());
});

// ==================== SEVIMLILAR BO'LIMI ====================
bot.hears('⭐ Sevimlilar', (ctx) => {
  const favorites = ctx.session.favorites || [];
  
  if (favorites.length === 0) {
    return ctx.reply('⭐ Sevimlilar ro\'yxati bo\'sh', getBackToMainKeyboard());
  }
  
  favorites.forEach(product => {
    const inlineKeyboard = Markup.inlineKeyboard([
      [Markup.button.callback(`🛒 Savatga qo'shish`, `add_${product.id}`)],
      [Markup.button.callback(`❌ Sevimlilardan o'chirish`, `remove_fav_${product.id}`)]
    ]);
    
    ctx.replyWithPhoto(product.image, {
      caption: `❤️ ${product.name}\n💰 ${product.price.toLocaleString()} so'm`,
      ...inlineKeyboard
    }).catch(err => {
      ctx.reply(`❤️ ${product.name}\n💰 ${product.price.toLocaleString()} so'm`);
    });
  });
  
  ctx.reply('Pastdagi tugma orqali asosiy menyuga qaytishingiz mumkin:', getBackToMainKeyboard());
});

// Sevimlilardan o'chirish
bot.action(/remove_fav_(.+)/, (ctx) => {
  const productId = ctx.match[1];
  ctx.session.favorites = ctx.session.favorites.filter(p => p.id !== productId);
  ctx.answerCbQuery('❌ Sevimlilardan o\'chirildi');
  ctx.reply('Mahsulot sevimlilardan o\'chirildi', getBackToMainKeyboard());
});

// ==================== QIDIRISH BO'LIMI ====================
bot.hears('🔍 Qidirish', (ctx) => {
  ctx.reply('Qidirish so\'zini kiriting:', Markup.forceReply());
  ctx.session.searching = true;
});

// ==================== YORDAM BO'LIMI ====================
bot.hears('❓ Yordam', (ctx) => {
  const keyboard = Markup.inlineKeyboard([
    [Markup.button.url('📞 Telegram', 'https://t.me/ismoilov_tkd')],
    [Markup.button.callback('📱 Telefon raqam', 'show_phone')]
  ]);
  
  ctx.reply('Yordam kerak bo\'lsa, biz bilan bog\'laning:', keyboard);
  ctx.reply('Pastdagi tugma orqali asosiy menyuga qaytishingiz mumkin:', getBackToMainKeyboard());
});

bot.action('show_phone', (ctx) => {
  ctx.reply('📞 +998901778951', getBackToMainKeyboard());
});

// ==================== SOZLAMALAR BO'LIMI ====================
bot.hears('⚙️ Sozlamalar', (ctx) => {
  const keyboard = Markup.keyboard([
    ['🇺🇿 Til o\'zgartirish', '🔔 Bildirishnomalar'],
    ['🔙 Asosiy menyu']
  ]).resize();
  
  ctx.reply('⚙️ Sozlamalar bo\'limi', keyboard);
});

bot.hears('🇺🇿 Til o\'zgartirish', (ctx) => {
  ctx.reply('Hozircha faqat O\'zbek tili mavjud', getBackToMainKeyboard());
});

bot.hears('🔔 Bildirishnomalar', (ctx) => {
  ctx.reply('Bildirishnomalar yoqilgan', getBackToMainKeyboard());
});

// ==================== ERKAKLAR BO'LIMI ====================
bot.hears('👔 Erkaklar', (ctx) => {
  const keyboard = Markup.keyboard([
    ['👕 Koylak', '🧥 Hudiy'],
    ['⚽ Futbolka', ],
    ['🔙 Asosiy menyu']
  ]).resize();
  
  ctx.reply('Erkaklar bo\'limi. Kategoriyani tanlang:', keyboard);
});

// ==================== AYOLLAR BO'LIMI ====================
bot.hears('👗 Ayollar', (ctx) => {
  const keyboard = Markup.keyboard([
    ['👚 Hudiylar va futbolkalar', '🧥 Kamzirlar', ],
   
    ['🔙 Asosiy menyu']
  ]).resize();
  
  ctx.reply('Ayollar bo\'limi. Kategoriyani tanlang:', keyboard);
});

// ==================== BOLALAR BO'LIMI ====================
bot.hears('🧒 Bolalar', (ctx) => {
  const keyboard = Markup.keyboard([
    [, '⚽ Futbolkalar', '👕 Combo kiyimlar'],
    ['🔙 Asosiy menyu']
  ]).resize();
  
  ctx.reply('Bolalar bo\'limi. Kategoriyani tanlang:', keyboard);
});

// ==================== SOVG'ALAR BO'LIMI ====================
bot.hears('🎁 Sovg\'alar', (ctx) => {
  ctx.session.discountQuiz = { active: true, questionIndex: 0, correctAnswers: 0 };
  
  const message = `🎁 *SOVG'A BO'LIMI*\n\nAgar siz 10 ta savolga to'g'ri javob bersangiz, sizga 20% chegirma beriladi!\n\n✅ Har bir to'g'ri javob uchun ball olasiz\n🎯 10 ta to'g'ri javob - 20% chegirma\n\nSavollarga javob berishni boshlaymizmi?`;
  
  const keyboard = Markup.inlineKeyboard([
    [Markup.button.callback('✅ Ha, boshlaymiz', 'start_quiz')],
    [Markup.button.callback('🔙 Ortga', 'back_to_menu')]
  ]);
  
  ctx.reply(message, { parse_mode: 'Markdown', ...keyboard });
});

// ==================== KATEGORIYALAR UCHUN HANDLERLAR ====================

// Erkaklar kategoriyalari
bot.hears('👕 Koylak', (ctx) => showProducts(ctx, products.erkaklar.koylak, 'Erkaklar koylagi'));
bot.hears('🩳 Chortik', (ctx) => showProducts(ctx, products.erkaklar.chortik, 'Erkaklar chortigi'));
bot.hears('🧥 Hudiy', (ctx) => showProducts(ctx, products.erkaklar.hudiy, 'Erkaklar hudiyi'));
bot.hears('⚽ Futbolka', (ctx) => showProducts(ctx, products.erkaklar.futbolka, 'Erkaklar futbolkasi'));
bot.hears('🧢 Kepka', (ctx) => showProducts(ctx, products.erkaklar.kepka, 'Erkaklar kepkasi'));

// Ayollar kategoriyalari
bot.hears('👚 Koylaklar', (ctx) => showProducts(ctx, products.ayollar.koylaklar, 'Ayollar koylagi'));
bot.hears('🧥 Kamzirlar', (ctx) => showProducts(ctx, products.ayollar.kamzirlar, 'Ayollar kamziri'));
bot.hears('👠 Oyoq kiyimlar', (ctx) => showProducts(ctx, products.ayollar.oyoq_kiyimlar, 'Ayollar oyoq kiyimi'));
bot.hears('👜 Sumkalar', (ctx) => showProducts(ctx, products.ayollar.sumkalar, 'Ayollar sumkasi'));

// Bolalar kategoriyalari
bot.hears('👟 Oyoq kiyimlar', (ctx) => showProducts(ctx, products.bolalar.oyoq_kiyimlar, 'Bolalar oyoq kiyimi'));
bot.hears('⚽ Futbolkalar', (ctx) => showProducts(ctx, products.bolalar.futbolkalar, 'Bolalar futbolkasi'));
bot.hears('👕 Combo kiyimlar', (ctx) => showProducts(ctx, products.bolalar.combo_kiyimlar, 'Bolalar combo kiyimi'));

// Mahsulotlarni ko'rsatish funksiyasi
function showProducts(ctx, productList, categoryName) {
  if (!productList || productList.length === 0) {
    return ctx.reply('Bu kategoriyada hozircha mahsulotlar mavjud emas.', getBackToMainKeyboard());
  }
  
  productList.forEach(product => {
    const inlineKeyboard = Markup.inlineKeyboard([
      [Markup.button.callback(`🛒 Savatga qo'shish`, `add_${product.id}`)],
      [Markup.button.callback(`❤️ Sevimlilarga qo'shish`, `fav_${product.id}`)]
    ]);
    
    ctx.replyWithPhoto(product.image, {
      caption: `🆔 ${product.name}\n💰 Narxi: ${product.price.toLocaleString()} so'm\n📁 Kategoriya: ${categoryName}`,
      ...inlineKeyboard
    }).catch(err => {
      ctx.reply(`🆔 ${product.name}\n💰 Narxi: ${product.price.toLocaleString()} so'm\n📁 Kategoriya: ${categoryName}`);
    });
  });
  
  ctx.reply('Pastdagi tugma orqali asosiy menyuga qaytishingiz mumkin:', getBackToMainKeyboard());
}

// ==================== SAVATGA VA SEVIMLILARGA QO'SHISH ====================

// Savatga qo'shish
bot.action(/add_(.+)/, (ctx) => {
  const productId = ctx.match[1];
  ctx.session.cart = ctx.session.cart || [];
  
  let product = findProductById(productId);
  
  if (product) {
    ctx.session.cart.push({ ...product, quantity: 1 });
    ctx.answerCbQuery('✅ Mahsulot savatga qo\'shildi!');
    ctx.reply(`✅ "${product.name}" savatga qo'shildi!`, getBackToMainKeyboard());
  } else {
    ctx.answerCbQuery('❌ Xatolik yuz berdi');
  }
});

// Sevimlilarga qo'shish
bot.action(/fav_(.+)/, (ctx) => {
  const productId = ctx.match[1];
  ctx.session.favorites = ctx.session.favorites || [];
  
  let product = findProductById(productId);
  
  if (product) {
    if (!ctx.session.favorites.find(p => p.id === productId)) {
      ctx.session.favorites.push(product);
      ctx.answerCbQuery('❤️ Sevimlilarga qo\'shildi!');
      ctx.reply(`❤️ "${product.name}" sevimlilarga qo'shildi!`, getBackToMainKeyboard());
    } else {
      ctx.answerCbQuery('❌ Bu mahsulot allaqachon sevimlilarda');
    }
  }
});

// Mahsulotni ID bo'yicha topish
function findProductById(id) {
  for (let category in products) {
    if (typeof products[category] === 'object' && !Array.isArray(products[category])) {
      for (let subCategory in products[category]) {
        const items = products[category][subCategory];
        if (Array.isArray(items)) {
          const found = items.find(p => p.id === id);
          if (found) return found;
        }
      }
    } else if (Array.isArray(products[category])) {
      const found = products[category].find(p => p.id === id);
      if (found) return found;
    }
  }
  return null;
}

// ==================== VIKTORINA ====================

// Viktorinani boshlash
bot.action('start_quiz', (ctx) => {
  ctx.session.discountQuiz.active = true;
  ctx.session.discountQuiz.questionIndex = 0;
  ctx.session.discountQuiz.correctAnswers = 0;
  
  sendNextQuestion(ctx);
});

function sendNextQuestion(ctx) {
  const quiz = ctx.session.discountQuiz;
  if (quiz.questionIndex < database.discountQuestions.length) {
    ctx.reply(database.discountQuestions[quiz.questionIndex]);
  } else {
    finishQuiz(ctx);
  }
}

function finishQuiz(ctx) {
  const quiz = ctx.session.discountQuiz;
  if (quiz.correctAnswers >= 10) {
    const secretCode = 'AKMAL10';
    ctx.reply(`🎉 Tabriklaymiz! Siz 10 ta savolga to'g'ri javob berdingiz!\n\n🎁 Sizga maxsus promokod: ${secretCode}\n\n⚠️ Bu kodni hech kimga ko'rsatmang!`, getBackToMainKeyboard());
    
    database.promoCodes[secretCode] = { used: false, discount: 20, secret: true };
  } else {
    ctx.reply(`Siz ${quiz.correctAnswers} ta to'g'ri javob berdingiz. 10 ta to'g'ri javob uchun 20% chegirma olishingiz mumkin edi.`, getBackToMainKeyboard());
  }
  
  quiz.active = false;
}

// ==================== AKSIYALAR ====================

// Maxsus aksiya
bot.action('special_offer', (ctx) => {
  const footballShirts = products.erkaklar.futbolka.slice(0, 3);
  const freeCap = products.erkaklar.kepka[0];
  
  ctx.reply(`✅ *3+1 AKSIYASI*\n\nSiz tanladingiz:\n` +
    `${footballShirts.map(f => `• ${f.name} - ${f.price.toLocaleString()} so'm`).join('\n')}\n\n` +
    `🎁 *Sovg'a: ${freeCap.name} - ${freeCap.price.toLocaleString()} so'm*\n\n` +
    `💰 *Jami: ${footballShirts.reduce((s, f) => s + f.price, 0).toLocaleString()} so'm*\n\n` +
    `Savatga qo'shaymi?`, {
    parse_mode: 'Markdown',
    ...Markup.inlineKeyboard([
      [Markup.button.callback('✅ Ha, qo\'shish', 'add_special_offer')],
      [Markup.button.callback('❌ Yo\'q', 'cancel')]
    ])
  });
});

bot.action('add_special_offer', (ctx) => {
  const footballShirts = products.erkaklar.futbolka.slice(0, 3);
  const freeCap = products.erkaklar.kepka[0];
  
  ctx.session.cart = ctx.session.cart || [];
  ctx.session.cart.push(...footballShirts, freeCap);
  
  ctx.answerCbQuery('✅ Aksiya mahsulotlari savatga qo\'shildi!');
  ctx.reply('✅ 3 ta futbolka va 1 ta kepka savatga qo\'shildi!', getBackToMainKeyboard());
});

bot.action('cancel', (ctx) => {
  ctx.answerCbQuery('Bekor qilindi');
  ctx.reply('Bekor qilindi', getBackToMainKeyboard());
});

// ==================== UMUMIY TEXT HANDLER ====================

// Javoblarni tekshirish
bot.on('text', (ctx) => {
  // Asosiy menyuga qaytish
  if (ctx.message.text === '🔙 Asosiy menyu') {
    return showMainMenu(ctx);
  }
  
  // Agar promo kod kutayotgan bo'lsa
  if (ctx.session.waitingForPromo) {
    const promoCode = ctx.message.text.toUpperCase().trim();
    
    if (database.promoCodes[promoCode] && !database.promoCodes[promoCode].used) {
      ctx.session.activePromo = promoCode;
      ctx.session.discount = database.promoCodes[promoCode].discount;
      ctx.reply(`✅ Promokod qabul qilindi! Sizga ${database.promoCodes[promoCode].discount}% chegirma berildi.`, getBackToMainKeyboard());
      
      database.promoCodes[promoCode].used = true;
    } else {
      ctx.reply('❌ Noto\'g\'ri yoki ishlatilgan promokod', getBackToMainKeyboard());
    }
    
    ctx.session.waitingForPromo = false;
    return;
  }
  
  // Agar qidiruv rejimida bo'lsa
  if (ctx.session.searching) {
    const searchTerm = ctx.message.text.toLowerCase();
    let results = [];
    
    for (let category in products) {
      if (typeof products[category] === 'object' && !Array.isArray(products[category])) {
        for (let subCategory in products[category]) {
          const items = products[category][subCategory];
          if (Array.isArray(items)) {
            results = results.concat(items.filter(p => 
              p.name.toLowerCase().includes(searchTerm)
            ));
          }
        }
      }
    }
    
    if (results.length > 0) {
      ctx.reply(`🔍 ${results.length} ta mahsulot topildi:`);
      results.slice(0, 5).forEach(product => {
        ctx.replyWithPhoto(product.image, {
          caption: `${product.name}\n💰 ${product.price.toLocaleString()} so'm`
        }).catch(err => {
          ctx.reply(`${product.name}\n💰 ${product.price.toLocaleString()} so'm`);
        });
      });
    } else {
      ctx.reply('❌ Hech narsa topilmadi', getBackToMainKeyboard());
    }
    
    ctx.session.searching = false;
    ctx.reply('Pastdagi tugma orqali asosiy menyuga qaytishingiz mumkin:', getBackToMainKeyboard());
    return;
  }
  
  // Agar viktorina rejimida bo'lsa
  if (ctx.session.discountQuiz && ctx.session.discountQuiz.active) {
    const quiz = ctx.session.discountQuiz;
    const userAnswer = ctx.message.text.toLowerCase().trim();
    const currentQuestion = database.discountQuestions[quiz.questionIndex];
    const correctAnswer = currentQuestion.split('Javob:')[1].trim().toLowerCase();
    
    if (userAnswer.includes(correctAnswer) || correctAnswer.includes(userAnswer)) {
      quiz.correctAnswers++;
      ctx.reply('✅ To\'g\'ri javob!');
    } else {
      ctx.reply(`❌ Noto'g'ri javob. To'g'ri javob: ${correctAnswer}`);
    }
    
    quiz.questionIndex++;
    
    if (quiz.questionIndex < database.discountQuestions.length) {
      sendNextQuestion(ctx);
    } else {
      finishQuiz(ctx);
    }
  }
});

// ==================== BOTNI ISHGA TUSHIRISH ====================

bot.launch().then(() => {
  console.log('✅ Bot muvaffaqiyatli ishga tushdi!');
  console.log('Bot username: @' + bot.botInfo.username);
  console.log('Botni to\'xtatish uchun Ctrl+C ni bosing');
}).catch((err) => {
  console.error('❌ Bot ishga tushmadi:', err);
});

// Graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));