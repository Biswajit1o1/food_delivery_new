import {useEffect,useState,useCallback} from "react";
import {useParams} from "react-router-dom";
import FoodItem from "../components/FoodItem";
import {motion} from "framer-motion";
import {Star,Clock,Search,Heart,Share2,Tag} from "lucide-react";

export default function RestaurantPage({search="",setSearch}){
    const {id}=useParams();
    const [restaurant,setRestaurant]=useState(null);
    const [menu,setMenu]=useState([]);
    const [loading,setLoading]=useState(true);
    const [activeCategory,setActiveCategory]=useState("All");

    const loadRestaurant=useCallback(async()=>{
        try{
            const restaurantRes=await fetch(
                `http://localhost:5001/api/restaurants/${id}`
            );

            const foodsRes=await fetch(
                `http://localhost:5001/api/foods/restaurant/${id}`
            );

            if(!restaurantRes.ok||!foodsRes.ok){
                setRestaurant(null);
                setMenu([]);
                return;
            }

            const restaurantData=await restaurantRes.json();
            const foodsData=await foodsRes.json();

            setRestaurant(restaurantData);

            setMenu(
                foodsData.map(food=>({
                    ...food,
                    imageUrl:food.imageUrl,
                    available:true,
                    isVeg:false,
                    isBestSeller:false
                }))
            );
        }catch(error){
            console.log("Error loading restaurant",error);
            setRestaurant(null);
            setMenu([]);
        }finally{
            setLoading(false);
        }
    },[id]);

    useEffect(()=>{
        loadRestaurant();
    },[loadRestaurant]);

    if(loading){
        return(
            <div className="max-w-4xl mx-auto px-4 py-8 animate-pulse">
                <div className="h-64 bg-gray-200 rounded-3xl mb-8"/>
                <div className="h-10 bg-gray-200 rounded w-1/2 mb-4"/>
                <div className="space-y-6">
                    {[1,2,3].map(i=>
                        <div key={i} className="h-32 bg-gray-100 rounded-2xl"/>
                    )}
                </div>
            </div>
        );
    }

    if(!restaurant){
        return(
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-gray-800">
                    Restaurant not found.
                </h2>
            </div>
        );
    }

    const categories=[
        "All",
        ...new Set(menu.map(item=>item.category||"Main Course"))
    ];

    const filteredMenu=menu.filter(item=>{
        const matchesSearch=(item.name||"")
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory=
            activeCategory==="All"||
            (item.category||"Main Course")===activeCategory;

        return matchesSearch&&matchesCategory;
    });

    return(
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 mt-24">
            <motion.div
                initial={{opacity:0,y:40}}
                animate={{opacity:1,y:0}}
                transition={{type:"spring",damping:20}}
                className="bg-white dark:bg-dark-card rounded-[50px] overflow-hidden shadow-xl border border-gray-100 dark:border-slate-800 mb-16"
            >
                <div className="relative h-80 md:h-[450px] overflow-hidden">
                    <motion.img
                        initial={{scale:1.1}}
                        animate={{scale:1}}
                        transition={{duration:1.5}}
                        src={restaurant.image||restaurant.imageUrl||"https://via.placeholder.com/800"}
                        alt={restaurant.name||"Restaurant"}
                        className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"/>

                    <div className="absolute top-8 right-8 flex gap-4">
                        <button className="w-14 h-14 bg-white/20 rounded-xl text-white">
                            <Heart/>
                        </button>
                        <button className="w-14 h-14 bg-white/20 rounded-xl text-white">
                            <Share2/>
                        </button>
                    </div>

                    <div className="absolute bottom-12 left-12 right-12 text-white">
                        <motion.div
                            initial={{opacity:0}}
                            animate={{opacity:1}}
                            className="flex items-center gap-5 mb-6"
                        >
                            <div className="bg-brand-green px-5 py-2 rounded-xl flex items-center gap-2">
                                <Star size={18} className="fill-white"/>
                                <span className="font-black">
                                    {restaurant.rating||4.5}
                                </span>
                            </div>

                            <div className="flex items-center gap-2 font-bold">
                                <Clock size={18}/>
                                {restaurant.deliveryTime||"30 mins"}
                            </div>
                        </motion.div>

                        <h1 className="text-6xl md:text-8xl font-black mb-5">
                            {restaurant.name}
                        </h1>

                        <div className="flex gap-8 text-xs uppercase font-bold">
                            <span>{restaurant.cuisine||"Multi Cuisine"}</span>
                            <span>{restaurant.address||"Location"}</span>
                        </div>
                    </div>
                </div>

                <div className="px-10 py-8 bg-orange-50">
                    <div className="flex items-center gap-5">
                        <div className="w-16 h-16 bg-brand-orange rounded-xl flex items-center justify-center text-white">
                            <Tag/>
                        </div>
                        <div>
                            <p className="font-black text-brand-orange">
                                Special Offer
                            </p>
                            <p className="text-sm">
                                60% OFF up to ₹120
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>

            <div className="sticky top-20 bg-white dark:bg-dark-bg py-6 mb-10">
                <div className="flex gap-5 overflow-x-auto">
                    {categories.map(cat=>(
                        <button
                            key={String(cat)}
                            onClick={()=>setActiveCategory(cat)}
                            className={`px-8 py-4 rounded-xl font-black ${
                                activeCategory===cat
                                    ?"bg-brand-orange text-white"
                                    :"bg-gray-100"
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between gap-8 mb-10">
                <div>
                    <h3 className="text-4xl font-black">
                        {activeCategory==="All"?"Signature Menu":activeCategory}
                    </h3>
                    <p className="text-gray-500">
                        Explore {filteredMenu.length} dishes
                    </p>
                </div>

                <div className="relative">
                    <Search className="absolute left-4 top-4 text-gray-400"/>
                    <input
                        type="text"
                        value={search}
                        onChange={(e)=>setSearch(e.target.value)}
                        placeholder="Search food..."
                        className="pl-12 pr-5 py-4 rounded-xl bg-gray-100"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-8">
                {filteredMenu.length>0?
                    filteredMenu.map(item=>(
                        <FoodItem
                            key={String(item.id)}
                            item={item}
                        />
                    ))
                    :
                    <div className="text-center py-20">
                        <h2 className="text-3xl font-black">
                            No food found
                        </h2>
                    </div>
                }
            </div>
        </div>
    );
}