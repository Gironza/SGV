from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException
from app.middleware.auth_middleware import obtener_usuario_actual, obtener_usuario_opcional
from app.schemas.auth_schema import (
    UsuarioLogin, UsuarioRegistro, TokenResponse, MensajeResponse,
    PerfilResponse, PerfilUpdate, CambioContrasena, SolicitudRecuperacion, RestablecerContrasena, SoporteMensaje
)

from app.controllers.auth_controller import AuthController

router = APIRouter(prefix="/auth", tags=["Auth"])
auth_controller = AuthController()

#mensajes y estados de errores

def _lanzar_error_perfil(resultado):
    if resultado.get('no_encontrado'):
        raise HTTPException(status_code=404, detail=resultado['message'])
    if resultado.get('conflicto'):
        raise HTTPException(status_code=409, detail=resultado['message'])
    if resultado.get('error_sistema'):
        raise HTTPException(status_code=500, detail=resultado['message'])
    raise HTTPException(status_code=400, detail=resultado['message'])



#responsemodel es del schema evalua que  los datos sean necesarios y puntuales

@router.post("/login", response_model=TokenResponse)
def login(datos: UsuarioLogin):
    resultado = auth_controller.login(datos.correo, datos.password)
    #evalua si el resultado no fue existoso si el login no se efectuo en el controlador y la respuesta fue falsa
    if not resultado['success']:
        # Cuenta bloqueada por demasiados intentos: 429 + tiempo de espera
        if resultado.get('bloqueado'):
            raise HTTPException(
                status_code=429,
                detail=resultado['message'],
                headers={"Retry-After": str(resultado['segundos_restantes'])}
            )
        # Credenciales correctas pero cuenta desactivada
        if resultado.get('inactivo'):
            raise HTTPException(status_code=403, detail=resultado['message'])
        raise HTTPException(status_code=401, detail=resultado['message'])#401 credenciales malucas

    return resultado


@router.post("/registro", response_model=MensajeResponse)
def registro(datos: UsuarioRegistro):
    resultado = auth_controller.registro(
        nombres=datos.nombres,
        apellidos=datos.apellidos,
        documento=datos.documento,
        id_tipo_doc=datos.id_tipo_doc,
        correo=datos.correo,
        password=datos.password,
        codigo_institucion=datos.codigo_institucion,
        curso=datos.curso
    )

    if not resultado['success']:
        raise HTTPException(status_code=400, detail=resultado['message'])

    return resultado


#Configuracion del perfil 
# RF-007: perfil del usuario autenticado (cualquier rol)
@router.get("/me", response_model=PerfilResponse)
def ver_perfil(usuario: dict = Depends(obtener_usuario_actual)):
    resultado = auth_controller.obtener_perfil(usuario['id_usuario'])
    if not resultado['success']:
        _lanzar_error_perfil(resultado)
    return resultado['perfil']


@router.put("/me", response_model=PerfilResponse)
def editar_perfil(datos: PerfilUpdate, usuario: dict = Depends(obtener_usuario_actual)):
    resultado = auth_controller.actualizar_perfil(
        usuario['id_usuario'], datos.nombre, datos.apellido, datos.correo
    )
    if not resultado['success']:
        _lanzar_error_perfil(resultado)
    return resultado['perfil']


@router.put("/me/contrasena", response_model=MensajeResponse)
def cambiar_contrasena(datos: CambioContrasena, usuario: dict = Depends(obtener_usuario_actual)):
    resultado = auth_controller.cambiar_contrasena(
        usuario['id_usuario'], datos.contrasena_actual, datos.contrasena_nueva
    )
    if not resultado['success']:
        _lanzar_error_perfil(resultado)
    return resultado



# RF-008 + sesión única: no exige token, así se puede cerrar sesión aunque el token
# haya expirado o la cuenta ya se haya abierto en otro dispositivo, sin provocar un 401.
# Si el token es de la sesión vigente, además se invalida en el servidor.
@router.post("/logout", response_model=MensajeResponse)
def logout(usuario: dict | None = Depends(obtener_usuario_opcional)):
    if usuario is not None:
        resultado = auth_controller.cerrar_sesion(usuario["id_usuario"])
        if not resultado['success']:
            raise HTTPException(status_code=500, detail=resultado['message'])
    return {'success': True, 'message': 'Sesión cerrada correctamente'}


# RF-004: públicas (el usuario no puede iniciar sesión, por eso no piden token)
@router.post("/recuperar", response_model=MensajeResponse)
def solicitar_recuperacion(datos: SolicitudRecuperacion, tareas: BackgroundTasks):
    resultado = auth_controller.solicitar_recuperacion(datos.correo)
    if not resultado['success']:
        raise HTTPException(status_code=500, detail=resultado['message'])

    # El correo sale en segundo plano: la respuesta tarda lo mismo exista o no el
    # correo, y así el tiempo de respuesta no delata qué cuentas están registradas
    if resultado['envio']:
        tareas.add_task(auth_controller.enviar_correo_recuperacion, **resultado['envio'])

    return {
        'success': True,
        'message': 'Si el correo está registrado, te enviamos un enlace para restablecer '
                   'tu contraseña. Revisa tu bandeja de entrada y la carpeta de spam'
    }


@router.post("/restablecer", response_model=MensajeResponse)
def restablecer_contrasena(datos: RestablecerContrasena):
    resultado = auth_controller.restablecer_contrasena(datos.token, datos.contrasena_nueva)
    if not resultado['success']:
        # 400 y no 401: el frontend cierra sesión con los 401
        codigo = 500 if resultado.get('error_sistema') else 400
        raise HTTPException(status_code=codigo, detail=resultado['message'])
    return resultado

# RF-005: pública (quien no puede iniciar sesión también necesita pedir ayuda)
@router.post("/soporte", response_model=MensajeResponse)
def soporte(datos: SoporteMensaje):
    return auth_controller.enviar_soporte(
        datos.nombre, datos.correo, datos.asunto, datos.mensaje
    )