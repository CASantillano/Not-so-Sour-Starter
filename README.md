# React + Vite

### Prereqs to run:
* have python installed
* have pip installed 
```
python -m pip install --upgrade pip
python -m ensurepip --upgrade
```
* have npm installed

```
npm install
```

* with venv activated, run: 
```
python -m pip install "fastapi[standard]" google-genai numpy python-dotenv
```

## To run frontend:
* make sure in main folder
```
npm install
npm run dev
```

## To run backend:
* open a seperate terminal from which the frontend is running
* cd to backend folder
create virtual environment
```
py -m venv venv
```
activate venv
```
.\venv\Scripts\activate
```
run backend
```
python -m fastapi dev main.py
```
* deactivate (deactivate venv when done)

