# Sneha & Dhanush – Python Flask E-Invitation

A mobile-first, multi-section engagement invitation website inspired by the supplied reference video.

## Run locally (Windows)

1. Install Python 3.10 or newer.
2. Extract this ZIP folder.
3. Open Command Prompt inside the extracted `sneha_dhanush_invitation` folder.
4. Run:

```bash
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

5. Open `http://127.0.0.1:5000` in Chrome.

## Customize

Open `app.py` and edit the `INVITATION` dictionary:
- `partner_one`, `partner_two`
- `event_type`
- `date_iso`, `date_display`, `day`
- `time`
- `venue`, `address`, `map_url`
- `message`

The page uses Google Fonts from the internet. The visual design and animation are local CSS/JavaScript.

## Project structure

```text
sneha_dhanush_invitation/
├── app.py
├── requirements.txt
├── templates/
│   └── index.html
└── static/
    ├── css/style.css
    └── js/main.js
```

This is a starter implementation. Before public launch, test on multiple phones and replace the illustrated venue artwork with the couple's chosen custom artwork or licensed photography if desired.
