from flask import Flask
from routes.gallinas import gallinas_bp

app = Flask(__name__)
app.register_blueprint(gallinas_bp)

@app.route('/')
def index():
    return 'Bienvenido al Sistema de Gestión de Gallinas Ponedoras'

if __name__ == '__main__':
    app.run(debug=True)