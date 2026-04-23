from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from cipher_engine.ciphers import encrypt_data
from utils.metrics import calculate_entropy, byte_frequency
import torch
import os
from models.cnn_model import CipherCNN

router = APIRouter()

class EncryptRequest(BaseModel):
    plaintext: str
    cipher_type: str

class AnalyzeRequest(BaseModel):
    ciphertext_hex: str

@router.post("/encrypt")
def encrypt(req: EncryptRequest):
    try:
        ct = encrypt_data(req.cipher_type, req.plaintext.encode())
        return {"ciphertext_hex": ct.hex(), "entropy": calculate_entropy(ct)}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/analyze")
def analyze(req: AnalyzeRequest):
    try:
        ct = bytes.fromhex(req.ciphertext_hex)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid hex string")
    
    ent = calculate_entropy(ct)
    freq = byte_frequency(ct)
    
    model = CipherCNN()
    weights_path = "models/weights/cipher_cnn.pth"
    if os.path.exists(weights_path):
        model.load_state_dict(torch.load(weights_path))
    
    model.eval()
    with torch.no_grad():
        # Prepare input: pad/truncate to 64 bytes
        data = list(ct)
        if len(data) < 64:
            data += [0] * (64 - len(data))
        else:
            data = data[:64]
            
        t = torch.tensor(data).unsqueeze(0)
        pred = model(t)
        probs = torch.nn.functional.softmax(pred, dim=1)[0].tolist()
    
    classes = ["AES", "RC4", "WeakCustom"]
    predicted_class = classes[torch.argmax(pred).item()]
    
    return {
        "entropy": ent,
        "byte_frequency": freq,
        "predicted_cipher": predicted_class,
        "prediction_probabilities": {c: p for c, p in zip(classes, probs)},
        "is_trained": os.path.exists(weights_path)
    }
