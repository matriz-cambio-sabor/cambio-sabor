// =====================================================================
//  DATOS DE LA HERRAMIENTA "CONSULTA DE CAMBIO DE SABOR"
//  Este es el ÚNICO archivo que se debe editar cuando cambie la matriz
//  o se agregue / retire un producto. No hace falta tocar index.html.
//  Reglas para editar sin romper nada:
//   - No borres comillas ( ' ), comas ( , ) ni llaves ( { } ).
//   - Cada producto va en UNA línea y termina en coma.
//   - Si algo queda mal escrito, la página mostrará un aviso rojo
//     indicando qué revisar (no se pierde nada: se corrige y se guarda).
// =====================================================================


// 1) DATOS DEL DOCUMENTO OFICIAL (se muestran debajo del título)
//    Cambia la edición y la fecha cuando salga una nueva versión.
const DOCUMENTO = {
  codigo:  'PE-PUC-CDS-MFA-CC-LS-L-012',
  edicion: '24.1',
  fecha:   '14/08/2026'
};


// 2) GRUPOS DE LA MATRIZ
//    Cada grupo tiene un código corto (izquierda) y su nombre como
//    aparece en la matriz oficial. Los códigos se usan en la tabla
//    del punto 3 y en la lista de productos del punto 4.
const GRUPOS = {
  iko:    'Inca Kola Original',
  ikma:   'Inca Kola Reformulada',
  ccma:   'Coca-Cola Reformulada',
  cco:    'Coca-Cola Sabor Original',
  sa:     'Productos libres de azúcar',
  pung:   'Productos pungentes',
  turb:   'No pungentes con apariencia turbia',
  transp: 'No pungentes con apariencia transparente',
  asg:    'Aguas sin gas',
  acg:    'Aguas con gas',
  acgs:   'Aguas con gas saborizadas',
  ftp:    'Frugos Fresh Tropical Punch',
  pcm:    'Powerade Citrus Maracuyá',
  ener:   'Producto carbonatado energizante',
  ncv:    'No carbonatados (Powerade, Frugos Fresh, San Luis saborizada)',
  jar:    'Jarabe post-mix reformulado',
  msl:    'Micro sensible (MMI)',
};


// 3) MATRIZ DE CAMBIO DE SABOR
//    (Primera fila = encabezado DE/A con los códigos de columna.)
//    Filas = grupo del producto que SALE de línea (DE).
//    Columnas = grupo del producto que ENTRA a línea (A).
//    Valores permitidos:
//      NA  = no aplica          AT  = enjuague con agua tratada
//      3P  = 3 pasos            5P  = 5 pasos
//      5PP = 5 pasos pungente   5PF = 5 pasos FURY
//    Para cambiar un valor: ubica la fila (DE) y la columna (A) y
//    reemplaza solo ese código. Deja al menos un espacio entre valores.
//    Si agregas un grupo nuevo: añade su columna al final de la primera
//    fila, un valor más al final de cada fila y una fila nueva abajo.
const MATRIZ = `
DE/A   iko    ikma   ccma   cco    sa     pung   turb   transp asg    acg    acgs   ftp    pcm    ener   ncv    jar    msl
iko    NA     AT     3P     3P     3P     AT     AT     3P     5P     5P     3P     5P     5P     5PF    5P     3P     5P
ikma   AT     NA     3P     3P     3P     AT     AT     3P     5P     5P     3P     5P     5P     5PF    5P     3P     5P
ccma   3P     AT     NA     AT     3P     AT     AT     3P     5P     5P     3P     5P     5P     5PF    5P     AT     5P
cco    AT     AT     AT     NA     3P     AT     AT     3P     5P     5P     3P     5P     5P     5PF    5P     AT     5P
jar    AT     AT     AT     NA     3P     AT     AT     3P     5P     5P     3P     5P     5P     5PF    5P     NA     5P
sa     3P     3P     3P     3P     3P     AT     3P     3P     5P     5P     3P     5P     5P     5PF    5P     3P     5P
pung   5PP    5PP    5PP    5PP    5PP    5PP    5PP    5PP    5PP    5PP    5PP    5PP    5PP    5PP    5PP    5PP    5PP
turb   3P     3P     3P     3P     3P     AT     AT     3P     5P     5P     3P     5P     5P     5PF    5P     3P     5P
transp 3P     3P     3P     3P     3P     AT     AT     3P     5P     5P     3P     5P     5P     5PF    5P     3P     5P
ftp    5P     5P     5P     5P     5P     5P     5P     5P     5P     5P     5P     NA     5P     5PF    5P     5P     5P
pcm    5P     5P     5P     5P     5P     5P     5P     5P     5P     5P     5P     5P     NA     5PF    5P     5P     5P
ener   5PP    5PP    5PP    5PP    5PP    5PP    5PP    5PP    5PP    5PP    5PP    5PP    5PP    5PF    5PP    5PP    5PP
asg    AT     AT     AT     AT     AT     AT     AT     AT     AT     AT     AT     5P     5P     5PF    5P     AT     5P
acg    AT     AT     AT     AT     AT     AT     AT     AT     AT     NA     AT     AT     AT     5PF    AT     AT     5P
acgs   3P     3P     3P     3P     3P     AT     AT     3P     5P     5P     3P     5P     5P     5PF    5P     3P     5P
ncv    5P     5P     5P     5P     5P     5P     5P     5P     5P     5P     5P     5P     5P     5PF    5P     3P     5P
msl    3P     3P     3P     3P     3P     AT     3P     3P     5P     5P     5P     5P     5P     5PF    5P     3P     5P
`;


