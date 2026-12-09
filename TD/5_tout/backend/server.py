from flask import Flask
from flask import request
from markupsafe import escape
from flask_cors import CORS

# backend/server.py


app = Flask(__name__)
CORS(app)

count = 0

@app.route("/")
def hello_world():
    return "<p>Hello, World!</p>"



@app.route("/cpt")
def cpt():
    return f"Compteur :, {escape(count)}!"


@app.route("/incr")
def incr():
    global count
    count+=1
    return "<p>Incr</p>"

@app.route("/decr")
def decr():
    global count

    count-=1
    return "<p>Decr</p>"