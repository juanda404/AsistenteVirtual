// Datos de los temas del conjunto residencial
const topics = {
    mascotas: {
        title: "🐾 Mascotas en el Conjunto",
        content: `
            <p><strong>Según la Ley 675 y el reglamento interno:</strong></p>
            <ul class="list-disc pl-5 space-y-2">
                <li>Las mascotas deben transitar por las zonas comunes con correa y bozal (si aplica)</li>
                <li>El propietario es responsable de recoger los desechos de su mascota</li>
                <li>No está permitido bañar mascotas en las zonas comunes</li>
                <li>Los ruidos excesivos de mascotas pueden generar llamados de atención</li>
                <li>Se debe respetar el descanso de los demás residentes</li>
            </ul>
            <p class="mt-4 text-sm bg-blue-50 p-3 rounded"><strong>Tip:</strong> Si tienes problemas con mascotas de vecinos, comunícate primero con el propietario o reporta a la administración mediante la APP PROPERIX.</p>
        `,
        video: "/assets/mascotas.mp4"
    },
    ruidos: {
        title: "🔊 Normas sobre Ruidos",
        content: `
            <p><strong>Horarios y regulaciones:</strong></p>
            <ul class="list-disc pl-5 space-y-2">
                <li>Horario de silencio: 10:00 PM - 7:00 AM (días laborales)</li>
                <li>Fines de semana: se recomienda evitar ruidos fuertes después de las 11:00 PM</li>
                <li>Obras y remodelaciones solo en horario diurno (previa autorización)</li>
                <li>El uso de equipos de sonido debe ser moderado</li>
                <li>Las reuniones sociales deben mantener niveles de ruido razonables</li>
            </ul>
            <p class="mt-4 text-sm bg-blue-50 p-3 rounded"><strong>Importante:</strong> El incumplimiento reiterado puede generar multas según lo establecido en la Ley 675.</p>
        `
    },
    pagos: {
        title: "💰 Pagos y Cartera",
        content: `
            <p><strong>Información sobre administración y pagos:</strong></p>
            <ul class="list-disc pl-5 space-y-2">
                <li>La cuota de administración vence el día 10 de cada mes</li>
                <li>Los pagos en mora generan intereses de acuerdo a la ley</li>
                <li>Métodos de pago: transferencia bancaria, efectivo en apto 304 Torre 1</li>
                <li>Se puede solicitar certificado de paz y salvo en administración</li>
                <li>Las cuotas extraordinarias requieren aprobación en asamblea</li>
            </ul>
            <p class="mt-4 text-sm bg-blue-50 p-3 rounded"><strong>Recuerda:</strong> Mantener tus pagos al día te permite usar las zonas comunes sin restricciones.</p>
        `
    },
    zonas: {
        title: "🧹 Zonas Comunes",
        content: `
            <p><strong>Uso y reserva de espacios comunes:</strong></p>
            <ul class="list-disc pl-5 space-y-2">
                <li>Salón social: se reserva con 15 días de anticipación en administración</li>
                <li>Parque infantil: horario de 7:00 AM - 8:00 PM</li>
                <li>Piscina: horario de 8:00 a. m. a 8:00 p. m. con aforo controlado. El acceso es exclusivo para residentes que no se encuentren en mora, dado que se clasifica como una zona común no esencial. Se requiere reserva previa en app PROPERIX.</li>
                <li>Gimnasio: Actualmente este espacio se encuentra fuera de servicio por falta de dotación técnica y seguridad. El ingreso no está permitido hasta que la Asamblea General apruebe su adecuación y puesta en marcha</li>
                <li>Todos deben dejar los espacios limpios y ordenados</li>
            </ul>
            <p class="mt-4 text-sm bg-blue-50 p-3 rounded"><strong>Tip:</strong> Respeta los turnos y cuida las instalaciones como si fueran tuyas.</p>
        `
    },
    ley675: {
        title: "⚖️ Ley 675 de 2001",
        content: `
            <p><strong>Aspectos clave de la Ley de Propiedad Horizontal:</strong></p>
            <ul class="list-disc pl-5 space-y-2">
                <li>Regula el régimen de propiedad horizontal en Colombia</li>
                <li>Define derechos y deberes de propietarios y residentes</li>
                <li>Establece las funciones de la asamblea y el consejo</li>
                <li>Reglamenta el uso de bienes comunes y privativos</li>
                <li>Determina sanciones por incumplimiento del reglamento</li>
            </ul>
            <p class="mt-4 text-sm bg-blue-50 p-3 rounded"><strong>Importante:</strong> Todos los residentes deben conocer y cumplir el reglamento interno basado en esta ley.</p>
        `,
        video: "/assets/ley675pc2.mp4" 

    },
    convivencia: {
        title: "💬 Normas de Convivencia",
        content: `
            <p><strong>Para una mejor convivencia:</strong></p>
            <ul class="list-disc pl-5 space-y-2">
                <li>Saluda a tus vecinos y mantén una actitud cordial</li>
                <li>Respeta los espacios y horarios de los demás</li>
                <li>Reporta daños o problemas a la administración</li>
                <li>Participa en las asambleas y actividades del conjunto</li>
                <li>Comunica cualquier inquietud de forma respetuosa</li>
            </ul>
            <p class="mt-4 text-sm bg-blue-50 p-3 rounded"><strong>Recuerda:</strong> Un conjunto es como una familia, la convivencia depende de todos.</p>
        `
    }
};

