from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)  
model = joblib.load('cancer_model.pkl')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        
       
        features = np.array(data['features']).reshape(1, -1)
        
       
        prediction = model.predict(features)[0]
        probability = model.predict_proba(features)[0].max()
        
        result = "Malignant (Cancerous)" if prediction == 1 else "Benign (Safe)"
        
        return jsonify({
            'status': 'success',
            'prediction': result,
            'confidence': f"{round(probability * 100, 2)}%"
        })
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 400

if __name__ == '__main__':
    app.run(port=5000, debug=True)