// ============================================
// BİR FİNCAN HİKAYE - GELİŞMİŞ CHATBOT SİSTEMİ
// ============================================

const chatbotResponses = {
    "kahve öner|kahve öneri|hangi kahve|ne içmeliyim|kahve tavsiye|kahve seç": [
        {
            text: "Size özel kahve önerilerim var! ☕\n\n**Americano** - Güçlü ve karakteristik bir kahve deneyimi. Sabah başlangıcı veya öğlen tazelenişi için ideal.\n\n**Cappuccino** - Espresso ve buharla ısıtılmış sütün mükemmel dengesi. Yumuşak ve dengeli tat profili.\n\n**Latte** - Daha hafif ve yumuşak. Sabah ya da öğleden sonra kahveniz için mükemmel seçim.\n\n**Flat White** - Profesyonel kahve tutkunları için. Yoğun espresso ve silky kaymak tabakası.\n\n**Mocha** - Kahve ve çikolata severler için. Zengin ve lezzetli bir kombinasyon.\n\n**Cold Brew** - Soğuk demleme ile hazırlanan, yumuşak ve ferahlatıcı bir seçenek.",
            quickReplies: ["Daha fazla kahve önerisi", "Tatlı önerisi", "Menüyü gör"],
            reactions: ["☕", "👍", "❤️"]
        }
    ],
    "okuma öner|kitap öneri|kitap tavsiye|ne okumalıyım|kitap": [
        {
            text: "Kahve eşliğinde okunabilecek harika kitaplar önerebilirim! 📚\n\n**'Bir Fincan Kahve'** - Kahvenin tarihi, kültürü ve sosyal etkisini derinlemesine inceleyen değerli bir eser.\n\n**'Kahve ve Medeniyetler'** - Kahvenin dünya tarihi üzerine etkisini keşfetmek için harika bir kaynak.\n\n**'Mindfulness'** - Kahvenizi farkında içerek yaşamın her anını değerlendirmek için ilham verici bir kitap.\n\n**'İş Hayatında Verimliliğin Sırları'** - Kahvesi eşliğinde okunması tavsiye edilen profesyonel bir rehber.",
            quickReplies: ["Kahve önerisi", "Etkinlikler", "Blog yazıları"],
            reactions: ["📚", "👍"]
        }
    ],
    "merhaba|merhabalar|hey|ho|selam|selamünaleyküm|günaydın|iyi günler|iyi akşamlar|hello|hi": [
        {
            text: "Hoş geldiniz! 👋 Ben Bir Fincan Hikaye'nin dijital asistanıyım. Size nasıl yardımcı olabilirim?\n\n• ☕ Kahve önerileri\n• 📋 Menü bilgileri\n• 📚 Blog ve hikayeler\n• 🎉 Etkinlikler\n• 📞 İletişim\n• 🎁 Özel kampanyalar",
            quickReplies: ["Kahve önerisi", "Menüyü gör", "Etkinlikler", "Kampanyalar"],
            reactions: ["👋", "☕", "❤️"]
        }
    ],
    "kahve nedir|kahvenin tarihi|kahve hakkında|kahve ile ilgili|kahve kültürü|kahve tarihçe": [
        {
            text: "Kahve, kahve ağacının tohumlarından elde edilen ve dünyanın en popüler içeceklerinden biridir. 🌍\n\n**Tarihçe:**\nEtiyopya'da kökenini bulan kahve, 9. yüzyıldan beri insanlığın tercih ettiği aromatik bir içecektir. Yemen'den başlayarak tüm dünyaya yayılan kahve, sosyal birleşmelerin ve kültürel değişimlerin merkezi olmuştur.\n\n**Kültürümüz:**\nBir Fincan Hikaye olarak, kahvenin sadece bir içecek değil, bir yaşam tarzı olduğuna inanıyoruz. Her fincan bir hikaye, her hikaye bir anıdır.",
            quickReplies: ["Kahve önerisi", "Blog yazıları", "Hakkımızda sayfası"],
            reactions: ["🌍", "☕", "📚"]
        }
    ],
    "tatlı|pasta|kek|brownie|cheesecake|tiramisu|pasta tavsiyesi|tatlı öner|tatlı seç": [
        {
            text: "Kahvenizin yanında harika tatlı seçeneklerimiz var! 🍰\n\n**Tiramisu** - İtalyan tatlısının klasik ve zarif örneği. Kahveyle birlikte servis edildiğinde ideal bir seçimdir.\n\n**Brownie** - İçi yumuşak, dışı çıtır çikolata tatlısı. Kahve ile muhteşem bir armoni sağlar.\n\n**Cheesecake** - Kremalı ve hafif. Özellikle latte ile mükemmel uyum sağlar.\n\n**Günlük Özel Tatlılar** - Her gün farklı el yapımı tatlılarımız mevcuttur!",
            quickReplies: ["Kahve önerisi", "Menüyü gör", "Fiyatlar"],
            reactions: ["🍰", "😋", "❤️"]
        }
    ],
    "menü|ne var|neler sunuyorsunuz|ürün|içecekler|menüyü gör|menü listesi|menüye götür": [
        {
            text: "Menümüzde geniş bir yelpazede seçenekler bulunmaktadır! 📋\n\n**Sıcak Kahveler:**\nEspresso, Americano, Cappuccino, Latte, Flat White, Mocha, Macchiato ve daha fazlası...\n\n**Soğuk İçecekler:**\nIced Latte, Cold Brew, Frappe, Iced Caramel ve özel soğuk içeceklerimiz...\n\n**Tatlılar:**\nGünlük taze el yapımı tatlılar, Brownie, Cheesecake, Tiramisu...\n\n**Hafif Yemekler:**\nSandviçler, salatalar ve özel lezzetler...\n\nDetaylı menü için Menü sayfamızı ziyaret edebilirsiniz!",
            quickReplies: ["Kahve önerisi", "Tatlı önerisi", "Fiyatlar", "Menüyü gör"],
            reactions: ["📋", "☕", "🍰"]
        }
    ],
    "kim|kimsiniz|ne|siz kimsiniz|hakkınızda|hakkımızda": [
        {
            text: "Ben Bir Fincan Hikaye'nin dijital asistanıyım! 🤖\n\nİşletmemiz 2025'ten beri kahve kültürü ve değerlerini temsil ediyor. Her fincan kahvenin bir hikayesi olduğuna inanıyoruz ve müşterilerimize en iyi deneyimi sunmak için buradayız.\n\nSize kahve önerileri, menü bilgileri ve diğer konularda yardımcı olmaktan mutluluk duyarım!",
            quickReplies: ["Kahve önerisi", "Hakkımızda sayfası", "İletişim"],
            reactions: ["🤖", "☕", "❤️"]
        }
    ],
    "nasılsın|iyimisin|napiyon|how are you|ne yapıyorsun|durum nasıl": [
        {
            text: "İyiyim, teşekkür ederim! 😊 Size yardımcı olmak için buradayım. Kahve önerisi, menü bilgisi veya diğer sorularınızı yanıtlamaktan memnun olurum. Size nasıl yardımcı olabilirim?",
            quickReplies: ["Kahve önerisi", "Menüyü gör", "Etkinlikler"],
            reactions: ["😊", "👍"]
        }
    ],
    "iletişim|bize ulaşın|şikayetim|şikay|geri bildirim|öneri|iletişim bilgisi": [
        {
            text: "Bizimle iletişime geçmek için birkaç yol var! 📞\n\n• **İletişim Formu:** İletişim sayfamızdaki formu kullanabilirsiniz\n• **Ziyaret:** Bizi yerimizde ziyaret edebilirsiniz\n• **Sosyal Medya:** Instagram ve Facebook hesaplarımızdan bize ulaşabilirsiniz\n\nHer türlü soru, öneri veya geri bildiriminiz bizim için değerlidir!",
            quickReplies: ["İletişim sayfası", "Etkinlikler", "Rezervasyon"],
            reactions: ["📞", "💬"]
        }
    ],
    "saat|açılış saati|kapanış|açık mısınız|ne zaman açıksınız|çalışma saatleri|açılış": [
        {
            text: "Çalışma saatlerimiz hakkında bilgi: 🕐\n\n**Hafta İçi:** 08:00 - 22:00\n**Hafta Sonu:** 09:00 - 23:00\n\nGüncel çalışma saatleri ve özel günler için İletişim sayfamızı ziyaret edebilir veya bize doğrudan yazabilirsiniz. Her zaman sizlere hizmet vermekten mutluluk duyarız!",
            quickReplies: ["İletişim", "Menüyü gör", "Rezervasyon"],
            reactions: ["🕐", "☕"]
        }
    ],
    "fiyat|ücret|ne kadar|fiyatlandırma|fiyatlar|fiyat listesi": [
        {
            text: "Fiyatlarımız hakkında bilgi: 💰\n\nÜrünlerimizin güncel fiyatları için Menü sayfamızı ziyaret etmenizi öneririz. Özel kampanyalar ve indirimlerden haberdar olmak için bültenimize abone olabilir veya sosyal medya hesaplarımızı takip edebilirsiniz.\n\nAyrıca Kahve Kartı programımızla her alışverişinizde puan kazanabilirsiniz!",
            quickReplies: ["Kahve Kartı", "Menüyü gör", "Kampanyalar"],
            reactions: ["💰", "🎁"]
        }
    ],
    "kahve kartı|loyalty|puan|ödül|kampanya|kahve kartı programı": [
        {
            text: "Kahve Kartı programımıza hoş geldiniz! ☕🎁\n\nHer kahve alışverişinizde puan kazanın ve ödüllerinizi toplayın!\n\n**Nasıl Çalışır?**\n• Her alışverişte puan kazanırsınız\n• Belirli puanlarda ücretsiz kahve kazanırsınız\n• Özel doğum günü hediyeleri\n• Erken erişim kampanyaları\n\nDetaylar için Kahve Kartı sayfamızı ziyaret edin!",
            quickReplies: ["Kahve Kartı sayfası", "Kayıt ol", "Kampanyalar"],
            reactions: ["🎁", "⭐", "☕"]
        }
    ],
    "etkinlik|etkinlikler|ne zaman|konser|müzik|canlı müzik|workshop": [
        {
            text: "Etkinliklerimiz hakkında bilgi: 🎉\n\nDüzenli olarak canlı müzik, kitap okuma geceleri, kahve tadım etkinlikleri ve özel workshop'lar düzenliyoruz!\n\nGüncel etkinlik takvimimiz için Etkinlikler sayfamızı ziyaret edebilir veya sosyal medya hesaplarımızdan takip edebilirsiniz. Etkinliklerimize katılmak için rezervasyon yapmanızı öneririz!",
            quickReplies: ["Etkinlikler sayfası", "Rezervasyon", "Kahve önerisi"],
            reactions: ["🎉", "🎵", "📅"]
        }
    ],
    "rezervasyon|rezerve|masa ayırt|yer ayırt|rezervasyon yap": [
        {
            text: "Rezervasyon yapmak için: 📅\n\n• **Telefon:** İletişim sayfamızdaki telefon numaramızdan arayabilirsiniz\n• **Yerinde:** Kafemizi ziyaret ederek rezervasyon yaptırabilirsiniz\n• **Özel Etkinlikler:** Etkinlikler sayfamızdan özel etkinlik rezervasyonları yapabilirsiniz\n\nGrup rezervasyonları için önceden haber vermenizi öneririz!",
            quickReplies: ["İletişim", "Etkinlikler", "Menüyü gör"],
            reactions: ["📅", "☕"]
        }
    ],
    "kampanya|indirim|promosyon|özel fırsat|fırsat": [
        {
            text: "Özel kampanyalarımız hakkında bilgi: 🎁\n\n• **Hafta İçi Özel:** Pazartesi-Çarşamba arası %15 indirim\n• **Öğrenci İndirimi:** Geçerli öğrenci kartı ile %20 indirim\n• **Kahve Kartı Bonusları:** Her 10. kahvede 1 bedava\n• **Doğum Günü Özel:** Doğum gününüzde ücretsiz kahve\n\nGüncel kampanyalar için sosyal medya hesaplarımızı takip edin!",
            quickReplies: ["Kahve Kartı", "Menüyü gör", "Etkinlikler"],
            reactions: ["🎁", "💰", "⭐"]
        }
    ],
    "teşekkür|thank you|sağol|teşekkürler|eyvallah|sağolun|thanks": [
        {
            text: "Rica ederim! 😊 Size yardımcı olabildiğim için mutluyum. Başka bir sorunuz varsa çekinmeyin. Bir Fincan Hikaye'de sizi görmekten mutluluk duyarız! ☕",
            quickReplies: ["Kahve önerisi", "Menüyü gör", "Etkinlikler"],
            reactions: ["😊", "❤️", "☕"]
        }
    ],
    "görüşürüz|güle güle|bye|hoşça kal|bay bay|goodbye": [
        {
            text: "Görüşmek üzere! 👋 Her zaman buradayım, ihtiyacınız olduğunda yazabilirsiniz. Bir Fincan Hikaye'de sizi görmekten mutluluk duyarız! ☕",
            quickReplies: [],
            reactions: ["👋", "☕"]
        }
    ],
    "default": [
        {
            text: "Sorunuzu tam olarak anlayamadım, ancak size yardımcı olmak için buradayım! 🤔\n\nSize şunlar hakkında yardımcı olabilirim:\n• ☕ Kahve önerileri\n• 📋 Menü bilgileri\n• 📚 Blog ve hikayeler\n• 🎉 Etkinlikler\n• 📞 İletişim bilgileri\n• 🎁 Kampanyalar\n\nDaha spesifik bir soru sorarsanız daha iyi yardımcı olabilirim!",
            quickReplies: ["Kahve önerisi", "Menüyü gör", "Etkinlikler", "Kampanyalar"],
            reactions: ["🤔", "☕"]
        },
        {
            text: "Üzgünüm, bu konuda yeterli bilgim yok. Ancak kahve önerileri, menü bilgileri veya İletişim sayfasına yönlendirme konusunda yardımcı olabilirim. Başka bir soru sorabilir misiniz?",
            quickReplies: ["Kahve önerisi", "Menüyü gör"],
            reactions: ["🤔"]
        }
    ]
};

