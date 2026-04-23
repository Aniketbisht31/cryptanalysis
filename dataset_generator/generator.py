import os
import random
import string
import pandas as pd
from typing import List, Tuple
from cipher_engine.ciphers import AESCipher, RC4Cipher, WeakCipher

def generate_random_text(length: int = 64) -> bytes:
    chars = string.ascii_letters + string.digits + " ,.!?"
    return ''.join(random.choice(chars) for _ in range(length)).encode()

def generate_dataset(num_samples: int = 1000) -> pd.DataFrame:
    dataset = []
    
    aes = AESCipher(os.urandom(32))
    rc4 = RC4Cipher(os.urandom(16))
    weak = WeakCipher(key=123)
    
    for _ in range(num_samples):
        pt = generate_random_text(64)
        
        # AES
        dataset.append({
            "plaintext": pt.hex(),
            "ciphertext": aes.encrypt(pt).hex(),
            "cipher_type": "AES",
            "weakness_level": 0
        })
        
        # RC4
        dataset.append({
            "plaintext": pt.hex(),
            "ciphertext": rc4.encrypt(pt).hex(),
            "cipher_type": "RC4",
            "weakness_level": 1
        })
        
        # Weak
        dataset.append({
            "plaintext": pt.hex(),
            "ciphertext": weak.encrypt(pt).hex(),
            "cipher_type": "WeakCustom",
            "weakness_level": 2
        })
        
    return pd.DataFrame(dataset)

if __name__ == "__main__":
    df = generate_dataset(100)
    os.makedirs("data", exist_ok=True)
    df.to_csv("data/cipher_dataset.csv", index=False)
    print("Dataset generated at data/cipher_dataset.csv")
