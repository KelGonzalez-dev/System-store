// Textos que vienen de la base de datos (productos, categorías, cintas, pasos, alt de fotos).
// Cada fila: [español, inglés, portugués, árabe]. Si un texto NO está aquí (por ejemplo un producto nuevo
// creado desde el panel), se muestra tal cual fue escrito. Para traducirlo, agrega una fila.
export default [
  // ---- categorías
  ['Jugos naturales', 'Natural juices', 'Sucos naturais', 'عصائر طبيعية'],
  ['Batidos', 'Shakes & smoothies', 'Vitaminas e shakes', 'ميلك شيك وسموذي'],
  ['Sándwiches', 'Sandwiches', 'Sanduíches', 'ساندويتشات'],
  ['Platos', 'Dishes', 'Pratos', 'أطباق'],
  ['Frutas y postres', 'Fruit & desserts', 'Frutas e sobremesas', 'فواكه وحلويات'],

  // ---- cinta superior
  ['Domicilios por WhatsApp', 'WhatsApp delivery', 'Entregas pelo WhatsApp', 'توصيل عبر واتساب'],
  ['Maicao', 'Maicao', 'Maicao', 'مايكاو'],
  ['Uribia', 'Uribia', 'Uribia', 'أوريبيا'],
  ['La Guajira', 'La Guajira', 'La Guajira', 'لا غواخيرا'],

  // ---- pasos
  ['Elige tu sede', 'Choose your location', 'Escolha sua unidade', 'اختر فرعك'],
  ['Cada sede tiene su propio menú y su propio WhatsApp.', 'Each location has its own menu and its own WhatsApp.', 'Cada unidade tem seu próprio cardápio e seu próprio WhatsApp.', 'لكل فرع قائمته الخاصة ورقم واتساب خاص به.'],
  ['Arma tu pedido', 'Build your order', 'Monte seu pedido', 'جهّز طلبك'],
  ['Agrega tus jugos, batidos y platos favoritos al carrito.', 'Add your favorite juices, shakes and dishes to the cart.', 'Adicione seus sucos, vitaminas e pratos favoritos ao carrinho.', 'أضف عصائرك وميلك شيك وأطباقك المفضلة إلى السلة.'],
  ['Envíalo por WhatsApp', 'Send it by WhatsApp', 'Envie pelo WhatsApp', 'أرسله عبر واتساب'],
  ['Te llega el resumen listo para enviar. Sin vueltas.', 'You get the summary ready to send. No hassle.', 'O resumo chega pronto para enviar. Sem complicação.', 'يصلك ملخص الطلب جاهزاً للإرسال. بكل بساطة.'],

  // ---- galería (texto alternativo de las fotos)
  ['Jugo de naranja con pitillo', 'Orange juice with a straw', 'Suco de laranja com canudo', 'عصير برتقال مع شفّاطة'],
  ['Sándwich recién hecho', 'Freshly made sandwich', 'Sanduíche feito na hora', 'ساندويتش طازج'],
  ['Tres jugos y batidos fríos', 'Three cold juices and shakes', 'Três sucos e vitaminas gelados', 'ثلاثة عصائر وميلك شيك باردة'],
  ['Frutas frescas', 'Fresh fruit', 'Frutas frescas', 'فواكه طازجة'],

  // ---- productos: nombre
  ['Naranja natural', 'Natural orange juice', 'Suco de laranja natural', 'عصير برتقال طبيعي'],
  ['Mora en agua', 'Blackberry with water', 'Amora com água', 'عصير العليق بالماء'],
  ['Mora en leche', 'Blackberry with milk', 'Amora com leite', 'عصير العليق بالحليب'],
  ['Maracuyá', 'Passion fruit', 'Maracujá', 'فاكهة العاطفة'],
  ['Lulo', 'Lulo (naranjilla)', 'Lulo (naranjilla)', 'لولو (نارانخيلا)'],
  ['Mango', 'Mango', 'Manga', 'مانجو'],
  ['Guanábana', 'Soursop', 'Graviola', 'جوانابانا (قشطة شائكة)'],
  ['Corozo', 'Corozo (regional fruit)', 'Corozo (fruta regional)', 'كوروسو (فاكهة محلية)'],
  ['Tamarindo', 'Tamarind', 'Tamarindo', 'تمر هندي'],
  ['Limonada natural', 'Natural lemonade', 'Limonada natural', 'ليمونادة طبيعية'],
  ['Limonada de coco', 'Coconut lemonade', 'Limonada de coco', 'ليمونادة جوز الهند'],
  ['Limonada cerezada', 'Cherry lemonade', 'Limonada com cereja', 'ليمونادة الكرز'],
  ['Jugo verde', 'Green juice', 'Suco verde', 'العصير الأخضر'],
  ['Shake de fresa', 'Strawberry shake', 'Milkshake de morango', 'ميلك شيك الفراولة'],
  ['Shake de galleta', 'Cookie shake', 'Milkshake de biscoito', 'ميلك شيك البسكويت'],
  ['Batido de banano y avena', 'Banana & oat smoothie', 'Vitamina de banana e aveia', 'سموذي الموز والشوفان'],
  ['Batido proteico', 'Protein smoothie', 'Vitamina proteica', 'سموذي بروتين'],
  ['Mango con yogur', 'Mango with yogurt', 'Manga com iogurte', 'مانجو بالزبادي'],
  ['Sándwich de pollo', 'Chicken sandwich', 'Sanduíche de frango', 'ساندويتش دجاج'],
  ['Club sándwich', 'Club sandwich', 'Club sanduíche', 'كلوب ساندويتش'],
  ['Sándwich de cerdo', 'Pork sandwich', 'Sanduíche de porco', 'ساندويتش لحم الخنزير'],
  ['Sándwich vegetal', 'Veggie sandwich', 'Sanduíche vegetariano', 'ساندويتش خضار'],
  ['Parrilla con patacones', 'Grill with patacones', 'Grelhado com patacones', 'مشاوي مع باتاكونيس'],
  ['Pechuga a la plancha', 'Grilled chicken breast', 'Peito de frango grelhado', 'صدر دجاج مشوي'],
  ['Desayuno completo', 'Full breakfast', 'Café da manhã completo', 'فطور كامل'],
  ['Bandeja ejecutiva', 'Executive plate', 'Prato executivo', 'الطبق التنفيذي'],
  ['Ensalada de frutas', 'Fruit salad', 'Salada de frutas', 'سلطة فواكه'],
  ['Cóctel de frutas', 'Fruit cocktail', 'Coquetel de frutas', 'كوكتيل فواكه'],
  ['Copa de helado', 'Ice cream cup', 'Taça de sorvete', 'كأس آيس كريم'],
  ['Fruta picada', 'Chopped fruit', 'Frutas picadas', 'فواكه مقطّعة'],

  // ---- productos: descripción
  ['Exprimida al momento, sin azúcar añadida.', 'Freshly squeezed, no added sugar.', 'Espremida na hora, sem açúcar adicionado.', 'معصورة طازجة في لحظتها، بدون سكر مضاف.'],
  ['Mora fresca licuada con agua y hielo.', 'Fresh blackberries blended with water and ice.', 'Amora fresca batida com água e gelo.', 'عليق طازج مخفوق مع الماء والثلج.'],
  ['Cremoso, con leche entera fría.', 'Creamy, made with cold whole milk.', 'Cremoso, com leite integral gelado.', 'كريمي، مع حليب كامل بارد.'],
  ['Ácido y refrescante, en agua o en leche.', 'Tart and refreshing, with water or milk.', 'Ácido e refrescante, com água ou leite.', 'حامض ومنعش، بالماء أو بالحليب.'],
  ['El clásico de siempre, bien frío.', 'The all-time classic, ice cold.', 'O clássico de sempre, bem gelado.', 'الكلاسيكي المعتاد، شديد البرودة.'],
  ['Mango maduro, dulce y espeso.', 'Ripe mango, sweet and thick.', 'Manga madura, doce e encorpada.', 'مانجو ناضج، حلو وكثيف.'],
  ['Cremosa y suave, en leche o en agua.', 'Creamy and smooth, with milk or water.', 'Cremosa e suave, com leite ou água.', 'كريمية وناعمة، بالحليب أو بالماء.'],
  ['Sabor de la región, bien helado.', 'A taste of the region, ice cold.', 'Sabor da região, bem gelado.', 'نكهة المنطقة، مثلّج جداً.'],
  ['Agridulce, natural y refrescante.', 'Sweet and sour, natural and refreshing.', 'Agridoce, natural e refrescante.', 'حلو وحامض، طبيعي ومنعش.'],
  ['Limón fresco, hielo y un toque de hierbabuena.', 'Fresh lemon, ice and a hint of mint.', 'Limão fresco, gelo e um toque de hortelã.', 'ليمون طازج وثلج ولمسة من النعناع.'],
  ['Cremosa, con leche de coco.', 'Creamy, made with coconut milk.', 'Cremosa, com leite de coco.', 'كريمية، بحليب جوز الهند.'],
  ['Limonada con granadina y cereza.', 'Lemonade with grenadine and cherry.', 'Limonada com groselha e cereja.', 'ليمونادة مع شراب الرمان (غرنادين) والكرز.'],
  ['Piña, pepino, apio y limón.', 'Pineapple, cucumber, celery and lemon.', 'Abacaxi, pepino, aipo e limão.', 'أناناس وخيار وكرفس وليمون.'],
  ['Fresas, helado de vainilla y leche.', 'Strawberries, vanilla ice cream and milk.', 'Morangos, sorvete de baunilha e leite.', 'فراولة وآيس كريم فانيليا وحليب.'],
  ['Helado, leche y galleta triturada.', 'Ice cream, milk and crushed cookies.', 'Sorvete, leite e biscoito triturado.', 'آيس كريم وحليب وبسكويت مجروش.'],
  ['Energía natural para empezar el día.', 'Natural energy to start your day.', 'Energia natural para começar o dia.', 'طاقة طبيعية لبداية يومك.'],
  ['Banano, avena, mantequilla de maní y leche.', 'Banana, oats, peanut butter and milk.', 'Banana, aveia, manteiga de amendoim e leite.', 'موز وشوفان وزبدة الفول السوداني وحليب.'],
  ['Mango, yogur natural y hielo.', 'Mango, plain yogurt and ice.', 'Manga, iogurte natural e gelo.', 'مانجو وزبادي طبيعي وثلج.'],
  ['Pollo desmechado, queso, lechuga y tomate.', 'Shredded chicken, cheese, lettuce and tomato.', 'Frango desfiado, queijo, alface e tomate.', 'دجاج مفتّت وجبن وخس وطماطم.'],
  ['Jamón, pollo, queso, huevo y tocineta.', 'Ham, chicken, cheese, egg and bacon.', 'Presunto, frango, queijo, ovo e bacon.', 'هام ودجاج وجبن وبيض وبيكون.'],
  ['Cerdo desmechado, queso y salsa de la casa.', 'Shredded pork, cheese and house sauce.', 'Porco desfiado, queijo e molho da casa.', 'لحم خنزير مفتّت وجبن وصلصة المحل.'],
  ['Queso, aguacate, tomate y lechuga.', 'Cheese, avocado, tomato and lettuce.', 'Queijo, abacate, tomate e alface.', 'جبن وأفوكادو وطماطم وخس.'],
  ['Carne a la plancha con patacones y ensalada.', 'Griddled beef with patacones (fried plantain) and salad.', 'Carne na chapa com patacones (banana-da-terra frita) e salada.', 'لحم على الصاج مع باتاكونيس (موز أخضر مقلي) وسلطة.'],
  ['Con arroz, ensalada y papas.', 'With rice, salad and potatoes.', 'Com arroz, salada e batatas.', 'مع أرز وسلطة وبطاطس.'],
  ['Huevos al gusto, arepa, queso y jugo.', 'Eggs your way, arepa, cheese and juice.', 'Ovos do seu jeito, arepa, queijo e suco.', 'بيض حسب الطلب وأريبا وجبن وعصير.'],
  ['Plato del día con sopa y jugo.', 'Dish of the day with soup and juice.', 'Prato do dia com sopa e suco.', 'طبق اليوم مع شوربة وعصير.'],
  ['Frutas de temporada con helado y crema.', 'Seasonal fruit with ice cream and cream.', 'Frutas da estação com sorvete e creme.', 'فواكه الموسم مع آيس كريم وكريمة.'],
  ['Frutas picadas con jugo de naranja.', 'Chopped fruit with orange juice.', 'Frutas picadas com suco de laranja.', 'فواكه مقطّعة مع عصير البرتقال.'],
  ['Tres bolas, salsa y topping a elegir.', 'Three scoops, sauce and your choice of topping.', 'Três bolas, calda e cobertura à escolha.', 'ثلاث كرات مع صلصة وإضافات من اختيارك.'],
  ['Piña, papaya, sandía y melón con limón.', 'Pineapple, papaya, watermelon and melon with lime.', 'Abacaxi, mamão, melancia e melão com limão.', 'أناناس وبابايا وبطيخ وشمام مع الليمون.'],
];

// Fragmentos que aparecen dentro de las direcciones (se reemplazan dentro del texto).
export const ADDRESS_BITS = [
  ['(a media cuadra de la plaza)', '(half a block from the main square)', '(a meio quarteirão da praça)', '(على بعد نصف شارع من الساحة الرئيسية)'],
  ['La Guajira', 'La Guajira', 'La Guajira', 'لا غواخيرا'],
  ['Maicao', 'Maicao', 'Maicao', 'مايكاو'],
  ['Uribia', 'Uribia', 'Uribia', 'أوريبيا'],
];
