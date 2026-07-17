// Import ethers (CDN version used in HTML)
let provider;
let signer;
let contract;

// ✅ Your contract details
const contractAddress = "0xD5511cE392E673050A6c1648Fb787B73F3a26bD3";

const contractABI = [
  {
    inputs: [
      { internalType: "string", name: "_id", type: "string" },
      { internalType: "string", name: "_name", type: "string" },
      { internalType: "string", name: "_manufacturer", type: "string" }
    ],
    name: "addProduct",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function"
  },
  {
    inputs: [],
    name: "owner",
    outputs: [{ internalType: "address", name: "", type: "address" }],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [
      { internalType: "string", name: "_id", type: "string" }
    ],
    name: "verifyProduct",
    outputs: [
      { internalType: "string", name: "", type: "string" },
      { internalType: "string", name: "", type: "string" },
      { internalType: "uint256", name: "", type: "uint256" },
      { internalType: "bool", name: "", type: "bool" }
    ],
    stateMutability: "view",
    type: "function"
  }
];

// 🦊 Connect Wallet
async function connectWallet() {
  if (!window.ethereum) {
    alert("Install MetaMask");
    return;
  }

  provider = new ethers.BrowserProvider(window.ethereum);
  await provider.send("eth_requestAccounts", []);
  signer = await provider.getSigner();

  contract = new ethers.Contract(contractAddress, contractABI, signer);

  alert("Wallet Connected ✅");
}

// ➕ Add Product
async function addProduct(id, name, manufacturer) {
  try {
    const tx = await contract.addProduct(id, name, manufacturer);
    await tx.wait();
    alert("Product Added ✅");
  } catch (err) {
    console.error(err);
  }
}

// 🔍 Verify Product
async function verifyProduct(id) {
  try {
    const result = await contract.verifyProduct(id);

    return {
      name: result[0],
      manufacturer: result[1],
      timestamp: Number(result[2]),
      isValid: result[3]
    };
  } catch (err) {
    console.error(err);
  }
}