
/* =========================================
   VISOR CALAMAR - PEDRAZA
   INTERFAZ + DASHBOARD ANALITICO
========================================= */

const interfaz = document.createElement('div');
interfaz.id = 'interfaz-visor';

interfaz.innerHTML = `
<header id="barra-superior">
    <div class="marca-visor">
        <span class="marca-icono">CP</span>
        <div>
            <strong>CALAMAR - PEDRAZA</strong>
            <small>OBSERVATORIO TERRITORIAL</small>
        </div>
    </div>

    <nav class="menu-superior">
        <button data-seccion="capas" class="opcion-menu activa">Inicio</button>
        <button data-seccion="dashboard" class="opcion-menu">Dashboard</button>
    </nav>
</header>

<aside id="barra-lateral">
    <div class="lateral-cabecera">
        <span id="titulo-seccion">INICIO</span>
        <button id="ocultar-lateral" title="Ocultar o mostrar panel">‹</button>
    </div>

    <section class="contenido-seccion" id="seccion-capas">
        <h3>Exploración cartográfica</h3>
        <p>Active o desactive las capas para explorar los elementos territoriales de Calamar y Pedraza.</p>

        <div id="espacio-control-capas"></div>

        <p class="ayuda-lateral">
            Seleccione las capas que desea visualizar sobre el mapa.
        </p>
    </section>

    <div class="lateral-pie">
        MAGNA-SIRGAS / ORIGEN-NACIONAL
    </div>
</aside>

<main id="vista-dashboard">

    <section class="dashboard-portada">
        <div class="portada-contenido">
            <div class="dashboard-etiqueta">
                <span class="punto-vivo"></span>
                INFORME DE ANÁLISIS TERRITORIAL · 2011
            </div>

            <p class="portada-superior">OBSERVATORIO DE DINÁMICAS TERRITORIALES</p>

            <h1>La huella de<br><span>la inundación</span></h1>

            <p class="portada-descripcion">
                Análisis espacial de las condiciones territoriales
                en Calamar y Pedraza durante el fenómeno de
                La Niña 2010-2011.
            </p>

            <div class="portada-datos">
                <div>
                    <strong>9.396,10</strong>
                    <span>HECTÁREAS INUNDADAS</span>
                </div>
                <div class="portada-separador"></div>
                <div>
                    <strong>71,46%</strong>
                    <span>AFECTACIÓN EVALUADA</span>
                </div>
            </div>

            <a href="#analisis-coberturas" class="portada-enlace">
                EXPLORAR RESULTADOS <span>↓</span>
            </a>
        </div>

        <div class="portada-lateral">
            <div class="portada-indice">01 / 05</div>
            <div class="portada-linea"></div>
            <div class="portada-coordenadas">BOLÍVAR · COLOMBIA</div>
            <div class="portada-fecha">09 FEB 2011</div>
        </div>
    </section>

    <section class="dashboard-cuerpo">

        <div class="seccion-intro">
            <span class="numero-seccion">01 — DIMENSIÓN TERRITORIAL</span>
            <h2>El territorio en cifras.</h2>
            <p>Magnitud espacial del área de estudio y extensión de la inundación identificada.</p>
        </div>

        <div class="metricas-dashboard">
            <article class="metrica metrica-grande">
                <span>SUPERFICIE TOTAL DEL ESTUDIO</span>
                <strong>12.217,54</strong>
                <small>HECTÁREAS</small>
                <div class="metrica-pie">Área delimitada de análisis</div>
            </article>

            <article class="metrica">
                <span>ÁREA INUNDADA</span>
                <strong>9.396,10</strong>
                <small>HECTÁREAS</small>
                <div class="metrica-pie">Dentro de la poligonal</div>
            </article>

            <article class="metrica">
                <span>COBERTURA EVALUADA</span>
                <strong>9.886,35</strong>
                <small>HECTÁREAS</small>
                <div class="metrica-pie">Superficie con evaluación temática</div>
            </article>

            <article class="metrica metrica-acento">
                <span>AFECTACIÓN EVALUADA</span>
                <strong>71,46<small>%</small></strong>
                <div class="barra-progreso">
                    <i style="width:71.46%"></i>
                </div>
                <div class="metrica-pie">7.064,74 ha afectadas</div>
            </article>
        </div>

        <div class="seccion-intro" id="analisis-coberturas">
            <span class="numero-seccion">02 — COMPORTAMIENTO DE LAS COBERTURAS</span>
            <h2>El paisaje bajo presión.</h2>
            <p>Doce categorías CORINE Land Cover. Dos formas de leer la afectación: superficie inundada y proporción afectada.</p>
        </div>

        <section class="panel-analisis">
            <div class="panel-titulo">
                <div>
                    <span class="panel-etiqueta">COMPARACIÓN POR CATEGORÍA</span>
                    <h3>¿Dónde se concentró la inundación?</h3>
                </div>
                <div class="selector-grafico">
                    <button class="modo-grafico activo" data-modo="hectareas">Hectáreas</button>
                    <button class="modo-grafico" data-modo="porcentaje">Porcentaje</button>
                </div>
            </div>

            <div class="grafico-coberturas" id="grafico-coberturas"></div>

            <div class="nota-grafico">
                <span class="leyenda-punto"></span>
                <span id="texto-modo">Superficie inundada en hectáreas. Orden descendente.</span>
            </div>
        </section>

        <section class="panel-doble">
            <article class="panel-analisis panel-destacado">
                <span class="panel-etiqueta">MAYOR SUPERFICIE AFECTADA</span>
                <div class="dato-destacado">1.941,00 <small>ha</small></div>
                <h3>Pastos enmalezados</h3>
                <p>Es la categoría con mayor extensión inundada entre las coberturas evaluadas.</p>
                <div class="dato-secundario">
                    <span>Afectación de la categoría</span>
                    <strong>68,97 %</strong>
                </div>
            </article>

            <article class="panel-analisis panel-destacado panel-destacado-claro">
                <span class="panel-etiqueta">MÁXIMA AFECTACIÓN PROPORCIONAL</span>
                <div class="dato-destacado">100<small>%</small></div>
                <h3>Tres categorías</h3>
                <p>Vegetación secundaria, turberas y vegetación acuática registraron afectación total de su superficie evaluada.</p>
                <div class="dato-secundario">
                    <span>Categorías identificadas</span>
                    <strong>03 / 12</strong>
                </div>
            </article>
        </section>

        <div class="seccion-intro">
            <span class="numero-seccion">03 — ESTRUCTURA HIDROGRÁFICA</span>
            <h2>Un territorio fluvial.</h2>
            <p>Elementos hídricos y unidades geomorfológicas identificadas en el área de estudio.</p>
        </div>

        <section class="hidrografia-grid">
            <article class="hidro-card hidro-principal">
                <span>01 / SISTEMA FLUVIAL</span>
                <strong>1.534,75 <small>ha</small></strong>
                <h3>Río Magdalena</h3>
                <p>Superficie identificada del río dentro del análisis.</p>
            </article>

            <article class="hidro-card">
                <span>02 / CANAL</span>
                <strong>9,88 <small>ha</small></strong>
                <h3>Canal del Dique</h3>
                <p>Tramo inicial considerado en el estudio.</p>
            </article>

            <article class="hidro-card">
                <span>03 / CUERPOS LÉNTICOS</span>
                <strong>11</strong>
                <h3>Unidades identificadas</h3>
                <p>Destacan el cuerpo ID 3 (524,53 ha) y la Ciénaga de Ortiz (199,03 ha).</p>
            </article>

            <article class="hidro-card">
                <span>04 / ISLAS FLUVIALES</span>
                <strong>460,39 <small>ha</small></strong>
                <h3>Dos unidades</h3>
                <p>Isla Becerro: 325,59 ha. Unidad secundaria: 134,80 ha.</p>
            </article>

            <article class="hidro-card hidro-ancho">
                <span>05 / LONGITUD DE RIBERAS</span>
                <div class="riberas-datos">
                    <div><strong>16,54 <small>km</small></strong><span>MARGEN IZQUIERDA</span></div>
                    <div><strong>16,77 <small>km</small></strong><span>MARGEN DERECHA</span></div>
                </div>
                <p>Longitudes de las márgenes fluviales delimitadas.</p>
            </article>
        </section>

        <div class="seccion-intro">
            <span class="numero-seccion">04 — CONTEXTO CLIMÁTICO</span>
            <h2>La señal de La Niña.</h2>
            <p>Anomalías de precipitación identificadas para el periodo 2010-2011.</p>
        </div>

        <section class="clima-panel">
            <article class="clima-rango">
                <div class="clima-color clima-amarillo"></div>
                <div>
                    <span>EXCEDENTE DE PRECIPITACIÓN</span>
                    <strong>120–160%</strong>
                    <p>Rango que cubre la mayor parte del área de influencia.</p>
                </div>
            </article>

            <article class="clima-rango">
                <div class="clima-color clima-rojo"></div>
                <div>
                    <span>EXCEDENTE SEVERO</span>
                    <strong>&gt;160%</strong>
                    <p>Identificado en el sector sur de la poligonal.</p>
                </div>
            </article>

            <div class="clima-nota">
                Los rangos representan anomalías de precipitación reportadas en el análisis; no equivalen directamente a porcentajes de superficie inundada.
            </div>
        </section>

        <div class="seccion-intro">
            <span class="numero-seccion">05 — LECTURA DE RESULTADOS</span>
            <h2>Lo que revelan los datos.</h2>
            <p>Hallazgos derivados de las superficies y porcentajes calculados para las coberturas evaluadas.</p>
        </div>

        <section class="hallazgos-grid">
            <article class="hallazgo">
                <span>01</span>
                <strong>Mayor extensión</strong>
                <p>Los pastos enmalezados registraron 1.941 ha inundadas, la mayor superficie entre las categorías evaluadas.</p>
            </article>

            <article class="hallazgo">
                <span>02</span>
                <strong>Afectación total</strong>
                <p>Tres coberturas alcanzaron el 100 % de afectación: vegetación secundaria, turberas y vegetación acuática.</p>
            </article>

            <article class="hallazgo">
                <span>03</span>
                <strong>Entorno urbano</strong>
                <p>El tejido urbano continuo presentó 92,42 % de afectación, equivalente a 159,80 ha.</p>
            </article>

            <article class="hallazgo">
                <span>04</span>
                <strong>Menor proporción</strong>
                <p>El bosque denso registró el menor porcentaje de afectación: 34,06 %.</p>
            </article>
        </section>

        <section class="agradecimientos">
           <span class="panel-etiqueta" style="font-size: 18px;">RECONOCIMIENTO ACADÉMICO</span>
            

            <p>
    Extendemos nuestro reconocimiento y agradecimiento a la
    <strong>ingeniera Kellys Johana Babilonia Franco</strong>,
    por su orientación académica, rigor profesional y compromiso
    con la enseñanza. Sus conocimientos, aportes y recomendaciones
    fueron fundamentales para el desarrollo de este trabajo,
    contribuyendo al fortalecimiento de nuestras competencias
    y a nuestra formación como futuros profesionales.
</p>

            

            <div class="creditos-autores">
                <span>AUTORES</span>
                <strong>Moisés Castro · Matia Rojas · Santiago Mora</strong>
            </div>

            <div class="creditos-docente">
                <span>DOCENTE ORIENTADORA</span>
                <strong>Ing. Kellys Johana Babilonia Franco</strong>
            </div>
        </section>

        <footer class="dashboard-footer">
            <div>
                <strong>CALAMAR — PEDRAZA</strong>
                <span>ANÁLISIS ESPACIAL MULTITEMPORAL</span>
            </div>

            <div class="footer-creditos">
                <span>LANDSAT 5 · 09 FEBRERO 2011</span>
                <span>QGIS · CORINE LAND COVER · IDEAM</span>
                <span>MAGNA-SIRGAS / EPSG:3116</span>
            </div>
        </footer>

    </section>
</main>
`;

