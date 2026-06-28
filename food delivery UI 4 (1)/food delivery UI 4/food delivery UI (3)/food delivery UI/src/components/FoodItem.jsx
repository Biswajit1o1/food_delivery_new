import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export default function FoodItem({item}){

  const {addItem,removeItem,items}=useCart();

  const cartItem=items.find(i=>i.id===item.id);
  const quantity=cartItem?cartItem.quantity:0;

  const defaultImage="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500";

  const image=item.imageUrl||item.image||defaultImage;

  return(
      <motion.div
          initial={{opacity:0,y:20}}
          animate={{opacity:1,y:0}}
          className="flex items-center justify-between p-8 bg-white dark:bg-dark-card rounded-[40px] border border-gray-100 dark:border-slate-800 gap-8"
      >

        <div className="flex-1">

          <h4 className="text-2xl font-black text-gray-900 dark:text-white">
            {item.name}
          </h4>

          <p className="text-gray-500 mt-2">
            {item.description}
          </p>

          <div className="mt-4 text-2xl font-black">
            ₹{Number(item.price).toFixed(0)}
          </div>

        </div>


        <div className="relative">

          <img
              src={image}
              alt={item.name}
              className="w-40 h-40 rounded-3xl object-cover"
              onError={(e)=>{
                e.target.src=defaultImage;
              }}
          />


          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2">

            <AnimatePresence>

              {
                quantity>0?

                    <div className="flex items-center gap-4 bg-white rounded-2xl shadow-lg px-4 py-2">

                      <button
                          onClick={()=>removeItem(item.id)}
                      >
                        <Minus size={20}/>
                      </button>


                      <span className="font-black">
                                {quantity}
                            </span>


                      <button
                          onClick={()=>addItem(item)}
                      >
                        <Plus size={20}/>
                      </button>

                    </div>


                    :

                    <button
                        onClick={()=>addItem(item)}
                        className="bg-brand-green text-white px-8 py-3 rounded-2xl font-black shadow-lg"
                    >
                      ADD
                    </button>

              }

            </AnimatePresence>

          </div>

        </div>

      </motion.div>
  );
}