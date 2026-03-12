from flask import Blueprint
gallinas_bp = Blueprint('gallinas', __name__)

@gallinas_bp.route('/gallina/<id>')
def gallina(id):
    return f'Informacion de la gallina {id}: Produccion diaria: 1 huevo'

@gallinas_bp.route('/produccion/<fecha>')
def produccion(fecha):
    return f'Produccion del {fecha}: 100 huevos'
