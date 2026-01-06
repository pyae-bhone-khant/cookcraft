export default function Singup () {
  return (
    <div  className="w-full min-h-screen  bg-center bg-cover flex justify-center items-center  " style={{backgroundImage : "url('/img/bgphoto.jpeg')"}}> 
        <div className="bg-white shadow-2xl w-175 h-120 rounded-2xl flex">
             <div className=" w-95 p-4 py-8 ">
               <h1 className="text-2xl font-bold" >Join CookCraft Today !</h1>
               <h1 className="text-orange-400 text-sm" >Create your account to start sharing</h1>

               <input type="text" placeholder="username"  className="w-80 rounded-2xl placeholder:pl-3 placeholder:text-black mt-5 h-15 border border-gray-500" /> 

               <input type="text" placeholder="Email"  className="w-80 rounded-2xl placeholder:pl-3 placeholder:text-black mt-5 h-15 border border-gray-500" />
             
               <input type="text" placeholder="Password"  className="w-80 rounded-2xl placeholder:pl-3 placeholder:text-black mt-5 h-15 border border-gray-500" />
               
               <button className="w-80 h-10 text-white font-bold text-xl hover:bg-orange-700 bg-orange-500 mt-8 rounded-2xl">Sing UP</button>

               <div className="flex justify-center items-center mt-3">
                <h1>Already have an account?  :</h1>
                 <a className="text-xl text-orange-400 hover:underline" href="/login"> Login</a>
               </div>

             </div>
             <div className="bg-cover bg-center w-85   rounded-2xl" style={{backgroundImage : "url('/img/cookwo.webp')"}}>

             </div>
        </div>
        </div>
  )
}