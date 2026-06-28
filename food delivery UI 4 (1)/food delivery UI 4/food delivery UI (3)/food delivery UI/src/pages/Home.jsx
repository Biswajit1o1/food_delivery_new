import { useEffect,useState,useMemo } from "react";
import RestaurantCard from "../components/RestaurantCard";
import api from "../services/api";
import { SlidersHorizontal } from "lucide-react";
import FoodItem from "../components/FoodItem";

export default function Home({search=""}){

    const [restaurants,setRestaurants]=useState([]);
    const [filteredRestaurants,setFilteredRestaurants]=useState([]);
    const [foods,setFoods]=useState([]);
    const [categories,setCategories]=useState([]);
    const [selectedCategory,setSelectedCategory]=useState("");
    const [loading,setLoading]=useState(true);
    const [activeFilter,setActiveFilter]=useState("");

    const categoryImages={
        Biryani:"https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=300",
        Pizza:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300",
        Burger:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300",
        Chinese:"https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=300",
        Seafood:"https://images.unsplash.com/photo-1559847844-5315695dadae?w=300",
        Starter:"https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300",
        "Main Course":"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300",
        Coffee:"https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300"
    };

    useEffect(()=>{
        loadData();
    },[]);

    const loadData=async()=>{
        try{
            const r=await api.get("/restaurants");
            const f=await api.get("/foods");
            const c=await api.get("/foods/categories");

            setRestaurants(Array.isArray(r.data)?r.data:[]);
            setFilteredRestaurants(Array.isArray(r.data)?r.data:[]);
            setFoods(Array.isArray(f.data)?f.data:[]);
            setCategories(Array.isArray(c.data)?c.data:[]);
        }
        catch(e){
            console.log(e);
        }
        finally{
            setLoading(false);
        }
    };

    const applyFilter=async(type)=>{
        setActiveFilter(type);

        let url="/restaurants";

        if(type==="Ratings 4.0+")
            url="/restaurants?rating=4";

        if(type==="Fast Delivery")
            url="/restaurants?deliveryTime=30";

        if(type==="Pure Veg")
            url="/restaurants?pureVeg=true";

        if(type==="Offers")
            url="/restaurants?offer=true";

        try{
            const res=await api.get(url);
            setFilteredRestaurants(
                Array.isArray(res.data)?res.data:[]
            );
        }
        catch(e){
            console.log(e);
        }
    };

    const filtered=useMemo(()=>{
        return filteredRestaurants.filter(r=>
            (r.name||"")
                .toLowerCase()
                .includes(search.toLowerCase())
        );
    },[filteredRestaurants,search]);

    const filteredFoods=useMemo(()=>{
        if(!selectedCategory)
            return foods;

        return foods.filter(f=>
            (f.category||"")
                .toLowerCase()===selectedCategory.toLowerCase()
        );

    },[foods,selectedCategory]);

    return(
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 mt-24">

            <section className="relative h-[350px] rounded-[50px] overflow-hidden mb-20">
                <img
                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600"
                    className="w-full h-full object-cover opacity-50"
                    alt="food"
                />

                <div className="absolute inset-0 flex items-center px-20">
                    <h1 className="text-7xl font-black text-white">
                        HUNGRY?
                        <br/>
                        JUST BITE.
                    </h1>
                </div>
            </section>


            <h2 className="text-4xl font-black uppercase mb-10">
                WHAT'S ON YOUR MIND?
            </h2>


            <div className="flex gap-8 overflow-x-auto mb-20">

                <div onClick={()=>setSelectedCategory("")}>
                    <img
                        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300"
                        className="w-28 h-28 rounded-full object-cover"
                    />
                    <p>All</p>
                </div>


                {categories.map(c=>
                    <div key={c} onClick={()=>setSelectedCategory(c)}>
                        <img
                            src={categoryImages[c]||categoryImages.Burger}
                            className="w-28 h-28 rounded-full object-cover"
                        />
                        <p>{c}</p>
                    </div>
                )}

            </div>


            <div className="flex justify-between mb-10">

                <h2 className="text-4xl font-black uppercase">
                    TOP RATED RESTAURANTS
                </h2>


                <div className="flex gap-4">

                    <button
                        onClick={()=>applyFilter("")}
                        className="px-6 py-3 border rounded-xl"
                    >
                        <SlidersHorizontal size={18}/>
                        FILTER
                    </button>

                    {
                        ["Ratings 4.0+","Fast Delivery","Pure Veg","Offers"]
                            .map(x=>
                                <button
                                    key={x}
                                    onClick={()=>applyFilter(x)}
                                    className="px-6 py-3 border rounded-xl"
                                >
                                    {x}
                                </button>
                            )
                    }

                </div>
            </div>


            {
                loading?
                    <h2>Loading...</h2>
                    :
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

                        {
                            filtered.map(r=>
                                <RestaurantCard
                                    key={r.id}
                                    restaurant={r}
                                />
                            )
                        }

                    </div>
            }


            <h2 className="text-4xl font-black uppercase mt-24 mb-10">
                {selectedCategory||"ALL FOOD"}
            </h2>


            <div className="grid gap-8">

                {
                    filteredFoods.map(food=>
                        <FoodItem
                            key={food.id}
                            item={food}
                        />
                    )
                }

            </div>


        </div>
    );
}