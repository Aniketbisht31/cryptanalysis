from utils.metrics import calculate_entropy

class AttackSimulator:
    @staticmethod
    def brute_force_weak_cipher(ciphertext: bytes):
        best_key = 0
        min_entropy = float('inf')
        
        for k in range(256):
            # Reverse of (b + key) % 256 ^ key is hard directly, but for small key space we just try all
            # Actually, to decrypt we need to reverse XOR then subtract
            pt = bytes([( (b ^ k) - k ) % 256 for b in ciphertext])
            ent = calculate_entropy(pt)
            if ent < min_entropy:
                min_entropy = ent
                best_key = k
        return best_key
