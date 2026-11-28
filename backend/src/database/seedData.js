const photos = [
  'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1551879400-111a9087cd86?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1100&q=85',
  'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=1100&q=85'
];

const recipes = [
  {
    title: 'Whipped ricotta & roasted tomato toast', description: 'Cloud-soft ricotta, slow-roasted cherry tomatoes and a little basil oil on crisp sourdough.',
    imageUrl: photos[0], cuisine: 'Italian', category: 'Breakfast', dietaryType: 'Vegetarian', prepTime: 15, cookTime: 20, difficulty: 'Easy', servings: 2,
    ingredients: [['Sourdough bread', '2 slices'], ['Whole-milk ricotta', '¾ cup'], ['Cherry tomatoes', '1 cup'], ['Fresh basil', 'A handful'], ['Olive oil', '2 tbsp']],
    instructions: ['Heat the oven to 400°F (200°C) and line a small tray with parchment.', 'Toss the cherry tomatoes with olive oil, salt and black pepper.', 'Spread the tomatoes on the tray and roast until soft and blistered, about 18 minutes.', 'Drain any excess liquid from the ricotta so the toast stays crisp.', 'Whip the ricotta with a pinch of salt until smooth and airy.', 'Toast the sourdough until golden on both sides.', 'Spread ricotta on each toast, spoon over tomatoes and finish with torn basil.']
  },
  {
    title: 'Golden hour lemon orzo', description: 'A one-pan, silky lemon orzo with spinach, parmesan and just enough garlic.',
    imageUrl: photos[1], cuisine: 'Mediterranean', category: 'Lunch', dietaryType: 'Vegetarian', prepTime: 10, cookTime: 20, difficulty: 'Easy', servings: 4,
    ingredients: [['Orzo', '1½ cups'], ['Vegetable broth', '3 cups'], ['Baby spinach', '2 cups'], ['Lemon', '1'], ['Parmesan', '½ cup']],
    instructions: ['Finely zest the lemon, squeeze the juice and set both aside.', 'Warm olive oil in a deep skillet over medium heat.', 'Add minced garlic and toast briefly until fragrant, without browning it.', 'Stir in the dry orzo and toast for two minutes.', 'Pour in the broth, bring to a gentle simmer and stir often.', 'Cook until the orzo is tender and most of the broth has been absorbed.', 'Fold in spinach, lemon zest, lemon juice and parmesan; season and serve warm.']
  },
  {
    title: 'Miso-glazed crispy tofu bowls', description: 'Crispy-edged tofu with a sticky-sweet glaze, fluffy rice and crunchy cucumber.',
    imageUrl: photos[2], cuisine: 'Japanese', category: 'Dinner', dietaryType: 'Vegan', prepTime: 20, cookTime: 25, difficulty: 'Medium', servings: 2,
    ingredients: [['Extra-firm tofu', '14 oz'], ['White miso', '1 tbsp'], ['Maple syrup', '1 tbsp'], ['Jasmine rice', '1 cup'], ['Cucumber', '1']],
    instructions: ['Rinse the rice until the water runs mostly clear, then cook according to its package.', 'Wrap the tofu in a clean towel and press for 10 minutes.', 'Cut the tofu into cubes and toss with cornstarch and a pinch of salt.', 'Pan-fry the cubes in a thin layer of oil until golden on every side.', 'Whisk miso, maple syrup, rice vinegar and a spoonful of water into a glaze.', 'Pour the glaze over the tofu and toss until shiny and lightly sticky.', 'Serve over rice with sliced cucumber and sesame seeds.']
  },
  {
    title: 'Olive oil & dark chocolate cake', description: 'A tender, deeply chocolatey one-bowl cake with a glossy top and flaky salt.',
    imageUrl: photos[3], cuisine: 'Italian', category: 'Dessert', dietaryType: 'Vegetarian', prepTime: 15, cookTime: 35, difficulty: 'Easy', servings: 8,
    ingredients: [['Dark chocolate', '200 g'], ['Extra-virgin olive oil', '½ cup'], ['Eggs', '3'], ['Caster sugar', '¾ cup'], ['Cocoa powder', '⅓ cup']],
    instructions: ['Heat the oven to 350°F (175°C) and line an 8-inch cake pan.', 'Melt the dark chocolate gently over a pan of simmering water.', 'Whisk olive oil into the melted chocolate until glossy, then let it cool slightly.', 'Beat the eggs and sugar until thick, pale and ribbon-like.', 'Fold the chocolate mixture into the eggs, then sift in cocoa and salt.', 'Pour the batter into the pan and bake until the center has a slight wobble.', 'Cool completely in the pan and finish with flaky salt before slicing.']
  },
  {
    title: 'Green goddess chickpea salad', description: 'A fresh, herby lunch with creamy avocado dressing and buttery chickpeas.',
    imageUrl: photos[4], cuisine: 'Californian', category: 'Lunch', dietaryType: 'Vegan', prepTime: 15, cookTime: 0, difficulty: 'Easy', servings: 3,
    ingredients: [['Chickpeas', '1 can'], ['Avocado', '1'], ['Cucumber', '½'], ['Fresh herbs', '1 cup'], ['Lemon juice', '2 tbsp']],
    instructions: ['Drain and rinse the chickpeas, then pat them dry.', 'Chop the cucumber into small bite-size pieces.', 'Pick the parsley, chives and dill leaves from their stems.', 'Add avocado, herbs, lemon juice, olive oil and water to a blender.', 'Blend the dressing until smooth, adding water a teaspoon at a time.', 'Toss chickpeas and cucumber with enough dressing to coat evenly.', 'Taste for salt and pepper, then top with extra herbs and serve.']
  },
  {
    title: 'Brown butter peach pancakes', description: 'Weekend pancakes with caramelized peaches, nutty brown butter and a hint of cinnamon.',
    imageUrl: photos[5], cuisine: 'American', category: 'Breakfast', dietaryType: 'Vegetarian', prepTime: 15, cookTime: 15, difficulty: 'Easy', servings: 4,
    ingredients: [['All-purpose flour', '1½ cups'], ['Buttermilk', '1¼ cups'], ['Peaches', '2'], ['Butter', '4 tbsp'], ['Cinnamon', '½ tsp']],
    instructions: ['Melt the butter over medium heat until the milk solids turn hazelnut brown.', 'Pour the butter into a bowl and let it cool for five minutes.', 'Whisk flour, baking powder, cinnamon and a pinch of salt in a large bowl.', 'Whisk buttermilk and egg together, then stir in half of the brown butter.', 'Fold wet ingredients into dry just until no large dry patches remain.', 'Cook small scoops on a warm buttered griddle until bubbles appear; flip and finish.', 'Slice the peaches and serve over the pancakes with the remaining brown butter.']
  },
  {
    title: 'Blueberry oat cloud pancakes', description: 'Fluffy plant-based pancakes with burst blueberries and a maple-lemon finish.',
    imageUrl: photos[6], cuisine: 'American', category: 'Breakfast', dietaryType: 'Vegan', prepTime: 15, cookTime: 15, difficulty: 'Easy', servings: 4,
    ingredients: [['Rolled oats', '1 cup'], ['All-purpose flour', '1 cup'], ['Oat milk', '1½ cups'], ['Blueberries', '1 cup'], ['Maple syrup', '3 tbsp']],
    instructions: ['Blend the oats into a fine flour and add it to a mixing bowl.', 'Whisk in flour, baking powder, cinnamon and a pinch of salt.', 'Pour in oat milk, maple syrup and vanilla, stirring until just combined.', 'Let the batter rest for five minutes so the oats can hydrate.', 'Fold in half of the blueberries without crushing them.', 'Cook pancakes on a lightly oiled griddle until bubbles form, then flip.', 'Serve with the remaining berries, maple syrup and a little lemon zest.']
  },
  {
    title: 'Smoky tofu breakfast tacos', description: 'Crisp tofu, warm beans and limey salsa tucked into soft breakfast tortillas.',
    imageUrl: photos[7], cuisine: 'Mexican', category: 'Breakfast', dietaryType: 'Vegan', prepTime: 15, cookTime: 15, difficulty: 'Easy', servings: 3,
    ingredients: [['Firm tofu', '12 oz'], ['Black beans', '1 cup'], ['Corn tortillas', '6'], ['Smoked paprika', '1 tsp'], ['Avocado', '1']],
    instructions: ['Drain the tofu, pat dry and crumble it into rough bite-size pieces.', 'Warm oil in a skillet and cook diced onion until soft.', 'Add tofu, smoked paprika, cumin and a pinch of salt.', 'Cook, stirring occasionally, until the tofu edges turn lightly golden.', 'Warm the black beans in a small pot with a splash of water and lime.', 'Heat tortillas in a dry pan until soft and lightly charred.', 'Fill tortillas with tofu and beans, then add avocado and chopped cilantro.']
  },
  {
    title: 'Apple cinnamon chia porridge', description: 'A cozy pot of oats and chia with soft apples, toasted walnuts and maple.',
    imageUrl: photos[8], cuisine: 'British', category: 'Breakfast', dietaryType: 'Vegan', prepTime: 10, cookTime: 15, difficulty: 'Easy', servings: 2,
    ingredients: [['Rolled oats', '1 cup'], ['Chia seeds', '2 tbsp'], ['Oat milk', '2 cups'], ['Apple', '1 large'], ['Walnuts', '¼ cup']],
    instructions: ['Dice the apple, leaving the skin on for color and texture.', 'Toast chopped walnuts in a dry saucepan and set them aside.', 'Add oats, chia seeds, oat milk and cinnamon to the same pan.', 'Bring the mixture to a gentle simmer while stirring the bottom.', 'Fold in half of the diced apple and cook until the oats are creamy.', 'Stir in maple syrup and a pinch of salt, then remove from the heat.', 'Spoon into bowls and finish with remaining apple and toasted walnuts.']
  },
  {
    title: 'Crispy mushroom and white bean hash', description: 'Golden potatoes, savory mushrooms and creamy beans with bright parsley.',
    imageUrl: photos[9], cuisine: 'American', category: 'Breakfast', dietaryType: 'Vegan', prepTime: 15, cookTime: 25, difficulty: 'Easy', servings: 3,
    ingredients: [['Yukon potatoes', '3 medium'], ['Cremini mushrooms', '8 oz'], ['White beans', '1 can'], ['Red onion', '½'], ['Fresh parsley', '¼ cup']],
    instructions: ['Cut the potatoes into small even cubes and rinse off excess starch.', 'Simmer potatoes in salted water for five minutes, then drain thoroughly.', 'Heat olive oil in a wide skillet and spread potatoes in one layer.', 'Let the potatoes brown before turning; cook until crisp and tender.', 'Add sliced onion and mushrooms, seasoning with smoked paprika and pepper.', 'Fold in drained white beans and heat until warmed through.', 'Finish with chopped parsley and a squeeze of lemon before serving.']
  },
  {
    title: 'Sausage and pepper shakshuka', description: 'A skillet of spiced tomatoes, sweet peppers and eggs with savory sausage.',
    imageUrl: photos[10], cuisine: 'North African-inspired', category: 'Breakfast', dietaryType: 'Meat', prepTime: 15, cookTime: 25, difficulty: 'Medium', servings: 4,
    ingredients: [['Pork sausage', '8 oz'], ['Eggs', '4'], ['Crushed tomatoes', '1 can'], ['Red bell pepper', '1'], ['Ground cumin', '1 tsp']],
    instructions: ['Remove sausage from its casing and break it into small pieces.', 'Brown the sausage in an oven-safe skillet, then transfer to a plate.', 'Cook sliced pepper and onion in the sausage drippings until softened.', 'Stir in cumin, paprika and crushed tomatoes, then simmer for ten minutes.', 'Return sausage to the pan and season the sauce to taste.', 'Make four wells in the sauce and crack an egg into each one.', 'Cover and cook until the whites are set; scatter parsley and serve with bread.']
  },
  {
    title: 'Bacon avocado breakfast burrito', description: 'A hearty wrap with crisp bacon, soft eggs, avocado and fresh tomato salsa.',
    imageUrl: photos[11], cuisine: 'Tex-Mex', category: 'Breakfast', dietaryType: 'Meat', prepTime: 15, cookTime: 15, difficulty: 'Easy', servings: 2,
    ingredients: [['Bacon', '6 rashers'], ['Large eggs', '4'], ['Flour tortillas', '2'], ['Avocado', '1'], ['Cherry tomatoes', '½ cup']],
    instructions: ['Chop tomatoes and toss them with lime juice, salt and chopped cilantro.', 'Cook bacon in a skillet until crisp, then drain on a paper towel.', 'Pour off most of the bacon fat, leaving a thin coating in the pan.', 'Whisk eggs with a spoonful of water and softly scramble over low heat.', 'Warm tortillas in a dry pan so they bend without tearing.', 'Layer eggs, bacon, sliced avocado and tomato salsa down each tortilla.', 'Fold in the sides, roll tightly and toast seam-side down before serving.']
  },
  {
    title: 'Chicken sausage spinach frittata', description: 'A golden oven frittata with chicken sausage, tender spinach and herbs.',
    imageUrl: photos[12], cuisine: 'Italian', category: 'Breakfast', dietaryType: 'Meat', prepTime: 12, cookTime: 20, difficulty: 'Easy', servings: 4,
    ingredients: [['Chicken sausage', '8 oz'], ['Eggs', '8'], ['Baby spinach', '2 cups'], ['Red onion', '½'], ['Feta', '⅓ cup']],
    instructions: ['Heat the oven to 375°F (190°C) and whisk eggs with salt and pepper.', 'Slice the chicken sausage into coins and brown them in an oven-safe skillet.', 'Add diced onion and cook until translucent.', 'Fold in spinach and stir just until the leaves wilt.', 'Pour the beaten eggs evenly over the sausage and vegetables.', 'Scatter feta across the surface and cook on the stovetop until edges set.', 'Bake until the center is just firm, rest five minutes and slice into wedges.']
  },
  {
    title: 'Smoked salmon breakfast rice bowl', description: 'Warm rice, silky eggs and smoked salmon with cucumber and sesame.',
    imageUrl: photos[13], cuisine: 'Japanese-inspired', category: 'Breakfast', dietaryType: 'Meat', prepTime: 15, cookTime: 15, difficulty: 'Easy', servings: 2,
    ingredients: [['Smoked salmon', '4 oz'], ['Cooked rice', '2 cups'], ['Eggs', '2'], ['Cucumber', '½'], ['Sesame seeds', '1 tbsp']],
    instructions: ['Warm the cooked rice with a splash of water until steaming.', 'Slice cucumber thinly and season it with rice vinegar and a pinch of salt.', 'Whisk eggs with soy sauce and cook into soft curds in a lightly oiled pan.', 'Divide hot rice between two bowls and make a shallow well in each.', 'Arrange scrambled egg and folded smoked salmon over the rice.', 'Add cucumber, scallions and sesame seeds to each bowl.', 'Serve immediately with lemon wedges and extra soy sauce at the table.']
  },
  {
    title: 'Roasted pumpkin and lentil salad', description: 'Sweet roasted squash, earthy lentils and peppery greens with tahini dressing.',
    imageUrl: photos[14], cuisine: 'Middle Eastern', category: 'Lunch', dietaryType: 'Vegan', prepTime: 15, cookTime: 30, difficulty: 'Easy', servings: 4,
    ingredients: [['Pumpkin or squash', '1 small'], ['Green lentils', '1 cup'], ['Baby arugula', '3 cups'], ['Tahini', '3 tbsp'], ['Lemon', '1']],
    instructions: ['Heat the oven to 425°F (220°C) and line a sheet pan.', 'Peel and cube squash, then toss it with oil, cumin and salt.', 'Roast squash until browned at the edges and tender in the middle.', 'Rinse lentils and simmer in salted water until just tender.', 'Whisk tahini, lemon juice, garlic and water into a pourable dressing.', 'Drain lentils and toss them with warm squash and chopped parsley.', 'Serve over arugula with tahini dressing and toasted pumpkin seeds.']
  },
  {
    title: 'Peanut tofu noodle bowl', description: 'Chewy noodles and crisp vegetables under a creamy, gingery peanut sauce.',
    imageUrl: photos[15], cuisine: 'Thai-inspired', category: 'Lunch', dietaryType: 'Vegan', prepTime: 20, cookTime: 20, difficulty: 'Medium', servings: 3,
    ingredients: [['Rice noodles', '8 oz'], ['Firm tofu', '12 oz'], ['Peanut butter', '¼ cup'], ['Red cabbage', '2 cups'], ['Lime', '1']],
    instructions: ['Press tofu for ten minutes and slice it into thin rectangles.', 'Whisk peanut butter, lime juice, soy sauce, ginger and warm water.', 'Pan-fry tofu in a little oil until crisp on both sides.', 'Cook rice noodles according to the package, then rinse briefly with cool water.', 'Shred cabbage and carrots into thin ribbons for easy eating.', 'Toss noodles with half the peanut sauce and pile on the vegetables.', 'Top with tofu, scallions and crushed peanuts, then serve remaining sauce alongside.']
  },
  {
    title: 'Red lentil tomato soup', description: 'A velvety, gently spiced soup finished with lemon and fresh coriander.',
    imageUrl: photos[16], cuisine: 'Indian-inspired', category: 'Lunch', dietaryType: 'Vegan', prepTime: 10, cookTime: 30, difficulty: 'Easy', servings: 4,
    ingredients: [['Red lentils', '1 cup'], ['Crushed tomatoes', '1 can'], ['Vegetable stock', '4 cups'], ['Yellow onion', '1'], ['Ground cumin', '1 tsp']],
    instructions: ['Rinse lentils under cold water until it runs clear.', 'Warm oil in a soup pot and cook diced onion until soft.', 'Add garlic, cumin and turmeric and stir until fragrant.', 'Pour in tomatoes, stock and rinsed lentils.', 'Bring to a boil, then lower the heat and simmer until lentils collapse.', 'Blend half the soup for a creamy texture while leaving some lentils whole.', 'Add lemon juice, adjust salt and serve with coriander and warm flatbread.']
  },
  {
    title: 'Chicken pesto and arugula wrap', description: 'Juicy chicken, basil pesto and peppery greens rolled up for an easy lunch.',
    imageUrl: photos[17], cuisine: 'Italian', category: 'Lunch', dietaryType: 'Meat', prepTime: 15, cookTime: 15, difficulty: 'Easy', servings: 2,
    ingredients: [['Chicken breast', '10 oz'], ['Flour tortillas', '2 large'], ['Basil pesto', '3 tbsp'], ['Arugula', '2 cups'], ['Roasted red pepper', '½ cup']],
    instructions: ['Pat the chicken dry and season it with salt, pepper and dried oregano.', 'Heat a skillet and sear chicken until browned on both sides.', 'Lower the heat and cook through to 165°F (74°C), then rest briefly.', 'Slice the roasted pepper into strips and drain any excess oil.', 'Spread pesto across each tortilla, leaving a small border around the edge.', 'Add sliced chicken, arugula and roasted pepper in an even line.', 'Roll tightly, slice on the diagonal and serve with lemon.']
  },
  {
    title: 'Turkey quinoa stuffed peppers', description: 'Colorful peppers filled with spiced turkey, quinoa and a bright tomato sauce.',
    imageUrl: photos[18], cuisine: 'Mediterranean', category: 'Lunch', dietaryType: 'Meat', prepTime: 20, cookTime: 35, difficulty: 'Medium', servings: 4,
    ingredients: [['Ground turkey', '1 lb'], ['Quinoa', '¾ cup'], ['Bell peppers', '4'], ['Crushed tomatoes', '1 cup'], ['Parsley', '¼ cup']],
    instructions: ['Heat the oven to 375°F (190°C) and rinse the quinoa.', 'Simmer quinoa in salted water until fluffy, then drain if needed.', 'Cut peppers in half lengthwise and remove seeds and ribs.', 'Brown turkey with diced onion, garlic, oregano and black pepper.', 'Stir cooked quinoa and half the tomatoes into the turkey mixture.', 'Fill pepper halves, set in a baking dish and spoon remaining tomatoes around them.', 'Cover and bake until peppers are tender, then garnish with parsley.']
  },
  {
    title: 'Beef bulgogi rice bowls', description: 'Thin beef in a sweet-savory pear marinade with rice and quick pickled cucumber.',
    imageUrl: photos[19], cuisine: 'Korean', category: 'Lunch', dietaryType: 'Meat', prepTime: 25, cookTime: 15, difficulty: 'Medium', servings: 3,
    ingredients: [['Beef sirloin', '1 lb'], ['Asian pear', '½'], ['Soy sauce', '¼ cup'], ['Jasmine rice', '1½ cups'], ['Cucumber', '1']],
    instructions: ['Freeze the beef for 15 minutes so it is easier to slice thinly.', 'Grate pear and mix with soy sauce, sesame oil, garlic and brown sugar.', 'Slice beef against the grain and coat with the marinade.', 'Rinse and cook rice according to the package directions.', 'Toss cucumber ribbons with rice vinegar and a pinch of sugar.', 'Sear beef in a very hot pan in batches until browned and caramelized.', 'Serve beef over rice with cucumber, scallions and toasted sesame seeds.']
  },
  {
    title: 'Tuna and white bean lemon salad', description: 'A pantry-friendly bowl of flaky tuna, creamy beans and crisp celery.',
    imageUrl: photos[20], cuisine: 'Mediterranean', category: 'Lunch', dietaryType: 'Meat', prepTime: 15, cookTime: 0, difficulty: 'Easy', servings: 3,
    ingredients: [['Tuna in olive oil', '2 cans'], ['Cannellini beans', '1 can'], ['Celery', '2 stalks'], ['Lemon', '1'], ['Flat-leaf parsley', '½ cup']],
    instructions: ['Drain the beans and rinse them gently under cool water.', 'Drain tuna, reserving a spoonful of its olive oil.', 'Slice celery thinly and finely chop parsley and red onion.', 'Whisk lemon juice, reserved oil, Dijon mustard and black pepper.', 'Flake tuna into large pieces so it keeps a satisfying texture.', 'Fold beans, celery, onion and parsley through the dressing.', 'Gently add tuna, taste for salt and serve with toasted bread.']
  },
  {
    title: 'Pork banh mi grain bowls', description: 'Lemongrass pork, tangy pickled vegetables and rice with a little chili heat.',
    imageUrl: photos[21], cuisine: 'Vietnamese-inspired', category: 'Lunch', dietaryType: 'Meat', prepTime: 25, cookTime: 20, difficulty: 'Medium', servings: 4,
    ingredients: [['Pork tenderloin', '1 lb'], ['Jasmine rice', '1½ cups'], ['Carrot', '1'], ['Daikon radish', '1 small'], ['Lemongrass', '1 stalk']],
    instructions: ['Cook rice according to the package and keep it covered.', 'Julienne carrot and daikon, then toss with rice vinegar, sugar and salt.', 'Trim pork and slice it thinly across the grain.', 'Mix minced lemongrass, garlic, soy sauce and a little honey.', 'Marinate pork while a skillet heats until very hot.', 'Sear pork in batches until browned and cooked through.', 'Build bowls with rice, pork, pickled vegetables, herbs and chili mayo.']
  },
  {
    title: 'Coconut chickpea curry', description: 'A fragrant, creamy tomato curry with tender chickpeas and wilted greens.',
    imageUrl: photos[22], cuisine: 'Indian', category: 'Dinner', dietaryType: 'Vegan', prepTime: 15, cookTime: 30, difficulty: 'Easy', servings: 4,
    ingredients: [['Chickpeas', '2 cans'], ['Coconut milk', '1 can'], ['Crushed tomatoes', '1 cup'], ['Baby spinach', '3 cups'], ['Garam masala', '2 tsp']],
    instructions: ['Drain and rinse chickpeas, setting them aside while you prepare the aromatics.', 'Warm oil in a Dutch oven and cook diced onion until translucent.', 'Add garlic, ginger, garam masala and turmeric; toast for 30 seconds.', 'Stir in crushed tomatoes and cook until the sauce darkens slightly.', 'Pour in coconut milk and chickpeas, then bring to a gentle simmer.', 'Cook until the sauce thickens and chickpeas are soft and flavorful.', 'Fold in spinach and lemon juice; serve with rice and cilantro.']
  },
  {
    title: 'Black bean and sweet potato enchiladas', description: 'Soft tortillas packed with smoky beans and sweet potato under red chile sauce.',
    imageUrl: photos[23], cuisine: 'Mexican', category: 'Dinner', dietaryType: 'Vegan', prepTime: 25, cookTime: 35, difficulty: 'Medium', servings: 5,
    ingredients: [['Sweet potatoes', '2 medium'], ['Black beans', '2 cans'], ['Corn tortillas', '10'], ['Enchilada sauce', '2 cups'], ['Ground cumin', '1 tsp']],
    instructions: ['Heat the oven to 400°F (200°C) and peel the sweet potatoes.', 'Cut potatoes into small cubes, toss with oil and roast until tender.', 'Drain beans and mash half of them with cumin and smoked paprika.', 'Stir whole beans and roasted sweet potato through the mashed beans.', 'Warm tortillas between damp towels so they roll without cracking.', 'Fill and roll each tortilla, placing it seam-side down in a baking dish.', 'Cover with enchilada sauce and bake until bubbling; finish with cilantro.']
  },
  {
    title: 'Cauliflower and chickpea tagine', description: 'A gently spiced one-pot stew with apricots, olives and fluffy couscous.',
    imageUrl: photos[24], cuisine: 'Moroccan', category: 'Dinner', dietaryType: 'Vegan', prepTime: 20, cookTime: 35, difficulty: 'Medium', servings: 4,
    ingredients: [['Cauliflower', '1 head'], ['Chickpeas', '1 can'], ['Dried apricots', '½ cup'], ['Crushed tomatoes', '1 can'], ['Couscous', '1½ cups']],
    instructions: ['Cut cauliflower into small florets and chop the dried apricots.', 'Toast cumin, coriander and cinnamon in a heavy pot until fragrant.', 'Add onion and olive oil and cook until the onion softens.', 'Stir in tomato paste, crushed tomatoes and vegetable broth.', 'Add cauliflower, chickpeas and apricots, then cover and simmer gently.', 'Cook until cauliflower is tender and the sauce is thick; stir in olives.', 'Fluff couscous with hot water and serve the tagine over it with herbs.']
  },
  {
    title: 'Mushroom walnut lentil bolognese', description: 'A slow-simmered plant-based sauce with deep mushroom flavor and walnuts.',
    imageUrl: photos[25], cuisine: 'Italian', category: 'Dinner', dietaryType: 'Vegan', prepTime: 20, cookTime: 40, difficulty: 'Medium', servings: 5,
    ingredients: [['Brown lentils', '1 cup'], ['Cremini mushrooms', '12 oz'], ['Walnuts', '½ cup'], ['Crushed tomatoes', '1 can'], ['Tagliatelle', '12 oz']],
    instructions: ['Rinse lentils and simmer them in salted water until tender but intact.', 'Pulse walnuts in a food processor until they resemble coarse crumbs.', 'Finely chop mushrooms, onion, carrot and celery.', 'Cook the vegetables in olive oil until browned and most liquid evaporates.', 'Stir in walnuts, tomato paste, oregano and a splash of red wine.', 'Add tomatoes and cooked lentils, then simmer until rich and thick.', 'Boil pasta until al dente, toss with sauce and finish with parsley.']
  },
  {
    title: 'Lemon herb chicken traybake', description: 'Golden chicken thighs roasted with potatoes, lemon and crisp green beans.',
    imageUrl: photos[26], cuisine: 'Mediterranean', category: 'Dinner', dietaryType: 'Meat', prepTime: 20, cookTime: 45, difficulty: 'Easy', servings: 4,
    ingredients: [['Bone-in chicken thighs', '4'], ['Baby potatoes', '1½ lb'], ['Green beans', '8 oz'], ['Lemon', '1'], ['Dried oregano', '1 tsp']],
    instructions: ['Heat the oven to 425°F (220°C) and pat chicken dry.', 'Halve potatoes and toss with olive oil, salt and oregano.', 'Arrange potatoes on a rimmed tray and roast for 15 minutes.', 'Rub chicken with lemon zest, garlic, pepper and olive oil.', 'Nestle chicken among potatoes and roast until nearly cooked through.', 'Add trimmed green beans and lemon wedges to the tray.', 'Roast until chicken reaches 165°F (74°C); rest five minutes before serving.']
  },
  {
    title: 'Slow Sunday beef tomato ragu', description: 'Fork-tender beef in a rich tomato sauce over wide ribbons of pasta.',
    imageUrl: photos[27], cuisine: 'Italian', category: 'Dinner', dietaryType: 'Meat', prepTime: 25, cookTime: 150, difficulty: 'Medium', servings: 6,
    ingredients: [['Beef chuck', '2 lb'], ['Crushed tomatoes', '1 large can'], ['Red wine', '1 cup'], ['Pappardelle', '1 lb'], ['Rosemary', '2 sprigs']],
    instructions: ['Pat beef dry, season generously and cut into large chunks.', 'Brown beef in batches in a heavy pot, then set it aside.', 'Cook onion, carrot and celery in the same pot until deeply softened.', 'Stir in tomato paste, garlic and rosemary and cook until fragrant.', 'Pour in wine, scrape up browned bits and simmer until reduced by half.', 'Add tomatoes and beef, cover and braise gently until fork-tender.', 'Shred beef into the sauce and toss with cooked pappardelle.']
  },
  {
    title: 'Honey miso salmon with sesame greens', description: 'A glossy salmon supper with steamed rice and quick sesame greens.',
    imageUrl: photos[28], cuisine: 'Japanese-inspired', category: 'Dinner', dietaryType: 'Meat', prepTime: 15, cookTime: 18, difficulty: 'Easy', servings: 4,
    ingredients: [['Salmon fillets', '4'], ['White miso', '2 tbsp'], ['Honey', '1 tbsp'], ['Jasmine rice', '1½ cups'], ['Bok choy', '4 small']],
    instructions: ['Heat the oven to 400°F (200°C) and line a tray with parchment.', 'Whisk miso, honey, rice vinegar and a spoonful of warm water.', 'Pat salmon dry and place skin-side down on the prepared tray.', 'Brush each fillet with the miso glaze, reserving a little for serving.', 'Bake until salmon flakes easily and reaches 125–130°F (52–54°C).', 'Steam bok choy until crisp-tender and finish with sesame oil.', 'Serve salmon with rice, greens and the reserved glaze.']
  },
  {
    title: 'Pork tenderloin with apple pan sauce', description: 'Juicy seared pork with soft apples, thyme and a tangy cider sauce.',
    imageUrl: photos[29], cuisine: 'French-inspired', category: 'Dinner', dietaryType: 'Meat', prepTime: 15, cookTime: 30, difficulty: 'Medium', servings: 4,
    ingredients: [['Pork tenderloin', '1½ lb'], ['Firm apples', '2'], ['Apple cider', '1 cup'], ['Dijon mustard', '1 tbsp'], ['Fresh thyme', '4 sprigs']],
    instructions: ['Trim silver skin from the tenderloin and season all over with salt.', 'Heat oil in an oven-safe skillet and brown pork on every side.', 'Transfer skillet to a 400°F (200°C) oven until pork reaches 145°F (63°C).', 'Rest pork on a board under loose foil for ten minutes.', 'Cook apple wedges and shallots in the skillet until lightly caramelized.', 'Deglaze with cider, whisk in mustard and reduce to a glossy sauce.', 'Slice pork and serve with apples, pan sauce and fresh thyme.']
  },
  {
    title: 'Turkey meatballs in Sunday marinara', description: 'Tender herb-flecked turkey meatballs simmered in a slow tomato sauce.',
    imageUrl: photos[30], cuisine: 'Italian-American', category: 'Dinner', dietaryType: 'Meat', prepTime: 25, cookTime: 40, difficulty: 'Medium', servings: 5,
    ingredients: [['Ground turkey', '1½ lb'], ['Panko breadcrumbs', '½ cup'], ['Egg', '1'], ['Crushed tomatoes', '2 cans'], ['Spaghetti', '1 lb']],
    instructions: ['Combine turkey, panko, egg, grated onion and Italian herbs gently.', 'Shape mixture into even meatballs with damp hands.', 'Brown meatballs in a wide pot, turning carefully, then remove to a plate.', 'Cook minced garlic in the same pot until fragrant.', 'Add crushed tomatoes, oregano and a pinch of sugar; bring to a simmer.', 'Return meatballs to sauce, cover loosely and cook until 165°F (74°C).', 'Boil spaghetti until al dente and serve with meatballs and basil.']
  },
  {
    title: 'Silky chocolate avocado mousse', description: 'A deep chocolate dessert with ripe avocado, cocoa and a bright berry topping.',
    imageUrl: photos[31], cuisine: 'Modern American', category: 'Dessert', dietaryType: 'Vegan', prepTime: 15, cookTime: 0, difficulty: 'Easy', servings: 4,
    ingredients: [['Ripe avocados', '2'], ['Cocoa powder', '⅓ cup'], ['Dark maple syrup', '⅓ cup'], ['Oat milk', '¼ cup'], ['Vanilla extract', '1 tsp']],
    instructions: ['Chill four small serving glasses while you make the mousse.', 'Scoop avocado flesh into a food processor and remove any dark spots.', 'Add cocoa, maple syrup, vanilla and a small pinch of salt.', 'Blend until smooth, scraping the bowl to catch any avocado pieces.', 'Add oat milk a spoonful at a time until the mousse is silky.', 'Taste and adjust sweetness or cocoa, then blend once more.', 'Spoon into glasses and chill before topping with berries.']
  },
  {
    title: 'Coconut mango sticky rice pudding', description: 'Sweet coconut rice, ripe mango and toasted sesame for a sunny finish.',
    imageUrl: photos[32], cuisine: 'Thai-inspired', category: 'Dessert', dietaryType: 'Vegan', prepTime: 10, cookTime: 35, difficulty: 'Easy', servings: 4,
    ingredients: [['Short-grain rice', '1 cup'], ['Coconut milk', '1 can'], ['Ripe mangoes', '2'], ['Cane sugar', '¼ cup'], ['Sesame seeds', '1 tbsp']],
    instructions: ['Rinse rice several times until the water is mostly clear.', 'Combine rice and water in a saucepan and bring to a gentle boil.', 'Cover and cook on low until the rice is tender and water is absorbed.', 'Warm coconut milk with sugar and salt, stirring until dissolved.', 'Pour most of the warm coconut milk over the rice and let it absorb.', 'Peel and slice mangoes while the rice rests for ten minutes.', 'Serve sticky rice with mango, remaining coconut sauce and sesame seeds.']
  },
  {
    title: 'Apple ginger oat crumble', description: 'Soft spiced apples under a crisp oat topping, lovely warm or cold.',
    imageUrl: photos[33], cuisine: 'British', category: 'Dessert', dietaryType: 'Vegan', prepTime: 20, cookTime: 40, difficulty: 'Easy', servings: 6,
    ingredients: [['Apples', '6'], ['Rolled oats', '1 cup'], ['All-purpose flour', '¾ cup'], ['Vegan butter', '½ cup'], ['Fresh ginger', '1 tbsp']],
    instructions: ['Heat the oven to 375°F (190°C) and lightly grease a baking dish.', 'Peel and slice apples into even wedges.', 'Toss apples with grated ginger, lemon juice, brown sugar and cinnamon.', 'Spread the apple filling evenly in the prepared dish.', 'Rub vegan butter into oats, flour and sugar until coarse crumbs form.', 'Scatter the crumble topping over the apples without pressing it down.', 'Bake until bubbling at the edges and golden on top; cool slightly to serve.']
  },
  {
    title: 'Vegan lemon olive oil cupcakes', description: 'Tender citrus cakes with a zippy lemon glaze and soft crumb.',
    imageUrl: photos[34], cuisine: 'Mediterranean', category: 'Dessert', dietaryType: 'Vegan', prepTime: 20, cookTime: 22, difficulty: 'Easy', servings: 12,
    ingredients: [['All-purpose flour', '1½ cups'], ['Oat milk', '¾ cup'], ['Olive oil', '⅓ cup'], ['Lemons', '2'], ['Powdered sugar', '1 cup']],
    instructions: ['Heat the oven to 350°F (175°C) and line a muffin tin with papers.', 'Whisk flour, sugar, baking powder and a pinch of salt in a bowl.', 'In another bowl whisk oat milk, olive oil, lemon zest and lemon juice.', 'Pour wet ingredients into dry and fold just until the batter comes together.', 'Divide batter evenly among the muffin cups, filling each about two-thirds.', 'Bake until a tester comes out clean, then cool completely on a rack.', 'Whisk lemon juice into powdered sugar and drizzle glaze over the cupcakes.']
  },
  {
    title: 'Maple bacon chocolate-chip cookies', description: 'Chewy brown-sugar cookies with dark chocolate and crisp smoky bacon.',
    imageUrl: photos[35], cuisine: 'American', category: 'Dessert', dietaryType: 'Meat', prepTime: 20, cookTime: 12, difficulty: 'Easy', servings: 18,
    ingredients: [['Bacon', '5 strips'], ['All-purpose flour', '2 cups'], ['Dark chocolate chips', '1 cup'], ['Brown sugar', '¾ cup'], ['Unsalted butter', '½ cup']],
    instructions: ['Cook bacon in a skillet until crisp, then cool and chop finely.', 'Heat the oven to 350°F (175°C) and line two baking sheets.', 'Whisk flour, baking soda and salt together in a medium bowl.', 'Beat butter with brown sugar and maple syrup until creamy.', 'Mix in egg and vanilla, then fold in dry ingredients and chocolate.', 'Stir chopped bacon through the dough and scoop onto the trays.', 'Bake until edges are golden, cool on the tray and sprinkle with flaky salt.']
  },
  {
    title: 'Dark chocolate bacon brownies', description: 'Fudgy cocoa brownies with bittersweet chocolate and crisp bacon pieces.',
    imageUrl: photos[36], cuisine: 'American', category: 'Dessert', dietaryType: 'Meat', prepTime: 20, cookTime: 30, difficulty: 'Medium', servings: 12,
    ingredients: [['Bacon', '4 strips'], ['Dark chocolate', '180 g'], ['Butter', '½ cup'], ['Eggs', '3'], ['Cocoa powder', '¼ cup']],
    instructions: ['Cook bacon until crisp, drain well and chop into small pieces.', 'Heat the oven to 350°F (175°C) and line an 8-inch square pan.', 'Melt butter and dark chocolate together, then cool for five minutes.', 'Whisk eggs and sugar until glossy, then slowly whisk in chocolate.', 'Fold in flour, cocoa and salt until no dry streaks remain.', 'Fold in most of the bacon and spread batter evenly in the pan.', 'Bake until the edges are set, cool completely and scatter remaining bacon on top.']
  },
  {
    title: 'Bacon bourbon pecan tart', description: 'A glossy pecan tart with a little bourbon and crisp salty bacon.',
    imageUrl: photos[37], cuisine: 'Southern American', category: 'Dessert', dietaryType: 'Meat', prepTime: 30, cookTime: 50, difficulty: 'Hard', servings: 8,
    ingredients: [['Bacon', '4 strips'], ['Pie crust', '1 chilled 9-inch'], ['Pecans', '2 cups'], ['Maple syrup', '¾ cup'], ['Bourbon', '2 tbsp']],
    instructions: ['Cook bacon until crisp, reserve a teaspoon of drippings and chop it.', 'Fit the chilled crust into a tart pan and crimp the edge.', 'Toast pecans in a dry skillet until fragrant, then cool.', 'Whisk eggs, maple syrup, brown sugar, bourbon and melted butter.', 'Fold pecans and chopped bacon into the filling.', 'Pour filling into the crust and bake until the center is barely set.', 'Cool completely before slicing so the filling can firm up.']
  },
  {
    title: 'Maple bacon bread pudding', description: 'Custardy brioche with maple, warm spice and smoky crisp bacon.',
    imageUrl: photos[38], cuisine: 'American', category: 'Dessert', dietaryType: 'Meat', prepTime: 20, cookTime: 45, difficulty: 'Medium', servings: 8,
    ingredients: [['Brioche', '1 loaf'], ['Bacon', '6 strips'], ['Whole milk', '2 cups'], ['Eggs', '4'], ['Maple syrup', '½ cup']],
    instructions: ['Butter a baking dish and cut brioche into generous cubes.', 'Cook bacon until crisp, drain and chop into small pieces.', 'Whisk milk, eggs, maple syrup, vanilla, cinnamon and salt.', 'Arrange brioche in the dish and scatter bacon between the layers.', 'Pour custard evenly over the bread and press gently to soak.', 'Rest for 20 minutes while the oven heats to 350°F (175°C).', 'Bake until puffed and golden; rest briefly and serve warm.']
  },
  {
    title: 'Salted caramel bacon blondies', description: 'Buttery blondies swirled with caramel and finished with crisp bacon.',
    imageUrl: photos[39], cuisine: 'American', category: 'Dessert', dietaryType: 'Meat', prepTime: 20, cookTime: 28, difficulty: 'Easy', servings: 16,
    ingredients: [['Bacon', '4 strips'], ['Unsalted butter', '¾ cup'], ['Brown sugar', '1 cup'], ['All-purpose flour', '1½ cups'], ['Caramel sauce', '½ cup']],
    instructions: ['Cook bacon until crisp, drain and chop into small pieces.', 'Heat the oven to 350°F (175°C) and line an 8-inch pan with parchment.', 'Whisk melted butter and brown sugar until smooth.', 'Beat in eggs and vanilla, then fold in flour and salt.', 'Spread batter into the pan and drizzle caramel over the surface.', 'Swirl caramel with a knife and scatter chopped bacon evenly on top.', 'Bake until a tester shows moist crumbs, cool fully and cut into squares.']
  },
  {
    title: 'Aloo paratha with cooling raita', description: 'Flaky griddled flatbreads filled with warmly spiced potato and fresh coriander.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Aloo_Paratha_%2896238%29.jpg/960px-Aloo_Paratha_%2896238%29.jpg',
    imageCredit: 'Gannu03 · CC BY-SA 4.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Aloo_Paratha_(96238).jpg',
    cuisine: 'North Indian', category: 'Breakfast', dietaryType: 'Vegetarian', prepTime: 30, cookTime: 20, difficulty: 'Medium', servings: 4,
    ingredients: [['Whole-wheat flour', '2 cups'], ['Potatoes', '3 medium'], ['Green chile', '1'], ['Fresh coriander', '¼ cup'], ['Plain yogurt', '¾ cup']],
    instructions: ['Mix flour with a pinch of salt and enough water to make a soft dough; rest for 20 minutes.', 'Boil potatoes until tender, peel them and mash until no large lumps remain.', 'Mix the potato with chopped chile, coriander, cumin, salt and grated ginger.', 'Divide dough and filling into equal portions, then roll each dough portion into a small round.', 'Place potato filling in the center, seal the dough and gently roll into a flatbread.', 'Cook on a hot skillet, turning and brushing lightly with ghee until golden on both sides.', 'Serve hot with yogurt raita and a little pickle.']
  },
  {
    title: 'Punjabi chole with bhature', description: 'Dark, tangy chickpeas in a punchy masala sauce with soft fried bread.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Chole_Bhature_1.jpg/960px-Chole_Bhature_1.jpg',
    imageCredit: 'Gaurav Dhwaj Khadka · CC BY-SA 4.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Chole_Bhature_1.jpg',
    cuisine: 'North Indian', category: 'Lunch', dietaryType: 'Vegetarian', prepTime: 20, cookTime: 50, difficulty: 'Medium', servings: 4,
    ingredients: [['Dried chickpeas', '2 cups'], ['Onion', '1 large'], ['Crushed tomatoes', '1 cup'], ['Chole masala', '2 tbsp'], ['All-purpose flour', '2 cups']],
    instructions: ['Soak chickpeas overnight, drain them and simmer in fresh water until completely tender.', 'Warm oil in a heavy pot and cook chopped onion until deep golden.', 'Add ginger, garlic and chole masala, stirring until fragrant.', 'Stir in tomatoes and cook until thick and the oil begins to separate.', 'Add chickpeas with some cooking liquid and simmer until the sauce clings to them.', 'Mix flour, yogurt, salt and water into a soft dough; rest, shape and fry bhature until puffed.', 'Finish the chole with lemon and coriander, then serve with hot bhature.']
  },
  {
    title: 'Paneer tikka masala', description: 'Charred paneer cubes tucked into a creamy tomato sauce with warming spices.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Paneer_Tikka_Masala_%282026%29_01.jpg/960px-Paneer_Tikka_Masala_%282026%29_01.jpg',
    imageCredit: 'Gpkp · CC BY-SA 4.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Paneer_Tikka_Masala_(2026)_01.jpg',
    cuisine: 'North Indian', category: 'Dinner', dietaryType: 'Vegetarian', prepTime: 25, cookTime: 35, difficulty: 'Medium', servings: 4,
    ingredients: [['Paneer', '400 g'], ['Plain yogurt', '½ cup'], ['Crushed tomatoes', '1½ cups'], ['Heavy cream', '½ cup'], ['Garam masala', '2 tsp']],
    instructions: ['Cut paneer into cubes and whisk yogurt with turmeric, chile, lemon and salt.', 'Coat paneer in the marinade and chill for at least 20 minutes.', 'Broil or sear the paneer until browned in spots, then set aside.', 'Cook diced onion in butter until soft, then add ginger and garlic.', 'Stir in spices and tomatoes; simmer until the sauce thickens and turns glossy.', 'Blend the sauce until smooth, return it to the pan and stir in cream.', 'Add paneer and simmer gently for five minutes; serve with rice or naan.']
  },
  {
    title: 'Rajma chawal', description: 'Comforting kidney beans in a slow-cooked onion-tomato masala over steamed rice.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Rajma_Chawal_Rajma_Rice.jpg/960px-Rajma_Chawal_Rajma_Rice.jpg',
    imageCredit: 'Sayanilive · CC BY-SA 4.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Rajma_Chawal_Rajma_Rice.jpg',
    cuisine: 'North Indian', category: 'Lunch', dietaryType: 'Vegan', prepTime: 15, cookTime: 60, difficulty: 'Easy', servings: 4,
    ingredients: [['Dried kidney beans', '1½ cups'], ['Basmati rice', '1½ cups'], ['Onion', '1 large'], ['Tomatoes', '2'], ['Ground cumin', '1 tsp']],
    instructions: ['Soak kidney beans overnight, then drain and rinse them well.', 'Pressure-cook or simmer the beans in fresh water until soft and creamy inside.', 'Rinse rice until the water runs clear and cook it separately until fluffy.', 'Cook chopped onion in oil until golden, then add ginger and garlic.', 'Add cumin, coriander, turmeric and tomatoes; cook until the masala thickens.', 'Stir in beans and some cooking liquid, then simmer until the gravy is rich.', 'Mash a few beans into the sauce, finish with coriander and serve over rice.']
  },
  {
    title: 'Sarson ka saag with makki roti', description: 'Mustard greens simmered until silky, paired with rustic corn flatbread.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Makki_di_Roti_Te_Sarson_Da_Saag.jpg/960px-Makki_di_Roti_Te_Sarson_Da_Saag.jpg',
    imageCredit: 'Yash Kapoor · CC BY-SA 3.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Makki_di_Roti_Te_Sarson_Da_Saag.jpg',
    cuisine: 'North Indian', category: 'Dinner', dietaryType: 'Vegetarian', prepTime: 25, cookTime: 55, difficulty: 'Medium', servings: 4,
    ingredients: [['Mustard greens', '500 g'], ['Spinach', '250 g'], ['Cornmeal', '2 cups'], ['Onion', '1'], ['Ghee', '2 tbsp']],
    instructions: ['Wash mustard greens and spinach thoroughly, then roughly chop the leaves.', 'Simmer greens with ginger, garlic and a little water until completely tender.', 'Blend the greens coarsely, leaving some texture in the mixture.', 'Cook chopped onion in ghee until golden and stir in the greens with salt.', 'Simmer slowly, stirring often, until the saag is thick and glossy.', 'Mix cornmeal with warm water and salt, then pat portions into flat rotis.', 'Cook rotis on a hot griddle until browned and serve with saag and a dab of ghee.']
  },
  {
    title: 'Punjabi dal makhani', description: 'Whole black lentils and kidney beans simmered slowly with butter and gentle spice.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Dal_Makhani..JPG/960px-Dal_Makhani..JPG',
    imageCredit: 'Miansari66 · CC0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Dal_Makhani..JPG',
    cuisine: 'North Indian', category: 'Dinner', dietaryType: 'Vegetarian', prepTime: 15, cookTime: 90, difficulty: 'Medium', servings: 5,
    ingredients: [['Whole black lentils', '1 cup'], ['Kidney beans', '¼ cup'], ['Tomato puree', '1 cup'], ['Butter', '3 tbsp'], ['Cream', '¼ cup']],
    instructions: ['Soak lentils and kidney beans overnight, then rinse and drain them.', 'Simmer the legumes in fresh water until very tender, adding water as needed.', 'Warm butter in a heavy pot and gently cook ginger and garlic until fragrant.', 'Add tomato puree, chile powder and salt; cook until the sauce darkens.', 'Stir in cooked lentils and beans, lightly mashing some against the pot.', 'Simmer slowly, stirring often, until creamy; add splashes of water if it thickens too much.', 'Finish with cream and garam masala, then serve with rice or roti.']
  },
  {
    title: 'Chicken tikka masala', description: 'Yogurt-marinated chicken with smoky edges in a rich, spiced tomato gravy.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Chicken_tikka_masala.jpg/960px-Chicken_tikka_masala.jpg',
    imageCredit: 'Michael Hays · CC BY 2.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Chicken_tikka_masala.jpg',
    cuisine: 'North Indian', category: 'Dinner', dietaryType: 'Meat', prepTime: 30, cookTime: 35, difficulty: 'Medium', servings: 4,
    ingredients: [['Chicken thighs', '700 g'], ['Plain yogurt', '¾ cup'], ['Crushed tomatoes', '1½ cups'], ['Heavy cream', '½ cup'], ['Garam masala', '2 tsp']],
    instructions: ['Cut chicken into chunks and mix with yogurt, lemon, garlic, ginger and spices.', 'Cover and refrigerate the chicken for at least 30 minutes.', 'Thread or spread chicken on a tray and broil until charred at the edges and cooked through.', 'Cook diced onion in butter until soft, then stir in ginger and garlic.', 'Add ground spices and tomatoes, then simmer until thick and fragrant.', 'Blend the sauce smooth, stir in cream and return it to a gentle simmer.', 'Fold in chicken and its juices, simmer briefly and serve with naan or rice.']
  },
  {
    title: 'Gajar ka halwa', description: 'Slow-cooked carrots with milk, cardamom, toasted nuts and a little ghee.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/8b/Gajar_ka_halwa_with_khoya_kheer.jpg',
    imageCredit: 'Sarbani89 · CC BY-SA 4.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Gajar_ka_halwa_with_khoya_kheer.jpg',
    cuisine: 'North Indian', category: 'Dessert', dietaryType: 'Vegetarian', prepTime: 20, cookTime: 50, difficulty: 'Easy', servings: 6,
    ingredients: [['Carrots', '1 kg'], ['Whole milk', '4 cups'], ['Sugar', '½ cup'], ['Ghee', '3 tbsp'], ['Pistachios', '¼ cup']],
    instructions: ['Peel and grate the carrots using the large holes of a box grater.', 'Warm ghee in a heavy pan and sauté the carrots until they soften and smell sweet.', 'Pour in milk and bring to a gentle simmer, stirring so it does not catch.', 'Cook uncovered, stirring regularly, until most of the milk has evaporated.', 'Add sugar and ground cardamom; continue cooking as the mixture loosens and thickens again.', 'Stir in chopped pistachios and cook until glossy and spoonable.', 'Serve warm or chilled, topped with extra nuts.']
  },
  {
    title: 'Masala dosa with coconut chutney', description: 'A crisp fermented rice-and-lentil crepe filled with spiced potato and onion.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Masala_dosa_01.jpg/960px-Masala_dosa_01.jpg',
    imageCredit: 'Marajozkee · CC BY-SA 4.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Masala_dosa_01.jpg',
    cuisine: 'South Indian', category: 'Breakfast', dietaryType: 'Vegan', prepTime: 25, cookTime: 30, difficulty: 'Medium', servings: 4,
    ingredients: [['Dosa batter', '4 cups'], ['Potatoes', '3 medium'], ['Yellow onion', '1'], ['Mustard seeds', '1 tsp'], ['Coconut chutney', '¾ cup']],
    instructions: ['Boil potatoes until tender, peel them and break them into small pieces.', 'Sizzle mustard seeds in oil, then add curry leaves, sliced onion and green chile.', 'Cook the onion until soft, add turmeric and fold in the potatoes with salt.', 'Heat a flat skillet and spread a ladle of dosa batter into a thin circle.', 'Drizzle oil around the edge and cook until the underside is crisp and golden.', 'Spoon potato masala across the center and fold the dosa over the filling.', 'Serve immediately with coconut chutney and sambar.']
  },
  {
    title: 'Idli and sambar', description: 'Steamed rice-and-lentil cakes served with a fragrant vegetable and tamarind stew.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Idli_Sambar-Noida-UP-SP004.jpg/960px-Idli_Sambar-Noida-UP-SP004.jpg',
    imageCredit: 'Sutapa Pal · CC BY-SA 4.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Idli_Sambar-Noida-UP-SP004.jpg',
    cuisine: 'South Indian', category: 'Breakfast', dietaryType: 'Vegan', prepTime: 20, cookTime: 30, difficulty: 'Easy', servings: 4,
    ingredients: [['Idli batter', '4 cups'], ['Toor dal', '1 cup'], ['Mixed vegetables', '2 cups'], ['Tamarind paste', '1 tbsp'], ['Sambar powder', '2 tbsp']],
    instructions: ['Rinse toor dal and simmer it with turmeric until soft enough to mash.', 'Steam idli batter in greased idli moulds until the cakes spring back when touched.', 'Cook chopped vegetables in water until just tender.', 'Stir tamarind paste and sambar powder into the vegetables and simmer briefly.', 'Add the mashed dal and enough water for a pourable stew.', 'Temper mustard seeds, dried chile and curry leaves in hot oil, then pour into the sambar.', 'Serve warm idlis with sambar and coconut chutney.']
  },
  {
    title: 'Lemon rice with roasted peanuts', description: 'Bright South Indian rice tossed with lemon, curry leaves, turmeric and crunch.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Lemon_Rice_in_Kerala.jpg/960px-Lemon_Rice_in_Kerala.jpg',
    imageCredit: 'Ganesh Gore · CC BY-SA 4.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Lemon_Rice_in_Kerala.jpg',
    cuisine: 'South Indian', category: 'Lunch', dietaryType: 'Vegan', prepTime: 10, cookTime: 20, difficulty: 'Easy', servings: 4,
    ingredients: [['Cooked rice', '4 cups'], ['Lemons', '2'], ['Raw peanuts', '½ cup'], ['Mustard seeds', '1 tsp'], ['Curry leaves', '1 sprig']],
    instructions: ['Cook rice until fluffy, spread it on a tray and let it cool so the grains stay separate.', 'Squeeze lemons and set the juice aside without the seeds.', 'Toast peanuts in a dry pan until golden, then transfer them to a plate.', 'Heat oil and crackle mustard seeds with split lentils and dried chile.', 'Add curry leaves, turmeric and a pinch of asafoetida; stir briefly.', 'Turn off the heat, add lemon juice and salt, then fold through the rice.', 'Scatter peanuts over the rice and serve warm or at room temperature.']
  },
  {
    title: 'Chicken Chettinad curry', description: 'A peppery South Indian chicken curry with roasted spices, coconut and curry leaves.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Chicken_Chettinad_02.JPG/960px-Chicken_Chettinad_02.JPG',
    imageCredit: 'Shashank7200 · CC BY-SA 4.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Chicken_Chettinad_02.JPG',
    cuisine: 'South Indian', category: 'Dinner', dietaryType: 'Meat', prepTime: 20, cookTime: 35, difficulty: 'Medium', servings: 4,
    ingredients: [['Chicken thighs', '700 g'], ['Grated coconut', '½ cup'], ['Black peppercorns', '1 tsp'], ['Fennel seeds', '1 tsp'], ['Curry leaves', '2 sprigs']],
    instructions: ['Toast peppercorns, fennel, coriander seeds and dried chile until fragrant.', 'Grind the toasted spices with coconut and a splash of water into a coarse paste.', 'Warm oil in a deep pan and cook sliced onion until golden at the edges.', 'Add ginger, garlic and curry leaves, stirring until aromatic.', 'Add the chicken pieces and sear until lightly browned on all sides.', 'Stir in the spice paste and water, cover and simmer until the chicken is fully cooked and tender.', 'Finish with fresh curry leaves and serve with steamed rice or appam.']
  },
  {
    title: 'Hyderabadi chicken dum biryani', description: 'Fragrant basmati, marinated chicken and herbs layered together and gently steamed.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Chicken_Hyderabadi_Biryani.JPG/960px-Chicken_Hyderabadi_Biryani.JPG',
    imageCredit: 'Dheerajk88 · CC BY-SA 4.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Chicken_Hyderabadi_Biryani.JPG',
    cuisine: 'South Indian', category: 'Dinner', dietaryType: 'Meat', prepTime: 35, cookTime: 50, difficulty: 'Hard', servings: 6,
    ingredients: [['Chicken pieces', '1 kg'], ['Basmati rice', '3 cups'], ['Plain yogurt', '1 cup'], ['Fried onions', '1 cup'], ['Fresh mint', '1 cup']],
    instructions: ['Marinate chicken with yogurt, ginger, garlic, chile, biryani spices and salt.', 'Rinse and soak basmati rice for 30 minutes, then drain it.', 'Boil rice with whole spices until about three-quarters cooked and drain promptly.', 'Spread marinated chicken in a heavy pot and layer fried onions, mint and coriander over it.', 'Add the par-cooked rice, drizzle with saffron milk and a little ghee.', 'Seal the pot tightly and cook over low heat until chicken is tender and rice is fluffy.', 'Rest covered for ten minutes, gently mix the layers and serve with raita.']
  },
  {
    title: 'Avial with Kerala matta rice', description: 'A gentle coconut curry of mixed vegetables, curry leaves and fragrant coconut oil.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Avial_kerala_recipe.jpg/960px-Avial_kerala_recipe.jpg',
    imageCredit: 'Abhilashsnair · CC0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Avial_kerala_recipe.jpg',
    cuisine: 'South Indian', category: 'Lunch', dietaryType: 'Vegan', prepTime: 25, cookTime: 30, difficulty: 'Easy', servings: 4,
    ingredients: [['Mixed vegetables', '5 cups'], ['Grated coconut', '1 cup'], ['Green chiles', '2'], ['Curry leaves', '2 sprigs'], ['Kerala matta rice', '2 cups']],
    instructions: ['Rinse matta rice and cook it in plenty of water until tender, then drain.', 'Cut vegetables into even batons so they cook at the same rate.', 'Simmer firmer vegetables with a splash of water, turmeric and salt until nearly tender.', 'Add softer vegetables and continue cooking until everything is just cooked.', 'Grind coconut and green chile coarsely with a little water.', 'Fold the coconut mixture through the vegetables and simmer gently until thick.', 'Finish with curry leaves and coconut oil, then serve with matta rice.']
  },
  {
    title: 'Paal payasam', description: 'Slow-simmered rice pudding scented with cardamom and finished with toasted cashews.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Paal_payasam.JPG/960px-Paal_payasam.JPG',
    imageCredit: 'Ross thres · CC BY-SA 4.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Paal_payasam.JPG',
    cuisine: 'South Indian', category: 'Dessert', dietaryType: 'Vegetarian', prepTime: 10, cookTime: 55, difficulty: 'Easy', servings: 6,
    ingredients: [['Short-grain rice', '½ cup'], ['Whole milk', '6 cups'], ['Sugar', '½ cup'], ['Cardamom pods', '4'], ['Cashews', '¼ cup']],
    instructions: ['Rinse rice until the water is mostly clear and lightly crush the cardamom pods.', 'Bring milk to a gentle simmer in a heavy-bottomed pot, stirring the bottom.', 'Add rice and cook uncovered on low, stirring often so the milk does not scorch.', 'Continue simmering until rice is very soft and the milk has reduced to a creamy consistency.', 'Stir in sugar and crushed cardamom, then cook gently until dissolved.', 'Toast cashews in ghee until golden and fold them into the payasam.', 'Serve warm or chilled, with a few extra cashews on top.']
  },
  {
    title: 'Classic tiramisu', description: 'Coffee-soaked ladyfingers layered with mascarpone cream and a snowfall of cocoa.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Tiramisu_dessert.jpg/960px-Tiramisu_dessert.jpg',
    imageCredit: 'Navneet Sharma · CC BY-SA 4.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Tiramisu_dessert.jpg',
    cuisine: 'Italian', category: 'Dessert', dietaryType: 'Vegetarian', prepTime: 35, cookTime: 0, difficulty: 'Medium', servings: 8,
    ingredients: [['Ladyfinger biscuits', '24'], ['Mascarpone', '500 g'], ['Strong espresso', '1½ cups'], ['Eggs', '4'], ['Cocoa powder', '2 tbsp']],
    instructions: ['Brew espresso and leave it to cool completely in a shallow bowl.', 'Separate the eggs, keeping the whites and yolks in clean bowls.', 'Whisk yolks with sugar until pale, then fold in mascarpone until smooth.', 'Whip egg whites to soft peaks and gently fold them into the mascarpone mixture.', 'Dip each ladyfinger quickly into the cooled espresso without soaking it through.', 'Arrange one layer of biscuits in a dish, spread over half the cream and repeat.', 'Cover and chill for at least six hours, then dust generously with cocoa before serving.']
  },
  {
    title: 'Strawberry shortcake', description: 'Tender buttery shortcakes filled with macerated strawberries and whipped cream.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Strawberry_Shortcake_%286639268625%29.jpg/960px-Strawberry_Shortcake_%286639268625%29.jpg',
    imageCredit: 'Naotake Murayama · CC BY 2.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Strawberry_Shortcake_(6639268625).jpg',
    cuisine: 'American', category: 'Dessert', dietaryType: 'Vegetarian', prepTime: 25, cookTime: 18, difficulty: 'Easy', servings: 6,
    ingredients: [['Fresh strawberries', '500 g'], ['All-purpose flour', '2 cups'], ['Cold butter', '115 g'], ['Heavy cream', '1½ cups'], ['Baking powder', '1 tbsp']],
    instructions: ['Hull and slice strawberries, then toss with a spoonful of sugar and set aside.', 'Heat the oven to 425°F (220°C) and line a baking tray with parchment.', 'Whisk flour, baking powder, sugar and salt in a large bowl.', 'Cut cold butter into the flour until the mixture looks like coarse crumbs.', 'Stir in cream just until a soft dough forms, then pat it out and cut rounds.', 'Bake the shortcakes until risen and golden, then cool them slightly.', 'Whip cream, split each shortcake and fill with berries and cream before serving.']
  },
  {
    title: 'Pistachio baklava', description: 'Crisp, buttery layers of phyllo wrapped around fragrant pistachios and honey syrup.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Baklava_dessert_in_Marbella.jpg/960px-Baklava_dessert_in_Marbella.jpg',
    imageCredit: 'Cabeza2000 · CC BY-SA 4.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Baklava_dessert_in_Marbella.jpg',
    cuisine: 'Turkish', category: 'Dessert', dietaryType: 'Vegetarian', prepTime: 35, cookTime: 45, difficulty: 'Medium', servings: 12,
    ingredients: [['Phyllo pastry', '450 g'], ['Shelled pistachios', '2 cups'], ['Unsalted butter', '200 g'], ['Honey', '¾ cup'], ['Lemon juice', '1 tbsp']],
    instructions: ['Thaw phyllo according to its package and finely chop the pistachios.', 'Simmer honey, sugar, water and lemon juice until the syrup is lightly thickened.', 'Brush a baking dish with melted butter and layer in several sheets of phyllo.', 'Brush each sheet with butter, then scatter a thin layer of pistachios over it.', 'Repeat the layers until the nuts are used, finishing with a stack of buttered phyllo.', 'Cut the pastry into diamonds and bake until crisp and deeply golden.', 'Pour cooled syrup over the hot baklava and let it rest until fully absorbed.']
  },
  {
    title: 'Crème brûlée', description: 'Silky vanilla custard under a thin, glassy layer of crackling caramel.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Cr%C3%A8me_br%C3%BBl%C3%A9e_w._whipped_cream.jpg',
    imageCredit: 'Lindsey40186 · CC BY-SA 4.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Cr%C3%A8me_br%C3%BBl%C3%A9e_w._whipped_cream.jpg',
    cuisine: 'French', category: 'Dessert', dietaryType: 'Vegetarian', prepTime: 20, cookTime: 40, difficulty: 'Medium', servings: 6,
    ingredients: [['Heavy cream', '2 cups'], ['Egg yolks', '5'], ['Caster sugar', '½ cup'], ['Vanilla bean', '1'], ['Sugar for topping', '6 tsp']],
    instructions: ['Heat the oven to 325°F (160°C) and set six ramekins in a deep baking dish.', 'Warm cream with split vanilla bean until steaming, then remove it from the heat.', 'Whisk egg yolks with sugar until smooth and pale.', 'Slowly whisk warm cream into the yolks, then strain the custard into a jug.', 'Divide custard among the ramekins and pour hot water into the baking dish.', 'Bake until the edges are set and the centers still wobble, then chill for at least four hours.', 'Sprinkle each top with sugar and torch until crisp and amber; serve once the sugar sets.']
  },
  {
    title: 'Chocolate lava cake', description: 'Warm individual chocolate cakes with a rich, flowing center.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Chocolate_lava_cake.jpg/960px-Chocolate_lava_cake.jpg',
    imageCredit: 'sanctumsolitude · CC BY 2.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Chocolate_lava_cake.jpg',
    cuisine: 'French', category: 'Dessert', dietaryType: 'Vegetarian', prepTime: 20, cookTime: 12, difficulty: 'Medium', servings: 4,
    ingredients: [['Dark chocolate', '170 g'], ['Unsalted butter', '115 g'], ['Eggs', '2'], ['Egg yolks', '2'], ['All-purpose flour', '¼ cup']],
    instructions: ['Heat the oven to 425°F (220°C) and butter four small ramekins well.', 'Melt chocolate and butter together gently, stirring until glossy.', 'Whisk eggs, extra yolks and sugar until thick and pale.', 'Fold the melted chocolate into the egg mixture until evenly combined.', 'Sift in flour and salt, then fold just until no dry streaks remain.', 'Divide batter among ramekins and bake until the edges are set but centers remain soft.', 'Rest for one minute, turn each cake onto a plate and serve warm.']
  },
  {
    title: 'Mango sticky rice', description: 'Sweet coconut rice served with ripe mango and a glossy coconut drizzle.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Mango_sticky_rice%2C_the_classic_thai_dessert_%284284632258%29.jpg/960px-Mango_sticky_rice%2C_the_classic_thai_dessert_%284284632258%29.jpg',
    imageCredit: 'Eric Molina · CC BY 2.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Mango_sticky_rice,_the_classic_thai_dessert_(4284632258).jpg',
    cuisine: 'Thai', category: 'Dessert', dietaryType: 'Vegan', prepTime: 15, cookTime: 30, difficulty: 'Easy', servings: 4,
    ingredients: [['Glutinous rice', '1½ cups'], ['Coconut milk', '1 can'], ['Ripe mangoes', '2'], ['Cane sugar', '⅓ cup'], ['Sesame seeds', '1 tbsp']],
    instructions: ['Rinse glutinous rice several times, then soak it for at least four hours.', 'Drain the rice and steam it until tender and translucent.', 'Warm coconut milk with sugar and salt until dissolved, keeping it below a boil.', 'Pour most of the warm coconut mixture over the hot rice and cover to absorb.', 'Peel and slice the mangoes while the rice rests.', 'Simmer the remaining coconut milk until slightly thickened for the topping.', 'Serve sticky rice with mango slices, coconut drizzle and toasted sesame seeds.']
  },
  {
    title: 'New York cheesecake', description: 'A creamy baked cheesecake with a buttery biscuit base and golden top.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/New_York_cheesecake_3.jpg/960px-New_York_cheesecake_3.jpg',
    imageCredit: 'Muago · CC0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:New_York_cheesecake_3.jpg',
    cuisine: 'American', category: 'Dessert', dietaryType: 'Vegetarian', prepTime: 30, cookTime: 65, difficulty: 'Medium', servings: 12,
    ingredients: [['Cream cheese', '900 g'], ['Digestive biscuits', '250 g'], ['Unsalted butter', '110 g'], ['Eggs', '4'], ['Sour cream', '1 cup']],
    instructions: ['Heat the oven to 325°F (160°C) and line the base of a springform pan.', 'Crush biscuits finely, mix with melted butter and press into the pan.', 'Beat cream cheese and sugar on low until smooth, scraping the bowl as needed.', 'Add eggs one at a time, then mix in sour cream, vanilla and a pinch of salt.', 'Pour filling over the crust and smooth the top.', 'Bake in a water bath until the edges are set and the center gently trembles.', 'Cool gradually, chill overnight and slice with a warm clean knife.']
  },
  {
    title: 'Cinnamon sugar churros', description: 'Crisp ridged pastry sticks rolled in cinnamon sugar with warm chocolate sauce.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Churros_bought_from_food_truck_at_Churchill_Square_2023-07-28.jpg/960px-Churros_bought_from_food_truck_at_Churchill_Square_2023-07-28.jpg',
    imageCredit: 'Andy Li · CC0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Churros_bought_from_food_truck_at_Churchill_Square_2023-07-28.jpg',
    cuisine: 'Spanish', category: 'Dessert', dietaryType: 'Vegetarian', prepTime: 20, cookTime: 20, difficulty: 'Medium', servings: 6,
    ingredients: [['All-purpose flour', '1 cup'], ['Water', '1 cup'], ['Unsalted butter', '3 tbsp'], ['Cinnamon sugar', '½ cup'], ['Dark chocolate', '150 g']],
    instructions: ['Bring water, butter, sugar and a pinch of salt to a boil in a saucepan.', 'Remove the pan from the heat and stir in flour until a smooth dough forms.', 'Cool the dough briefly, then beat in vanilla and transfer it to a star-tip piping bag.', 'Heat oil in a deep pot and carefully pipe short lengths of dough into the oil.', 'Fry churros in batches, turning until crisp and evenly golden.', 'Drain briefly, then roll the warm churros in cinnamon sugar.', 'Melt chocolate with a splash of cream and serve as a warm dipping sauce.']
  },
  {
    title: 'Gulab jamun', description: 'Soft milk dumplings soaked in cardamom and saffron syrup.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Two_Gulab_Jamun_in_a_plate_01.jpg/960px-Two_Gulab_Jamun_in_a_plate_01.jpg',
    imageCredit: 'Suyash.dwivedi · CC BY-SA 4.0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Two_Gulab_Jamun_in_a_plate_01.jpg',
    cuisine: 'Indian', category: 'Dessert', dietaryType: 'Vegetarian', prepTime: 30, cookTime: 25, difficulty: 'Medium', servings: 8,
    ingredients: [['Milk powder', '1 cup'], ['All-purpose flour', '¼ cup'], ['Ghee', '2 tbsp'], ['Whole milk', '¼ cup'], ['Cardamom pods', '4']],
    instructions: ['Simmer sugar, water, cardamom and saffron until the syrup is clear, then keep it warm.', 'Mix milk powder, flour and baking soda in a bowl.', 'Rub ghee into the dry mixture, then add milk gradually to make a soft dough.', 'Rest the dough briefly and roll it into smooth small balls without cracks.', 'Heat oil on low and fry the balls slowly, turning until evenly deep golden.', 'Transfer the hot dumplings straight into warm syrup and let them soak for at least an hour.', 'Serve warm or at room temperature with a little syrup spooned over the top.']
  },
  {
    title: 'Strawberry daifuku mochi', description: 'Chewy rice cakes wrapped around sweet red bean paste and fresh strawberries.',
    imageUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Strawberry_Daifuku_03.jpg/960px-Strawberry_Daifuku_03.jpg',
    imageCredit: 'Douglas Perkins · CC0', imageCreditUrl: 'https://commons.wikimedia.org/wiki/File:Strawberry_Daifuku_03.jpg',
    cuisine: 'Japanese', category: 'Dessert', dietaryType: 'Vegan', prepTime: 35, cookTime: 5, difficulty: 'Medium', servings: 8,
    ingredients: [['Glutinous rice flour', '1 cup'], ['Fresh strawberries', '8'], ['Sweet red bean paste', '1 cup'], ['Cane sugar', '¼ cup'], ['Potato starch', '½ cup']],
    instructions: ['Wash strawberries, remove their stems and pat them completely dry.', 'Wrap each strawberry in a thin layer of red bean paste and chill briefly.', 'Whisk rice flour, sugar and water in a microwave-safe bowl until smooth.', 'Cover loosely and microwave in short intervals, stirring until the dough is glossy and stretchy.', 'Dust a board generously with potato starch and turn the hot mochi dough onto it.', 'Divide dough into portions, flatten each one and wrap it around a filled strawberry.', 'Pinch the seams closed, dust off excess starch and serve the mochi fresh.']
  }
];

export default recipes;
