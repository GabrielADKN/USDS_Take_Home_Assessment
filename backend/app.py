from flask import Flask, jsonify
from flask_cors import CORS
from analysis import analyze  # <- This is your main analytics function

# Create Flask application instance
app = Flask(__name__)
CORS(app)

# API route to serve analytics data as JSON
@app.route("/api/analysis")
def get_analysis():
    """
    GET endpoint for the frontend to retrieve all agency analytics.
    Returns a JSON array with metrics for each agency.
    """
    return jsonify(analyze())

# Run the app
if __name__ == "__main__":
    app.run(debug=True)
