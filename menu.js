// Datos del menú. Para poner precios: cambia price: null por el número, ej. price: 8.50
window.MENU = {
  currency: "$",
  tagline: { es: "Come hungry, leave happy", en: "Come hungry, leave happy" },
  sections: [
    {
      id: "clasicos", color: "purple",
      name: { es: "Clásicos", en: "Classics" },
      items: [
        { img: "sabores-panama", price: 7.50, name: { es: "Sabores de Panamá", en: "Flavors of Panama" },
          desc: { es: "Dos hojaldras doradas, huevos al gusto y salchichitas guisadas en salsa criolla.",
                  en: "Two golden hojaldras (Panamanian fry bread), eggs your way and sausages stewed in creole sauce." } },
        { img: "panama-classic", price: 7.50, name: { es: "Panamá Classic", en: "Panama Classic" },
          desc: { es: "Dos tortillas de maíz con queso amarillo fundido, huevo frito, cebolla morada encurtida y microgreens, acompañadas de carne guisada encebollada.",
                  en: "Two corn tortillas with melted American cheese, fried egg, pickled red onion and microgreens, served with stewed beef and onions." } },
        { img: "panama-encebollado", price: 8.75, name: { es: "Panamá Encebollado", en: "Panamá Encebollado" },
          desc: { es: "Dos tortillas de maíz hechas en casa con queso cheddar fundido, acompañadas de bistec de carne magra encebollado con pimentones condimentados y tomate fresco.",
                  en: "Two homemade corn tortillas with melted cheddar cheese, served with a lean beef steak smothered in onions and seasoned bell peppers, plus fresh tomato." } },
        { img: "huevos-rancheros", price: 7.50, name: { es: "Huevos Rancheros", en: "Huevos Rancheros" },
          desc: { es: "Huevos cocinados en salsa de tomate especiada, terminados con microgreens y acompañados de tostadas de masa madre.",
                  en: "Eggs cooked in spiced tomato sauce, finished with microgreens and served with sourdough toast." } }
      ]
    },
    {
      id: "pancakes", color: "orange",
      name: { es: "Pancakes & French Toasts", en: "Pancakes & French Toasts" },
      items: [
        { img: "all-american", price: 7.50, name: { es: "All American Breakfast", en: "All American Breakfast" },
          desc: { es: "Pancakes dorados con mantequilla y miel de abeja, huevos revueltos cremosos y bacon crujiente.",
                  en: "Golden pancakes with butter and honey, creamy scrambled eggs and crispy bacon." } },
        { img: "banana-sesame", price: 6.50, name: { es: "Banana Sesame Crunch Pancakes", en: "Banana Sesame Crunch Pancakes" },
          desc: { es: "Pancakes esponjosos coronados con crema batida, banana fresca, crocante de sésamo y un toque de miel de abeja.",
                  en: "Fluffy pancakes topped with whipped cream, fresh banana, sesame brittle and a touch of honey." } },
        { img: "strawberry-cream", price: 6.50, name: { es: "Strawberry Cream Pancakes", en: "Strawberry Cream Pancakes" },
          desc: { es: "Pancakes esponjosos coronados con crema batida y conserva casera de fresa.",
                  en: "Fluffy pancakes topped with whipped cream and homemade strawberry preserve." } },
        { img: "blueberry-vanilla", price: 6.50, name: { es: "Blueberry Vanilla Crunch Pancakes", en: "Blueberry Vanilla Crunch Pancakes" },
          desc: { es: "Pancakes esponjosos coronados con crema batida, conserva de blueberries, crumble de vainilla y un toque de miel de abeja.",
                  en: "Fluffy pancakes topped with whipped cream, blueberry preserve, vanilla crumble and a touch of honey." } },
        { img: "creme-brulee", price: 7.50, name: { es: "Crème Brûlée French Toast", en: "Crème Brûlée French Toast" },
          desc: { es: "French toast rellena de crema estilo crème brûlée, cubierta con caramelo flameado y acompañada de crema batida, fresas, banano y blueberries.",
                  en: "French toast filled with crème brûlée–style custard, finished with torched caramel and served with whipped cream, strawberries, banana and blueberries." } }
      ]
    },
    {
      id: "bowls", color: "green",
      name: { es: "Bowls", en: "Bowls" },
      items: [
        { img: "honey-berry-bowl", price: 5.95, name: { es: "Honey Berry Bowl", en: "Honey Berry Bowl" },
          desc: { es: "Yogurt griego con banana, fresas, blueberries, granola, nueces y miel de abeja.",
                  en: "Greek yogurt with banana, strawberries, blueberries, granola, walnuts and honey." } }
      ]
    },
    {
      id: "tostadas", color: "blue",
      name: { es: "Tostadas & Croissants", en: "Toasts & Croissants" },
      sub: { es: "Todas las tostadas: extra de pollo a la plancha +$2.50.", en: "All toasts: add grilled chicken +$2.50." },
      items: [
        { img: "loaded-avocado", price: 6.50, name: { es: "Loaded Avocado Toast", en: "Loaded Avocado Toast" },
          desc: { es: "Pan de masa madre tostado con aguacate, mozzarella gratinada, tomate cherry, cebolla morada encurtida, huevo y verdes frescos.",
                  en: "Toasted sourdough with avocado, melted mozzarella, cherry tomatoes, pickled red onion, egg and fresh greens." } },
        { img: "mediterranea", price: 6.50, name: { es: "Tostada Mediterránea", en: "Mediterranean Toast" },
          desc: { es: "Masa madre tostada con mozzarella gratinada, hongos, tomate cherry y albahaca fresca.",
                  en: "Toasted sourdough with melted mozzarella, mushrooms, cherry tomatoes and fresh basil." } },
        { img: "bruschetta", price: 6.50, name: { es: "Bruschetta", en: "Bruschetta" },
          desc: { es: "Pan de masa madre tostado con pesto, tomates cherry, mozzarella gratinada, albahaca fresca y un toque de aceite de oliva.",
                  en: "Toasted sourdough with pesto, cherry tomatoes, melted mozzarella, fresh basil and a drizzle of olive oil." } },
        { img: "croissant-royale", price: 5.95, name: { es: "Croissant Royale", en: "Croissant Royale" },
          desc: { es: "Croissant de mantequilla relleno de omelet, jamón, tomate, lechuga y mozzarella fundida, acompañado de salsa de desayuno.",
                  en: "Butter croissant filled with omelet, ham, tomato, lettuce and melted mozzarella, served with breakfast sauce." } },
        { img: "croissant-italiano", price: 5.95, name: { es: "Croissant Italiano", en: "Italian Croissant" },
          desc: { es: "Croissant de mantequilla con jamón de cerdo, pepperoni, tomate, mozzarella rallada y pesto.",
                  en: "Butter croissant with ham, pepperoni, tomato, shredded mozzarella and pesto." } }
      ]
    },
    {
      id: "sandwiches", color: "red",
      name: { es: "Sandwiches & Burgers", en: "Sandwiches & Burgers" },
      items: [
        { img: "chicken-wrap", price: 7.50, name: { es: "Crunchy Chicken Wrap", en: "Crunchy Chicken Wrap" },
          desc: { es: "Wrap tostado relleno de pollo a la plancha o crispy, lechuga fresca, tomate y salsa de ajo, acompañado de papas fritas sazonadas.",
                  en: "Toasted wrap filled with grilled or crispy chicken, fresh lettuce, tomato and garlic sauce, served with seasoned fries." } },
        { img: "house-burger", price: 9.50, name: { es: "Malabar House Burger", en: "Malabar House Burger" },
          desc: { es: "Combinación de carne de res 100% Angus y cerdo, queso, cebolla caramelizada, tomate, lechuga y salsa de la casa, acompañada de papas fritas sazonadas.",
                  en: "Blend of 100% Angus beef and pork, cheese, caramelized onion, tomato, lettuce and house sauce, served with seasoned fries." } },
        { img: "morning-burger", price: 7.50, name: { es: "Morning Burger", en: "Morning Burger" },
          desc: { es: "Pan artesanal con huevos revueltos, bacon crujiente, queso amarillo fundido, tomate, lechuga y salsa de la casa, coronado con microgreens.",
                  en: "Artisan bun with scrambled eggs, crispy bacon, melted American cheese, tomato, lettuce and house sauce, topped with microgreens." } }
      ]
    },
    {"id": "emparedados", "color": "orange", "name": {"es": "Emparedados · Panini", "en": "Sandwiches · Panini"}, "sub": {"es": "Orden acompañada de chips.", "en": "Served with chips."}, "items": [{"name": {"es": "Pollo honey mustard", "en": "Honey Mustard Chicken"}, "price": 8.95, "img": "panini-pollo-honey-mustard", "desc": {"es": "Jamón, tomate y queso cheddar fundido con salsa honey mustard, en pan ciabatta tostado.", "en": "Ham, tomato and melted cheddar with honey mustard sauce, on toasted ciabatta."}}, {"name": {"es": "Pollo BBQ", "en": "BBQ Chicken"}, "price": 8.95, "img": "panini-pollo-bbq", "desc": {"es": "Pollo desmechado en salsa BBQ, lechuga, tomate y queso fundido en pan ciabatta tostado.", "en": "Shredded chicken in BBQ sauce, lettuce, tomato and melted cheese on toasted ciabatta."}}, {"name": {"es": "Panini Pollo Capresse", "en": "Chicken Caprese Panini"}, "price": 8.95, "img": "panini-pollo-caprese", "desc": {"es": "Pollo, tomate y mozzarella gratinada con salsa cremosa de albahaca, en pan ciabatta tostado.", "en": "Chicken, tomato and gratinéed mozzarella with creamy basil sauce, on toasted ciabatta."}}, {"name": {"es": "Panini de ropa vieja", "en": "Ropa Vieja Panini"}, "price": 9.95, "desc": {"es": "Carne desmechada guisada al estilo criollo en pan prensado.", "en": "Creole-style shredded stewed beef on pressed bread."}}, {"name": {"es": "Panini Italiano", "en": "Italian Panini"}, "price": 9.95, "img": "panini-italiano", "desc": {"es": "Pepperoni, jamón y embutidos, tomate, mozzarella fundida y pesto en pan ciabatta tostado.", "en": "Pepperoni, ham and cold cuts, tomato, melted mozzarella and pesto on toasted ciabatta."}}, {"name": {"es": "Tuna Melt", "en": "Tuna Melt"}, "price": 6.99, "desc": {"es": "Ensalada de atún con queso derretido en pan tostado.", "en": "Tuna salad with melted cheese on toasted bread."}}]},
    // --- Bebidas (menú del pizarrón). prices: [tamaño 1, tamaño 2]; null = no se vende en ese tamaño ---
    {"id": "caliente", "color": "orange", "name": {"es": "Café caliente", "en": "Hot Drinks"}, "sizes": [{"es": "Pequeño", "en": "Small", "k": "S"}, {"es": "Mediano", "en": "Medium", "k": "M"}], "note": {"es": "Sabores extra $0.60 · Leche vegetal (almendra) $0.60 · Leche regular: entera, descremada o deslactosada.", "en": "Extra flavors $0.60 · Plant milk (almond) $0.60 · Regular milk: whole, skim or lactose-free."}, "items": [{"name": {"es": "Espresso", "en": "Espresso"}, "prices": [1.95, 2.75], "desc": {"es": "Shot de café intenso, recién extraído.", "en": "A bold, freshly pulled shot of coffee."}}, {"name": {"es": "Macchiato", "en": "Macchiato"}, "prices": [2.45, 2.95], "desc": {"es": "Espresso manchado con un toque de espuma de leche.", "en": "Espresso marked with a touch of milk foam."}}, {"name": {"es": "Capuchino", "en": "Cappuccino"}, "prices": [2.95, 3.5], "desc": {"es": "Espresso con leche vaporizada y abundante espuma.", "en": "Espresso with steamed milk and a thick layer of foam."}}, {"name": {"es": "Capuchino Royal", "en": "Royal Cappuccino"}, "prices": [3.35, 3.85], "desc": {"es": "Nuestro capuchino coronado con crema batida y sirope.", "en": "Our cappuccino topped with whipped cream and syrup."}}, {"name": {"es": "Latte Tradicional", "en": "Classic Latte"}, "prices": [2.85, 3.55], "desc": {"es": "Espresso suave con leche vaporizada y arte latte.", "en": "Smooth espresso with steamed milk and latte art."}}, {"name": {"es": "Latte Royal", "en": "Royal Latte"}, "prices": [3.35, 3.85], "desc": {"es": "Latte con crema batida y sirope.", "en": "Latte with whipped cream and syrup."}}, {"name": {"es": "Mocaccino", "en": "Mochaccino"}, "prices": [3.1, 3.55], "desc": {"es": "Espresso, chocolate y leche vaporizada.", "en": "Espresso, chocolate and steamed milk."}}, {"name": {"es": "Americano", "en": "Americano"}, "prices": [1.55, 1.99], "desc": {"es": "Espresso alargado con agua caliente.", "en": "Espresso lengthened with hot water."}}, {"name": {"es": "Café con leche", "en": "Coffee with Milk"}, "prices": [2.95, 3.55], "desc": {"es": "El clásico: café con leche caliente.", "en": "The classic: coffee with hot milk."}}, {"name": {"es": "Chai Latte", "en": "Chai Latte"}, "prices": [3.3, 3.75], "desc": {"es": "Té chai especiado con leche vaporizada.", "en": "Spiced chai tea with steamed milk."}, "img": "chai-latte"}, {"name": {"es": "Matcha Latte", "en": "Matcha Latte"}, "prices": [3.3, 3.55], "desc": {"es": "Té verde matcha batido con leche vaporizada.", "en": "Whisked matcha green tea with steamed milk."}, "img": "matcha-latte"}, {"name": {"es": "Irish Baileys", "en": "Irish Baileys"}, "prices": [null, 3.99], "desc": {"es": "Café caliente con un toque de Baileys.", "en": "Hot coffee with a splash of Baileys."}, "img": "irish-baileys"}, {"name": {"es": "Chocolate tradicional", "en": "Hot Chocolate"}, "prices": [2.9, 3.3], "desc": {"es": "Chocolate caliente cremoso.", "en": "Creamy hot chocolate."}}, {"name": {"es": "Chocolate Royal", "en": "Royal Hot Chocolate"}, "prices": [2.9, 3.3], "desc": {"es": "Chocolate caliente con crema batida y sirope.", "en": "Hot chocolate with whipped cream and syrup."}}, {"name": {"es": "Pour Over", "en": "Pour Over"}, "prices": [null, 5.99], "desc": {"es": "Café filtrado a mano, taza por taza.", "en": "Hand-poured filter coffee, brewed cup by cup."}}, {"name": {"es": "Dirty Chai", "en": "Dirty Chai"}, "prices": [4.1, 4.55], "desc": {"es": "Chai latte con un shot de espresso.", "en": "Chai latte with a shot of espresso."}, "img": "dirty-chai"}]},
    {"id": "frio", "color": "blue", "name": {"es": "Bebidas frías", "en": "Cold Drinks"}, "sizes": [{"es": "Mediano", "en": "Medium", "k": "M"}, {"es": "Grande", "en": "Large", "k": "L"}], "items": [{"name": {"es": "Frappé", "en": "Frappé"}, "prices": [4.25, 5.25], "desc": {"es": "Café batido con hielo y leche, cremoso y bien frío.", "en": "Coffee blended with ice and milk, creamy and ice-cold."}}, {"name": {"es": "Cold Brew", "en": "Cold Brew"}, "prices": [2.75, 3.25], "desc": {"es": "Café infusionado en frío por horas: suave y poco ácido.", "en": "Coffee steeped cold for hours: smooth and low in acidity."}}, {"name": {"es": "Cold Brew Latte", "en": "Cold Brew Latte"}, "prices": [3.6, 4.25], "desc": {"es": "Cold brew con leche sobre hielo.", "en": "Cold brew with milk over ice."}}, {"name": {"es": "Iced Caramel Latte", "en": "Iced Caramel Latte"}, "prices": [4.25, 5.25], "desc": {"es": "Espresso, leche y caramelo sobre hielo.", "en": "Espresso, milk and caramel over ice."}}, {"name": {"es": "Iced Dirty Chai", "en": "Iced Dirty Chai"}, "prices": [4.5, 5.5], "desc": {"es": "Chai latte frío con un shot de espresso.", "en": "Iced chai latte with a shot of espresso."}, "img": "iced-dirty-chai"}, {"name": {"es": "Iced Chai Latte", "en": "Iced Chai Latte"}, "prices": [4.25, 5.25], "desc": {"es": "Té chai especiado con leche sobre hielo.", "en": "Spiced chai tea with milk over ice."}, "img": "iced-chai-latte"}, {"name": {"es": "Iced Matcha Latte", "en": "Iced Matcha Latte"}, "prices": [4.25, 5.25], "desc": {"es": "Matcha con leche sobre hielo.", "en": "Matcha with milk over ice."}, "img": "iced-matcha-latte"}, {"name": {"es": "Iced Capuchino", "en": "Iced Cappuccino"}, "prices": [3.5, 3.99], "desc": {"es": "Espresso con leche fría y espuma sobre hielo.", "en": "Espresso with cold milk and foam over ice."}}, {"name": {"es": "Iced Latte", "en": "Iced Latte"}, "prices": [3.7, 4.7], "desc": {"es": "Espresso con leche sobre hielo.", "en": "Espresso with milk over ice."}}, {"name": {"es": "Iced Moka", "en": "Iced Mocha"}, "prices": [3.7, 4.7], "desc": {"es": "Espresso, chocolate y leche sobre hielo.", "en": "Espresso, chocolate and milk over ice."}}]},
    {"id": "smoothies", "color": "green", "name": {"es": "Smoothies", "en": "Smoothies"}, "flat": {"price": 3.99, "k": "L", "es": "Grande", "en": "Large"}, "items": [{"name": {"es": "Piña-mango-kale", "en": "Pineapple-Mango-Kale"}, "prices": null, "desc": {"es": "Piña, mango y kale.", "en": "Pineapple, mango and kale."}, "img": "smoothie-pina-mango-kale"}, {"name": {"es": "Matcha Piña", "en": "Matcha Pineapple"}, "prices": null, "desc": {"es": "Matcha con piña.", "en": "Matcha with pineapple."}}, {"name": {"es": "Matcha Maracuyá", "en": "Matcha Passion Fruit"}, "prices": null, "desc": {"es": "Matcha con maracuyá.", "en": "Matcha with passion fruit."}}, {"name": {"es": "Maracuyá-kale", "en": "Passion Fruit-Kale"}, "prices": null, "desc": {"es": "Maracuyá y kale.", "en": "Passion fruit and kale."}}, {"name": {"es": "Frutos Rojos", "en": "Mixed Berries"}, "prices": null, "desc": {"es": "Mezcla de frutos rojos.", "en": "A blend of mixed berries."}, "img": "smoothie-frutos-rojos"}, {"name": {"es": "Fresa-banana", "en": "Strawberry-Banana"}, "prices": null, "desc": {"es": "Fresa y banana.", "en": "Strawberry and banana."}, "img": "smoothie-fresa-banana"}, {"name": {"es": "Golden milk", "en": "Golden Milk"}, "prices": null, "desc": {"es": "Cúrcuma, especias y leche.", "en": "Turmeric, spices and milk."}, "img": "smoothie-golden-milk"}, {"name": {"es": "Mango-Piña", "en": "Mango-Pineapple"}, "prices": null, "desc": {"es": "Mango y piña.", "en": "Mango and pineapple."}, "img": "smoothie-mango-pina"}, {"name": {"es": "Piña colada", "en": "Piña Colada"}, "prices": null, "desc": {"es": "Piña y coco, sin alcohol.", "en": "Pineapple and coconut, alcohol-free."}}, {"name": {"es": "Piña-Kale", "en": "Pineapple-Kale"}, "prices": null, "desc": {"es": "Piña y kale.", "en": "Pineapple and kale."}}]},
    {"id": "limonadas", "color": "red", "name": {"es": "Limonadas", "en": "Lemonades"}, "flat": {"price": 2.99, "k": "L", "es": "Grande", "en": "Large"}, "items": [{"name": {"es": "Limonada Blueberry", "en": "Blueberry Lemonade"}, "prices": null, "desc": {"es": "Limonada frappé con blueberries.", "en": "Frozen lemonade with blueberries."}, "img": "limonada-blueberry"}, {"name": {"es": "Limonada fresa", "en": "Strawberry Lemonade"}, "prices": null, "desc": {"es": "Limonada frappé con fresa.", "en": "Frozen lemonade with strawberry."}}, {"name": {"es": "Limonada Coco", "en": "Coconut Lemonade"}, "prices": null, "desc": {"es": "Limonada frappé con coco.", "en": "Frozen lemonade with coconut."}, "img": "limonada-coco"}]}
  ]
};
