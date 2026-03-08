export type Region = {
	code: string;
	name: string;
};

export type Commune = {
	code: string;
	name: string;
	regionCode: string;
};

export const COUNTRIES: string[] = [
	'Chile',
	'Argentina',
	'Perú',
	'Bolivia',
	'Brasil',
	'Uruguay',
	'Paraguay',
	'Colombia',
	'México',
	'España',
	'Estados Unidos'
];

export const REGIONS: Region[] = [
	{ code: 'AP', name: 'Arica y Parinacota' },
	{ code: 'TA', name: 'Tarapacá' },
	{ code: 'AN', name: 'Antofagasta' },
	{ code: 'AT', name: 'Atacama' },
	{ code: 'CO', name: 'Coquimbo' },
	{ code: 'VS', name: 'Valparaíso' },
	{ code: 'RM', name: 'Región Metropolitana de Santiago' },
	{ code: 'LI', name: "Libertador General Bernardo O'Higgins" },
	{ code: 'ML', name: 'Maule' },
	{ code: 'NB', name: 'Ñuble' },
	{ code: 'BI', name: 'Biobío' },
	{ code: 'AR', name: 'La Araucanía' },
	{ code: 'LR', name: 'Los Ríos' },
	{ code: 'LL', name: 'Los Lagos' },
	{ code: 'AI', name: 'Aysén del General Carlos Ibáñez del Campo' },
	{ code: 'MA', name: 'Magallanes y de la Antártica Chilena' }
];