// Función para seleccionar y mostrar un tema
function selectTopic(topic) {
    const data = topics[topic];
    if (data) {
        let videoHtml = '';
        
        if (data.video) {
            videoHtml = `
                <div class="w-full md:w-5/12 flex-shrink-0 mx-auto">
                    <div class="overflow-hidden rounded-xl shadow-lg bg-gray-900 border-2 border-blue-100">
                        <video controls class="w-full aspect-[9/16] object-contain bg-black">
                            <source src="${data.video}" type="video/mp4">
                            Tu navegador no soporta videos.
                        </video>
                    </div>
                </div>`;
        }

        document.getElementById('resultTitle').innerHTML = data.title;

        document.getElementById('resultContent').innerHTML = `
            <div class="flex flex-col md:flex-row-reverse gap-8 items-start">
                ${videoHtml}
                <div class="w-full ${data.video ? 'md:w-7/12' : ''}">
                    ${data.content}
                </div>
            </div>
        `;

        document.getElementById('results').classList.remove('hidden');
        document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
    }
}
// Función para manejar la búsqueda
function handleSearch(event) {
    if (event.key === 'Enter') {
        const query = event.target.value.toLowerCase();
        let foundTopic = null;

        if (query.includes('mascota') || query.includes('perro') || query.includes('gato')) {
            foundTopic = 'mascotas';
        } else if (query.includes('ruido') || query.includes('silencio') || query.includes('música')) {
            foundTopic = 'ruidos';
        } else if (query.includes('pago') || query.includes('cuota') || query.includes('administración')) {
            foundTopic = 'pagos';
        } else if (query.includes('salón') || query.includes('zona común') || query.includes('bbq')) {
            foundTopic = 'zonas';
        } else if (query.includes('ley') || query.includes('675') || query.includes('reglamento')) {
            foundTopic = 'ley675';
        } else if (query.includes('convivencia') || query.includes('vecino')) {
            foundTopic = 'convivencia';
        }

        if (foundTopic) {
            selectTopic(foundTopic);
        } else {
            document.getElementById('resultTitle').innerHTML = '🔍 Búsqueda';
            document.getElementById('resultContent').innerHTML = `
                <p>No encontramos información específica sobre "${event.target.value}".</p>
                <p class="mt-3">Por favor, intenta con alguno de estos temas:</p>
                <ul class="list-disc pl-5 mt-2">
                    <li>Mascotas</li>
                    <li>Ruidos</li>
                    <li>Pagos</li>
                    <li>Zonas comunes</li>
                    <li>Ley 675</li>
                    <li>Convivencia</li>
                </ul>
            `;
            document.getElementById('results').classList.remove('hidden');
        }
    }
}

// Función para mostrar secciones en la navegación móvil
function showSection(section) {
    event.preventDefault();
    const links = document.querySelectorAll('nav a');
    links.forEach(link => {
        link.classList.remove('text-blue-900', 'font-bold');
        link.classList.add('text-gray-400');
    });
    event.target.classList.remove('text-gray-400');
    event.target.classList.add('text-blue-900', 'font-bold');

    if (section === 'inicio') {
        document.getElementById('results').classList.add('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}