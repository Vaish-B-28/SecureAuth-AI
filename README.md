# SecureAuth AI

## A Multi-Modal Explainable Media Authentication Framework

SecureAuth AI is a full-stack media authentication system designed to assess the authenticity and trustworthiness of digital media using facial, vocal and behavioral analysis.

The framework combines face liveness verification, voice authenticity assessment, lip synchronization analysis and explainable artificial intelligence to generate transparent trust scores and authentication reports.

---

## Project Overview

The rapid growth of synthetic media, replay attacks and AI-generated content has created significant challenges in digital media verification.

SecureAuth AI addresses this problem through a multi-modal authentication pipeline that evaluates media authenticity using:

- Face Liveness Verification
- Voice Authenticity Verification
- Lip Synchronization Assessment
- Multi-Modal Trust Score Fusion
- Explainable AI Reporting

The system produces an interpretable trust score and authentication verdict for uploaded media.

---

## Key Features

### Face Liveness Verification

Detects presentation attacks using handcrafted image features and machine learning.

Features Used:

- Local Binary Patterns (LBP)
- Histogram of Oriented Gradients (HOG)
- HSV Color Histograms
- Blink Detection using MediaPipe Face Mesh

Model:

- XGBoost Classifier

Dataset:

- CASIA-FASD

---

### Voice Authenticity Verification

Evaluates speech recordings to identify replay attacks and synthetic audio.

Features Used:

- MFCC
- Delta MFCC
- Delta-Delta MFCC
- Chroma Features
- Spectral Centroid
- Spectral Bandwidth
- Spectral Rolloff
- RMS Energy
- Zero Crossing Rate

Model:

- XGBoost Classifier

Dataset:

- ASVspoof 2019

---

### Lip Synchronization Assessment

Analyzes consistency between spoken audio and facial movements.

Technology:

- MediaPipe Face Mesh
- Audio-Visual Correlation

Output:

- Lip Synchronization Score

---

### Explainable AI Engine

Generates:

- Trust Score
- Risk Assessment
- Authentication Verdict
- Human-Readable Explanations

---

## System Architecture

Authentication Pipeline:

1. Upload Media
2. Face Liveness Verification
3. Voice Authenticity Analysis
4. Lip Synchronization Assessment
5. Trust Score Fusion
6. Explainable AI Report Generation

Trust Score Calculation:

Trust Score =
0.45 × Face Score +
0.45 × Voice Score +
0.10 × Lip Sync Score

Additional rejection rules are applied for highly suspicious media.

---

## Technology Stack

### Frontend

- React
- Vite
- React Router
- CSS

### Backend

- FastAPI
- Python 3.11

### Machine Learning

- XGBoost
- OpenCV
- MediaPipe
- Librosa
- NumPy
- Scikit-learn

---

## Datasets

### CASIA-FASD

Used for face anti-spoofing and liveness detection.

Reference:

CASIA Face Anti-Spoofing Database.

### ASVspoof 2019

Used for voice spoofing and replay attack detection.

Reference:

Automatic Speaker Verification Spoofing and Countermeasures Challenge.

---

## Dataset Setup

This project uses:

- CASIA Face Anti-Spoofing Database (CASIA-FASD)
- ASVspoof2019 Logical Access Dataset

Due to licensing and repository size limitations,
datasets are not included in this repository.

Please download them from their official sources and
place them inside the datasets/ directory.

## Experimental Results

### Face Authentication Module

| Metric | Value |
|----------|----------|
| Accuracy | 92.28% |
| Precision | 92.50% |
| Recall | 92.28% |
| F1 Score | 92.25% |

Confusion Matrix:

| | Predicted Live | Predicted Spoof |
|----|----|----|
| Actual Live | 1918 | 82 |
| Actual Spoof | 227 | 1773 |

---

### Voice Authentication Module

| Metric | Value |
|----------|----------|
| Accuracy | 89.67% |

Confusion Matrix:

| | Predicted Genuine | Predicted Spoof |
|----|----|----|
| Actual Genuine | 21883 | 413 |
| Actual Spoof | 2154 | 394 |

---

## Hardware and Software Environment

Operating System:

- Windows 11

Development Environment:

- Visual Studio Code

Programming Language:

- Python 3.11

---

## Project Screenshots

### Home Page

(Add screenshot here)

### Video Authentication

(Add screenshot here)

### Audio Authentication

(Add screenshot here)

### Authentication Report

(Add screenshot here)

---

## Future Work

Potential extensions include:

- Deepfake video detection
- Real-time browser extension deployment
- Blockchain-backed verification records
- Advanced explainability techniques
- Transformer-based multi-modal authentication

---

## Author

### Vaishnavi Vijay Balkawade

Roll Number:

23035010029

Programme:

B.Sc. (Honours) Data Science and Artificial Intelligence

Institution:

Indian Institute of Technology Guwahati

Trimester VIII

---

## Academic Disclaimer

This project was developed as part of the academic requirements for the B.Sc. (Honours) Data Science and Artificial Intelligence programme at IIT Guwahati.

The work is intended for educational and research purposes.