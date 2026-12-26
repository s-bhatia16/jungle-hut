// Homepage content, in page order.
//
// Media slots: give an item `src: '/media/file.webp'` and `alt` to show a photo.
// Leave `src` out and a labelled placeholder appears, using `label`.

export const pillars = [
  { title: 'Heritage', text: 'Recipes and growing methods handed down through generations.' },
  { title: 'Nature', text: 'Leaves, seeds, beans and bark, shaped by soil and season.' },
  { title: 'Thoughtful Sourcing', text: 'Care over where each ingredient is grown, and by whom.' },
  { title: 'Global Appeal', text: 'Indian classics, ready for kitchens anywhere.' },
];

export const storyMedia = [
  { src: '/media/tea-terraces.webp', alt: 'Tea terraces on misty hills at sunrise', position: '30% 50%' },
  { src: '/media/coffee-branch.webp', alt: 'A coffee branch with green and ripening red cherries in sunlight' },
  { src: '/media/rice-pot.webp', alt: 'A steaming clay pot of rice on a stone, with a wooden spoon, peppercorns and dried chillies' },
];

export const categories = [
  { title: 'Tea and Chai Masala', text: 'Assam, Darjeeling, and the spice blend behind masala chai.', href: '/#teas', src: '/media/cat-chai.webp', alt: 'A steaming clay cup of masala chai with ginger, cardamom, cinnamon and loose tea' },
  { title: 'Coffee', text: 'Beans grown in the shade of taller trees.', href: '/#coffees', src: '/media/cat-coffee.webp', alt: 'Roasted coffee beans spilling from a burlap sack below a branch of red coffee cherries', position: '60% 50%' },
  { title: 'Fox Nuts', text: 'Makhana: popped, crunchy and light.', href: '/#makhana', src: '/media/cat-makhana.webp', alt: 'A clay bowl of popped fox nuts beside a pond at golden hour' },
  { title: 'Spices', text: 'Whole, ground and blended.', href: '/#spices', src: '/media/cat-spices.webp', alt: 'Bowls of whole and ground spices on a brass platter' },
  { title: 'Gift Boxes', text: 'A little of everything, to give away.', href: '/#gifting', src: '/media/cat-gift.webp', alt: 'A Jungle Hut gift box decorated with peacocks and flowers' },
];

// Homepage clips: 4.5 seconds each, landscape 16:9, silent, looping. Cut from the client's Assets folder.
// The first in each set is the large one. Put the files in public/media/clips/ and
// add `src: '/media/clips/file.mp4'` (and a `poster` image). See the README.
export const clips = {
  tea: [
    { label: 'Tea estate, wide view', src: '/media/clips/tea-estate.mp4', poster: '/media/clips/tea-estate.jpg' },
    { label: 'Hands picking tea leaves', src: '/media/clips/tea-picking.mp4', poster: '/media/clips/tea-picking.jpg' },
    { label: 'Tea fields in morning mist', src: '/media/clips/tea-mist.mp4', poster: '/media/clips/tea-mist.jpg' },
  ],
  coffee: [
    { label: 'Coffee plantation under shade trees', src: '/media/clips/coffee-plantation.mp4', poster: '/media/clips/coffee-plantation.jpg' },
    { label: 'Coffee cherries being picked', src: '/media/clips/coffee-picking.mp4', poster: '/media/clips/coffee-picking.jpg' },
    { label: 'Coffee beans roasting', src: '/media/clips/coffee-roasting.mp4', poster: '/media/clips/coffee-roasting.jpg' },
  ],
  makhana: [
    { label: 'Fox nuts tipping out of a basket', src: '/media/clips/makhana-basket.mp4', poster: '/media/clips/makhana-basket.jpg' },
    { label: 'Fox nuts falling onto a wooden table', src: '/media/clips/makhana-falling.mp4', poster: '/media/clips/makhana-falling.jpg' },
    { label: 'Fox nuts served in a bowl', src: '/media/clips/makhana-bowl.mp4', poster: '/media/clips/makhana-bowl.jpg' },
  ],
  spices: [
    { label: 'Indian spice market', src: '/media/clips/spice-market.mp4', poster: '/media/clips/spice-market.jpg' },
    { label: 'Chilli flakes being ground', src: '/media/clips/spice-grinding.mp4', poster: '/media/clips/spice-grinding.jpg' },
    { label: 'Chillies drying at a farm', src: '/media/clips/spice-drying.mp4', poster: '/media/clips/spice-drying.jpg' },
  ],
};

