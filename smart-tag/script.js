// --- 1. DOM Elements ko pakadna ---
const generateBtn = document.getElementById('btn-generate');
const downloadBtn = document.getElementById('btn-download');
const qrcodeContainer = document.getElementById('qrcode-container');
const previewItem = document.getElementById('preview-item');

const ownerNameInput = document.getElementById('owner-name');
const itemTypeSelect = document.getElementById('item-type');
const phoneNumberInput = document.getElementById('phone-number');

let qrCodeInstance = null;

// --- 2. Live Preview Change Selector ---
itemTypeSelect.addEventListener('change', () => {
    previewItem.textContent = itemTypeSelect.value;
});

// --- 3. QR Code Generation Logic ---
generateBtn.addEventListener('click', () => {
    const name = ownerNameInput.value.trim();
    const item = itemTypeSelect.value;
    const phone = phoneNumberInput.value.trim();

    // Basic Validation Check
    if (name === "" || phone === "") {
        alert("Please fill in your Name and WhatsApp Number first, Saim!");
        return;
    }

    if (phone.length < 10 || isNaN(phone)) {
        alert("Please enter a valid WhatsApp number in 923xxxxxxxx format without any spaces or symbols.");
        return;
    }

    // 🔗 Ek premium WhatsApp API link banana auto-message ke sath
    // Jab koi scan karega, uske paas yeh message auto-write ho jayega
    const customMessage = encodeURIComponent(`Hello, I found your lost asset:\n📦 Item: ${item}\n👤 Owner: ${name}\n\nPlease let me know how I can return it to you.`);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${phone}&text=${customMessage}`;

    // Container ko khali karna purane placeholder se
    qrcodeContainer.innerHTML = "";

    // 🚀 QR Code generation using qrcode.js library
    qrCodeInstance = new QRCode(qrcodeContainer, {
        text: whatsappUrl,
        width: 180,
        height: 180,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    // Button state change karna aur user ko visual boost dena
    generateBtn.textContent = "Tag Generated Successfully! ✨";
    generateBtn.style.backgroundColor = "#4ade80"; // Turn button green
    downloadBtn.disabled = false;

    // 3 seconds baad button text waapis normal karna
    setTimeout(() => {
        generateBtn.textContent = "Generate Smart Tag 🔥";
        generateBtn.style.backgroundColor = "#38bdf8";
    }, 3000);
});

// --- 4. Tag Download/Print Logic ---
downloadBtn.addEventListener('click', () => {
    // QR Code container ke andar jo canvas/image banti hai usko pick karna
    const qrImage = qrcodeContainer.querySelector('img');
    
    if (qrImage) {
        const imageUrl = qrImage.src;
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = `${ownerNameInput.value.trim() || 'Saim'}_SmartTag.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } else {
        alert("Something went wrong while downloading. Please generate the tag again.");
    }
});