// 4) PRODUCTOS
//    Aparecen en la lista desplegable en este mismo orden, agrupados
//    por la "seccion".
//    Campos:
//      id      = código corto único, sin espacios ni tildes (ej. 'sllima')
//      nombre  = como se verá en la lista
//      grupo   = código del grupo de la matriz (punto 2)
//      seccion = título de la lista donde aparece
//      color   = color del producto (formato #RRGGBB)
//      azucar  = true si el producto tiene azúcar (activa el aviso de
//                muestra de enjuague al pasar a un sin azúcar)
//    Campos opcionales (solo los que ya los tienen):
//      sabor   = familia de sabor, para la regla "sin azúcar → mismo
//                sabor jarabeado = AT" (ej. 'ik' Inca Kola, 'cc' Coca-Cola)
//      especial= 'naranja' o 'punch' (excepción 3P Frugos Naranja ↔ Punch)
//      texto   = color de la letra, si el automático no se lee bien
//    Para agregar un producto: copia una línea parecida, pégala debajo
//    y cambia id, nombre, grupo, seccion y color.
const PRODUCTOS = [
  { id:'iko', nombre:'Inca Kola Original', grupo:'iko', seccion:'Carbonatadas con azúcar', color:'#FFD200', azucar:true, sabor:'ik', texto:'#0B2A8C' },
  { id:'ikma', nombre:'Inca Kola Reformulada (menos azúcar)', grupo:'ikma', seccion:'Carbonatadas con azúcar', color:'#F5C400', azucar:true, sabor:'ik', texto:'#0B2A8C' },
  { id:'ccma', nombre:'Coca-Cola Reformulada (menos azúcar)', grupo:'ccma', seccion:'Carbonatadas con azúcar', color:'#E4002B', azucar:true, sabor:'cc' },
  { id:'cco', nombre:'Coca-Cola Sabor Original', grupo:'cco', seccion:'Carbonatadas con azúcar', color:'#F40009', azucar:true, sabor:'cc' },
  { id:'fna', nombre:'Fanta Naranja', grupo:'turb', seccion:'Carbonatadas con azúcar', color:'#FF8200', azucar:true, sabor:'fanta' },
  { id:'gin', nombre:'Schweppes Ginger', grupo:'transp', seccion:'Carbonatadas con azúcar', color:'#3E9B3A', azucar:true },
  { id:'sch', nombre:'Schweppes Citrus', grupo:'transp', seccion:'Carbonatadas sin azúcar', color:'#F5D300', azucar:false },
  { id:'iksa', nombre:'Inca Kola Sin Azúcar', grupo:'sa', seccion:'Carbonatadas sin azúcar', color:'#8A8D91', azucar:false, sabor:'ik' },
  { id:'ccsa', nombre:'Coca-Cola Sin Azúcar', grupo:'sa', seccion:'Carbonatadas sin azúcar', color:'#111111', azucar:false, sabor:'cc' },
  { id:'spsa', nombre:'SP Sin Azúcar', grupo:'sa', seccion:'Carbonatadas sin azúcar', color:'#00A94F', azucar:false, sabor:'sp' },
  { id:'crush', nombre:'Crush Naranja', grupo:'sa', seccion:'Carbonatadas sin azúcar', color:'#F7941D', azucar:false, sabor:'crush' },
  { id:'slman', nombre:'San Luis Manzana', grupo:'acgs', seccion:'Carbonatadas sin azúcar', color:'#F2B27A', azucar:false },
  { id:'slmar', nombre:'San Luis Maracuyá', grupo:'acgs', seccion:'Carbonatadas sin azúcar', color:'#F9A825', azucar:false },
  { id:'sllima', nombre:'San Luis Lima', grupo:'msl', seccion:'Carbonatadas sin azúcar', color:'#7CB342', azucar:false },
  { id:'fki', nombre:'Fanta Kola Inglesa', grupo:'pung', seccion:'Pungentes', color:'#D6001C', azucar:true },
  { id:'fmv', nombre:'Fanta Manzana Verde', grupo:'pung', seccion:'Pungentes', color:'#7AC143', azucar:true },
  { id:'fuva', nombre:'Fanta Uva', grupo:'pung', seccion:'Pungentes', color:'#6B2C91', azucar:true },
  { id:'slsg', nombre:'San Luis sin gas', grupo:'asg', seccion:'Aguas', color:'#0072CE', azucar:false },
  { id:'slcg', nombre:'San Luis con gas', grupo:'acg', seccion:'Aguas', color:'#003DA5', azucar:false },
  { id:'ftp', nombre:'Frugos Fresh Tropical Punch', grupo:'ftp', seccion:'No carbonatados', color:'#E2384D', azucar:true, especial:'punch' },
  { id:'pcm', nombre:'Powerade Citrus Maracuyá', grupo:'pcm', seccion:'No carbonatados', color:'#F28500', azucar:true },
  { id:'pmf', nombre:'Powerade Multifrutas', grupo:'ncv', seccion:'No carbonatados', color:'#E31937', azucar:true },
  { id:'plim', nombre:'Powerade Limón', grupo:'ncv', seccion:'No carbonatados', color:'#B5D334', azucar:true },
  { id:'puv', nombre:'Powerade Uva Mora', grupo:'ncv', seccion:'No carbonatados', color:'#5B2A86', azucar:true },
  { id:'ffc', nombre:'Frugos Fresh Citrus (Naranja)', grupo:'ncv', seccion:'No carbonatados', color:'#FF9E1B', azucar:true, especial:'naranja' },
  { id:'fffp', nombre:'Frugos Fresh Fruit Punch', grupo:'ncv', seccion:'No carbonatados', color:'#C21F4A', azucar:true, especial:'punch' },
  { id:'ffm', nombre:'Frugos Fresh Manzana', grupo:'ncv', seccion:'No carbonatados', color:'#8B5A2B', azucar:true },
  { id:'asar', nombre:'San Luis Arándano', grupo:'ncv', seccion:'No carbonatados', color:'#E85A9C', azucar:true },
  { id:'aslim', nombre:'San Luis sabor Limón', grupo:'ncv', seccion:'No carbonatados', color:'#D4E157', azucar:true },
  { id:'fury', nombre:'FURY (energizante)', grupo:'ener', seccion:'Energizante', color:'#1B1B1B', azucar:true, texto:'#C9A227' },
];


// 5) NOTAS POR PRODUCTO (opcional)
//    Mensaje que aparece cuando el producto sale o entra a línea.
//    Formato:  id del producto: 'texto de la nota',
const NOTAS_PRODUCTO = {
  sllima: 'San Luis Lima se considera producto micro sensible según el MMI (indicación de Producción).',
};