export const teas = [
  { name: 'Assam Black Tea', note: 'Bold and malty. Takes milk well.', src: '/media/tea-assam.webp', alt: 'A glass cup of dark Assam tea with loose leaves on a wooden scoop' },
  { name: 'Darjeeling Tea', note: 'Light and floral, with a hint of muscat grape.' },
  { name: 'Masala Chai', note: 'Black tea simmered with milk and warm spice.', src: '/media/card-chai.webp', alt: 'A steaming glass mug of spiced tea with a cinnamon stick', position: '62% 50%' },
  { name: 'English Breakfast', note: 'Full, brisk and familiar.', src: '/media/tea-breakfast.webp', alt: 'A cup of black tea with loose leaves, a milk jug and a croissant' },
  { name: 'Green Tea', note: 'Fresh and grassy, with a clean finish.', src: '/media/tea-green.webp', alt: 'A steaming glass cup of green tea with fresh tea leaves', position: '50% 52%' },
  { name: 'Herbal Blends', note: 'Leaves, flowers and roots. Soft and aromatic.', src: '/media/tea-herbal.webp', alt: 'A wooden bowl of dried herbal tea with rose petals and chamomile', position: '45% 52%' },
  { name: 'Chai Masala', note: 'The spice blend on its own, to stir into any tea.', kind: 'Spice Blend', src: '/media/tea-chai-masala.webp', alt: 'A bowl of ground chai spice with cinnamon, ginger, cardamom and cloves', position: '45% 45%' },
];

export const coffee = [
  { group: 'Beans', items: [
    { name: 'Arabica', note: 'Smooth and aromatic, with gentle acidity.' },
    { name: 'Robusta', note: 'Strong and earthy, with a thick crema.' },
  ] },
  { group: 'Formats', items: [
    { name: 'Indian Filter Coffee', note: 'Slow-dripped, then poured with hot milk until it froths.' },
    { name: 'Whole Beans', note: 'To grind as you need them.' },
    { name: 'Ground Coffee', note: 'Ready for your usual brewer.' },
  ] },
  { group: 'Roasts', items: [
    { name: 'Light', note: 'Bright, with more fruit.', tone: '#a8703c' },
    { name: 'Medium', note: 'Round and nutty.', tone: '#6f4122' },
    { name: 'Dark', note: 'Deep, bittersweet, smoky.', tone: '#35200f' },
  ] },
];

export const makhana = [
  { name: 'Plain', note: 'Clean, mild and airy.', src: '/media/card-makhana.webp', alt: 'A wooden bowl of plain popped fox nuts', position: '75% 50%' },
  { name: 'Roasted Salted', note: 'Toasty, with a pinch of salt.' },
  { name: 'Black Pepper', note: 'Slow, warming heat.' },
  { name: 'Peri-Peri', note: 'Tangy chilli with citrus.' },
  { name: 'Masala', note: 'Savoury, spiced, a little sour.' },
];

