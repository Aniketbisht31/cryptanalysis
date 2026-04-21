# AI-Powered Cryptanalysis Research Tool (Project Alpha-Shield)

## 🛡️ Overview
This prototype demonstrates the application of Deep Learning (CNN/LSTM) in identifying cryptographic algorithms and detecting structural weaknesses in stream and block ciphers. Developed as a defensive research platform, it focuses on automated vulnerability detection and cryptographic posture assessment.

## 🚀 Features
- **Cipher Engine**: Implementation of AES-256, RC4, and a custom Weak Substitution-Permutation cipher.
- **Neural Classifier**: 1D-CNN architecture trained to distinguish between high-entropy (AES) and patterned (Weak) ciphers.
- **Spectral Analysis**: Real-time byte frequency distribution and Shannon entropy calculation.
- **Attack Simulation**: Automated brute-force detection for low-entropy keys.
- **Visual Dashboard**: Premium React-based UI for real-time analysis and explainability.

## 🏗️ Architecture
```mermaid
graph TD
    User((User)) -->|Plaintext| FE[React Dashboard]
    FE -->|API Request| BE[FastAPI Server]
    
    subgraph Backend
        BE --> CE[Cipher Engine]
        BE --> AM[AI Analysis Module]
        BE --> AS[Attack Simulator]
        
        CE -->|AES/RC4/Weak| CT[Ciphertext]
        AM -->|1D-CNN| CL[Classification]
        AS -->|Entropy Check| VS[Vulnerability Score]
    end
```

## 📊 Evaluation Metrics
- **Accuracy**: >95% for Weak vs Strong classification.
- **Latency**: <50ms for real-time analysis.
- **Entropy**: Shannon entropy visualization per byte.

## 📋 Setup Instructions
...

### Prerequisites
- Python 3.10+
- Node.js 18+

### Backend Setup
1. Create a virtual environment:
   ```bash
   python -m venv venv
   # Windows
   .\venv\Scripts\activate
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Train the neural engine:
   ```bash
   python models/trainer.py
   ```
4. Start the API server:
   ```bash
   python main.py
   ```

### Frontend Setup
1. Navigate to directory: `cd frontend`
2. Install packages: `npm install`
3. Start dev server: `npm run dev`

## 🔬 Methodology
The system treats ciphertext as raw signal data. High-quality ciphers like AES produce outputs indistinguishable from white noise. Weak ciphers exhibit linear correlations and frequency biases which the CNN identifies as "features".

---
**Defense Research Prototype // Project Alpha-Shield**
