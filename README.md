<h1 align="center">🧪 Chemical Equipment Parameter Visualizer</h1>
<h3 align="center">Hybrid Web + Desktop Application</h3>

<hr>

<h2>📌 Project Overview</h2>

<p>
This project is a full-stack Hybrid Application that runs both as a 
<b>Web Application</b> and a <b>Desktop Application</b>, connected to a common 
<b>Django REST Framework backend</b>.
</p>

<p>
Users can upload a CSV file containing chemical equipment parameters. 
The backend processes the data using Pandas, computes summary statistics, 
and returns analytics that are visualized in both the web and desktop interfaces.
</p>

<hr>

<h2>🏗 Tech Stack</h2>

<table border="1" cellpadding="8" cellspacing="0">
<tr>
<th>Layer</th>
<th>Technology</th>
<th>Purpose</th>
</tr>
<tr>
<td><b>Frontend (Web)</b></td>
<td>React.js + Chart.js</td>
<td>Display data tables and charts</td>
</tr>
<tr>
<td><b>Frontend (Desktop)</b></td>
<td>PyQt5 + Matplotlib</td>
<td>Desktop visualization interface</td>
</tr>
<tr>
<td><b>Backend</b></td>
<td>Django + Django REST Framework</td>
<td>Common REST API for both frontends</td>
</tr>
<tr>
<td><b>Data Handling</b></td>
<td>Pandas</td>
<td>CSV parsing and analytics</td>
</tr>
<tr>
<td><b>Database</b></td>
<td>SQLite</td>
<td>Store last 5 uploaded datasets</td>
</tr>
<tr>
<td><b>Version Control</b></td>
<td>Git & GitHub</td>
<td>Source code management</td>
</tr>
</table>

<hr>

<h2>📊 CSV Format</h2>

<p>The CSV file must contain the following columns:</p>

<ul>
<li>Equipment Name</li>
<li>Type</li>
<li>Flowrate</li>
<li>Pressure</li>
<li>Temperature</li>
</ul>

<p><b>Example:</b></p>

<pre>
Equipment Name,Type,Flowrate,Pressure,Temperature
Pump A,Pump,100,10,300
Valve B,Valve,120,12,310
Compressor C,Compressor,90,9,305
</pre>

<hr>

<h2>✨ Key Features</h2>

<h3>✅ CSV Upload (Web + Desktop)</h3>
<ul>
<li>Upload CSV file to Django backend</li>
<li>Backend parses data using Pandas</li>
</ul>

<h3>✅ Data Summary API</h3>
<ul>
<li>Total Equipment Count</li>
<li>Average Flowrate</li>
<li>Average Pressure</li>
<li>Average Temperature</li>
<li>Equipment Type Distribution</li>
</ul>

<h3>✅ Data Visualization</h3>
<ul>
<li><b>Web:</b> Chart.js Bar Charts</li>
<li><b>Desktop:</b> Matplotlib Bar Charts</li>
</ul>

<h3>✅ History Management</h3>
<ul>
<li>Stores last 5 uploaded datasets</li>
<li>Displays dataset summary</li>
</ul>

<hr>

<h2>🚀 Setup Instructions</h2>

<h3>1️⃣ Backend Setup (Django)</h3>

<pre>
cd backend
python -m venv venv
venv\Scripts\activate
pip install django djangorestframework pandas
python manage.py migrate
python manage.py runserver
</pre>

<p>Backend runs at:</p>

<pre>
http://127.0.0.1:8000/
</pre>

<hr>

<h3>2️⃣ Web Application Setup (React)</h3>

<pre>
cd frontend
npm install
npm run dev
</pre>

<p>Web application runs at:</p>

<pre>
http://localhost:5173/
</pre>

<hr>

<h3>3️⃣ Desktop Application Setup (PyQt5)</h3>

<pre>
cd desktop
pip install PyQt5 matplotlib requests
python main.py
</pre>

<hr>

<h2>📡 API Endpoints</h2>

<table border="1" cellpadding="8" cellspacing="0">
<tr>
<th>Method</th>
<th>Endpoint</th>
<th>Description</th>
</tr>
<tr>
<td>POST</td>
<td>/upload/</td>
<td>Upload CSV and analyze</td>
</tr>
<tr>
<td>GET</td>
<td>/analytics/&lt;id&gt;/</td>
<td>Retrieve dataset summary</td>
</tr>
<tr>
<td>GET</td>
<td>/history/</td>
<td>Retrieve last 5 uploaded datasets</td>
</tr>
</table>

<hr>

<h2>🎯 Project Demonstration</h2>

<ul>
<li>CSV upload from Web Application</li>
<li>Analytics visualization using Chart.js</li>
<li>CSV upload from Desktop Application</li>
<li>Analytics visualization using Matplotlib</li>
<li>History management functionality</li>
</ul>

<hr>

<h2>📌 Conclusion</h2>

<p>
This project demonstrates:
</p>

<ul>
<li>Full-stack web development</li>
<li>REST API integration</li>
<li>Desktop application development</li>
<li>Data processing using Pandas</li>
<li>Data visualization techniques</li>
<li>Hybrid application architecture</li>
</ul>

<hr>

<h3 align="center">Developed by Dikshita Pimpale</h3>

