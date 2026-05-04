from flask import Flask, send_from_directory

app = Flask(__name__)

# Serve the main HTML file at the root URL
@app.route('/')
def index():
    return send_from_directory('.', 'bhulekh.html')

# Serve CSS files from the css folder
@app.route('/css/<path:filename>')
def serve_css(filename):
    return send_from_directory('css', filename)

# Serve JS files from the js folder
@app.route('/js/<path:filename>')
def serve_js(filename):
    return send_from_directory('js', filename)

# Serve the HTML folder directly as a fallback if needed
@app.route('/html/<path:filename>')
def serve_html(filename):
    return send_from_directory('html', filename)

if __name__ == '__main__':
    # Run the Flask app on port 5000
    app.run(debug=True, host='0.0.0.0', port=5000)
