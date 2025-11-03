// =========================================
// 1. FUNGSI KERANJANG BELANJA (CART)
// =========================================
let cart = []; // Array global untuk menyimpan item di keranjang

const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountSpan = document.getElementById('cart-count');
const cartTotalAmount = document.getElementById('cart-total-amount');
const productGrid = document.querySelector('.product-grid');

// Fungsi untuk membuka/menutup sidebar keranjang
function toggleCart() {
    cartSidebar.classList.toggle('active');
    // Opsional: tambahkan/hapus overlay di body untuk fokus
    // document.body.classList.toggle('noscroll');
}

// Event listener untuk tombol keranjang dan tombol tutup
cartBtn.addEventListener('click', toggleCart);
closeCartBtn.addEventListener('click', toggleCart);

// Fungsi untuk menambahkan item ke keranjang
function addToCart(product) {
    // Cek apakah item sudah ada di keranjang
    const existingItem = cart.find(item => item.name === product.name);

    if (existingItem) {
        // Jika sudah ada, tambahkan kuantitas
        existingItem.quantity += 1;
    } else {
        // Jika belum ada, tambahkan item baru
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI(); // Update tampilan keranjang
    if (!cartSidebar.classList.contains('active')) {
        toggleCart(); // Buka sidebar jika belum terbuka
    }
}

// Fungsi untuk menghapus item dari keranjang
function removeFromCart(productName) {
    // Filter array cart untuk menghapus item dengan nama yang cocok
    cart = cart.filter(item => item.name !== productName);
    updateCartUI();
}

// Fungsi utama untuk mengupdate tampilan keranjang (UI)
function updateCartUI() {
    cartItemsContainer.innerHTML = ''; // Kosongkan isi keranjang saat ini
    let total = 0;

    if (cart.length === 0) {
        // Tampilkan pesan keranjang kosong jika tidak ada item
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your bag is empty. Start shopping now!</p>';
    } else {
        // Iterasi melalui item di keranjang
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            // Buat elemen HTML untuk setiap item
            const itemDiv = document.createElement('div');
            itemDiv.classList.add('cart-item');
            itemDiv.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)} x ${item.quantity} = $${itemTotal.toFixed(2)}</p>
                    <button class="remove-item-btn" data-name="${item.name}">Remove</button>
                </div>
            `;
            cartItemsContainer.appendChild(itemDiv);
        });
    }

    // Update jumlah item di ikon keranjang
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountSpan.textContent = totalItems;
    
    // Update total harga
    cartTotalAmount.textContent = `$${total.toFixed(2)}`;
    
    // Tambahkan event listener untuk tombol remove setelah elemen dibuat
    document.querySelectorAll('.remove-item-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const productName = e.target.dataset.name;
            removeFromCart(productName);
        });
    });
}

// Event listener untuk semua tombol "Add to Cart"
productGrid.addEventListener('click', (e) => {
    // Cek apakah yang diklik adalah tombol "Add to Cart"
    if (e.target.classList.contains('add-to-cart-btn')) {
        // Ambil elemen parent product-card
        const productCard = e.target.closest('.product-card');
        
        // Ambil data produk dari data-attribute di product-card
        const product = {
            name: productCard.dataset.name,
            price: parseFloat(productCard.dataset.price),
            image: productCard.dataset.image
        };
        
        addToCart(product);
    }
});


// =========================================
// 2. FUNGSI NAVIGASI MOBILE (HAMBURGER MENU)
// =========================================
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Ganti ikon hamburger menjadi 'X' (close)
    if (navLinks.classList.contains('active')) {
        menuBtn.innerHTML = '<i class="fas fa-times"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }
});

// Tutup menu saat link diklik (di mobile)
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            menuBtn.innerHTML = '<i class="fas fa-bars"></i>'; // Kembalikan ikon
        }
    });
});

// Inisialisasi tampilan keranjang saat halaman dimuat
document.addEventListener('DOMContentLoaded', updateCartUI);