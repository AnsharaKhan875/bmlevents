
import type { CateringItem } from './types';

export const cateringItems: CateringItem[] = [
  // Breakfast
  {
    id: 'b1',
    name: 'Halwa Puri',
    description: 'A classic Pakistani breakfast featuring soft fried bread (puri) with sweet semolina pudding (halwa) and a savory chickpea curry.',
    image: 'https://media.istockphoto.com/id/502759669/photo/halwa-puri-breakfast.webp?a=1&b=1&s=612x612&w=0&k=20&c=yQsSBxvGPv64EJT8qADwGro80cZibQO0zQXjkw_N8jc=',
    category: 'Breakfast',
  },
  {
    id: 'b2',
    name: 'Nihari',
    description: 'A slow-cooked stew of beef or lamb shank, seasoned with long pepper and other spices. A hearty and traditional breakfast.',
    image: 'https://media.istockphoto.com/id/2159997724/photo/bangladeshi-breakfast-beef-nalli-nihari-salad-and-ruti-served-in-a-dish-isolated-in-the.webp?a=1&b=1&s=612x612&w=0&k=20&c=f5ZEXZVVs1P3C8R68MS-jkCYeYvq1hBnLZd6b2OM41Y=',
    category: 'Breakfast',
  },
  {
    id: 'b3',
    name: 'Aloo Paratha',
    description: 'Whole wheat flatbread stuffed with a spiced potato mixture, typically served with yogurt or butter.',
    image: 'https://media.istockphoto.com/id/2185512992/photo/aloo-paratha-is-a-popular-north-indian-dish-especially-in-punjab-uttar-pradesh-and-bihar-its.webp?a=1&b=1&s=612x612&w=0&k=20&c=LuPjH9jCK5s20C1sIq2tebPSTHwa3yFFC85JMMPrfd8=',
    category: 'Breakfast',
  },
  {
    id: 'b4',
    name: 'Paya',
    description: 'A traditional breakfast dish, slow-cooked goat or cow trotters in a spicy, soupy curry. Best enjoyed with hot naan.',
    image: 'https://picsum.photos/seed/paya/400/300',
    category: 'Breakfast',
  },

  // Lunch
  {
    id: 'l1',
    name: 'Chicken Biryani',
    description: 'Aromatic basmati rice cooked with chicken and a blend of exotic spices, creating a layered and flavorful masterpiece.',
    image: 'https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmlyeWFuaXxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Lunch',
  },
  {
    id: 'l2',
    name: 'Mutton Karahi',
    description: 'Tender mutton pieces cooked in a traditional wok (karahi) with tomatoes, green chilies, and ginger.',
    image: 'https://media.istockphoto.com/id/1410335829/photo/mutton-sukka-karahi-served-in-a-dish-isolated-on-dark-background-top-view.webp?a=1&b=1&s=612x612&w=0&k=20&c=2pET8CzKH7dDhy0spneHqiBr-dyoZKcbv2SPUhAE020=',
    category: 'Lunch',
  },
  {
    id: 'l3',
    name: 'Daal Chawal',
    description: 'A simple yet beloved comfort food, consisting of lentil soup (daal) served with steamed rice.',
    image: 'https://media.istockphoto.com/id/2153771594/photo/top-view-of-dal-chawal-plate.webp?a=1&b=1&s=612x612&w=0&k=20&c=J5FVAeL2lDyuCKFJi12vU2XASsnHHZmze5mwtAH6698=',
    category: 'Lunch',
  },
   {
    id: 'l4',
    name: 'Haleem',
    description: 'A thick, savory porridge made from wheat, barley, lentils, and meat, slow-cooked for hours to perfection.',
    image: 'https://media.istockphoto.com/id/1976771633/photo/harees-or-ke%C5%9Fkek-at-the-dining-table.webp?a=1&b=1&s=612x612&w=0&k=20&c=cQgJH7MpiayWK4RN9zHlvPU6j9-qlaLgxvTC75hGFik=',
    category: 'Lunch',
  },
  {
    id: 'l5',
    name: 'Seekh Kebab',
    description: 'Minced meat, usually lamb or beef, seasoned with spices and grilled on skewers. Served with naan and chutney.',
    image: 'https://media.istockphoto.com/id/1977423973/photo/arabic-meat-kabab-with-saffron-onion-tomato-pita-bread-lemon-slice-and-salad-served-in-dish.webp?a=1&b=1&s=612x612&w=0&k=20&c=O8VLU4PzgNNcDrMsPNMbmevCAfApUYhkNsChvacBZ_k=',
    category: 'Lunch',
  },
  {
    id: 'l6',
    name: 'Malai Boti',
    description: 'Boneless chicken pieces marinated in a creamy, mildly spiced mixture, then grilled to tender perfection.',
    image: 'https://media.istockphoto.com/id/2212781752/photo/bar-b-q.webp?a=1&b=1&s=612x612&w=0&k=20&c=BP5TKTKwdrLdM7S-KfQ4QG9vB0MJwnq6tX8vs-H0QvA=',
    category: 'Lunch',
  },
  {
    id: 'l7',
    name: 'Samosa & Spring Rolls',
    description: 'Classic crispy appetizers; triangular pastries filled with spiced potatoes/meat and cylindrical rolls with vegetables.',
    image: 'https://media.istockphoto.com/id/1198327662/photo/assorted-of-asian-food-spring-roll-samossa-dim-sum-fried-noodles.webp?a=1&b=1&s=612x612&w=0&k=20&c=vj2kHLC9gZuDkec6OBUq1es-raH8YJXMTqdrnw1JR7g=',
    category: 'Lunch',
  },

  // Dinner
  {
    id: 'd1',
    name: 'Mutton Qorma',
    description: 'A rich and aromatic curry made with mutton, yogurt, fried onions, and a blend of traditional spices.',
    image: 'https://media.istockphoto.com/id/608005280/photo/mutton-rogan-josh-mutton-curry-indian-cuisine.webp?a=1&b=1&s=612x612&w=0&k=20&c=uFGmI-oKVz90g80NRI833FMyl7CKmy7ToBNYAvuACNo=',
    category: 'Dinner',
  },
  {
    id: 'd2',
    name: 'White Chicken Karahi',
    description: 'A creamy and savory chicken karahi made with yogurt, cream, and white pepper, offering a milder flavor profile.',
    image: 'https://media.istockphoto.com/id/2208932274/photo/paneer-capsicum.webp?a=1&b=1&s=612x612&w=0&k=20&c=x2ZFI-s30GWxcwzNuzcBalRTA8u3D4BQvHCB2dZ-rVY=',
    category: 'Dinner',
  },
  {
    id: 'd3',
    name: 'Chicken Handi',
    description: 'A delicious, creamy chicken curry cooked in a traditional clay pot (handi), which imparts a unique flavor.',
    image: 'https://media.istockphoto.com/id/2208913695/vector/chicken-tikka-masala-or-indian-butter-chicken-with-rice-and-naan-bread.webp?a=1&b=1&s=612x612&w=0&k=20&c=xwYbUyuqcAs9IkDRq1eSNkLksv2wz3oEDmKenx7AGRU=',
    category: 'Dinner',
  },
  {
    id: 'd4',
    name: 'Sajji',
    description: 'Whole chicken or lamb, marinated in spices and roasted over coals. A Balochi specialty known for its smoky flavor.',
    image: 'https://picsum.photos/seed/sajji/400/300',
    category: 'Dinner',
  },
  {
    id: 'd5',
    name: 'Roghni Naan',
    description: 'A soft, enriched flatbread brushed with milk and butter, often topped with sesame seeds, perfect for dipping in curries.',
    image: 'https://media.istockphoto.com/id/2184999295/photo/tandoori-garlic-nun-or-nan-with-salad-served-in-tray-isolated-on-grey-background-top-view-of.webp?a=1&b=1&s=612x612&w=0&k=20&c=-Ee0Qyp7JIfbpA_qOgFNkLlDJh3EKsYNMfedi-o_sDM=',
    category: 'Dinner',
  },
  {
    id: 'd6',
    name: 'Reshmi Kebab',
    description: 'Succulent minced chicken kebabs, so soft they melt in your mouth, delicately flavored with spices and cream.',
    image: 'https://media.istockphoto.com/id/1208784934/photo/chicken-malai-kabab-or-reshmi-kebabs-these-kebabs-are-made-with-cheese-cream-thick-yogurt-and.webp?a=1&b=1&s=612x612&w=0&k=20&c=Gj7RAl1I-dCj7GoB7zvxLslurWNw2gUiMiz2r5Gexr4=',
    category: 'Dinner',
  },
  {
    id: 'd7',
    name: 'Fish Pakora / Finger Fish',
    description: 'Boneless fish pieces, marinated in spices, coated in gram flour batter, and deep-fried to a crispy golden brown.',
    image: 'https://picsum.photos/seed/fishpakora/400/300',
    category: 'Dinner',
  },
  
  // Desserts
  {
    id: 'des1',
    name: 'Gulab Jamun',
    description: 'Soft, spongy balls made of milk solids, soaked in a fragrant sugar syrup flavored with cardamom and rose water.',
    image: 'https://media.istockphoto.com/id/1188000786/photo/gulab-jamun-in-bowl-on-wooden-background-indian-dessert-or-sweet-dish.webp?a=1&b=1&s=612x612&w=0&k=20&c=4kVDa_BP4pypOSvfDSL2mmLNO3SYdoAs1VG-qi4WAtI=',
    category: 'Desserts',
  },
  {
    id: 'des2',
    name: 'Ras Malai',
    description: 'Soft paneer (cottage cheese) patties immersed in a chilled, sweet, and creamy milk syrup, garnished with nuts.',
    image: 'https://media.istockphoto.com/id/2203259296/photo/deliciously-soft-rasmalai-soaked-in-saffron-infused-sweetened-milk-with-nutty-almonds-and.webp?a=1&b=1&s=612x612&w=0&k=20&c=f0kgTZeokq1ttLxaqNzj-R4TPab15nS8A0_8Emly0V0=',
    category: 'Desserts',
  },
  {
    id: 'des3',
    name: 'Kheer',
    description: 'A traditional rice pudding made with milk, rice, sugar, and flavored with cardamom, saffron, and nuts.',
    image: 'https://media.istockphoto.com/id/1453999382/photo/jhangore-ki-kheer.webp?a=1&b=1&s=612x612&w=0&k=20&c=ZKfcvqfbRZKAAtIaG8dacTEUdzjNJ7crRKgAUBCzyPo=',
    category: 'Desserts',
  },
  {
    id: 'des4',
    name: 'Gajar ka Halwa',
    description: 'A rich dessert made from grated carrots, slow-cooked in milk and ghee, sweetened and garnished with nuts.',
    image: 'https://media.istockphoto.com/id/1453451863/photo/gajar-ka-halwa-is-a-delicious-carrot-based-sweet-dessert-pudding-from-punjab-india-served-in.webp?a=1&b=1&s=612x612&w=0&k=20&c=hHRxVfY_VbIXdqd_YNoJZV41Dagqc2fGKXMQgPVSm6A=',
    category: 'Desserts',
  },
  {
    id: 'des5',
    name: 'Kulfi Falooda',
    description: 'A popular cold dessert with traditional Pakistani ice cream (kulfi), vermicelli noodles (falooda), and rose syrup.',
    image: 'https://media.istockphoto.com/id/657073780/photo/rajwari-or-rajwadi-sweet-kesar-badam-pista-kulfi-or-ice-cream-candy.webp?a=1&b=1&s=612x612&w=0&k=20&c=D4gZyAdK340jjnX8KGhXaflZISqBkmdd9Od0wTmQi1U=',
    category: 'Desserts',
  },
  {
    id: 'des6',
    name: 'Jalebi',
    description: 'Crispy, chewy, spiral-shaped sweets made by deep-frying a fermented batter and soaking it in sugar syrup.',
    image: 'https://media.istockphoto.com/id/1406503800/photo/special-indian-sweet-jalebi-or-jilabi-jeelebi-and-jilapi-served-in-dish-isolated-on-dark.webp?a=1&b=1&s=612x612&w=0&k=20&c=TmxMa9IHNmXOoPswtGNh1zIZL6VEZ26iXFp8tZEITEE=',
    category: 'Desserts',
  },

  // Beverages
  {
    id: 'bev1',
    name: 'Lassi',
    description: 'A traditional yogurt-based drink, available in sweet or salty variations. Perfect for cooling down.',
    image: 'https://media.istockphoto.com/id/2195475997/photo/clay-cups-with-lassi-at-stall-in-delhi.webp?a=1&b=1&s=612x612&w=0&k=20&c=nXJ0C37gtfFL9sw0gUxdJRejmm4x-KXtkiicewbUAAo=',
    category: 'Beverages',
  },
  {
    id: 'bev2',
    name: 'Mint Margarita',
    description: 'A refreshing and tangy frozen drink made with fresh mint, lime juice, and a hint of salt.',
    image: 'https://media.istockphoto.com/id/535410076/photo/gin-tonic-alcoholic-cocktail-with-ice-and-mint.webp?a=1&b=1&s=612x612&w=0&k=20&c=p8RRy2cwGFjKsWTGGRPiU0nVMljwB84IFl0UJN-z0sc=',
    category: 'Beverages',
  },
  {
    id: 'bev3',
    name: 'Cold Drinks',
    description: 'Assorted soft drinks (Coke, Sprite, etc.) and mineral water to quench your thirst.',
    image: 'https://media.istockphoto.com/id/1395240880/photo/a-well-chilled-and-delicious-drink.webp?a=1&b=1&s=612x612&w=0&k=20&c=aiQLDIzsCV5w_RdlvSECYF81ytS_EGOOw10DkIh4j2I=',
    category: 'Beverages',
  },
  {
    id: 'bev4',
    name: 'Tea / Green Tea',
    description: 'Classic hot beverages; strong, milky tea or light, refreshing green tea served after a meal.',
    image: 'https://plus.unsplash.com/premium_photo-1694540110881-84add98c0a75?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z3JlZW4lMjB0ZWF8ZW58MHx8MHx8fDA%3D',
    category: 'Beverages',
  },
  {
    id: 'bev5',
    name: 'Kashmiri Chai',
    description: 'A unique pink tea from Kashmir, with a rich, creamy, and slightly salty taste, garnished with nuts.',
    image: 'https://plus.unsplash.com/premium_photo-1730833407324-f5ef0c89891c?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8S2FzaG1pcmklMjBDaGFpfGVufDB8fDB8fHww',
    category: 'Beverages',
  },
];