export const COMMUNES: Commune[] = [
	{ code: 'ARICA', name: 'Arica', regionCode: 'AP' },
	{ code: 'CAMARONES', name: 'Camarones', regionCode: 'AP' },
	{ code: 'PUTRE', name: 'Putre', regionCode: 'AP' },
	{ code: 'GENERAL_LAGOS', name: 'General Lagos', regionCode: 'AP' },

	{ code: 'IQUIQUE', name: 'Iquique', regionCode: 'TA' },
	{ code: 'ALTO_HOSPICIO', name: 'Alto Hospicio', regionCode: 'TA' },
	{ code: 'POZO_ALMONTE', name: 'Pozo Almonte', regionCode: 'TA' },
	{ code: 'PICA', name: 'Pica', regionCode: 'TA' },

	{ code: 'ANTOFAGASTA', name: 'Antofagasta', regionCode: 'AN' },
	{ code: 'MEJILLONES', name: 'Mejillones', regionCode: 'AN' },
	{ code: 'TALTAL', name: 'Taltal', regionCode: 'AN' },
	{ code: 'CALAMA', name: 'Calama', regionCode: 'AN' },
	{ code: 'SAN_PEDRO_DE_ATACAMA', name: 'San Pedro de Atacama', regionCode: 'AN' },

	{ code: 'COPIAPO', name: 'Copiapó', regionCode: 'AT' },
	{ code: 'CALDERA', name: 'Caldera', regionCode: 'AT' },
	{ code: 'VALLENAR', name: 'Vallenar', regionCode: 'AT' },
	{ code: 'CHAÑARAL_COM', name: 'Chañaral', regionCode: 'AT' },

	{ code: 'LA_SERENA', name: 'La Serena', regionCode: 'CO' },
	{ code: 'COQUIMBO', name: 'Coquimbo', regionCode: 'CO' },
	{ code: 'OVALLE', name: 'Ovalle', regionCode: 'CO' },
	{ code: 'ILLAPEL', name: 'Illapel', regionCode: 'CO' },

	{ code: 'VALPARAISO', name: 'Valparaíso', regionCode: 'VS' },
	{ code: 'VIÑA_DEL_MAR', name: 'Viña del Mar', regionCode: 'VS' },
	{ code: 'QUILPUE', name: 'Quilpué', regionCode: 'VS' },
	{ code: 'VILLA_ALEMANA', name: 'Villa Alemana', regionCode: 'VS' },
	{ code: 'QUILLOTA', name: 'Quillota', regionCode: 'VS' },
	{ code: 'SAN_ANTONIO', name: 'San Antonio', regionCode: 'VS' },

	{ code: 'SANTIAGO', name: 'Santiago', regionCode: 'RM' },
	{ code: 'PROVIDENCIA', name: 'Providencia', regionCode: 'RM' },
	{ code: 'LAS_CONDES', name: 'Las Condes', regionCode: 'RM' },
	{ code: 'ÑUNOA', name: 'Ñuñoa', regionCode: 'RM' },
	{ code: 'LA_FLORIDA', name: 'La Florida', regionCode: 'RM' },
	{ code: 'PUENTE_ALTO', name: 'Puente Alto', regionCode: 'RM' },
	{ code: 'MAIPU', name: 'Maipú', regionCode: 'RM' },
	{ code: 'PEÑALOLEN', name: 'Peñalolén', regionCode: 'RM' },
	{ code: 'LO_BARNECHEA', name: 'Lo Barnechea', regionCode: 'RM' },
	{ code: 'SAN_BERNARDO', name: 'San Bernardo', regionCode: 'RM' },

	{ code: 'RANCAGUA', name: 'Rancagua', regionCode: 'LI' },
	{ code: 'MACHALI', name: 'Machalí', regionCode: 'LI' },
	{ code: 'SAN_FERNANDO', name: 'San Fernando', regionCode: 'LI' },

	{ code: 'TALCA', name: 'Talca', regionCode: 'ML' },
	{ code: 'CURICO', name: 'Curicó', regionCode: 'ML' },
	{ code: 'LINARES', name: 'Linares', regionCode: 'ML' },
	{ code: 'CAUQUENES', name: 'Cauquenes', regionCode: 'ML' },

	{ code: 'CHILLAN', name: 'Chillán', regionCode: 'NB' },
	{ code: 'CHILLAN_VIEJO', name: 'Chillán Viejo', regionCode: 'NB' },
	{ code: 'SAN_CARLOS', name: 'San Carlos', regionCode: 'NB' },

	{ code: 'CONCEPCION', name: 'Concepción', regionCode: 'BI' },
	{ code: 'TALCAHUANO', name: 'Talcahuano', regionCode: 'BI' },
	{ code: 'SAN_PEDRO_DE_LA_PAZ', name: 'San Pedro de la Paz', regionCode: 'BI' },
	{ code: 'LOS_ANGELES', name: 'Los Ángeles', regionCode: 'BI' },

	{ code: 'TEMUCO', name: 'Temuco', regionCode: 'AR' },
	{ code: 'PADRE_LAS_CASAS', name: 'Padre Las Casas', regionCode: 'AR' },
	{ code: 'VILCUN', name: 'Vilcún', regionCode: 'AR' },
	{ code: 'ANGOL', name: 'Angol', regionCode: 'AR' },

	{ code: 'VALDIVIA', name: 'Valdivia', regionCode: 'LR' },
	{ code: 'LA_UNION', name: 'La Unión', regionCode: 'LR' },

	{ code: 'PUERTO_MONTT', name: 'Puerto Montt', regionCode: 'LL' },
	{ code: 'PUERTO_VARAS', name: 'Puerto Varas', regionCode: 'LL' },
	{ code: 'OSORNO', name: 'Osorno', regionCode: 'LL' },
	{ code: 'CASTRO', name: 'Castro', regionCode: 'LL' },

	{ code: 'COIHAIQUE', name: 'Coihaique', regionCode: 'AI' },
	{ code: 'AYSEN', name: 'Aysén', regionCode: 'AI' },

	{ code: 'PUNTA_ARENAS', name: 'Punta Arenas', regionCode: 'MA' },
	{ code: 'PUERTO_NATALES', name: 'Puerto Natales', regionCode: 'MA' }
];