document.body.appendChild(interfaz);


/* =========================================
   DATOS DE COBERTURAS
========================================= */

const datosCoberturas = [
    { codigo:'111', nombre:'Tejido urbano continuo', total:172.90, afectada:159.80, porcentaje:92.42 },
    { codigo:'231', nombre:'Pastos limpios', total:1806.36, afectada:1072.40, porcentaje:59.37 },
    { codigo:'232', nombre:'Pastos arbolados', total:706.77, afectada:563.10, porcentaje:79.67 },
    { codigo:'233', nombre:'Pastos enmalezados', total:2814.26, afectada:1941.00, porcentaje:68.97 },
    { codigo:'243', nombre:'Mosaico de cultivos, pastos y espacios naturales', total:1105.44, afectada:956.50, porcentaje:86.53 },
    { codigo:'244', nombre:'Mosaico de pastos con espacios naturales', total:1689.04, afectada:877.10, porcentaje:51.93 },
    { codigo:'31121', nombre:'Bosque denso', total:52.85, afectada:18.00, porcentaje:34.06 },
    { codigo:'323', nombre:'Vegetación secundaria o en transición', total:48.10, afectada:48.10, porcentaje:100.00 },
    { codigo:'331', nombre:'Zonas arenosas naturales', total:133.45, afectada:133.40, porcentaje:99.96 },
    { codigo:'411', nombre:'Zonas pantanosas', total:1244.54, afectada:1182.70, porcentaje:95.03 },
    { codigo:'412', nombre:'Turberas', total:46.46, afectada:46.46, porcentaje:100.00 },
    { codigo:'413', nombre:'Vegetación acuática sobre cuerpos de agua', total:66.18, afectada:66.18, porcentaje:100.00 }
];


