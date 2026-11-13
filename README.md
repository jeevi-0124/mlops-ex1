Bone Density - Leg Measurement Project

Simple Flask app to input a leg bone T-score and get a predicted level (High / Normal / Low) with tailored suggestions.

Quick start

1. Create a virtualenv and install dependencies:

```bash
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

2. Run the app:

```bash
set FLASK_APP=app.py
flask run
```

3. Open http://127.0.0.1:5000 in your browser.

Notes
- Enter the measured T-score for the leg (numeric). The app classifies into Low (osteoporosis/osteopenia), Normal, or High.
- For critical/low cases the app gives dietary/exercise advice and a link to search for nearby specialists using the provided location.