class AdvancedChatBot {
    constructor() {
        this.isOpen = false;
        this.conversationHistory = [];
        this.context = null;
        this.messageCount = 0;
        this.theme = localStorage.getItem('chatbot-theme') || 'light';
        this.speechEnabled = false;
        this.recognition = null;
        this.isListening = false;
        this.initSpeechRecognition();
        this.init();
    }

    init() {
        this.createChatbotUI();
        this.attachEventListeners();
        this.applyTheme(this.theme);
        this.showWelcomeMessage();
        this.loadConversationHistory();
        this.updateStats();
    }

    initSpeechRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = 'tr-TR';
            
            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                document.getElementById('chatbot-input').value = transcript;
                this.sendMessage();
            };
            
            this.recognition.onerror = (event) => {
                console.warn('Speech recognition error:', event.error);
            };
        }
    }

    createChatbotUI() {
        const container = document.createElement('div');
        container.id = 'chatbot-container';
        container.className = `chatbot-container chatbot-hidden theme-${this.theme}`;
        container.innerHTML = `
            <div class="chatbot-header">
                <div class="chatbot-header-left">
                    <div class="chatbot-avatar">☕</div>
                    <div>
                        <h3>Bir Fincan Hikaye Asistanı</h3>
                        <span class="chatbot-status">Çevrimiçi</span>
                    </div>
                </div>
                <div class="chatbot-header-actions">
                    <button class="chatbot-action-btn" id="chatbot-search" title="Ara">🔍</button>
                    <button class="chatbot-action-btn" id="chatbot-theme" title="Tema Değiştir">🌙</button>
                    <button class="chatbot-action-btn" id="chatbot-clear" title="Geçmişi Temizle">🗑️</button>
                    <button class="chatbot-close" id="chatbot-close" title="Kapat">✕</button>
                </div>
            </div>
            <div class="chatbot-search-container" id="chatbot-search-container" style="display: none;">
                <input type="text" id="chatbot-search-input" class="chatbot-search-input" placeholder="Mesajlarda ara...">
                <button class="chatbot-search-close" id="chatbot-search-close">✕</button>
            </div>
            <div class="chatbot-messages" id="chatbot-messages"></div>
            <div class="chatbot-input-area">
                <button class="chatbot-voice-btn" id="chatbot-voice" title="Sesli Mesaj">🎤</button>
                <input type="text" id="chatbot-input" class="chatbot-input" placeholder="Mesajınızı yazın veya sesli mesaj gönderin...">
                <button class="chatbot-send" id="chatbot-send" title="Gönder">➤</button>
            </div>
            <div class="chatbot-footer">
                <span class="chatbot-stats" id="chatbot-stats">0 mesaj</span>
            </div>
        `;
        document.body.appendChild(container);

        const icon = document.createElement('div');
        icon.className = 'chatbot-icon';
        icon.id = 'chatbot-icon';
        icon.innerHTML = '💬';
        icon.title = 'Sohbet Panelini Aç';
        document.body.appendChild(icon);
    }

    attachEventListeners() {
        document.getElementById('chatbot-icon').addEventListener('click', () => this.openChatbot());
        document.getElementById('chatbot-close').addEventListener('click', () => this.closeChatbot());
        document.getElementById('chatbot-send').addEventListener('click', () => this.sendMessage());
        document.getElementById('chatbot-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        document.getElementById('chatbot-theme').addEventListener('click', () => this.toggleTheme());
        document.getElementById('chatbot-clear').addEventListener('click', () => this.clearHistory());
        document.getElementById('chatbot-search').addEventListener('click', () => this.toggleSearch());
        document.getElementById('chatbot-search-close').addEventListener('click', () => this.toggleSearch());
        document.getElementById('chatbot-search-input').addEventListener('input', (e) => this.searchMessages(e.target.value));
        document.getElementById('chatbot-voice').addEventListener('click', () => this.toggleVoiceInput());
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        this.applyTheme(this.theme);
        localStorage.setItem('chatbot-theme', this.theme);
    }

    applyTheme(theme) {
        const container = document.getElementById('chatbot-container');
        if (container) {
            container.className = `chatbot-container ${this.isOpen ? '' : 'chatbot-hidden'} theme-${theme}`;
        }
        const themeBtn = document.getElementById('chatbot-theme');
        if (themeBtn) {
            themeBtn.textContent = theme === 'light' ? '🌙' : '☀️';
        }
    }

    toggleSearch() {
        const searchContainer = document.getElementById('chatbot-search-container');
        const isVisible = searchContainer.style.display !== 'none';
        searchContainer.style.display = isVisible ? 'none' : 'block';
        if (!isVisible) {
            document.getElementById('chatbot-search-input').focus();
        }
    }

    searchMessages(query) {
        const messages = document.querySelectorAll('.message');
        messages.forEach(msg => {
            const text = msg.textContent.toLowerCase();
            if (text.includes(query.toLowerCase()) || query === '') {
                msg.style.display = 'flex';
                if (query && text.includes(query.toLowerCase())) {
                    msg.classList.add('search-highlight');
                } else {
                    msg.classList.remove('search-highlight');
                }
            } else {
                msg.style.display = 'none';
            }
        });
    }

    toggleVoiceInput() {
        if (!this.recognition) {
            this.addMessage("Üzgünüm, tarayıcınız sesli mesaj özelliğini desteklemiyor. 😔", 'bot');
            return;
        }

        const voiceBtn = document.getElementById('chatbot-voice');
        if (this.isListening) {
            this.recognition.stop();
            this.isListening = false;
            voiceBtn.classList.remove('listening');
            voiceBtn.textContent = '🎤';
        } else {
            this.recognition.start();
            this.isListening = true;
            voiceBtn.classList.add('listening');
            voiceBtn.textContent = '🔴';
            this.addMessage("Dinliyorum... 🎤", 'bot');
        }
    }

    openChatbot() {
        const container = document.getElementById('chatbot-container');
        container.classList.remove('chatbot-hidden');
        document.getElementById('chatbot-icon').style.display = 'none';
        this.isOpen = true;
        this.applyTheme(this.theme);
        document.getElementById('chatbot-input').focus();
    }

    closeChatbot() {
        const container = document.getElementById('chatbot-container');
        container.classList.add('chatbot-hidden');
        document.getElementById('chatbot-icon').style.display = 'flex';
        this.isOpen = false;
        if (this.isListening) {
            this.toggleVoiceInput();
        }
    }

    showWelcomeMessage() {
        const welcomeMsg = {
            text: "Hoş geldiniz! 👋 Ben Bir Fincan Hikaye'nin dijital asistanıyım. Size nasıl yardımcı olabilirim?\n\n• ☕ Kahve önerileri\n• 📋 Menü bilgileri\n• 📚 Blog ve hikayeler\n• 🎉 Etkinlikler\n• 📞 İletişim\n• 🎁 Özel kampanyalar",
            quickReplies: ["Kahve önerisi", "Menüyü gör", "Etkinlikler", "Kampanyalar"],
            reactions: ["👋", "☕", "❤️"]
        };
        this.addMessage(welcomeMsg.text, 'bot', welcomeMsg.quickReplies, welcomeMsg.reactions);
    }

    sendMessage() {
        const input = document.getElementById('chatbot-input');
        const text = input.value.trim();

        if (text === "") return;

        this.addMessage(text, 'user');
        input.value = "";
        input.focus();
        this.messageCount++;
        this.updateStats();

        // Yazıyor... efekti
        this.showTypingIndicator();

        setTimeout(() => {
            this.removeTypingIndicator();
            this.processResponse(text);
        }, 600 + Math.random() * 400);
    }

    processResponse(userInput) {
        if (!userInput || userInput.trim().length === 0) return;

        const lowerInput = userInput.toLowerCase().trim();
        let response = null;

        // Konuşma geçmişine ekle
        this.conversationHistory.push({ role: 'user', text: userInput, timestamp: Date.now() });
        this.saveConversationHistory();

        // Hızlı yanıt butonlarından gelen mesajları kontrol et
        if (this.isQuickReply(userInput)) {
            response = this.handleQuickReply(userInput);
            if (response) {
                this.addMessage(response.text, 'bot', response.quickReplies, response.reactions);
                return;
            }
        }

        // Gelişmiş anahtar kelime eşleştirme
        let bestMatch = { key: null, score: 0 };

        for (let key in chatbotResponses) {
            if (key === "default") continue;
            
            const keyWords = key.split('|');
            let matchScore = 0;
            
            for (let keyPhrase of keyWords) {
                const regex = new RegExp(keyPhrase.trim(), 'i');
                if (regex.test(lowerInput)) {
                    matchScore += keyPhrase.length * 2;
                }
                // Kelime bazlı eşleşme
                const phraseWords = keyPhrase.trim().split(/\s+/);
                phraseWords.forEach(word => {
                    if (word.length > 2 && lowerInput.includes(word)) {
                        matchScore += word.length;
                    }
                });
            }
            
            if (matchScore > bestMatch.score) {
                bestMatch = { key: key, score: matchScore };
            }
        }

        // En iyi eşleşmeyi kullan
        if (bestMatch.score > 0) {
            const options = chatbotResponses[bestMatch.key];
            response = options[Math.floor(Math.random() * options.length)];
            this.context = bestMatch.key;
        }

        // Eşleşme yoksa default cevap
        if (!response) {
            const defaults = chatbotResponses["default"];
            response = defaults[Math.floor(Math.random() * defaults.length)];
        }

        const responseText = typeof response === 'string' ? response : response.text;
        const quickReplies = typeof response === 'object' && response.quickReplies ? response.quickReplies : null;
        const reactions = typeof response === 'object' && response.reactions ? response.reactions : null;

        this.addMessage(responseText, 'bot', quickReplies, reactions);
        
        // Konuşma geçmişine ekle
        this.conversationHistory.push({ role: 'bot', text: responseText, timestamp: Date.now() });
        this.saveConversationHistory();
    }

    isQuickReply(text) {
        const quickReplyKeywords = [
            "Kahve önerisi", "Menüyü gör", "Etkinlikler", "Tatlı önerisi",
            "Daha fazla kahve önerisi", "Blog yazıları", "Hakkımızda sayfası",
            "İletişim sayfası", "Kahve Kartı", "Kahve Kartı sayfası",
            "Etkinlikler sayfası", "Rezervasyon", "Fiyatlar", "Kayıt ol", "Kampanyalar"
        ];
        return quickReplyKeywords.some(keyword => text.includes(keyword));
    }

    handleQuickReply(text) {
        const quickReplyMap = {
            "Kahve önerisi": "kahve öner",
            "Daha fazla kahve önerisi": "kahve öner",
            "Tatlı önerisi": "tatlı",
            "Menüyü gör": "menü",
            "Etkinlikler": "etkinlik",
            "Blog yazıları": "okuma öner",
            "Hakkımızda sayfası": "kim",
            "İletişim sayfası": "iletişim",
            "Kahve Kartı": "kahve kartı",
            "Kahve Kartı sayfası": "kahve kartı",
            "Etkinlikler sayfası": "etkinlik",
            "Rezervasyon": "rezervasyon",
            "Fiyatlar": "fiyat",
            "Kayıt ol": "iletişim",
            "Kampanyalar": "kampanya"
        };

        for (let [quickReply, key] of Object.entries(quickReplyMap)) {
            if (text.includes(quickReply)) {
                const options = chatbotResponses[key];
                if (options) {
                    return options[Math.floor(Math.random() * options.length)];
                }
            }
        }
        return null;
    }

    addMessage(text, sender, quickReplies = null, reactions = null) {
        const messagesDiv = document.getElementById('chatbot-messages');
        const msgEl = document.createElement('div');
        msgEl.className = `message ${sender}`;
        
        const timestamp = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
        
        // Markdown formatını HTML'e çevir
        const formattedText = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');

        const messageContent = `
            <div class="message-bubble">
                <div class="message-text">${formattedText}</div>
                <div class="message-footer">
                    <span class="message-time">${timestamp}</span>
                    ${sender === 'bot' && reactions ? `
                        <div class="message-reactions">
                            ${reactions.map(r => `<span class="reaction-btn" data-reaction="${r}">${r}</span>`).join('')}
                        </div>
                    ` : ''}
                    ${sender === 'user' ? `<button class="message-copy" title="Kopyala">📋</button>` : ''}
                </div>
            </div>
        `;

        msgEl.innerHTML = messageContent;
        messagesDiv.appendChild(msgEl);

        // Kopyalama butonu
        if (sender === 'user') {
            const copyBtn = msgEl.querySelector('.message-copy');
            copyBtn.addEventListener('click', () => {
                navigator.clipboard.writeText(text).then(() => {
                    copyBtn.textContent = '✓';
                    setTimeout(() => copyBtn.textContent = '📋', 2000);
                });
            });
        }

        // Hızlı yanıt butonları
        if (quickReplies && quickReplies.length > 0 && sender === 'bot') {
            const quickRepliesDiv = document.createElement('div');
            quickRepliesDiv.className = 'quick-replies';
            quickReplies.forEach(reply => {
                const btn = document.createElement('button');
                btn.className = 'quick-reply-btn';
                btn.textContent = reply;
                btn.addEventListener('click', () => {
                    this.addMessage(reply, 'user');
                    
                    const pageMap = {
                        "Menüyü gör": "menu.html",
                        "Kahve Kartı sayfası": "loyalty.html",
                        "Etkinlikler sayfası": "etkinlikler.html",
                        "İletişim sayfası": "iletisim.html",
                        "Hakkımızda sayfası": "hakkimizda.html",
                        "Blog yazıları": "blog.html"
                    };
                    
                    if (pageMap[reply]) {
                        setTimeout(() => window.location.href = pageMap[reply], 500);
                        return;
                    }
                    
                    setTimeout(() => this.processResponse(reply), 300);
                });
                quickRepliesDiv.appendChild(btn);
            });
            msgEl.appendChild(quickRepliesDiv);
        }

        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }

    showTypingIndicator() {
        const messagesDiv = document.getElementById('chatbot-messages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot typing';
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = `<div class="message-bubble"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
        messagesDiv.appendChild(typingDiv);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }

    removeTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) indicator.remove();
    }

    updateStats() {
        const statsEl = document.getElementById('chatbot-stats');
        if (statsEl) {
            statsEl.textContent = `${this.messageCount} mesaj`;
        }
    }

    saveConversationHistory() {
        try {
            const recentHistory = this.conversationHistory.slice(-30);
            localStorage.setItem('chatbot_history', JSON.stringify(recentHistory));
        } catch (e) {
            console.warn('Conversation history could not be saved:', e);
        }
    }

    loadConversationHistory() {
        try {
            const saved = localStorage.getItem('chatbot_history');
            if (saved) {
                this.conversationHistory = JSON.parse(saved);
                const recentMessages = this.conversationHistory.slice(-8);
                recentMessages.forEach(msg => {
                    if (msg.role === 'user') {
                        this.addMessage(msg.text, 'user');
                    } else {
                        this.addMessage(msg.text, 'bot');
                    }
                });
                this.messageCount = this.conversationHistory.length;
                this.updateStats();
            }
        } catch (e) {
            console.warn('Conversation history could not be loaded:', e);
        }
    }

    clearHistory() {
        if (confirm('Konuşma geçmişini temizlemek istediğinizden emin misiniz?')) {
            this.conversationHistory = [];
            this.messageCount = 0;
            localStorage.removeItem('chatbot_history');
            const messagesDiv = document.getElementById('chatbot-messages');
            messagesDiv.innerHTML = '';
            this.updateStats();
            this.showWelcomeMessage();
        }
    }
}

// Başlat
document.addEventListener('DOMContentLoaded', () => {
    window.chatbot = new AdvancedChatBot();
});
