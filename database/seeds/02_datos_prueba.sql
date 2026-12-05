--============================================================
--SGV - Sistema de gestion de Votaciones
--Script de seeds datos ficticios de prueba - desarrollo y testing
--============================================================

INSERT INTO instituciones (nombre, NIT, direccion, telefono, correo, descripcion, codigo_admin, codigo_docente) VALUES
('Colegio Feliz', '0000000', 'Cll de la Felicidad', '00000', NULL, NULL, 'ADM-CF-2026', 'DOC-CF-2026'),
('SENA', '0000001', 'Cll 52', '00000', NULL, 'Servicio Nacional de Aprendizaje', 'ADM-SENA-2026', 'DOC-SENA-2026');



INSERT INTO usuarios (documento, id_institucion, id_tipo_doc, nombre, apellido, correo, contrasena, curso, id_rol) VALUES
('1000111222', 1, 1, 'Santiago', 'Peña', 'admin@colegio.edu.co', 'admin_123', NULL, 1), 
('79888999', 2, 1, 'Alberto', 'Gómez', 'alberto.gomez@colegio.edu.co', '0000', NULL, 1),  
('52333444', 1,1, 'Alejandra', 'Pinzón', 'aleja.pinzon@colegio.edu.co', '0000', NULL, 2),   
('1010444555', 2,1, 'Camilo', 'Sanz', 'camilo.sanz@colegio.edu.co', '0000', NULL, 2),     
('1020304050', 1,2, 'Daniela', 'Rojas', 'daniela.rojas@colegio.edu.co', '0000', '1101', 3), 
('1020304051', 1,2, 'Esteban', 'Quito', 'esteban.quito@colegio.edu.co', '0000', '1101', 3), 
('1020304052', 1,2, 'Fabián', 'Niño', 'fabian.nino@colegio.edu.co', '0000', '1102', 3),  
('1020304053', 1,3, 'Gabriela', 'Mistral', 'gabriela.mistral@colegio.edu.co', '00000', '1102', 3), 
('1020304054', 1,2, 'Hugo', 'Sánchez', 'hugo.sanchez@colegio.edu.co', '00000', '1001', 3),  
('1020304055', 2,4, 'Isabela', 'Santo', 'isabela.santo@colegio.edu.co', '0000', '1001', 3),  
('1020304056', 2,2, 'Juan', 'Valdez', 'juan.valdez@colegio.edu.co', '0000', '1002', 3),    
('1020304057', 2,1, 'Kevin', 'Flórez', 'kevin.florez@colegio.edu.co', '0000', '1002', 3);   



---ELECCIONES--------

INSERT INTO elecciones (titulo, descripcion, fecha_inicio, fecha_fin, id_estado_eleccion, id_institucion) VALUES
('Contralor', 'Elección del Contralor Estudiantil para el periodo vigente', '2026-03-01 08:00:00', '2026-03-01 16:00:00', 1, 1),
('Cabildante', 'Elección del Cabildante Estudiantil ante la localidad', '2026-03-01 08:00:00', '2026-03-01 16:00:00', 1, 1),
('Personero', 'Elección del Personero Estudiantil del colegio', '2026-03-01 08:00:00', '2026-03-01 16:00:00', 2, 1);

INSERT INTO elecciones (titulo, descripcion, fecha_inicio, fecha_fin, id_estado_eleccion, id_institucion, fecha_inicio_inscripcion, fecha_fin_inscripcion, fecha_publicacion_resultados) 
VALUES ('Mejor estudiante', 'Premio al mejor estudiante', '2026-10-20 08:00:00', '2026-10-20 18:00:00', 3, 1, '2026-10-19 10:45:00', '2026-10-19 24:00:00', '2026-10-21 08:00:00' );



--CANDIDATOS------------------------



-- Eleccion 1: Contralor (candidatos 1-4)
INSERT INTO candidatos (id_usuario, propuesta, foto, id_eleccion) VALUES
(5, 'Transparencia total y rendición de cuentas mensual.', 'candidato1.jpg', 1),
(6, 'Auditoría mensual de recursos estudiantiles.', 'candidato2.jpg', 1),
(7, 'Buzón de sugerencias digital.', 'candidato3.jpg', 1),
(8, 'Mayor participación estudiantil en las decisiones.', 'candidato4.jpg', 1);
 
