window.siteConfig = {
    businessName: 'FLORERÍA ESENCIAL',
    tagline: 'Flores que hablan de amor y belleza.',

    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',

    email: 'contacto@esencial.pe',
    address: 'Calle de los Jazmines 321, Arequipa',
    city: 'Arequipa, Perú',

    mapEmbedUrl: 'https://maps.google.com/maps?q=Calle%20de%20los%20Jazmines%20321%2C%20Arequipa%2C%20Per%C3%BA&t=&z=15&ie=UTF8&iwloc=&output=embed',

    schedule: [
        ['Lunes - Sábado', '9:00 a.m. - 7:00 p.m.'],
        ['Domingos', '10:00 a.m. - 2:00 p.m.']
    ],

    scheduleSummary: 'Lun - Sáb: 9 AM - 7 PM | Dom: Mañanas',

    social: {
        facebook: 'https://facebook.com/esencialfloreria',
        instagram: 'https://instagram.com/esencialfloreria',
        tiktok: 'https://tiktok.com/@esencialfloreria'
    },

    aboutText: 'En Esencial Florería creamos arreglos florales que transmiten emociones y embellecen tus momentos más importantes. Somos un equipo de floristas con una pasión por las flores naturales.',
    footerText: 'Flores frescas y arreglos únicos para cada ocasión.',

    categories: [
        { id: 'arreglos', name: 'Arreglos de Celebración', image: 'assets/images/categories/arreglos.jpg' },
        { id: 'cumpleaños', name: 'Decoración Cumpleaños', image: 'assets/images/categories/cumpleaños.jpg' },
        { id: 'matrimonio', name: 'Arreglos para Bodas', image: 'assets/images/categories/matrimonio.jpg' },
        { id: 'zonas', name: 'Decoración de Espacios', image: 'assets/images/categories/zonas.jpg' }
    ],

    products: [
        {
            name: 'Arreglo Celebración Premium',
            category: 'arreglos',
            description: 'Flores selectas, ramas naturales y follaje para ocasiones especiales.',
            price: '250.00',
            image: 'assets/images/products/arreglo-premium.jpg',
            featured: true
        },
        {
            name: 'Cesta para Cumpleaños Junior',
            category: 'cumpleaños',
            description: 'Diseñado para los pequeños cumpleañeros: rosas, lazos y oso suave.',
            price: '80.00',
            image: 'assets/images/products/cumpleaños-jr.jpg',
            featured: true
        },
        {
            name: 'Arreglo Floral para Boda',
            category: 'matrimonio',
            description: 'Arreglo elegante con lirios, rosas y eucalipto para la solemnidad.',
            price: '450.00',
            image: 'assets/images/products/boda.jpg',
            featured: true
        },
        {
            name: 'Combo Decoración Baño o Sala',
            category: 'zonas',
            description: 'Conjunto de flores frescas para decorar pequeños espacios.',
            price: '120.00',
            image: 'assets/images/products/combo-sala.jpg',
            featured: false
        }
    ],

    promotions: [
        {
            title: 'Combo Novia Feliz',
            description: 'Sorpréndela en su gran día con 20% de descuento.',
            image: 'assets/images/gallery/promo-novia.jpg',
            validUntil: 'Válido todo el mes'
        }
    ],

    messages: {
        general: 'Hola, deseo información sobre arreglos florales.',
        order: 'Hola, deseo encargar un arreglo de flores.',
        product: 'Hola, deseo consultar por el arreglo: ',
        promo: 'Hola, deseo aprovechar la promoción: '
    }
};