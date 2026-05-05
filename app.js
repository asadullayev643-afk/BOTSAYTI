const tg = window.Telegram.WebApp;
tg.expand();

let currentOrder = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    initUser();
});

function initUser() {
    if (tg.initDataUnsafe.user) {
        document.getElementById('user-name').innerText = tg.initDataUnsafe.user.first_name;
        document.getElementById('user-id').innerText = 'ID: ' + tg.initDataUnsafe.user.id;
        if (tg.initDataUnsafe.user.photo_url) {
            document.getElementById('user-photo').src = tg.initDataUnsafe.user.photo_url;
        }
    }
}

async function loadProducts() {
    try {
        const response = await fetch('api.php?action=get_products');
        const products = await response.json();
        
        renderProducts(products);
    } catch (e) {
        console.error("Failed to load products", e);
    }
}

function renderProducts(products) {
    const grids = {
        'gift': document.getElementById('gifts-grid'),
        'premium': document.getElementById('premium-grid'),
        'stars': document.getElementById('stars-grid')
    };

    // Clear grids
    Object.values(grids).forEach(g => g.innerHTML = '');

    products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card animate-fade';
        card.innerHTML = `
            <div class="product-img">
                <img src="${p.image}" alt="${p.name}">
            </div>
            <div class="product-title">${p.name}</div>
            <div class="product-price">
                <i class="fas fa-gem"></i> ${p.price_ton} TON
                <span class="product-price-sub">≈ $${(p.price_ton * 5.5).toFixed(2)}</span>
            </div>
            <button class="buy-btn" onclick="buyProduct(${p.id})">Sotib olish</button>
        `;
        
        if (grids[p.type]) {
            grids[p.type].appendChild(card);
        }
    });
}

function switchPage(pageId, el) {
    // Nav items
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    el.classList.add('active');

    // Pages
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId + '-page').classList.add('active');
}

async function buyProduct(productId) {
    tg.HapticFeedback.impactOccurred('medium');
    
    try {
        const response = await fetch('api.php?action=create_order', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                product_id: productId,
                user_id: tg.initDataUnsafe.user ? tg.initDataUnsafe.user.id : 0
            })
        });
        
        const data = await response.json();
        if (data.success) {
            showModal(data.order);
        } else {
            alert(data.error || "Xatolik yuz berdi");
        }
    } catch (e) {
        alert("Server bilan aloqa uzildi");
    }
}

function showModal(order) {
    currentOrder = order;
    document.getElementById('pay-price').innerText = order.price_ton;
    document.getElementById('target-address').innerText = order.wallet;
    document.getElementById('target-memo').innerText = order.memo;
    
    // Generate QR (placeholder or use a library)
    document.getElementById('qr-container').innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=ton://transfer/${order.wallet}?amount=${order.price_ton * 1000000000}&text=${order.memo}" />`;
    
    document.getElementById('payment-modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('payment-modal').style.display = 'none';
}

function copyAddress() {
    const addr = document.getElementById('target-address').innerText;
    navigator.clipboard.writeText(addr);
    tg.showScanQrPopup({text: "Manzil nusxalandi"});
    setTimeout(() => tg.closeScanQrPopup(), 1000);
}

function copyMemo() {
    const memo = document.getElementById('target-memo').innerText;
    navigator.clipboard.writeText(memo);
    alert("MEMO nusxalandi! To'lovda albatta ishlating.");
}

async function checkPaymentStatus() {
    if (!currentOrder) return;
    
    const btn = event.target;
    btn.innerText = "Tekshirilmoqda...";
    btn.disabled = true;

    try {
        const response = await fetch(`api.php?action=check_order&id=${currentOrder.id}`);
        const data = await response.json();
        
        if (data.status === 'completed') {
            alert("To'lov qabul qilindi! Mahsulot tez orada yuboriladi.");
            closeModal();
            loadProducts();
        } else {
            alert("To'lov hali topilmadi. Biroz kuting va qayta urinib ko'ring.");
        }
    } catch (e) {
        alert("Xatolik!");
    } finally {
        btn.innerText = "To'lovni tekshirish";
        btn.disabled = false;
    }
}