export const spices = [
  { group: 'Whole Spices', items: [
    { name: 'Cardamom', hindi: 'इलायची', say: 'ee-LIE-chee', note: 'Sweet and cool. The top note in chai.', tone: '#8d9a55', light: true },
    { name: 'Cinnamon', hindi: 'दालचीनी', say: 'dahl-CHEE-nee', note: 'Warm and woody.', tone: '#9a5426' },
    { name: 'Black Pepper', hindi: 'काली मिर्च', say: 'KAH-lee mirch', note: 'Sharp heat, native to the Malabar coast.', tone: '#3a332d' },
    { name: 'Cumin', hindi: 'जीरा', say: 'JEE-rah', note: 'Earthy. Crackles in hot oil.', tone: '#8f6a35' },
    { name: 'Cloves', hindi: 'लौंग', say: 'lowng', note: 'Intense and slightly numbing.', tone: '#54301f' },
  ] },
  { group: 'Ground Spices', items: [
    { name: 'Turmeric', hindi: 'हल्दी', say: 'HUL-dee', note: 'Golden, earthy, gently bitter.', tone: '#e09a00', light: true },
    { name: 'Chilli', hindi: 'लाल मिर्च', say: 'lahl mirch', note: 'Colour first, then heat.', tone: '#b8260f' },
  ] },
  { group: 'Blends', items: [
    { name: 'Regional Spice Blends', hindi: 'मसाला', say: 'muh-SAH-lah', note: 'Every region mixes its own.', tone: '#a4470f' },
  ] },
];

export const journeys = {
  tea: {
    title: 'From Plantation to Your Cup.',
    note: 'Methods vary by tea. Green tea, for example, skips oxidation.',
    steps: [
      { name: 'Cultivation', icon: 'sprout', text: 'Bushes are kept low so new shoots stay in reach.' },
      { name: 'Handpicking', icon: 'pick', text: 'Two leaves and a bud, taken by hand.' },
      { name: 'Withering', icon: 'air', text: 'Fresh leaf rests until it turns soft.' },
      { name: 'Rolling or Processing', icon: 'roll', text: 'Leaves are twisted or cut to release flavour.' },
      { name: 'Oxidation', icon: 'time', text: 'Air darkens the leaf, where the tea calls for it.' },
      { name: 'Drying', icon: 'heat', text: 'Heat fixes the flavour and dries the leaf.' },
      { name: 'Sorting', icon: 'sieve', text: 'Leaves are graded by size.' },
      { name: 'Blending', icon: 'blend', text: 'Some teas are blended for balance.' },
      { name: 'Quality Checks', icon: 'check', text: 'Batches are brewed and tasted.' },
      { name: 'Packaging', icon: 'pack', text: 'Sealed to keep the aroma in.' },
      { name: 'Your Cup', icon: 'cup', text: 'Add water. Add milk, if you like.' },
    ],
  },
  // Not in the client brief: drafted to match the other three. Needs approval.
  coffee: {
    title: 'From Shaded Estates to Your Cup.',
    note: 'Methods vary by estate. Some coffees are washed first, others are dried as whole cherries.',
    steps: [
      { name: 'Cultivation', icon: 'shade', text: 'Coffee grows slowly under a canopy of taller trees.' },
      { name: 'Handpicking', icon: 'cherry', text: 'Cherries are picked as they ripen to red.' },
      { name: 'Pulping and Washing', icon: 'wash', text: 'The fruit is taken off, for washed coffees.' },
      { name: 'Drying', icon: 'sun', text: 'Beans or whole cherries dry in the sun, turned often.' },
      { name: 'Hulling', icon: 'grind', text: 'The dry outer layers are removed.' },
      { name: 'Sorting', icon: 'sieve', text: 'Green beans are graded by size and quality.' },
      { name: 'Roasting', icon: 'heat', text: 'Heat brings out aroma: light, medium or dark.' },
      { name: 'Grinding', icon: 'blend', text: 'Some stay whole. Others are ground to suit the brew.' },
      { name: 'Quality Checks', icon: 'check', text: 'Batches are brewed and tasted.' },
      { name: 'Packaging', icon: 'pack', text: 'Sealed to keep the aroma in.' },
      { name: 'Your Cup', icon: 'cup', text: 'Filter, press or espresso.' },
    ],
  },
  makhana: {
    title: 'From Water Fields to Your Snack Bowl.',
    note: 'Much of the work is still done by hand, in and beside the ponds of Bihar.',
    steps: [
      { name: 'Cultivation', icon: 'pond', text: 'A prickly water lily grows in shallow ponds.' },
      { name: 'Seed Harvesting', icon: 'gather', text: 'Seeds are gathered from the pond bed.' },
      { name: 'Cleaning', icon: 'wash', text: 'Mud and husk are washed away.' },
      { name: 'Drying and Grading', icon: 'sieve', text: 'Seeds dry, then are sorted by size.' },
      { name: 'Heating and Popping', icon: 'pop', text: 'Hot seeds are cracked and burst open, white.' },
      { name: 'Roasting and Seasoning', icon: 'heat', text: 'Roasted crisp, then flavoured.' },
      { name: 'Quality Checks', icon: 'check', text: 'Checked for size, crunch and taste.' },
      { name: 'Packaging', icon: 'pack', text: 'Sealed while crisp.' },
    ],
  },
  spices: {
    title: 'From Indian Farms to Your Kitchen.',
    note: 'Steps vary by spice. Some are dried in the sun, some are never ground.',
    steps: [
      { name: 'Cultivation', icon: 'sprout', text: 'Vines, bark, roots and seeds, each with its own climate.' },
      { name: 'Harvesting', icon: 'pick', text: 'Picked, dug or peeled at the right moment.' },
      { name: 'Cleaning', icon: 'wash', text: 'Soil, stalks and stones are removed.' },
      { name: 'Drying', icon: 'sun', text: 'Moisture is brought down where needed.' },
      { name: 'Sorting', icon: 'sieve', text: 'Graded by size, colour and aroma.' },
      { name: 'Grinding or Blending', icon: 'grind', text: 'Some stay whole. Others are ground or mixed.' },
      { name: 'Quality Checks', icon: 'check', text: 'Checked for aroma, colour and purity.' },
      { name: 'Packaging', icon: 'pack', text: 'Sealed away from light and air.' },
    ],
  },
};

