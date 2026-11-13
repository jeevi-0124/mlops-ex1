from flask import Flask, render_template, request
from urllib.parse import quote_plus
from model import predict_tscore

app = Flask(__name__, template_folder="templates")
app.secret_key = "bone-density-leg-demo"


@app.route('/', methods=['GET'])
def login():
    return render_template('login.html')


@app.route('/patient-details', methods=['GET'])
def patient_details():
    return render_template('patient_details.html')


@app.route('/predict', methods=['POST'])
def predict():
    name = request.form.get('name', '')
    age = request.form.get('age', '')
    gender = request.form.get('gender', '')
    contact = request.form.get('contact', '')
    symptoms = request.form.get('symptoms', '')
    pain_area = request.form.get('pain_area', '')
    injury_history = request.form.get('injury_history', '')
    medications = request.form.get('medications', '')
    walk_minutes = request.form.get('walk_minutes', '')
    tscore = request.form.get('tscore', '')
    location = request.form.get('location', '')

    result = predict_tscore(tscore, age)

    doctor_search = None
    if location:
        q = quote_plus(f"orthopedic doctor near {location}")
        doctor_search = f"https://www.google.com/maps/search/{q}"

    return render_template(
        'result.html',
        name=name,
        age=age,
        gender=gender,
        contact=contact,
        symptoms=symptoms,
        pain_area=pain_area,
        injury_history=injury_history,
        medications=medications,
        walk_minutes=walk_minutes,
        location=location,
        result=result,
        doctor_search=doctor_search,
    )


if __name__ == '__main__':
    app.run(debug=True)
