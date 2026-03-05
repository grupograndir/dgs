const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');

const EXCEL_PATH = '/Users/rubenbellod/Documents/antigravity-awesome-skills/LLAMADAS ASESORES (2) (1).xlsx';
const OUTPUT_PATH = '/Users/rubenbellod/Documents/antigravity-awesome-skills/crowdfunding-platform/src/lib/calls-data.json';

function excelDateToJSDate(serial) {
    if (!serial || isNaN(serial)) return null;
    const utc_days = Math.floor(serial - 25569);
    const utc_value = utc_days * 86400;
    const date_info = new Date(utc_value * 1000);
    return date_info.toISOString().split('T')[0];
}

function anonimize(text) {
    if (!text) return 'Sin datos';
    if (typeof text !== 'string') return text;
    // Ocultar teléfonos: 657 *** ***
    if (/^\d{3}/.test(text.replace(/\s/g, ''))) {
        return text.substring(0, 3) + ' *** ***';
    }
    // Anonimizar nombres de clientes
    return 'Cliente ' + text.charAt(0).toUpperCase();
}

try {
    const workbook = xlsx.readFile(EXCEL_PATH);
    const result = {
        summary: {
            totalCalls: 0,
            contacted: 0,
            notContacted: 0
        },
        advisors: []
    };

    workbook.SheetNames.forEach(sheetName => {
        const sheet = workbook.Sheets[sheetName];
        const data = xlsx.utils.sheet_to_json(sheet);

        const advisorData = {
            name: sheetName,
            calls: data.map((row, idx) => {
                // Normalización de campos según el Excel real
                const contactedRaw = (row['Contactado'] || row['No'] || row['Nº'] || '').toString().toLowerCase();
                const isContacted = contactedRaw.includes('si') || contactedRaw === 'sí';

                result.summary.totalCalls++;
                if (isContacted) result.summary.contacted++;
                else result.summary.notContacted++;

                return {
                    id: `${sheetName}-${idx}`,
                    customer: anonimize(row['Nombre']),
                    phone: anonimize(row['Teléfono']),
                    date: excelDateToJSDate(row['Fecha'] || row['Fecha alta']),
                    dateContact: excelDateToJSDate(row['Fecha contacto']),
                    contacted: isContacted,
                    obs: row['Observaciones'] || row['__EMPTY'] || row['Observacion'] || '',
                    ref: row['Referencia'] || row['Inmueble'] || row['Anuncios'] || 'N/A'
                };
            }).filter(c => c.date !== null) // Eliminar filas vacías o sin fecha
        };
        result.advisors.push(advisorData);
    });

    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(result, null, 2));
    console.log('Datos procesados con éxito. Registros totales:', result.summary.totalCalls);
} catch (error) {
    console.error('Error al procesar el Excel:', error);
}
