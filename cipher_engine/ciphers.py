from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from cryptography.hazmat.backends import default_backend
import os

class AESCipher:
    def __init__(self, key=None):
        self.key = key or os.urandom(32)
        
    def encrypt(self, plaintext: bytes) -> bytes:
        iv = os.urandom(16)
        cipher = Cipher(algorithms.AES(self.key), modes.CBC(iv), backend=default_backend())
        encryptor = cipher.encryptor()
        pad_len = 16 - (len(plaintext) % 16)
        padded = plaintext + bytes([pad_len] * pad_len)
        return iv + encryptor.update(padded) + encryptor.finalize()

class RC4Cipher:
    def __init__(self, key: bytes):
        self.key = key
        self.S = list(range(256))
        j = 0
        for i in range(256):
            j = (j + self.S[i] + key[i % len(key)]) % 256
            self.S[i], self.S[j] = self.S[j], self.S[i]

    def encrypt(self, plaintext: bytes) -> bytes:
        i = j = 0
        res = []
        S = self.S.copy()
        for char in plaintext:
            i = (i + 1) % 256
            j = (j + S[i]) % 256
            S[i], S[j] = S[j], S[i]
            k = S[(S[i] + S[j]) % 256]
            res.append(char ^ k)
        return bytes(res)

class WeakCipher:
    """A weak substitution-permutation network for educational cryptanalysis"""
    def __init__(self, key: int = 42):
        self.key = key % 256
        
    def encrypt(self, plaintext: bytes) -> bytes:
        # Simple Caesar + XOR combination which preserves patterns heavily
        return bytes([(b + self.key) % 256 ^ self.key for b in plaintext])

def encrypt_data(cipher_type: str, plaintext: bytes, key: bytes = None) -> bytes:
    if cipher_type == "AES":
        return AESCipher(key if key and len(key) in (16,24,32) else None).encrypt(plaintext)
    elif cipher_type == "RC4":
        return RC4Cipher(key or os.urandom(16)).encrypt(plaintext)
    elif cipher_type == "WeakCustom":
        return WeakCipher(key[0] if key else 42).encrypt(plaintext)
    else:
        raise ValueError("Unknown cipher type")
