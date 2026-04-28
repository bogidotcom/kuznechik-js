const { Kuznechik, transformL, gfMul } = require('../src/index');

function toHex(arr) {
    return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
}

function fromHex(hex) {
    let arr = new Uint8Array(hex.length / 2);
    for (let i = 0; i < hex.length; i += 2) {
        arr[i / 2] = parseInt(hex.substr(i, 2), 16);
    }
    return arr;
}

const v0 = new Uint8Array(16);
v0[15] = 1;
console.log("gfMul(148, 148): ", gfMul(148, 148).toString(16));
console.log("C1 (L(0...01)): ", toHex(transformL(v0)));

// RFC 7801 Test Vector
const keyHex = "8899aabbccddeeff0011223344556677fedcba98765432100123456789abcdef";
const plaintextHex = "112233445566778899aabbccddeeff00";
const expectedCiphertextHex = "15d7ec6e9cbef6e011df8f1f5997e5e3";

const key = fromHex(keyHex);
const plaintext = fromHex(plaintextHex);
const cipher = new Kuznechik(key);

console.log("\nRound Keys:");
cipher.roundKeys.forEach((k, i) => {
    console.log(`K${i+1}: ${toHex(k)}`);
});

const ciphertext = cipher.encrypt(plaintext);
console.log("\nPlaintext:  ", plaintextHex);
console.log("Ciphertext: ", toHex(ciphertext));
console.log("Expected:   ", expectedCiphertextHex);

if (toHex(ciphertext) === expectedCiphertextHex) {
    console.log("SUCCESS: Encryption matches test vector");
} else {
    console.log("FAILURE: Encryption mismatch");
}

const decrypted = cipher.decrypt(ciphertext);
console.log("Decrypted:  ", toHex(decrypted));
