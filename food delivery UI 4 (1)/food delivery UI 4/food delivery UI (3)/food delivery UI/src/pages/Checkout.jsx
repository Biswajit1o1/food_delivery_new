import { useEffect,useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../services/api';

export default function Checkout(){
    const [name,setName]=useState('');
    const [method,setMethod]=useState('cod');
    const [upiId,setUpiId]=useState('');
    const [error,setError]=useState('');
    const [coupon,setCoupon]=useState('');
    const [isLoading,setIsLoading]=useState(false);

    const navigate=useNavigate();

    const {
        items,
        totalPrice,
        clearCart
    }=useCart();

    useEffect(()=>{
        const auth=JSON.parse(localStorage.getItem('auth')||'{}');
        if(auth?.name){
            setName(auth.name);
        }
    },[]);

    const deliveryFee=40;
    const platformFee=5;
    const finalTotal=totalPrice+deliveryFee+platformFee;

    const pay=async(e)=>{
        e.preventDefault();
        setError('');

        if(!name.trim()){
            setError('Please enter your name');
            return;
        }

        if(items.length===0){
            setError('Cart is empty');
            return;
        }

        if(method==='upi'){
            if(!upiId||!/^[\w.]+@[\w.]+$/i.test(upiId)){
                setError('Enter valid UPI ID');
                return;
            }
        }

        setIsLoading(true);

        try{
            let discount=0;

            const raw=localStorage.getItem('fd_coupons');

            if(raw){
                const coupons=JSON.parse(raw);
                const found=coupons.find(
                    c=>c.code===coupon.toUpperCase()
                );

                if(found){
                    discount=(Number(found.percent||0)/100)*finalTotal;
                }
            }

            const paidTotal=Math.max(0,finalTotal-discount);

            const payload={
                customerName:name,
                totalPrice:paidTotal,
                paymentMethod:method==='upi'
                    ?'UPI'
                    :'Cash On Delivery',
                status:'PLACED',
                restaurant:{
                    id:items?.[0]?.restaurant?.id
                },
                items:items.map(item=>({
                    food:{
                        id:item.id
                    },
                    quantity:item.quantity,
                    price:item.price
                }))
            };

            const response=await api.post('/orders',payload);

            clearCart();

            navigate('/success',{
                state:{
                    order:response.data,
                    items,
                    totalPrice:paidTotal,
                    payment:{
                        method,
                        upiId
                    },
                    coupon
                }
            });

        }catch(error){
            console.error('Checkout failed',error);
            setError('Failed to place order');
        }finally{
            setIsLoading(false);
        }
    };

    return(
        <div className="max-w-7xl mx-auto px-4 py-20 mt-20">
            <form onSubmit={pay} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-7 space-y-8">
                    <div className="bg-white dark:bg-dark-card rounded-3xl p-8 border">
                        <h2 className="text-3xl font-bold mb-6">
                            Delivery Details
                        </h2>
                        <input
                            value={name}
                            onChange={e=>setName(e.target.value)}
                            placeholder="Name"
                            className="w-full p-4 rounded-xl border"
                        />
                    </div>

                    <div className="bg-white dark:bg-dark-card rounded-3xl p-8 border">
                        <h2 className="text-3xl font-bold mb-6">
                            Payment
                        </h2>

                        <div className="flex gap-4">
                            <button type="button" onClick={()=>setMethod('cod')} className="border p-4 rounded-xl">
                                Cash On Delivery
                            </button>

                            <button type="button" onClick={()=>setMethod('upi')} className="border p-4 rounded-xl">
                                UPI
                            </button>
                        </div>

                        {method==='upi'&&(
                            <input
                                value={upiId}
                                onChange={e=>setUpiId(e.target.value)}
                                placeholder="UPI ID"
                                className="w-full mt-5 p-4 rounded-xl border"
                            />
                        )}
                    </div>
                </div>

                <div className="lg:col-span-5">
                    <div className="bg-white dark:bg-dark-card rounded-3xl p-8 border">
                        <h2 className="text-3xl font-bold mb-6">
                            Order Summary
                        </h2>

                        {items.map(item=>(
                            <div key={item.id} className="flex justify-between mb-3">
                                <span>{item.name} x {item.quantity}</span>
                                <span>₹{item.price*item.quantity}</span>
                            </div>
                        ))}

                        <input
                            value={coupon}
                            onChange={e=>setCoupon(e.target.value)}
                            placeholder="Coupon"
                            className="w-full p-3 border rounded-xl my-5"
                        />

                        <p>Subtotal ₹{totalPrice}</p>
                        <p>Delivery ₹{deliveryFee}</p>
                        <p>Platform ₹{platformFee}</p>

                        <h2 className="text-3xl font-bold mt-5">
                            ₹{finalTotal}
                        </h2>

                        {error&&(
                            <p className="text-red-500 mt-4">
                                {error}
                            </p>
                        )}

                        <button disabled={isLoading} className="w-full mt-6 bg-orange-500 text-white p-4 rounded-xl">
                            {isLoading?'Processing...':'Place Order'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}