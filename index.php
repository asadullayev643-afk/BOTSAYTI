<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>xStar UZ - Telegram Gifts</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <script src="https://telegram.org/js/telegram-web-app.js"></script>
</head>
<body>
    <div id="app">
        <!-- Header -->
        <header class="container">
            <div class="logo">xStar UZ</div>
            <div class="user-info">
                <span id="user-balance">0.00 TON</span>
            </div>
        </header>

        <!-- Main Content -->
        <main class="container">
            <!-- Tabs / Categories -->
            <div class="categories">
                <div class="category active" onclick="switchTab('gifts')">Barchasi</div>
                <div class="category" onclick="switchTab('premium')">Premium</div>
                <div class="category" onclick="switchTab('stars')">Stars</div>
                <div class="category" onclick="switchTab('rent')">Ijara</div>
            </div>

            <!-- Page Sections -->
            <div id="gifts-page" class="page active">
                <div class="product-grid" id="gifts-grid">
                    <!-- Products will be loaded here -->
                </div>
            </div>

            <div id="premium-page" class="page">
                <div class="product-grid" id="premium-grid">
                    <!-- Premium items -->
                </div>
            </div>

            <div id="stars-page" class="page">
                <div class="product-grid" id="stars-grid">
                    <!-- Stars items -->
                </div>
            </div>

            <div id="profile-page" class="page">
                <div class="profile-card">
                    <img id="user-photo" src="" alt="">
                    <h2 id="user-name">Foydalanuvchi</h2>
                    <p id="user-id">ID: 00000000</p>
                </div>
                <div class="stats">
                    <div class="stat-item">
                        <span>Buyurtmalar</span>
                        <strong id="order-count">0</strong>
                    </div>
                </div>
            </div>
        </main>

        <!-- Bottom Navigation -->
        <nav class="bottom-nav">
            <div class="nav-item active" onclick="switchPage('gifts', this)">
                <i class="fas fa-home"></i>
                <span>Uy</span>
            </div>
            <div class="nav-item" onclick="switchPage('premium', this)">
                <i class="fas fa-star"></i>
                <span>Premium</span>
            </div>
            <div class="nav-item" onclick="switchPage('stars', this)">
                <i class="fas fa-sun"></i>
                <span>Stars</span>
            </div>
            <div class="nav-item" onclick="switchPage('gifts', this)">
                <i class="fas fa-gift"></i>
                <span>Gifts</span>
            </div>
            <div class="nav-item" onclick="switchPage('profile', this)">
                <i class="fas fa-user"></i>
                <span>Profil</span>
            </div>
        </nav>

        <!-- Payment Modal -->
        <div id="payment-modal" class="modal-overlay">
            <div class="modal">
                <div class="modal-title">To'lov qilish</div>
                <div id="payment-details">
                    <p>Narxi: <span id="pay-price">0.00</span> TON</p>
                    <div class="qr-code" id="qr-container">
                        <!-- QR Code -->
                    </div>
                    <div class="address-box">
                        <small>Hamyon manzili:</small>
                        <div class="copy-box" onclick="copyAddress()">
                            <span id="target-address">...</span>
                            <i class="fas fa-copy"></i>
                        </div>
                    </div>
                    <div class="memo-box">
                        <small>Izoh (MEMO) - MAJBURIY:</small>
                        <div class="copy-box highlight" onclick="copyMemo()">
                            <span id="target-memo">...</span>
                            <i class="fas fa-copy"></i>
                        </div>
                    </div>
                    <button class="buy-btn" onclick="checkPaymentStatus()">To'lovni tekshirish</button>
                    <button class="buy-btn secondary" style="background: transparent; border: 1px solid var(--border-color); margin-top: 5px;" onclick="closeModal()">Yopish</button>
                </div>
            </div>
        </div>
    </div>

    <script src="app.js"></script>
</body>
</html>
