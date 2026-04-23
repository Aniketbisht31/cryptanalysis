import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader, Dataset
import pandas as pd
import numpy as np
import os
from models.cnn_model import CipherCNN
from dataset_generator.generator import generate_dataset

class CipherDataset(Dataset):
    def __init__(self, df):
        self.ciphertexts = [bytes.fromhex(c) for c in df['ciphertext']]
        self.labels = df['cipher_type'].map({"AES": 0, "RC4": 1, "WeakCustom": 2}).values
        
    def __len__(self):
        return len(self.ciphertexts)
    
    def __getitem__(self, idx):
        ct = list(self.ciphertexts[idx])
        # Pad or truncate to 64 bytes
        if len(ct) < 64:
            ct += [0] * (64 - len(ct))
        else:
            ct = ct[:64]
        return torch.tensor(ct), torch.tensor(self.labels[idx])

def train_model(epochs=10):
    print("Generating training data...")
    df = generate_dataset(2000)
    dataset = CipherDataset(df)
    loader = DataLoader(dataset, batch_size=32, shuffle=True)
    
    model = CipherCNN(num_classes=3)
    criterion = nn.CrossEntropyLoss()
    optimizer = optim.Adam(model.parameters(), lr=0.001)
    
    print("Starting training...")
    for epoch in range(epochs):
        total_loss = 0
        correct = 0
        for cts, labels in loader:
            optimizer.zero_grad()
            outputs = model(cts)
            loss = criterion(outputs, labels)
            loss.backward()
            optimizer.step()
            total_loss += loss.item()
            
            _, predicted = torch.max(outputs.data, 1)
            correct += (predicted == labels).sum().item()
            
        print(f"Epoch {epoch+1}/{epochs}, Loss: {total_loss/len(loader):.4f}, Acc: {correct/len(dataset):.4f}")
    
    os.makedirs("models/weights", exist_ok=True)
    torch.save(model.state_dict(), "models/weights/cipher_cnn.pth")
    print("Model saved to models/weights/cipher_cnn.pth")

if __name__ == "__main__":
    train_model()
