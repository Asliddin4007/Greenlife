// Green Life AI Chatbot - Simple Q&A System

const chatbotResponses = {
    // Muammo haqida
    "muammo": "O'zbekistonda kunlik 30-40 ming tonna maishiy chiqindi hosil bo'ladi, yiliga 14 mln tonna. Lekin atigi 5-6% qayta ishlanadi. Qolgan qismi poligonlarga ketib, tuproq, suv va havoni ifloslantiradi.",
    "statistika": "📊 Asosiy raqamlar:\n• Kunlik: 30-40 ming tonna\n• Yillik: 14 mln tonna\n• Qayta ishlash: 5-6%\n• Yo'qoladigan resurs: plastik, shisha, metall, organik",

    // Yechim haqida
    "yechim": "Green Life - bu manbada saralash tizimi. Chiqindilar uyda 7 toifaga (plastik, qog'oz, shisha, metall, tekstil, organik, qolgan) ajratiladi. Arzon bio-paketlar yordamida saralash osonlashadi.",
    "ishlaydi": "3 oddiy bosqich:\n1️⃣ Uyda 7 toifa saralash\n2️⃣ Alohida yig'ish va logistika\n3️⃣ Organik → chorva/biogaz, qattiq → zavod",
    "paket": "Bio-paketlar - biologik parchalanadigan, arzon va rangli. Har bir toifa uchun alohida rang: ko'k-plastik, sariq-qog'oz, binafsha-shisha, kulrang-metall, pushti-tekstil, yashil-organik.",

    // Jamoa haqida
    "jamoa": "Bizning jamoa 2 kishidan iborat:\n👤 Project Manager - strategiya, hamkorlar\n💻 Full-Stack Developer - web platforma, dizayn\n\nTexnologiyalar: HTML, CSS, JavaScript, AI integration",
    "biz": "Biz O'zbekiston mentalitetini tushunamiz. Yevropani ko'chirib qo'ymaymiz - 'isrof qilmaslik' qadriyatini zamonaviy texnologiya bilan birlashtiryapmiz.",

    // Roadmap
    "reja": "Yo'l xaritamiz:\n✅ Idea - bajarildi\n🔄 Prototype - hozir (demo sayt + bio-paketlar)\n🧪 MVP - 1 mahallada sinov\n🚀 Launch - tuman/shahar miqyosida",
    "roadmap": "4 bosqich:\n1. Idea va tahlil ✅\n2. Prototype (demo + paketlar) 🔄\n3. MVP (1 mahalla sinov)\n4. Launch (keng miqyos)",

    // Demo
    "demo": "Demo sahifamizni ko'ring: demo.html\nU yerda:\n📹 Video taqdimot (1-5 daqiqa)\n📝 Texnik tafsilotlar\n🔗 Ishlayotgan prototip havolasi",
    "video": "Demo videoda quyidagilar:\n• Muammo statistikasi\n• 7 toifa saralash (ko'rsatma)\n• Yig'ish va logistika\n• Natijalar va ta'sir",

    // Umumiy
    "salom": "Salom! 👋 Men Green Life AI yordamchisiman. Loyiha haqida savol bering:\n• muammo\n• yechim\n• jamoa\n• demo\n• reja",
    "yordam": "Men quyidagilar haqida javob bera olaman:\n\n🔍 Muammo: 'muammo', 'statistika'\n💡 Yechim: 'yechim', 'ishlaydi', 'paket'\n👥 Jamoa: 'jamoa', 'biz'\n🗺️ Reja: 'reja', 'roadmap'\n📹 Demo: 'demo', 'video'\n\nOddiy so'z yozing!",
    "rahmat": "Marhamat! 😊 Boshqa savol bo'lsa, so'rang. Yoki demo.html sahifasiga o'ting.",
};

// Chatbot Logic
document.getElementById('chatbot-toggle').addEventListener('click', function () {
    const modal = document.getElementById('chatbot-modal');
    modal.classList.toggle('active');

    // Initial greeting if first time
    const messages = document.getElementById('chatbot-messages');
    if (messages.children.length === 0) {
        addBotMessage(chatbotResponses.salom);
    }
});

document.getElementById('chatbot-close').addEventListener('click', function () {
    document.getElementById('chatbot-modal').classList.remove('active');
});

document.getElementById('chatbot-send').addEventListener('click', sendMessage);

document.getElementById('chatbot-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

function sendMessage() {
    const input = document.getElementById('chatbot-input');
    const message = input.value.trim().toLowerCase();

    if (!message) return;

    // Add user message
    addUserMessage(input.value);
    input.value = '';

    // Find best response
    setTimeout(() => {
        const response = findResponse(message);
        addBotMessage(response);
    }, 500);
}

function findResponse(message) {
    // Check for exact match
    for (let key in chatbotResponses) {
        if (message.includes(key)) {
            return chatbotResponses[key];
        }
    }

    // Check for common greetings
    if (message.match(/salom|assalom|hello|hi/)) {
        return chatbotResponses.salom;
    }

    if (message.match(/rahmat|raxmat|thank/)) {
        return chatbotResponses.rahmat;
    }

    if (message.match(/yordam|help|qanday/)) {
        return chatbotResponses.yordam;
    }

    // Default response
    return "Kechirasiz, tushunmadim 😅\n\nMen quyidagilar haqida gaplasha olaman:\n• muammo\n• yechim\n• jamoa\n• reja\n• demo\n\nYoki 'yordam' deb yozing.";
}

function addUserMessage(text) {
    const messagesDiv = document.getElementById('chatbot-messages');
    const messageEl = document.createElement('div');
    messageEl.className = 'chat-message user';
    messageEl.textContent = text;
    messagesDiv.appendChild(messageEl);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function addBotMessage(text) {
    const messagesDiv = document.getElementById('chatbot-messages');
    const messageEl = document.createElement('div');
    messageEl.className = 'chat-message bot';
    messageEl.style.whiteSpace = 'pre-wrap';
    messageEl.textContent = text;
    messagesDiv.appendChild(messageEl);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}
