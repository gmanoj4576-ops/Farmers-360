from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Route to serve the login / signup page
@app.route('/')
def index():
    return render_template('login.html')

# Mock Endpoint for user login
@app.route('/api/login', methods=['POST'])
def api_login():
    data = request.get_json() or {}
    role = data.get('role')
    username = data.get('username') or data.get('phone')
    password = data.get('password')

    if not role or not username or not password:
        return jsonify({
            "success": False,
            "message": {
                "en": "Please provide role, username/phone and password.",
                "te": "దయచేసి పాత్ర (role), యూజర్ నేమ్/ఫోన్ మరియు పాస్‌వర్డ్ అందించండి."
            }
        }), 400

    # Simple validation rule for mockup testing
    if len(password) < 4:
        return jsonify({
            "success": False,
            "message": {
                "en": "Password must be at least 4 characters long.",
                "te": "పాస్‌వర్డ్ కనీసం 4 అక్షరాలు ఉండాలి."
            }
        }), 400

    # Success Response
    role_names_te = {
        "farmer": "రైతు",
        "worker": "కూలీ",
        "representative": "మహిళా ప్రతినిధి",
        "cattle_sheep_farmer": "పశువుల/గొర్రెల పెంపకందారుడు"
    }

    return jsonify({
        "success": True,
        "message": {
            "en": f"Welcome back, {username}! Logged in as {role.capitalize()}.",
            "te": "స్వాగతం, " + username + "! మీరు " + role_names_te.get(role, role) + " లాగిన్ అయ్యారు."
        },
        "user": {
            "username": username,
            "role": role
        }
    }), 200

# Mock Endpoint for user registration
@app.route('/api/register', methods=['POST'])
def api_register():
    data = request.get_json() or {}
    role = data.get('role')
    name = data.get('name')
    phone = data.get('phone')
    password = data.get('password')
    
    # Representative fields (Women Employment Support)
    rep_name = data.get('representativeName')
    rep_phone = data.get('representativePhone')

    if not role or not name or not phone or not password:
        return jsonify({
            "success": False,
            "message": {
                "en": "All fields (Role, Name, Phone, Password) are required.",
                "te": "అన్ని రంగాలు (పాత్ర, పేరు, ఫోన్ నెంబర్, పాస్‌వర్డ్) తప్పనిసరి."
            }
        }), 400

    if role == 'representative' and (not rep_name or not rep_phone):
        return jsonify({
            "success": False,
            "message": {
                "en": "Representative details are required for Women Support Mode.",
                "te": "మహిళా సహాయ మోడ్ కోసం ప్రతినిధి వివరాలు తప్పనిసరి."
            }
        }), 400

    # Mock register success
    return jsonify({
        "success": True,
        "message": {
            "en": "Registration successful! You can now log in.",
            "te": "నమోదు విజయవంతమైంది! మీరు ఇప్పుడు లాగిన్ అవ్వవచ్చు."
        }
    }), 200

if __name__ == '__main__':
    # Start local flask server
    app.run(host='0.0.0.0', port=5000, debug=True)