-- Eleccion 2: Cabildante (candidatos 5-8)
INSERT INTO candidatos (id_usuario, propuesta, foto, id_eleccion) VALUES
(9, 'Gestionar mejoras en la cafetería escolar.', 'candidato5.jpg', 2),
(10, 'Torneos deportivos intercursos.', 'candidato6.jpg', 2),
(11, 'Programas de reciclaje escolar.', 'candidato7.jpg', 2),
(12, 'Jornadas culturales mensuales.', 'candidato8.jpg', 2);
 
-- Eleccion 3: Personero (candidatos 9-12)
-- Nota: mismos estudiantes pueden postularse en elecciones distintas
-- (UNIQUE es por id_usuario + id_eleccion, no global).
INSERT INTO candidatos (id_usuario, propuesta, foto, id_eleccion) VALUES
(5, 'Defensa de los derechos estudiantiles.', 'candidato9.jpg', 3),
(7, 'Torneos de fútbol interclases.', 'candidato10.jpg', 3),
(9, 'Programas de bienestar estudiantil.', 'candidato11.jpg', 3),
(11, 'Fortalecer la convivencia escolar.', 'candidato12.jpg', 3);


------VOTOS---------------------------------


-- Eleccion 1 (candidatos 1-4) — 8 votos, incluye 1 blanco
INSERT INTO votos (id_eleccion, id_candidato) VALUES
(1, 1), (1, 1),
(1, 2), (1, 2),
(1, 3), (1, 3),
(1, 4),
(1, NULL);
 
-- Eleccion 2 (candidatos 5-8) — 8 votos, incluye 1 blanco
INSERT INTO votos (id_eleccion, id_candidato) VALUES
(2, 5), (2, 5),
(2, 6), (2, 6),
(2, 7), (2, 7),
(2, 8),
(2, NULL);
 
-- Eleccion 3 (candidatos 9-12) — 8 votos, incluye 1 blanco
INSERT INTO votos (id_eleccion, id_candidato) VALUES
(3, 9), (3, 9),
(3, 10), (3, 10),
(3, 11), (3, 11),
(3, 12),
(3, NULL);



---REGISTROS DE VOTACION-----------------
INSERT INTO registros_votacion (id_usuario, id_eleccion) VALUES
(5, 1), (6, 1), (7, 1), (8, 1), (9, 1), (10, 1), (11, 1), (12, 1),
(5, 2), (6, 2), (7, 2), (8, 2), (9, 2), (10, 2), (11, 2), (12, 2),
(5, 3), (6, 3), (7, 3), (8, 3), (9, 3), (10, 3), (11, 3), (12, 3);
  


-- Elección de prueba con fecha vigente (hoy)
INSERT INTO elecciones (titulo, descripcion, fecha_inicio, fecha_fin, id_estado_eleccion, id_institucion) VALUES
('Elección de Prueba', 'Elección de prueba para validar flujo de votación', '2026-09-06 00:00:00', '2026-09-06 23:59:59', 1, 1);

-- Candidatos para la elección de prueba (asumiendo que queda con id_eleccion = 4)
INSERT INTO candidatos (id_usuario, propuesta, foto, id_eleccion) VALUES
(5, 'Propuesta de prueba - candidato A', NULL, 4),
(6, 'Propuesta de prueba - candidato B', NULL, 4);

--Actualizaciones de usuarios con contraseña en hash

