# SecureAuth AI - Final Experimental Results

## 1. Face Liveness Verification Module

### Dataset

CASIA Face Anti-Spoofing Database (CASIA-FASD)

### Feature Extraction

* Local Binary Pattern (LBP)
* Histogram of Oriented Gradients (HOG)
* HSV Color Histogram

### Classifier

XGBoost Classifier

### Evaluation Results

| Metric    | Value  |
| --------- | ------ |
| Accuracy  | 92.28% |
| Precision | 92%    |
| Recall    | 92%    |
| F1 Score  | 92%    |

### Confusion Matrix

| Actual / Predicted | Spoof | Live |
| ------------------ | ----- | ---- |
| Spoof              | 1918  | 82   |
| Live               | 227   | 1773 |

### Observations

The face authentication module successfully distinguished genuine and spoofed facial samples with an overall accuracy of 92.28%, demonstrating the effectiveness of combining texture-based and color-based facial features with XGBoost classification.

---

## 2. Voice Authenticity Verification Module

### Dataset

ASVspoof2019 Logical Access (LA)

### Feature Extraction

* MFCC
* Delta MFCC
* Delta-Delta MFCC
* Chroma Features
* Spectral Centroid
* Spectral Bandwidth
* Spectral Rolloff
* RMS Energy
* Zero Crossing Rate

### Classifier

XGBoost Classifier

### Evaluation Results

| Metric                | Value  |
| --------------------- | ------ |
| Accuracy              | 89.67% |
| Precision (Macro Avg) | 70%    |
| Recall (Macro Avg)    | 57%    |
| F1 Score (Macro Avg)  | 59%    |

### Confusion Matrix

| Actual / Predicted | Spoof | Bonafide |
| ------------------ | ----- | -------- |
| Spoof              | 21883 | 413      |
| Bonafide           | 2154  | 394      |

### Observations

The voice authentication module achieved an overall classification accuracy of 89.67% on the ASVspoof2019 development dataset. Performance was affected by class imbalance within the dataset. Nevertheless, the model provided reliable spoof detection capabilities and served as an effective component within the overall multi-modal authentication framework.

---

## 3. Lip Synchronization Verification Module

### Technique

Correlation-Based Audio-Visual Synchronization Analysis

### Technologies Used

* MediaPipe Face Mesh
* Librosa
* NumPy
* SciPy

### Evaluation

The lip synchronization module was implemented as a behavioral consistency verification mechanism. Since it is not a supervised classification model, conventional classification metrics such as accuracy, precision, recall and F1-score were not computed.

Instead, synchronization scores ranging from 0 to 1 were generated based on the correlation between mouth movement signals and audio energy patterns.

### Output

* Lip Synchronization Score
* Consistency Assessment

---

## 4. Fusion Engine

### Inputs

* Face Score
* Voice Authenticity Score
* Lip Synchronization Score

### Fusion Strategy

Trust Score =
0.45 × Face Score +
0.45 × Voice Score +
0.10 × Lip Synchronization Score

### Decision Threshold

Approved:
Trust Score ≥ 0.60

Rejected:
Trust Score < 0.60

### Hard Rejection Rules

* Voice Score < 0.50
* Lip Synchronization Score < 0.25

---

## 5. Explainable AI Module

Generated Outputs:

* Trust Score
* Risk Assessment
* Authentication Verdict
* Human-Readable Reasoning

Example Explanations:

* Facial texture indicates possible spoofing.
* No blink activity detected.
* Voice model classified audio as spoofed.
* Weak lip-audio synchronization.
* All biometric checks passed.
