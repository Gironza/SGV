from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from app.models.usuario import Usuario
from app.utils.jwt_handler import verificar_token

security_scheme = HTTPBearer()
security_scheme_opcional = HTTPBearer(auto_error=False)

def obtener_usuario_actual(credenciales: HTTPAuthorizationCredentials = Depends(security_scheme)) -> dict:
    """
    Verifica el JWT del header Authorization.
    Devuelve el payload (id_usuario, rol) si es válido, la cuenta sigue activa
    y el token pertenece a la sesión vigente (sesión única: el último login gana).
    Lanza 401 si el token falta, es inválido o expiró, si la cuenta ya no existe
    o fue desactivada, o si la sesión se cerró o se abrió en otro dispositivo.
    """
    token = credenciales.credentials
    payload = verificar_token(token)

    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token inválido o expirado",
            headers={"WWW-Authenticate": "Bearer"},
        )

    try:
        id_usuario = int(payload["sub"])
        id_rol = payload["rol"]
        sid = str(payload["sid"])
    except (KeyError, ValueError, TypeError):
        # Incluye los tokens viejos sin 'sid' y los de recuperación (sin 'rol')
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token con formato inválido",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Una sola consulta por petición: estado de la cuenta y sesión vigente
    estado = Usuario.obtener_estado_sesion(id_usuario)
    if estado is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="La cuenta ya no existe",
            headers={"WWW-Authenticate": "Bearer"},
        )
    if not estado["activo"]:
        # 401 y no 403: así el frontend cierra la sesión con su manejo habitual
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Tu cuenta está desactivada, contacta al administrador de tu institución",
            headers={"WWW-Authenticate": "Bearer"},
        )

    sesion_vigente = estado["sesion_id"]
    if sesion_vigente is None:
        # Logout o cambio de contraseña: ningún token de esta cuenta sirve
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Tu sesión fue cerrada, inicia sesión de nuevo",
            headers={"WWW-Authenticate": "Bearer"},
        )
    if str(sesion_vigente) != sid:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Tu sesión se cerró porque la cuenta inició sesión en otro dispositivo",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return {
        "id_usuario": id_usuario,
        "id_rol": id_rol
    }


def obtener_usuario_opcional(
    credenciales: HTTPAuthorizationCredentials | None = Depends(security_scheme_opcional)
) -> dict | None:
    """
    Igual que obtener_usuario_actual, pero devuelve None en vez de lanzar 401
    (sin token, token vencido, sesión ya cerrada o abierta en otro dispositivo).
    Solo devuelve el usuario si el token es de la sesión vigente.
    """
    if credenciales is None:
        return None
    try:
        return obtener_usuario_actual(credenciales)
    except HTTPException:
        return None

def requerir_rol(*roles_permitidos: int):
    """
    Fábrica de dependencias: exige que el usuario autenticado
    tenga uno de los roles indicados. Uso: Depends(requerir_rol(1))
    """
    def verificar_rol(usuario: dict = Depends(obtener_usuario_actual)) -> dict:
        if usuario["id_rol"] not in roles_permitidos:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="No tienes permisos para acceder a este recurso"
            )
        return usuario
    return verificar_rol