UPDATE usuarios SET contrasena = '$2b$12$TTfb/9miE1hQDsGbj5Yxk.M7Eo1RJTFpDYK/tyRVc4ZjnCOfsMXo6' WHERE correo = 'admin@colegio.edu.co';
UPDATE usuarios SET contrasena = '$2b$12$YTmkW8mcFA/Jv.oyklfqme57Cu64cp2dfN97uWhSxjEzZPAEfPNcy' WHERE correo = 'alberto.gomez@colegio.edu.co';
UPDATE usuarios SET contrasena = '$2b$12$8wsHZa.JPCIjVNaup5WMx.u/iK/2sNRqHBcLOmPLzbsW5E4DU0H8K' WHERE correo = 'aleja.pinzon@colegio.edu.co';
UPDATE usuarios SET contrasena = '$2b$12$gyuCz6P5/rJYKZt95x4KAeZhKx2KN.sgyPsVcme7StJcNpjm4FX5y' WHERE correo = 'camilo.sanz@colegio.edu.co';
UPDATE usuarios SET contrasena = '$2b$12$4Nw149E8k.T5vvec0WzawOtubTZ0AfLHS25BgUtwxjxIuovwh2bZ6' WHERE correo = 'daniela.rojas@colegio.edu.co';
UPDATE usuarios SET contrasena = '$2b$12$s0wyNhaz1wWTHvXB2hRO/.BkYTY/XscY4OaLIu3oXje2PbVVgertW' WHERE correo = 'esteban.quito@colegio.edu.co';
UPDATE usuarios SET contrasena = '$2b$12$cvn4vaMQZQtXDD355kd.6.FQL/U9kgOC/Kp4dE3/DJwX9GxZBzzgW' WHERE correo = 'fabian.nino@colegio.edu.co';
UPDATE usuarios SET contrasena = '$2b$12$xm/fzuvR9MN60wntcKsKDeytCst1Fy7Vg745xVzXti20K.pO2UO9C' WHERE correo = 'gabriela.mistral@colegio.edu.co';
UPDATE usuarios SET contrasena = '$2b$12$MtAUTliYJQV1pHJvrCCC5OT2f8RyDUJebAH6CVSoJqP422fV.PhJq' WHERE correo = 'hugo.sanchez@colegio.edu.co';
UPDATE usuarios SET contrasena = '$2b$12$wlZ94jtCbNeHjo7FXXzOfuO3utgOhAxLlq2Y9edBE2odAyOpf86za' WHERE correo = 'isabela.santo@colegio.edu.co';
UPDATE usuarios SET contrasena = '$2b$12$b/iDfp6bvSbgP217IFlpFOUKFSWFHmBGOEdV70MXwJh/u8biSUYu.' WHERE correo = 'juan.valdez@colegio.edu.co';
UPDATE usuarios SET contrasena = '$2b$12$erwSqKDM8iZjwHOtHuxU3uj9lBrR.OZYPwuc4lGxs5bXs85p5zKoC' WHERE correo = 'kevin.florez@colegio.edu.co';

---USUARIOS NUEVOS (2 docentes y 10 estudiantes)---------------

INSERT INTO usuarios (documento, id_institucion, id_tipo_doc, nombre, apellido, correo, contrasena, curso, id_rol) VALUES
('52333450', 1, 1, 'Ricardo', 'Mendoza', 'ricardo.mendoza@colegio.edu.co', '$2b$12$oiAS6EZ/aPEUEGxZvJ8MceOLWxBdQaE2tfEMqWVy.I7NCwSM72Pym', NULL, 2),
('52333451', 1, 1, 'Patricia', 'Galeano', 'patricia.galeano@colegio.edu.co', '$2b$12$oiAS6EZ/aPEUEGxZvJ8MceOLWxBdQaE2tfEMqWVy.I7NCwSM72Pym', NULL, 2),
('1020304060', 1, 2, 'Lucía', 'Castro', 'lucia.castro@colegio.edu.co', '$2b$12$oiAS6EZ/aPEUEGxZvJ8MceOLWxBdQaE2tfEMqWVy.I7NCwSM72Pym', '1101', 3),
('1020304061', 1, 2, 'Mateo', 'Herrera', 'mateo.herrera@colegio.edu.co', '$2b$12$oiAS6EZ/aPEUEGxZvJ8MceOLWxBdQaE2tfEMqWVy.I7NCwSM72Pym', '1101', 3),
('1020304062', 1, 2, 'Valentina', 'Ortiz', 'valentina.ortiz@colegio.edu.co', '$2b$12$oiAS6EZ/aPEUEGxZvJ8MceOLWxBdQaE2tfEMqWVy.I7NCwSM72Pym', '1101', 3),
('1020304063', 1, 2, 'Samuel', 'Moreno', 'samuel.moreno@colegio.edu.co', '$2b$12$oiAS6EZ/aPEUEGxZvJ8MceOLWxBdQaE2tfEMqWVy.I7NCwSM72Pym', '1102', 3),
('1020304064', 1, 2, 'Sofía', 'Ramírez', 'sofia.ramirez@colegio.edu.co', '$2b$12$oiAS6EZ/aPEUEGxZvJ8MceOLWxBdQaE2tfEMqWVy.I7NCwSM72Pym', '1102', 3),
('1020304065', 1, 2, 'Nicolás', 'Torres', 'nicolas.torres@colegio.edu.co', '$2b$12$oiAS6EZ/aPEUEGxZvJ8MceOLWxBdQaE2tfEMqWVy.I7NCwSM72Pym', '1102', 3),
('1020304066', 1, 2, 'Mariana', 'López', 'mariana.lopez@colegio.edu.co', '$2b$12$oiAS6EZ/aPEUEGxZvJ8MceOLWxBdQaE2tfEMqWVy.I7NCwSM72Pym', '1001', 3),
('1020304067', 1, 2, 'Sebastián', 'Díaz', 'sebastian.diaz@colegio.edu.co', '$2b$12$oiAS6EZ/aPEUEGxZvJ8MceOLWxBdQaE2tfEMqWVy.I7NCwSM72Pym', '1001', 3),
('1020304068', 1, 2, 'Isabella', 'Vargas', 'isabella.vargas@colegio.edu.co', '$2b$12$oiAS6EZ/aPEUEGxZvJ8MceOLWxBdQaE2tfEMqWVy.I7NCwSM72Pym', '1002', 3),
('1020304069', 1, 2, 'Tomás', 'Jiménez', 'tomas.jimenez@colegio.edu.co', '$2b$12$oiAS6EZ/aPEUEGxZvJ8MceOLWxBdQaE2tfEMqWVy.I7NCwSM72Pym', '1002', 3);