export const giftImage = { src: '/media/gift-feature.webp', alt: 'A Jungle Hut gift box decorated with peacocks and flowers' };

export const gifts = [
  { name: 'Tea Discovery', contents: 'Assam, Darjeeling, masala chai and a green tea' },
  { name: 'Coffee Lovers', contents: 'Arabica, Robusta and Indian filter coffee' },
  { name: 'Wellness-Inspired', contents: 'Herbal blends, green tea and plain makhana' },
  { name: 'Festive', contents: 'Masala chai, seasoned makhana and whole spices' },
  { name: 'Indian Heritage', contents: 'One classic from each range, with its story' },
  { name: 'Corporate Hampers', contents: 'A mixed selection, with your branding' },
];

export const stories = [
  { slug: 'assam-tea-gardens', title: "Inside Assam's Tea Gardens", excerpt: 'Flat, green and humid, the Brahmaputra valley grows tea known for its strength and malt. Meet the gardens behind the breakfast cup.', where: 'Assam, north-east India', when: 'Plucking runs roughly March to November', src: '/media/pickers.webp', alt: 'Three women in bright saris picking tea between rows of bushes' },
  { slug: 'coffee-estates-of-coorg', title: 'The Coffee Estates of Coorg', excerpt: 'Coffee here grows under a canopy of taller trees, often with pepper vines climbing the trunks.', where: 'Kodagu, Karnataka', when: 'Blossom in spring, harvest in winter', src: '/media/story-coorg.webp', alt: 'Rows of coffee bushes heavy with red cherries' },
  { slug: 'koraput-coffee', title: 'Discovering Koraput and Its Coffee Heritage', excerpt: 'In the hills of southern Odisha, small farms are building a name for their coffee.', where: 'Koraput, Odisha', when: 'Cooler and drier from November', src: '/media/story-koraput.webp', alt: 'A farmer picking ripe coffee cherries by hand', position: '60% 50%' },
  { slug: 'makhana-of-bihar', title: 'The Makhana Traditions of Bihar', excerpt: 'Follow the harvest into the ponds of Mithila, where makhana is a craft as much as a crop.', where: 'Mithila, Bihar', when: 'Harvest from late summer', src: '/media/story-bihar.webp', alt: 'Farmers wading in a pond at sunset, with a basket of fox nuts in front', position: '50% 60%' },
  { slug: 'spice-trails', title: 'The Spice Trails of India', excerpt: 'Pepper once drew ships from across the world to the Malabar coast. The markets still smell of it.', where: 'Kochi and the Kerala hills', when: 'Most comfortable December to March', src: '/media/chillifall.webp', alt: 'Chilli flakes falling into a wooden bowl' },
];