/* =========================================
   GENERADOR DEL GRÁFICO
========================================= */

const contenedorGrafico = interfaz.querySelector('#grafico-coberturas');
const textoModo = interfaz.querySelector('#texto-modo');

function formatoNumero(valor) {
    return valor.toLocaleString('es-CO', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function dibujarGrafico(modo = 'hectareas') {
    const ordenados = [...datosCoberturas].sort((a,b) =>
        modo === 'hectareas'
            ? b.afectada - a.afectada
            : b.porcentaje - a.porcentaje
    );

    contenedorGrafico.innerHTML = '';

    ordenados.forEach((dato, indice) => {
        const valor = modo === 'hectareas' ? dato.afectada : dato.porcentaje;
        const maximo = modo === 'hectareas' ? 2000 : 100;
        const ancho = Math.min((valor / maximo) * 100, 100);

        const fila = document.createElement('div');
        fila.className = 'fila-cobertura';

        fila.innerHTML = `
            <div class="cobertura-info">
                <span class="cobertura-numero">${String(indice + 1).padStart(2,'0')}</span>

                <div class="cobertura-nombre">
                    <strong>${dato.nombre}</strong>
                    <small>CÓDIGO ${dato.codigo}</small>
                </div>

                <strong class="cobertura-valor">
                    ${formatoNumero(valor)}${modo === 'hectareas' ? ' ha' : ' %'}
                </strong>
            </div>

            <div class="cobertura-track">
                <div class="cobertura-barra ${dato.porcentaje >= 90 ? 'barra-alta' : ''}"
                     style="width:${ancho}%"></div>
            </div>
        `;

        contenedorGrafico.appendChild(fila);
    });

    textoModo.textContent = modo === 'hectareas'
        ? 'Superficie inundada en hectáreas. Orden descendente.'
        : 'Porcentaje de la superficie de cada cobertura que resultó afectada.';
}

dibujarGrafico('hectareas');

interfaz.querySelectorAll('.modo-grafico').forEach(boton => {
    boton.addEventListener('click', () => {
        interfaz.querySelectorAll('.modo-grafico').forEach(b =>
            b.classList.remove('activo')
        );

        boton.classList.add('activo');
        dibujarGrafico(boton.dataset.modo);
    });
});


/* =========================================
   NAVEGACIÓN Y PANEL LATERAL
========================================= */

const lateral = interfaz.querySelector('#barra-lateral');
const botonLateral = interfaz.querySelector('#ocultar-lateral');
const botonesMenu = interfaz.querySelectorAll('.opcion-menu');
const secciones = interfaz.querySelectorAll('.contenido-seccion');
const tituloSeccion = interfaz.querySelector('#titulo-seccion');

function mostrarPanel() {
    lateral.classList.remove('lateral-oculto');
    document.body.classList.remove('panel-oculto');
    botonLateral.textContent = '‹';
}

function ocultarPanel() {
    lateral.classList.add('lateral-oculto');
    document.body.classList.add('panel-oculto');
    botonLateral.textContent = '›';
}

function activarDashboard() {
    document.body.classList.add('dashboard-activo');

    botonesMenu.forEach(boton => {
        boton.classList.toggle(
            'activa',
            boton.dataset.seccion === 'dashboard'
        );
    });
}

function activarInicio() {
    document.body.classList.remove('dashboard-activo');

    botonesMenu.forEach(boton => {
        boton.classList.toggle(
            'activa',
            boton.dataset.seccion === 'capas'
        );
    });

    secciones.forEach(seccion => {
        seccion.hidden = seccion.id !== 'seccion-capas';
    });

    tituloSeccion.textContent = 'INICIO';

    mostrarPanel();
}

botonLateral.addEventListener('click', () => {
    if (lateral.classList.contains('lateral-oculto')) {
        mostrarPanel();
    } else {
        ocultarPanel();
    }
});

botonesMenu.forEach(boton => {
    boton.addEventListener('click', () => {
        const nombre = boton.dataset.seccion;

        if (nombre === 'dashboard') {
            activarDashboard();
        } else if (nombre === 'capas') {
            activarInicio();
        }
    });
});

/* Estado inicial */
activarInicio();


/* =========================================
   MOVER CONTROL ORIGINAL DE CAPAS
========================================= */

const moverControlCapas = () => {
    const destino = interfaz.querySelector('#espacio-control-capas');
    const control = document.querySelector('.layer-switcher');

    if (destino && control && !destino.contains(control)) {
        destino.appendChild(control);
    }
};

moverControlCapas();
setTimeout(moverControlCapas, 1000);
setTimeout(moverControlCapas, 2500);