---ELECCIONES NUEVAS (una por cada etapa del ciclo)-------------
-- 1. Representante de curso 2026 -> finalizada, con ganador claro
-- 2. Vocero ambiental 2026       -> finalizada, con EMPATE
-- 3. Personero estudiantil 2027  -> en votación ahora (1 al 12 de diciembre)
-- 4. Cabildante 2027             -> en moderación (postulación cerró el 4 de dic.)
-- 5. Monitor de convivencia 2027 -> en postulación (hasta el 11 de dic.)

INSERT INTO elecciones (titulo, descripcion, fecha_inicio_inscripcion, fecha_fin_inscripcion,
                        fecha_inicio, fecha_fin, fecha_publicacion_resultados,
                        id_estado_eleccion, id_institucion) VALUES
('Representante de curso 2026', 'Elección del representante de los estudiantes ante el consejo directivo',
 '2026-11-03 08:00:00', '2026-11-07 18:00:00', '2026-11-10 08:00:00', '2026-11-10 16:00:00', '2026-11-11 08:00:00', 2, 1),
('Vocero ambiental 2026', 'Elección del vocero del comité ambiental escolar',
 '2026-11-12 08:00:00', '2026-11-14 18:00:00', '2026-11-17 08:00:00', '2026-11-17 16:00:00', '2026-11-18 08:00:00', 2, 1),
('Personero estudiantil 2027', 'Elección del personero estudiantil para el año 2027',
 '2026-11-20 08:00:00', '2026-11-27 18:00:00', '2026-12-01 08:00:00', '2026-12-12 16:00:00', '2026-12-13 08:00:00', 1, 1),
('Cabildante 2027', 'Elección del cabildante estudiantil ante la localidad',
 '2026-11-25 08:00:00', '2026-12-04 18:00:00', '2026-12-14 08:00:00', '2026-12-14 16:00:00', '2026-12-15 08:00:00', 1, 1),
('Monitor de convivencia 2027', 'Elección del monitor de convivencia escolar',
 '2026-12-01 08:00:00', '2026-12-11 18:00:00', '2026-12-15 08:00:00', '2026-12-15 16:00:00', '2026-12-16 08:00:00', 1, 1);

-- Cabildante 2027: solo los grados 10 (1001 y 1002) pueden postularse; votan todos
INSERT INTO elecciones_cursos (id_eleccion, curso, tipo)
SELECT e.id_eleccion, c.curso, 'postulacion'
FROM elecciones e
CROSS JOIN (VALUES ('1001'), ('1002')) AS c(curso)
WHERE e.titulo = 'Cabildante 2027' AND e.id_institucion = 1;


---CANDIDATURAS--------------------------------------------------
-- Estados: 1 Pendiente, 2 Aprobada, 3 Rechazada, 4 Retirada, 5 Retiro solicitado

