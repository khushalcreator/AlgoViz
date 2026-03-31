from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

# In-memory storage for simplicity, but could be SQLite for persistence across restarts
scores_db = {
    # 'bubbleSort': [{'name': 'Alice', 'score': 100}, ...]
}

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/scores/<algorithm>', methods=['GET'])
def get_scores(algorithm):
    scores = scores_db.get(algorithm, [])
    # Sort descending by score
    scores.sort(key=lambda x: x['score'], reverse=True)
    return jsonify(scores[:10])

@app.route('/api/score', methods=['POST'])
def submit_score():
    data = request.json
    algorithm = data.get('algorithm')
    name = data.get('name')
    score = data.get('score')

    if not algorithm or not name or score is None:
        return jsonify({'error': 'Missing fields'}), 400

    if algorithm not in scores_db:
        scores_db[algorithm] = []

    scores_db[algorithm].append({'name': name, 'score': score})
    return jsonify({'message': 'Score saved successfully'}), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)
