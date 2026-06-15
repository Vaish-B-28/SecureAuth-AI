# Face Anti-Spoofing Experiments

## Experiment 1

Training Samples:

* Live: 3000
* Spoof: 3000

Model:

* XGBoost
* LBP + HOG + HSV Features

Results:

* Accuracy: 79.3%
* Precision: 80%
* Recall: 79%
* F1 Score: 79%

---

## Experiment 2

Training Samples:

* Live: 10000
* Spoof: 10000

Model:

* XGBoost
* LBP + HOG + HSV Features

Results:

* Accuracy: 92.28%
* Precision: 92%
* Recall: 92%
* F1 Score: 92%

Confusion Matrix:

[[1918, 82],
[227, 1773]]

Observation:

Increasing the training data significantly improved generalization performance and reduced false classifications on the independent test set.
