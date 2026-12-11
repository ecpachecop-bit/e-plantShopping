import images from './plantImages.json';

// Catálogo: seis plantas distintas en cada colección. Precios en USD.
const catalog = [
  {
    "id": "interior",
    "category": "Clásicas de interior",
    "description": "Hojas, texturas y formas para dar vida a tu hogar.",
    "plants": [
      {
        "id": "snake-plant",
        "name": "Snake Plant",
        "description": "Hojas verticales y líneas definidas para un rincón contemporáneo.",
        "cost": 15
      },
      {
        "id": "spider-plant",
        "name": "Spider Plant",
        "description": "Hojas arqueadas y pequeñas plantas colgantes llenas de carácter.",
        "cost": 12
      },
      {
        "id": "peace-lily",
        "name": "Peace Lily",
        "description": "Follaje verde brillante y delicadas flores blancas.",
        "cost": 18
      },
      {
        "id": "boston-fern",
        "name": "Boston Fern",
        "description": "Frondas abundantes que aportan una textura suave y natural.",
        "cost": 20
      },
      {
        "id": "rubber-plant",
        "name": "Rubber Plant",
        "description": "Hojas anchas y brillantes con una silueta elegante.",
        "cost": 17
      },
      {
        "id": "aloe-vera",
        "name": "Aloe Vera",
        "description": "Una suculenta de hojas carnosas para espacios luminosos.",
        "cost": 14
      }
    ]
  },
  {
    "id": "aromaticas",
    "category": "Aromáticas y de flor",
    "description": "Una selección para disfrutar junto a una ventana luminosa.",
    "plants": [
      {
        "id": "lavender",
        "name": "Lavender",
        "description": "Espigas violetas y un aroma característico. Prefiere mucho sol.",
        "cost": 20
      },
      {
        "id": "jasmine",
        "name": "Jasmine",
        "description": "Flores delicadas y fragantes para una ventana luminosa.",
        "cost": 18
      },
      {
        "id": "rosemary",
        "name": "Rosemary",
        "description": "Follaje fino y aromático. Ideal para un lugar soleado.",
        "cost": 15
      },
      {
        "id": "mint",
        "name": "Mint",
        "description": "Hojas verdes de aroma fresco para tu colección de hierbas.",
        "cost": 12
      },
      {
        "id": "lemon-balm",
        "name": "Lemon Balm",
        "description": "Hojas de textura suave y un delicado aroma cítrico.",
        "cost": 14
      },
      {
        "id": "hyacinth",
        "name": "Hyacinth",
        "description": "Racimos de flores para añadir color a tu espacio.",
        "cost": 22
      }
    ]
  },
  {
    "id": "versatiles",
    "category": "Resistentes y versátiles",
    "description": "Encuentra una planta para tu próximo rincón verde.",
    "plants": [
      {
        "id": "zz-plant",
        "name": "ZZ Plant",
        "description": "Hojas brillantes y una estructura escultórica.",
        "cost": 25
      },
      {
        "id": "pothos",
        "name": "Pothos",
        "description": "Tallos colgantes y hojas en forma de corazón.",
        "cost": 10
      },
      {
        "id": "oregano",
        "name": "Oregano",
        "description": "Hojas pequeñas y aromáticas para tu rincón más luminoso.",
        "cost": 10
      },
      {
        "id": "cast-iron-plant",
        "name": "Cast Iron Plant",
        "description": "Hojas largas de color verde profundo.",
        "cost": 20
      },
      {
        "id": "succulents",
        "name": "Succulents",
        "description": "Formas compactas y hojas carnosas para una ventana con luz.",
        "cost": 18
      },
      {
        "id": "aglaonema",
        "name": "Aglaonema",
        "description": "Follaje decorativo con suaves contrastes de color.",
        "cost": 22
      }
    ]
  }
];

export const plantsArray = catalog.map(group => ({ ...group, plants: group.plants.map(plant => ({ ...plant, image: images[plant.id] })) }));
