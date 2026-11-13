def predict_tscore(tscore, age=None):
    try:
        t = float(tscore)
    except Exception:
        return {
            "level": "Unknown",
            "label": "Invalid input",
            "critical": False,
            "advice": ["Please enter a numeric T-score value."]
        }

    advice = []
    critical = False

    if t <= -2.5:
        level = "Low"
        label = "Osteoporosis (high fracture risk)"
        critical = True
        advice = [
            "Diet: Increase calcium (aim ~1000-1300 mg/day) and vitamin D (800-2000 IU/day).",
            "Food: dairy, leafy greens, fortified foods, oily fish.",
            "Exercise: supervised weight-bearing and resistance exercises for legs (squats, lunges, heel raises).",
            "Medication: discuss prescription options with a specialist if confirmed.",
            "Scan: recommend DEXA for confirmation; X-ray/MRI if localized severe pain."
        ]
    elif -2.5 < t < -1.0:
        level = "Low"
        label = "Osteopenia (reduced density)"
        advice = [
            "Diet: Ensure enough calcium and vitamin D; balanced protein intake.",
            "Exercise: progressive weight-bearing leg exercises and balance training.",
            "Monitoring: repeat DEXA as advised by clinician."
        ]
    elif t >= 2.5:
        level = "High"
        label = "High bone density"
        advice = [
            "High BMD can be benign or related to conditions like osteopetrosis; consult a specialist if unsure.",
            "Avoid excessive calcium supplementation without testing; maintain healthy activity."
        ]
    else:
        level = "Normal"
        label = "Normal bone density"
        advice = [
            "Maintain balanced diet with calcium and vitamin D.",
            "Keep doing regular weight-bearing leg exercises and mobility work.",
            "Fall prevention and periodic checkups as appropriate."
        ]

    return {
        "level": level,
        "label": label,
        "critical": critical,
        "advice": advice
    }
