# 🩺 Breast Cancer Detection & Analysis Web App

An end-to-end Machine Learning web application that predicts whether a breast tumor is **Malignant** (Cancerous) or **Benign** (Safe) based on medical cell measurements. 

This project covers the complete machine learning workflow: **Data Preprocessing**, **Model Training & Evaluation**, a **Flask REST API Backend**, and a modern **HTML/CSS/JS Frontend**.

---

## 📌 Features

* **High Accuracy ML Model:** Trained a `RandomForestClassifier` on the Wisconsin Breast Cancer Dataset, achieving **~97.37% accuracy**.
* **REST API Backend:** A lightweight **Flask** server that loads the serialized model (`joblib`) and exposes a `/predict` endpoint for real-time predictions.
* **Interactive Web Interface:** Clean, responsive UI built with HTML5, CSS3, and Vanilla JavaScript (`Fetch API`).
* **Instant Visual Feedback:** Color-coded diagnostic results with model confidence percentages.

---

## 🛠️ Tech Stack

* **Language:** Python 3, JavaScript (ES6+), HTML5, CSS3
* **Machine Learning & Data:** Scikit-Learn, Pandas, NumPy, Joblib
* **Backend Framework:** Flask, Flask-CORS
* **Tools & IDE:** VS Code, Jupyter Notebook / Google Colab

---

## 📁 Repository Structure

```text
├── Cancer_Data.csv      # Breast Cancer dataset used for training
├── cancer_model.pkl     # Saved/Serialized Trained Model
├── app.py               # Flask REST API Server
├── index.html           # Web Application Frontend Layout
├── style.css            # Frontend Styling
├── script.js            # Frontend JavaScript Logic (Fetch API)
└── README.md            # Project Documentation