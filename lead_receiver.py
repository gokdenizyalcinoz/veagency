import csv
import json
import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime

app = Flask(__name__)
# Restrict CORS to your actual domain in production
# e.g. CORS(app, origins=["https://yourdomain.com"])
CORS(app, origins=["http://localhost", "http://127.0.0.1", "null"])

LEADS_FILE = 'leads_captured.csv'

def initialize_csv():
    if not os.path.exists(LEADS_FILE):
        with open(LEADS_FILE, mode='w', newline='') as f:
            writer = csv.writer(f)
            writer.writerow(['Timestamp', 'Email', 'GTV', 'Leakage', 'Efficiency', 'ROI', 'TopRep'])

@app.route('/webhook', methods=['POST'])
def handle_webhook():
    data = request.json
    if not data:
        return jsonify({"status": "error", "message": "No data received"}), 400
    
    if not data.get('client_email'):
        return jsonify({"status": "error", "message": "Missing email"}), 400
    
    with open(LEADS_FILE, mode='a', newline='') as f:
        writer = csv.writer(f)
        writer.writerow([
            datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            data.get('client_email'),
            data.get('gtv'),
            data.get('leakage'),
            data.get('efficiency'),
            data.get('roi'),
            data.get('topRep')
        ])
    
    return jsonify({"status": "success", "message": "Lead captured by Nexus"}), 200

if __name__ == '__main__':
    initialize_csv()
    port = int(os.environ.get("PORT", 5000))
    print(f"--- NEXUS LEAD RECEIVER ACTIVE ---")
    print(f"Listening on port {port}")
    app.run(host='0.0.0.0', port=port)
