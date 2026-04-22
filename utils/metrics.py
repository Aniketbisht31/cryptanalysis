import numpy as np
from collections import Counter
import math

def calculate_entropy(data: bytes) -> float:
    if not data:
        return 0.0
    freq = Counter(data)
    probs = [count / len(data) for count in freq.values()]
    return -sum(p * math.log2(p) for p in probs)

def byte_frequency(data: bytes) -> list:
    freq = np.zeros(256)
    for b in data:
        freq[b] += 1
    if len(data) > 0:
        return (freq / len(data)).tolist()
    return freq.tolist()

def text_to_bytes(text_hex: str) -> bytes:
    try:
        return bytes.fromhex(text_hex)
    except:
        return b""
