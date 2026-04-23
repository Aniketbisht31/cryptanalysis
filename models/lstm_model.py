import torch
import torch.nn as nn

class CipherLSTM(nn.Module):
    def __init__(self, num_classes=3):
        super(CipherLSTM, self).__init__()
        self.lstm = nn.LSTM(input_size=1, hidden_size=32, num_layers=1, batch_first=True)
        self.fc = nn.Linear(32, num_classes)

    def forward(self, x):
        x = x.unsqueeze(-1).float() / 255.0
        out, _ = self.lstm(x)
        out = out[:, -1, :]
        out = self.fc(out)
        return out
