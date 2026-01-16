// Variables globales
let porcentajeSeleccionado = null;
let esPersonalizado = false;

// Elementos del DOM
const sueldoInput = document.getElementById('sueldo');
const gastosInput = document.getElementById('gastos');
const porcentajeButtons = document.querySelectorAll('.btn-porcentaje');
const btnCustom = document.getElementById('btn-custom');
const customInput = document.getElementById('custom-input');
const porcentajeCustomInput = document.getElementById('porcentaje-custom');
const btnCalculate = document.getElementById('btn-calculate');
const resultsSection = document.getElementById('results');

// Event listeners para botones de porcentaje
porcentajeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remover clase active de todos los botones
        porcentajeButtons.forEach(b => b.classList.remove('active'));
        
        if (btn.id === 'btn-custom') {
            // Mostrar input personalizado
            btn.classList.add('active');
            customInput.style.display = 'block';
            porcentajeCustomInput.focus();
            esPersonalizado = true;
            porcentajeSeleccionado = null;
        } else {
            // Seleccionar porcentaje predefinido
            btn.classList.add('active');
            customInput.style.display = 'none';
            porcentajeSeleccionado = parseFloat(btn.dataset.porcentaje);
            esPersonalizado = false;
        }
    });
});

// Event listener para input personalizado
porcentajeCustomInput.addEventListener('input', () => {
    porcentajeSeleccionado = parseFloat(porcentajeCustomInput.value);
});

// Event listener para calcular
btnCalculate.addEventListener('click', calcular);

// Permitir calcular con Enter
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        calcular();
    }
});

function calcular() {
    // Obtener valores
    const sueldo = parseFloat(sueldoInput.value) || 0;
    const gastos = parseFloat(gastosInput.value) || 0;
    
    // Validar porcentaje
    let porcentajeAhorro = 0;
    if (esPersonalizado) {
        porcentajeAhorro = parseFloat(porcentajeCustomInput.value) || 0;
    } else if (porcentajeSeleccionado !== null) {
        porcentajeAhorro = porcentajeSeleccionado;
    }
    
    // Validaciones
    if (sueldo <= 0) {
        alert('Por favor ingresa un sueldo válido');
        return;
    }
    
    if (gastos < 0) {
        alert('Los gastos no pueden ser negativos');
        return;
    }
    
    if (porcentajeAhorro <= 0 || porcentajeAhorro > 100) {
        alert('Por favor selecciona o ingresa un porcentaje de ahorro válido (entre 0% y 100%)');
        return;
    }
    
    // Calcular valores
    const disponible = sueldo - gastos;
    const ahorroMensual = (disponible * porcentajeAhorro) / 100;
    const restoParaGastar = disponible - ahorroMensual;
    const gastoDiario = restoParaGastar / 30; // Dividir entre 30 días
    
    // Proyecciones
    const proyeccion6Meses = ahorroMensual * 6;
    const proyeccion1Ano = ahorroMensual * 12;
    
    // Mostrar resultados
    mostrarResultados(
        sueldo,
        gastos,
        disponible,
        ahorroMensual,
        gastoDiario,
        proyeccion6Meses,
        proyeccion1Ano
    );
}

function mostrarResultados(sueldo, gastos, disponible, ahorroMensual, gastoDiario, proyeccion6, proyeccion12) {
    // Formatear números
    const formatearMoneda = (valor) => {
        return new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN',
            minimumFractionDigits: 2
        }).format(valor);
    };
    
    // Mostrar sección de resultados
    resultsSection.style.display = 'grid';
    
    // Actualizar gasto diario
    const gastoDiarioElement = document.getElementById('gasto-diario');
    const statusDiarioElement = document.getElementById('status-diario');
    const cardGastoDiario = document.querySelector('.gasto-diario');
    
    gastoDiarioElement.textContent = formatearMoneda(gastoDiario);
    
    // Determinar si está bien o mal (criterio: si el gasto diario es razonable)
    // Consideramos razonable si es al menos $50 por día
    if (gastoDiario >= 50) {
        cardGastoDiario.classList.add('bueno');
        cardGastoDiario.classList.remove('malo');
        statusDiarioElement.textContent = '✅ Situación financiera saludable';
        statusDiarioElement.className = 'status bueno';
    } else if (gastoDiario >= 0) {
        cardGastoDiario.classList.add('malo');
        cardGastoDiario.classList.remove('bueno');
        statusDiarioElement.textContent = '⚠️ Presupuesto diario muy ajustado';
        statusDiarioElement.className = 'status malo';
    } else {
        cardGastoDiario.classList.add('malo');
        cardGastoDiario.classList.remove('bueno');
        statusDiarioElement.textContent = '❌ Gastos superan los ingresos';
        statusDiarioElement.className = 'status malo';
    }
    
    // Actualizar ahorro mensual
    document.getElementById('ahorro-mensual').textContent = formatearMoneda(ahorroMensual);
    
    // Actualizar proyecciones
    document.getElementById('proyeccion-6').textContent = formatearMoneda(proyeccion6);
    document.getElementById('proyeccion-12').textContent = formatearMoneda(proyeccion12);
    
    // Actualizar resumen
    document.getElementById('resumen-ingresos').textContent = formatearMoneda(sueldo);
    document.getElementById('resumen-gastos').textContent = formatearMoneda(gastos);
    document.getElementById('resumen-disponible').textContent = formatearMoneda(disponible);
    document.getElementById('resumen-ahorro').textContent = formatearMoneda(ahorroMensual);
    document.getElementById('resumen-diario').textContent = formatearMoneda(gastoDiario);
    
    // Scroll suave a los resultados
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}