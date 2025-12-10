APUNTES SQLite
SQL Lenguaje de programacion
Gestor de base de datos
Crea y administra base de datos

Una entidad:
Representacion de algo, alacen informacion de algo

Atributos: simple y multivalor

Instalacion SQLite
0. Ingresar a la pagina oficial
1. Descargar "sqlite-tools-win-x64-3490100.zip"
2. https://sqlitebrowser.org/


Generadores de diagramas relacionales bases de datos SQL!
-       1. dbdiagram.io
- 🧩 2. DrawSQL
- 🧰 3. [MySQL Workbench (local) – solo para MySQL]
- 🧑‍💻 4. QuickDBD
- 🧠 5. Lucidchart



CONSULTAS
/**********/
Agregar fila (INSERT FROM)
INSERT INTO usuarios ( nombre, apellido, edad)
VALUES ("Antonio", "Ponce", 25)

Eliminar una fila (DELETE FROM)
DELETE FROM segunda_table
WHERE employee_id = 3;

/************/
SELECT * FROM usuarios  (Mostrar tabla)

/*************/
SELECT apellido, edad FROM usuarios (Mostrar los campos seleccionados)

https://www.youtube.com/watch?v=DFg1V-rO6Pg&t=244s
QUEDE AQUI EN 1 HORA

CREATE = Crear
READ = leer
UPDATE = actualizar
DELETE = eliminar


/****************/
IDENTIFICADORES (ID)


/*********************/
Con ID autoincrementable
CREATE TABLE nueva_segunda_table (
    employee_id INTEGER PRIMARY KEY AUTOINCREMENT,
    q1_2022 DECIMAL(10,2),
    q2_2022 DECIMAL(10,2),
    q3_2022 DECIMAL(10,2),
    q4_2022 DECIMAL(10,2)
);
      

/******************************/
Agregar una columna
ALTER TABLE segunda_table
ADD salario DECIMAL(10,2);
/******************************/
Eliminar una columna
ALTER TABLE segunda_tab
DROP COLUMN salario;
/******************************/
Cambiar el nombre de una columna
ALTER TABLE n
+ombre_tabla
RENAME nombre_col_A TO nombre_col_B
/***********************/
Cambiar el tipo de dato de una columna
ALTER TABLE nombre_tabla
MODIFY q1_2022 DECIMAL(12,4);




/*********************************/
Actualizar registros de la tabla
UPDATE nombre_tabla
SET q1_2022 = 15.0,
    q2_2022 = 120.75,
    q3_2022 = 250.0,
    q4_2022 = 6.25
WHERE employee_id = 10;  
/*******************************/
Para eliminar completamente una tabla de la base de datos 
(incluyendo todos sus datos y su estructura), 
se usa esta instrucción SQL:
DROP TABLE segunda_table;

Si solo quieres borrar los datos pero mantener 
la estructura de la tabla, usa:
DELETE FROM segunda_table;
/**********************************/

insertar solo en el campo especifico 
INSERT INTO clientes (nombre) VAES ('Antom');

/////////////////////////////////////////
Mostrar todas las tablas creadas
SELECT name FROM sqlite_master
WHERE type = 'table'
AND name NOT LIKE 'sqlite_%';

/***********************************************/




///******************
SELECT
  first_name,
  last_name,
  salary
FROM employees
WHERE salary > 3800;

/*******************
SELECT
  first_name,
  last_name
FROM employees
WHERE first_name = 'Luca';

//*******************
SELECT
  first_name,
  last_name
FROM employees
ORDER BY last_name;

//*******************
SELECT
  first_name,
  last_name
FROM employees
ORDER BY last_name ASC;

//******************
SELECT
  first_name,
  last_name
FROM employees
ORDER BY last_name DESC;

//*******************
SELECT
  first_name,
  last_name,
  salary
FROM employees
ORDER BY salary DESC, last_name ASC;

//********************
SELECT
  first_name,
  last_name,
  salary
FROM employees
WHERE salary > 5000 OR salary < 3000;

//********************
SELECT
  employee_id,
  q1_2022 + q2_2022 AS h1_2022
FROM nombre_tabla;

//**********************
Esta consulta utiliza la función agregada SUM() con GROUP BY. En SQL, las funciones de agregado trabajan sobre grupos de datos; por ejemplo, SUM(sales) muestra el total de todos los valores de la columna sales. Es útil conocer esta función cuando se quieren poner datos en grupos y mostrar el total de cada grupo.

SELECT
  department,
  SUM(salary) AS total_salaries
FROM employees
GROUP BY department;

//**********************


Descargando Base de datos Northwind  masiva
https://en.wikiversity.org/wiki/Database_Examples/Northwind/SQLite
Pausa en el minuto 2:27:40


//******************************************
Ejemplo realacion tabla (uno a muchos)

 1. Crear la tabla Clientes (el lado "uno")
sql
Copiar
Editar
CREATE TABLE clientes (
    id_cliente INT PRIMARY KEY,
    nombre VARCHAR(100),
    correo VARCHAR(100)
);
📦 2. Crear la tabla Pedidos (el lado "muchos")
sql
Copiar
Editar
CREATE TABLE pedidos (
    id_pedido INT PRIMARY KEY,
    fecha DATE,
    total DECIMAL(10, 2),
    id_cliente INT,  -- clave foránea

    FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente)
);
Aquí estamos diciendo que id_cliente en pedidos hace referencia al id_cliente en clientes.

➕ 3. Insertar datos de ejemplo
Insertar clientes:
sql
Copiar
Editar
INSERT INTO clientes (id_cliente, nombre, correo) VALUES
(1, 'Juan Pérez', 'juan@example.com'),
(2, 'Laura Gómez', 'laura@example.com');
Insertar pedidos:
sql
Copiar
Editar
INSERT INTO pedidos (id_pedido, fecha, total, id_cliente) VALUES
(101, '2025-05-01', 150.00, 1),
(102, '2025-05-02', 200.00, 1),
(103, '2025-05-03', 300.00, 2);
🔍 4. Consultar la relación con un JOIN
sql
Copiar
Editar
SELECT c.nombre, p.id_pedido, p.fecha, p.total
FROM clientes c
JOIN pedidos p ON c.id_cliente = p.id_cliente;
Este JOIN te mostrará todos los pedidos junto con el nombre del cliente al que pertenecen.

