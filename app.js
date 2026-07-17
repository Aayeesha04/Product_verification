/* ==============================
   1. BLOCKCHAIN CONFIGURATION
   ============================== */
const contractAddress = "0xD5511cE392E673050A6c1648Fb787B73F3a26bD3";
const contractABI = [
    {
        "inputs": [
            { "internalType": "string", "name": "_id", "type": "string" },
            { "internalType": "string", "name": "_name", "type": "string" },
            { "internalType": "string", "name": "_manufacturer", "type": "string" }
        ],
        "name": "addProduct",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "string", "name": "_id", "type": "string" }],
        "name": "verifyProduct",
        "outputs": [
            { "internalType": "string", "name": "", "type": "string" },
            { "internalType": "string", "name": "", "type": "string" },
            { "internalType": "uint256", "name": "", "type": "uint256" },
            { "internalType": "bool", "name": "", "type": "bool" }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];

let contract;

// 🦊 POPUP METAMASK & CONNECT
async function connectBlockchain() {
    const resultBox = document.getElementById("result");
    if (window.ethereum) {
        try {
            // This line triggers the MetaMask popup
            const provider = new ethers.BrowserProvider(window.ethereum);
            await provider.send("eth_requestAccounts", []);
            const signer = await provider.getSigner();
            
            contract = new ethers.Contract(contractAddress, contractABI, signer);
            
            resultBox.innerHTML = "Connected to Blockchain ✅";
            resultBox.style.color = "#22c55e";
        } catch (error) {
            resultBox.innerHTML = "❌ Connection Denied";
            console.error(error);
        }
    } else {
        alert("Please install MetaMask!");
    }
}

// Run connection on page load
window.onload = connectBlockchain;

/* ==============================
   2. VERIFY PRODUCT FUNCTION
   ============================== */
async function verifyProduct() {
    const id = document.getElementById("productId").value.trim();
    const resultBox = document.getElementById("result");

    if (!id) {
        resultBox.innerHTML = "⚠️ Enter Product ID";
        return;
    }

    try {
        resultBox.innerHTML = "⏳ Verifying...";
        const data = await contract.verifyProduct(id);
        const isGenuine = data[3];

        if (isGenuine) {
            resultBox.innerHTML = `✅ GENUINE PRODUCT <br> Name: ${data[0]} <br> Brand: ${data[1]}`;
            resultBox.style.background = "#16a34a";
        } else {
            resultBox.innerHTML = "❌ Counterfeit / Not Found";
            resultBox.style.background = "#dc2626";
        }
        resultBox.style.color = "#fff";
    } catch (err) {
        resultBox.innerHTML = "❌ Blockchain Error";
        console.error(err);
    }
}

/* ==============================
   3. QR SCANNER INTEGRATION
   ============================== */
let scanner;
document.getElementById("startScan").onclick = function() {
    const reader = document.getElementById("reader");
    if (scanner) {
        scanner.stop();
        scanner = null;
        reader.style.display = "none";
        this.innerText = "📷 Start QR Scan";
        return;
    }

    reader.style.display = "block";
    this.innerText = "🛑 Stop Scan";
    scanner = new Html5QrcodeScanner("reader", { fps: 10, qrbox: 250 });
    
    scanner.render((text) => {
        document.getElementById("productId").value = text;
        verifyProduct();
        scanner.clear();
        scanner = null;
        reader.style.display = "none";
        this.innerText = "📷 Start QR Scan";
    });
};