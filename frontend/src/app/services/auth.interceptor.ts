import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Obtiene el token ("llave") desde el almacenamiento local del navegador
  const token = localStorage.getItem('access_token');

  // Si no hay "llave", deja pasar la petición original (ej. para el Login)
  if (!token) {
    return next(req);
  }

  // SÍ hay "llave", clona la petición...
  const authReq = req.clone({
    headers: req.headers.set(
      'Authorization', `Bearer ${token}` // le adjunta la "llave" en la cabecera
    )
  });

  // 5. Envía la petición clonada (y autorizada)
  return next(authReq);
};