export const culture = [
  { title: 'Bharatanatyam', featured: true, text: 'A classical dance from Tamil Nadu, told with footwork, hands and eyes.', src: '/media/culture-bharatanatyam.webp', alt: 'A Bharatanatyam dancer in a blue and gold costume, mid-pose', position: '50% 22%', area: 'a' },
  { title: 'Yoga', featured: true, text: 'A practice of breath, body and attention, thousands of years in the making.', src: '/media/culture-yoga.webp', alt: 'A yoga mat, bell and flowers on a terrace overlooking hills at sunrise', position: '50% 62%', area: 'b' },
  { title: 'Odissi', text: "Curved, sculptural poses that echo Odisha's temple carvings.", label: 'Odissi dancer, temple setting', area: 'c' },
  { title: 'Kathak', text: 'Storytelling in fast spins and ringing ankle bells.', label: 'Kathak dancer mid-spin', area: 'd' },
  { title: 'Arts and Craft', text: 'Handloom, block print, clay and metal, made much as they always were.', label: 'Artisan at work, hands close up', area: 'e' },
  { title: 'Festivals', featured: true, text: 'Lamps at Diwali, flower carpets at Onam, colour at Holi.', label: 'Festival scene with lamps or flowers', area: 'f' },
  { title: 'At the Table', text: 'Food is for sharing, and guests are rarely let go without chai.', src: '/media/chaitop.webp', alt: 'A glass of milky chai on a wooden board with cinnamon and star anise', position: '45% 50%', area: 'g' },
];

// The Our Products page, in order. Each entry is a range
// (cards in components/Ranges.jsx) followed by its journey.
// Clips shown with a journey on the Our Products page.
export const journeyClips = {
  tea: [
    { label: 'Fresh tea leaves withering on trays', src: '/media/clips/tea-withering.mp4', poster: '/media/clips/tea-withering.jpg' },
    { label: 'Tea leaves turning in a processing machine', src: '/media/clips/tea-processing.mp4', poster: '/media/clips/tea-processing.jpg' },
    { label: 'Dried loose tea leaves', src: '/media/clips/tea-dried.mp4', poster: '/media/clips/tea-dried.jpg' },
  ],
};

export const products = [
  { id: 'tea', interest: 'tea', title: 'Tea and Chai Masala', intro: 'From bold Assam brews to delicate Darjeeling leaves and comforting masala chai.', journey: 'tea', theme: 'marigold', media: categories[0] },
  { id: 'coffee', interest: 'coffee', title: 'Coffee', intro: 'Beans from shaded estates, in the format and roast you prefer.', journey: 'coffee', theme: 'brown', media: categories[1] },
  { id: 'fox-nuts', interest: 'makhana', title: 'Fox Nuts, or Makhana', intro: 'Popped water lily seeds: light, crunchy, and eaten by the handful.', journey: 'makhana', theme: 'green', media: categories[2] },
  { id: 'spices', interest: 'spices', title: 'Spices', intro: 'Whole spices, ground spices and regional blends.', journey: 'spices', theme: 'burnt', media: categories[3] },
];
