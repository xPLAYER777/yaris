const heartContainer = document.getElementById('heart');

// Si el móvil es pequeño, dibujamos menos elementos para mejorar el rendimiento
const isMobile = window.innerWidth < 100;
const totalElements = isMobile ? 50 : 150; 
const scale = isMobile ? 8 : 13; // Tamaño del corazón
const tubeRadius = isMobile ? 2.5 : 4.5; // Grosor del "tubo" del corazón

for (let i = 0; i < totalElements; i++) {
    // Parámetro t para la forma del corazón (0 a 2π)
    let t = (i / totalElements) * Math.PI * 2;

    // Fórmulas paramétricas del corazón en 2D
    let x = 16 * Math.pow(Math.sin(t), 3);
    let y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));

    // Aplicar escala
    x *= scale;
    y *= scale;

    // Crear el efecto de volumen (tubo 3D)
    let angleOffset = i * 0.4; 
    let zOffset = Math.sin(angleOffset) * tubeRadius;
    let xExtra = Math.cos(angleOffset) * tubeRadius * Math.cos(t);
    let yExtra = Math.cos(angleOffset) * tubeRadius * Math.sin(t);

    const finalX = x + xExtra;
    const finalY = y + yExtra;
    const finalZ = zOffset;

    // Crear el elemento de texto
    const textEl = document.createElement('div');
    textEl.className = 'text';
    textEl.innerText = 'TQM YARIS';

    // Posicionamiento en el espacio 3D
    // translate3d mueve el texto, y rotateY/Z hace que las letras miren hacia afuera
    textEl.style.transform = `
        translate3d(${finalX}px, ${finalY}px, ${finalZ}px) 
        rotateY(${t * 50}deg)
    `;

    heartContainer.appendChild(textEl);
}