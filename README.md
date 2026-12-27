\# GlowMatch

Your beauty. Your budget. Your perfect match.



A skincare recommendation web app for beginners.



\*\*Live demo:\*\* https://glowmatch-mdxi.onrender.com

(free hosting, so the first load may take about a minute)



\## Screenshots

!\[Ingredient explorer](screenshots/ingredients.png)

!\[Quiz results](screenshots/quiz.png)

!\[Dashboard](screenshots/dashboard.png)



\## Features

\- Beauty quiz with explained recommendations

\- Product search, filters, sorting and comparison

\- Budget finder and ingredient explorer

\- Wishlist and dashboard



\## Tech stack

React, Vite, Tailwind CSS, Python, Flask, SQLite, Render



\## How it works

Flask reads products from SQLite and sends them to React. The quiz filters by budget, category and ingredient preference, then ranks by goal and skin feel.



\## Run locally (Windows)

Backend:



&#x20;   cd backend

&#x20;   python -m venv venv

&#x20;   venv\\Scripts\\python.exe -m pip install -r requirements.txt

&#x20;   venv\\Scripts\\python.exe app.py



Frontend (new terminal):



&#x20;   cd frontend

&#x20;   npm install

&#x20;   npm run dev



\## Limitations

\- Sample products, not real brands

\- Wishlist and quiz answers are saved only in your browser

\- Preference-based suggestions, not medical advice







