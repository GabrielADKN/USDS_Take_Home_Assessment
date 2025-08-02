from flask import Flask, jsonify
from flask_cors import CORS
from analysis import analyze

app = Flask(__name__)
CORS(app)

@app.route("/api/analysis")
def get_analysis():
    return jsonify(analyze())

if __name__ == "__main__":
    app.run(debug=True)