INSERT INTO candidatos (id_usuario, id_eleccion, propuesta, id_estado_candidatura, observaciones)
SELECT u.id_usuario, e.id_eleccion, v.propuesta, v.estado, v.observaciones
FROM (VALUES
    -- Representante de curso 2026 (finalizada)
    ('lucia.castro@colegio.edu.co',    'Representante de curso 2026', 'Reuniones mensuales abiertas con el consejo directivo.', 2, NULL),
    ('samuel.moreno@colegio.edu.co',   'Representante de curso 2026', 'Buzón digital de quejas y sugerencias.', 2, NULL),
    ('mariana.lopez@colegio.edu.co',   'Representante de curso 2026', 'Más espacios recreativos en los descansos.', 2, NULL),
    ('tomas.jimenez@colegio.edu.co',   'Representante de curso 2026', 'Salidas sin permiso los viernes.', 3, 'Propuesta rechazada: va contra el manual de convivencia.'),
    ('nicolas.torres@colegio.edu.co',  'Representante de curso 2026', 'Torneo de microfútbol entre cursos.', 4, NULL),
    -- Vocero ambiental 2026 (finalizada con empate)
    ('mateo.herrera@colegio.edu.co',   'Vocero ambiental 2026', 'Puntos ecológicos en cada piso.', 2, NULL),
    ('sofia.ramirez@colegio.edu.co',   'Vocero ambiental 2026', 'Huerta escolar manejada por los estudiantes.', 2, NULL),
    -- Personero estudiantil 2027 (en votación)
    ('valentina.ortiz@colegio.edu.co', 'Personero estudiantil 2027', 'Defensoría estudiantil con atención semanal.', 2, NULL),
    ('sebastian.diaz@colegio.edu.co',  'Personero estudiantil 2027', 'Rendición de cuentas cada periodo académico.', 2, NULL),
    ('isabella.vargas@colegio.edu.co', 'Personero estudiantil 2027', 'Jornadas de integración entre grados.', 2, 'Revisar la ortografía de la propuesta.'),
    ('samuel.moreno@colegio.edu.co',   'Personero estudiantil 2027', 'Mejoras en la biblioteca.', 5, NULL),
    -- Cabildante 2027 (en moderación; solo grados 10)
    ('tomas.jimenez@colegio.edu.co',   'Cabildante 2027', 'Gestionar con la alcaldía local una ciclovía escolar.', 2, NULL),
    ('mariana.lopez@colegio.edu.co',   'Cabildante 2027', 'Convenios culturales con la casa de la cultura.', 2, 'Aclarar con qué entidades se harían los convenios.'),
    ('sebastian.diaz@colegio.edu.co',  'Cabildante 2027', NULL, 1, NULL),
    -- Monitor de convivencia 2027 (en postulación)
    ('nicolas.torres@colegio.edu.co',  'Monitor de convivencia 2027', 'Mediación entre compañeros con apoyo de orientación.', 2, NULL),
    ('lucia.castro@colegio.edu.co',    'Monitor de convivencia 2027', NULL, 1, NULL),
    ('mateo.herrera@colegio.edu.co',   'Monitor de convivencia 2027', NULL, 3, 'Ya es candidato activo en otro proceso del comité.')
) AS v(correo, titulo, propuesta, estado, observaciones)
JOIN usuarios u ON u.correo = v.correo
JOIN elecciones e ON e.titulo = v.titulo AND e.id_institucion = 1;


---VOTOS (secretos: sin usuario)----------------------------------
-- cantidad de votos por candidato; correo NULL = voto en blanco

INSERT INTO votos (id_eleccion, id_candidato)
SELECT e.id_eleccion, c.id_candidato
FROM (VALUES
    -- Representante de curso 2026: 13 votos -> gana Lucía (6)
    ('Representante de curso 2026', 'lucia.castro@colegio.edu.co',    6),
    ('Representante de curso 2026', 'samuel.moreno@colegio.edu.co',   4),
    ('Representante de curso 2026', 'mariana.lopez@colegio.edu.co',   2),
    ('Representante de curso 2026', NULL,                             1),
    -- Vocero ambiental 2026: 12 votos -> empate 5 a 5
    ('Vocero ambiental 2026',       'mateo.herrera@colegio.edu.co',   5),
    ('Vocero ambiental 2026',       'sofia.ramirez@colegio.edu.co',   5),
    ('Vocero ambiental 2026',       NULL,                             2),
    -- Personero estudiantil 2027: 7 votos hasta ahora (la votación sigue abierta)
    ('Personero estudiantil 2027',  'valentina.ortiz@colegio.edu.co', 3),
    ('Personero estudiantil 2027',  'sebastian.diaz@colegio.edu.co',  2),
    ('Personero estudiantil 2027',  'isabella.vargas@colegio.edu.co', 1),
    ('Personero estudiantil 2027',  NULL,                             1)
) AS v(titulo, correo, cantidad)
JOIN elecciones e ON e.titulo = v.titulo AND e.id_institucion = 1
LEFT JOIN usuarios u ON u.correo = v.correo
LEFT JOIN candidatos c ON c.id_usuario = u.id_usuario AND c.id_eleccion = e.id_eleccion
CROSS JOIN generate_series(1, v.cantidad);


