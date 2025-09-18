document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu & Scroll Logic
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    mobileMenuToggle.addEventListener('click', () => navList.classList.toggle('active'));
    document.querySelectorAll('.nav-list a').forEach(link => {
        link.addEventListener('click', () => navList.classList.remove('active'));
    });
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({ top: targetElement.offsetTop - 70, behavior: 'smooth' });
            }
        });
    });

    // Notifikasi form
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('submission') === 'success') {
        const formStatus = document.getElementById('form-status');
        if (formStatus) {
            formStatus.innerHTML = "<strong>Terima kasih!</strong> Pesan Anda telah berhasil terkirim.";
            formStatus.className = 'success';
        }
    }
    
    // --- Variabel Global untuk Chatbot & Modal ---
    const chatbotWidget = document.getElementById('chatbot-widget');
    const adminWA = chatbotWidget.dataset.adminWa;
    const botMessageTemplate = document.getElementById('bot-message-template');
    const userMessageTemplate = document.getElementById('user-message-template');
    const typingIndicatorTemplate = document.getElementById('typing-indicator-template');
    
    // --- LOGIKA MODAL (DETAIL LAYANAN) ---
    // (Kode ini tidak berubah, biarkan seperti adanya)
    const servicesData = {
        "paket-data": {
            title: "Pilihan Paket Data",
            packages: [
                { name: "Internet Tri 1,5 GB 3 Hari", price: "Rp 9.000", message: "Assalamualaikum, saya mau pesan Paket Data Tri 1,5 GB 3 Hari." },
                { name: "Internet Tri 4 GB 3 Hari", price: "Rp 13.000", message: "Assalamualaikum, saya mau pesan Paket Data Tri 4 GB 3 Hari." },
                { name: "Internet Tri 4,5 GB 5 Hari", price: "Rp 17.000", message: "Assalamualaikum, saya mau pesan Paket Data Tri 4,5 GB 5 Hari." },
                { name: "Internet Tri 8 GB 5 Hari", price: "Rp 22.000", message: "Assalamualaikum, saya mau pesan Paket Data Tri 8 GB 5 Hari." },
                { name: "Internet Indosat 2,5 GB 5 Hari", price: "Rp 16.000", message: "Assalamualaikum, saya mau pesan Paket Data Indosat 2,5 GB 5 Hari." },
                { name: "Internet Indosat 5 GB 5 Hari", price: "Rp 20.000", message: "Assalamualaikum, saya mau pesan Paket Data Indosat 5 GB 5 Hari." },
                { name: "Internet Axis 2,5 GB 5 Hari", price: "Rp 14.000", message: "Assalamualaikum, saya mau pesan Paket Data Axis 2,5 GB 5 Hari." },
                { name: "Internet Axis 4 GB 5 Hari", price: "Rp 17.000", message: "Assalamualaikum, saya mau pesan Paket Data Axis 4 GB 5 Hari." },
                { name: "Internet Lainya", price: "Kirim Pesan Internet Lainya", message: "Assalamualaikum, saya mau Pesan Internet Lainya." }
            ]
        },
        "pulsa": {
            title: "Pilihan Isi Ulang Pulsa",
            packages: [
                { name: "Pulsa 5.000", price: "Rp 7.000", message: "Assalamualaikum, saya mau pesan Pulsa 5.000." },
                { name: "Pulsa 10.000", price: "Rp 12.000", message: "Assalamualaikum, saya mau pesan Pulsa 10.000." },
                { name: "Pulsa 15.000", price: "Rp 17.000", message: "Assalamualaikum, saya mau pesan Pulsa 15.000." },
                { name: "Pulsa 20.000", price: "Rp 22.000", message: "Assalamualaikum, saya mau pesan Pulsa 20.000." },
                { name: "Pulsa 25.000", price: "Rp 27.000", message: "Assalamualaikum, saya mau pesan Pulsa 25.000." },
                { name: "Pulsa 30.000", price: "Rp 32.000", message: "Assalamualaikum, saya mau pesan Pulsa 30.000." },
                { name: "Pulsa 40.000", price: "Rp 42.000", message: "Assalamualaikum, saya mau pesan Pulsa 40.000." },
                { name: "Pulsa 50.000", price: "Rp 52.000", message: "Assalamualaikum, saya mau pesan Pulsa 50.000." },
                { name: "Pulsa 100.000", price: "Rp 102.000", message: "Assalamualaikum, saya mau pesan Pulsa 100.000." },
                { name: "Pulsa Lainya", price: "Kirim Pesan Pulsa lainya", message: "Assalamualaikum, saya mau pesan Pulsa Lainya." }
            ]
        },
        "topup-game": {
            title: "Pilihan Top Up Game",
            packages: [
                { name: "3 Diamonds MLBB", price: "Rp 1.500", message: "Assalamualaikum, saya mau Top Up 3 Diamond MLBB." },
                { name: "5 Diamonds MLBB", price: "Rp 2.000", message: "Assalamualaikum, saya mau Top Up 5 Diamond MLBB." },
                { name: "70 Diamonds MLBB", price: "Rp 22.000", message: "Assalamualaikum, saya mau Top Up 70 Diamond MLBB." },
                { name: "100 Diamonds MLBB", price: "Rp 28.000", message: "Assalamualaikum, saya mau Top Up 100 Diamond MLBB." },
                { name: "140 Diamonds MLBB", price: "Rp 40.000", message: "Assalamualaikum, saya mau Top Up 140 Diamond MLBB." },
                { name: "257 Diamonds MLBB", price: "Rp 70.000", message: "Assalamualaikum, saya mau Top Up 257 Diamond MLBB." },
                { name: "5 Diamonds Free Fire", price: "Rp 2.000", message: "Assalamualaikum, saya mau Top Up 5 Diamond Free Fire." },
                { name: "10 Diamonds Free Fire", price: "Rp 3.000", message: "Assalamualaikum, saya mau Top Up 10 Diamond Free Fire." },
                { name: "15 Diamonds Free Fire", price: "Rp 2.500", message: "Assalamualaikum, saya mau Top Up 15 Diamond Free Fire." },
                { name: "20 Diamonds Free Fire", price: "Rp 4.000", message: "Assalamualaikum, saya mau Top Up 20 Diamond Free Fire." },
                { name: "70 Diamonds Free Fire", price: "Rp 12.000", message: "Assalamualaikum, saya mau Top Up 70 Diamond Free Fire." },
                { name: "100 Diamonds Free Fire", price: "Rp 16.000", message: "Assalamualaikum, saya mau Top Up 100 Diamond Free Fire." },
                { name: "140 Diamonds Free Fire", price: "Rp 22.000", message: "Assalamualaikum, saya mau Top Up 140 Diamond Free Fire." },
                { name: "200 Diamonds Free Fire", price: "Rp 30.000", message: "Assalamualaikum, saya mau Top Up 200 Diamond Free Fire." },
                { name: "210 Diamond Free Fire", price: "Rp 32.000", message: "Assalamualaikum, saya mau Top Up 210 Diamond Free Fire." },
                { name: "TOP UP GAME LAINYA", price: "kirim pesan top up lainya", message: "Assalamualaikum, saya mau TOP UP GAME LAINYA?." }
            ]
        },

        "Top-Up-saldo": {
            title: "Pilihan Top Up Saldo",
            packages: [
                { name: "E-Walet Dana 10.000", price: "Rp 13.000", message: "Assalamualaikum, saya mau beli E-Walet Dana 10.000." },
                { name: "E-Walet Dana 20.000", price: "Rp 23.000", message: "Assalamualaikum, saya mau beli E-Walet Dana 20.000." },
                { name: "E-Walet Dana 50.000", price: "Rp 53.000", message: "Assalamualaikum, saya mau beli E-Walet Dana 50.000." },
                { name: "E-Walet Dana 100.000", price: "Rp 103.000", message: "Assalamualaikum, saya mau beli E-Walet Dana 100.000." },
                { name: "E-Walet Dana Lainya", price: "kirim pesan E-Walet Lainya", message: "Assalamualaikum, saya mau beli E-Walet lainya." },
                { name: "E-Walet Gopay 10.000", price: "Rp 13.000", message: "Assalamualaikum, saya mau beli E-Walet Gopay 10.000." },
                { name: "E-Walet Gopay 20.000", price: "Rp 23.000", message: "Assalamualaikum, saya mau beli E-Walet Gopay 20.000." },
                { name: "E-Walet Gopay 50.000", price: "Rp 53.000", message: "Assalamualaikum, saya mau beli E-Walet Gopay 53.000." },
                { name: "E-Walet Gopay 100.000", price: "Rp 103.000", message: "Assalamualaikum, saya mau beli E-Walet Gopay 100.000." },
                { name: "E-Walet Gopay Lainya", price: "Kirim pesan E-Walet lainya", message: "Assalamualaikum, saya mau beli E-Walet lainya." },
                { name: "E-Walet Lainya", price: "Kirim pesan E-Walet lainya", message: "Assalamualaikum, saya mau beli E-Walet lainya." },
                { name: "Transfer Bank", price: "Kirim pesan transfer Bank", message: "Assalamualaikum, saya mau transfer Bank." }
            ]
        },

        "token-listrik": {
            title: "Pilihan Token Listrik",
            packages: [
                { name: "Token Listrik 20.000", price: "Rp 23.000", message: "Assalamualaikum, saya mau beli Token Listrik 20.000." },
                { name: "Token Listrik 50.000", price: "Rp 53.000", message: "Assalamualaikum, saya mau beli Token Listrik 50.000." },
                { name: "Token Listrik 100.000", price: "Rp 103.000", message: "Assalamualaikum, saya mau beli Token Listrik 100.000." },
                { name: "Token Listrik 200.000", price: "Rp 203.000", message: "Assalamualaikum, saya mau beli Token Listrik 200.000." },
                { name: "Token Listrik 500.000", price: "Rp 503.000", message: "Assalamualaikum, saya mau beli Token Listrik 500.000." }
            ]
        },
        "bayar-tagihan": {
            title: "Pilihan Pembayaran Tagihan",
            packages: [
                { name: "Bayar Tagihan PLN", price: "Sesuai Tagihan", message: "Assalamualaikum, saya mau bayar tagihan PLN." },
                { name: "Bayar Tagihan BPJS", price: "Sesuai Tagihan", message: "Assalamualaikum, saya mau bayar tagihan BPJS." },
                { name: "Bayar Tagihan PDAM", price: "Sesuai Tagihan", message: "Assalamualaikum, saya mau bayar tagihan PDAM." },
                { name: "Bayar Tagihan IndiHome", price: "Sesuai Tagihan", message: "Assalamualaikum, saya mau bayar tagihan IndiHome." },
                { name: "Bayar Tagihan Lainya", price: "Kirim Pesan Tagihan Lainya", message: "Assalamualaikum, saya mau bayar tagihan Lainya." }
            ]
        },
        "servis-hp": {
            title: "Layanan Servis HP",
            packages: [
                { name: "Konsultasi Kerusakan", price: "Gratis", message: "Assalamualaikum, saya mau konsultasi kerusakan HP." },
                { name: "Ganti Baterai", price: "Mulai Rp 150.000", message: "Assalamualaikum, saya mau tanya harga ganti baterai." },
                { name: "Ganti LCD", price: "Mulai Rp 250.000", message: "Assalamualaikum, saya mau tanya harga ganti LCD." },
                { name: "Lupa Password", price: "Mulai Rp 70.000", message: "Assalamualaikum, saya mau tanya harga Lupa Password." },
                { name: "Kerusakan Lainya", price: "Kirim Pesan Untuk Kerusakan Lainya", message: "Assalamualaikum, saya mau tanya harga Kerusakan Lainya." }
            ]
        }
    };
    const modal = document.getElementById('service-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalPackages = document.getElementById('modal-packages');
    const closeModalBtn = document.querySelector('.modal-close');
    const detailButtons = document.querySelectorAll('.btn-detail');

    detailButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const serviceKey = this.dataset.service;
            const serviceInfo = servicesData[serviceKey];
            if (serviceInfo) {
                openModal(serviceInfo);
            } else {
                console.error('Service key not found:', serviceKey);
            }
        });
    });

    function openModal(serviceInfo) {
        modalTitle.textContent = serviceInfo.title;
        modalPackages.innerHTML = ''; 
        serviceInfo.packages.forEach(pkg => {
            const encodedMessage = encodeURIComponent(pkg.message);
            const waLink = `https://wa.me/${adminWA}?text=${encodedMessage}`;
            const packageElement = document.createElement('div');
            packageElement.className = 'package-item';
            packageElement.innerHTML = `
                <div class="package-info">
                    ${pkg.name}
                    <span>${pkg.price}</span>
                </div>
                <a href="${waLink}" target="_blank" class="btn-secondary">Pesan</a>
            `;
            modalPackages.appendChild(packageElement);
        });
        modal.classList.add('active');
    }

    function closeModal() {
        modal.classList.remove('active');
    }
    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // --- Chatbot Logic ---
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const closeChatBtn = document.getElementById('chatbot-close-btn');
    const messagesContainer = document.getElementById('chatbot-messages');
    const inputForm = document.getElementById('chatbot-input-form');
    const inputField = document.getElementById('chatbot-input');
    const suggestionsContainer = document.getElementById('chatbot-suggestions');
    let isFirstMessage = true;

    // Daftar topik saran untuk tombol (DIPERBARUI)
    const suggestionTopics = [
        { text: "Info Kuota", message: "Boleh info tentang kuota?" },
        { text: "Servis HP", message: "HP saya rusak, bisa servis?" },
        { text: "Top Up Game", message: "Info top up game dong." },
        { text: "Bayar Tagihan", message: "Bisa bayar tagihan apa saja?" },
        { text: "Lokasi Toko", message: "Lokasi tokonya di mana?" },
        { text: "Kontak Admin", message: "Boleh minta kontak admin?" }
    ];

    function showSuggestions() {
        suggestionsContainer.innerHTML = '';
        suggestionTopics.forEach(topic => {
            const button = document.createElement('button');
            button.className = 'suggestion-btn';
            button.textContent = topic.text;
            button.dataset.message = topic.message;
            suggestionsContainer.appendChild(button);
        });
    }

    suggestionsContainer.addEventListener('click', function(e) {
        if (e.target.classList.contains('suggestion-btn')) {
            const message = e.target.dataset.message;
            addUserMessage(message);
            showTypingIndicator();
            setTimeout(() => {
                hideTypingIndicator();
                const botResponse = getBotResponse(message);
                addBotMessage(botResponse);
            }, 1200);
            // suggestionsContainer.innerHTML = ''; // <-- BARIS INI DINONAKTIFKAN
        }
    });
    
    chatbotToggle.addEventListener('click', () => {
        chatbotWidget.classList.toggle('open');
        if (chatbotWidget.classList.contains('open') && isFirstMessage) {
            addBotMessage("Assalamualaikum! Saya Asisten Abdullah Cell. Silakan pilih topik di bawah atau ketik pertanyaan Anda.");
            showSuggestions();
            isFirstMessage = false;
        }
    });

    closeChatBtn.addEventListener('click', () => chatbotWidget.classList.remove('open'));

    inputForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userMessage = inputField.value.trim();
        if (!userMessage) return;
        addUserMessage(userMessage);
        inputField.value = '';
        
        // suggestionsContainer.innerHTML = ''; // <-- BARIS INI DINONAKTIFKAN

        showTypingIndicator();
        setTimeout(() => {
            hideTypingIndicator();
            const botResponse = getBotResponse(userMessage);
            addBotMessage(botResponse);
        }, 1200 + Math.random() * 500);
    });

    function addUserMessage(message) {
        const newMessage = userMessageTemplate.content.cloneNode(true);
        newMessage.querySelector('.text').textContent = message;
        messagesContainer.appendChild(newMessage);
        scrollToBottom();
    }

    function addBotMessage(message) {
        const newMessage = botMessageTemplate.content.cloneNode(true);
        newMessage.querySelector('.text').innerHTML = message;
        messagesContainer.appendChild(newMessage);
        scrollToBottom();
    }

    function showTypingIndicator() {
        const typingIndicator = typingIndicatorTemplate.content.cloneNode(true);
        messagesContainer.appendChild(typingIndicator);
        scrollToBottom();
    }

    function hideTypingIndicator() {
        const typingElement = document.getElementById('typing-indicator');
        if (typingElement) {
            typingElement.remove();
        }
    }

    function scrollToBottom() {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    function getBotResponse(userInput) {
        const lcInput = userInput.toLowerCase();
        const waLink = `<a href="https://wa.me/${adminWA}" target="_blank"><b>Chat Admin di WhatsApp</b></a> 📲`;

        if (lcInput.includes('kontak') || lcInput.includes('admin') || lcInput.includes('nomor') || lcInput.includes('wa')) {
            return `Tentu, untuk info lebih lanjut atau transaksi, silakan hubungi admin kami: <br><br>${waLink}`;
        }
        if (lcInput.includes('halo') || lcInput.includes('hai') || lcInput.startsWith('p')) {
            return "Halo, selamat datang di Abdullah Cell! Ada yang bisa saya bantu? (Contoh: 'info kuota', 'servis hp', 'lokasi')";
        }
        if (lcInput.includes('terima kasih') || lcInput.includes('makasih')) {
            return "Sama-sama! Senang bisa membantu.";
        }
        if ((lcInput.includes('beli') || lcInput.includes('pesan')) && (lcInput.includes('kuota') || lcInput.includes('paket data'))) {
            return "Tentu! Untuk melihat daftar harga dan memesan paket data, silakan klik tombol <b>'Lihat Detail'</b> pada layanan <b>Paket Data</b> di atas ya.";
        }
        if ((lcInput.includes('beli') || lcInput.includes('pesan')) && lcInput.includes('pulsa')) {
            return "Tentu! Untuk melihat daftar harga dan memesan pulsa, silakan klik tombol <b>'Lihat Detail'</b> pada layanan <b>Pulsa All Operator</b> di atas.";
        }
        if ((lcInput.includes('beli') || lcInput.includes('pesan')) && lcInput.includes('game')) {
            return "Siap! Untuk top up game, langsung saja klik tombol <b>'Lihat Detail'</b> pada layanan <b>Top Up Game</b> untuk melihat daftar harganya.";
        }
        if ((lcInput.includes('beli') || lcInput.includes('pesan')) && (lcInput.includes('listrik') || lcInput.includes('token'))) {
            return "Bisa, kak. Untuk membeli token listrik, silakan klik tombol <b>'Lihat Detail'</b> pada layanan <b>Token Listrik</b> di atas.";
        }
        if (lcInput.includes('mau') && (lcInput.includes('bayar') || lcInput.includes('tagihan'))) {
            return "Oke, untuk pembayaran tagihan, silakan klik tombol <b>'Lihat Detail'</b> pada layanan <b>Bayar Tagihan</b>.";
        }
        if (lcInput.includes('mau') && (lcInput.includes('servis') || lcInput.includes('perbaiki'))) {
            return "Tentu, kak. Untuk info detail layanan servis, silakan klik tombol <b>'Lihat Detail'</b> pada kartu <b>Servis HP</b> di atas.";
        }
        if (lcInput.includes('kuota') || lcInput.includes('paket data') || lcInput.includes('pulsa')) {
            return "Tentu, untuk info lengkap dan pemesanan pulsa/kuota, Anda bisa langsung klik tombol 'Lihat Detail' pada layanan terkait di atas atau hubungi admin kami.";
        }
        if (lcInput.includes('game')) {
            return "Untuk top up game, silakan klik tombol 'Lihat Detail' pada layanan Top Up Game untuk melihat daftar harga dan melakukan pemesanan.";
        }
        if (lcInput.includes('listrik') || lcInput.includes('bayar tagihan')) {
            return "Bisa. Untuk pembayaran tagihan atau pembelian token, klik 'Lihat Detail' pada layanan terkait di atas.";
        }
        if (lcInput.includes('servis') || lcInput.includes('rusak')) {
            return "Kami melayani berbagai macam perbaikan HP. Untuk detail lebih lanjut, klik 'Lihat Detail' pada layanan Servis HP atau chat langsung dengan admin ya.";
        }
        if (lcInput.includes('lokasi') || lcInput.includes('alamat')) {
            return "Lokasi kami di <b>Jl. Ray II Exferry No. 61, Beringin</b>. Silakan mampir!";
        }
        if (lcInput.includes('jam buka') || lcInput.includes('operasional')) {
            return "Kami buka setiap hari dari jam <b>08:00 pagi sampai 22:00 malam WITA</b>.";
        }

        return `Maaf, saya kurang mengerti pertanyaan Anda. Untuk pertanyaan yang lebih spesifik, silakan langsung hubungi admin kami di bawah ini:<br><br>${waLink}`;
    }
});