---REGISTROS DE VOTACION (quién votó; deben sumar lo mismo que los votos)---

-- Representante de curso 2026: 13 de 15 estudiantes (faltan Tomás y Hugo)
INSERT INTO registros_votacion (id_usuario, id_eleccion, fecha_voto)
SELECT u.id_usuario, e.id_eleccion, e.fecha_inicio + v.n * INTERVAL '9 minutes'
FROM elecciones e
CROSS JOIN LATERAL unnest(ARRAY[
    'lucia.castro@colegio.edu.co', 'mateo.herrera@colegio.edu.co', 'valentina.ortiz@colegio.edu.co',
    'samuel.moreno@colegio.edu.co', 'sofia.ramirez@colegio.edu.co', 'nicolas.torres@colegio.edu.co',
    'mariana.lopez@colegio.edu.co', 'sebastian.diaz@colegio.edu.co', 'isabella.vargas@colegio.edu.co',
    'daniela.rojas@colegio.edu.co', 'esteban.quito@colegio.edu.co', 'fabian.nino@colegio.edu.co',
    'gabriela.mistral@colegio.edu.co'
]) WITH ORDINALITY AS v(correo, n)
JOIN usuarios u ON u.correo = v.correo
WHERE e.titulo = 'Representante de curso 2026' AND e.id_institucion = 1;

-- Vocero ambiental 2026: 12 de 15 estudiantes
INSERT INTO registros_votacion (id_usuario, id_eleccion, fecha_voto)
SELECT u.id_usuario, e.id_eleccion, e.fecha_inicio + v.n * INTERVAL '9 minutes'
FROM elecciones e
CROSS JOIN LATERAL unnest(ARRAY[
    'lucia.castro@colegio.edu.co', 'mateo.herrera@colegio.edu.co', 'valentina.ortiz@colegio.edu.co',
    'samuel.moreno@colegio.edu.co', 'sofia.ramirez@colegio.edu.co', 'nicolas.torres@colegio.edu.co',
    'mariana.lopez@colegio.edu.co', 'sebastian.diaz@colegio.edu.co', 'isabella.vargas@colegio.edu.co',
    'tomas.jimenez@colegio.edu.co', 'daniela.rojas@colegio.edu.co', 'hugo.sanchez@colegio.edu.co'
]) WITH ORDINALITY AS v(correo, n)
JOIN usuarios u ON u.correo = v.correo
WHERE e.titulo = 'Vocero ambiental 2026' AND e.id_institucion = 1;

-- Personero estudiantil 2027: 7 ya votaron. Sebastián, Isabella, Tomás y los
-- estudiantes antiguos quedan libres para probar el voto.
INSERT INTO registros_votacion (id_usuario, id_eleccion, fecha_voto)
SELECT u.id_usuario, e.id_eleccion, e.fecha_inicio + v.n * INTERVAL '9 minutes'
FROM elecciones e
CROSS JOIN LATERAL unnest(ARRAY[
    'lucia.castro@colegio.edu.co', 'mateo.herrera@colegio.edu.co', 'valentina.ortiz@colegio.edu.co',
    'samuel.moreno@colegio.edu.co', 'sofia.ramirez@colegio.edu.co', 'nicolas.torres@colegio.edu.co',
    'mariana.lopez@colegio.edu.co'
]) WITH ORDINALITY AS v(correo, n)
JOIN usuarios u ON u.correo = v.correo
WHERE e.titulo = 'Personero estudiantil 2027' AND e.id_institucion = 1;