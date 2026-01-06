import { Input } from "@/components/ui/input";

export default function Login () {
  return (
     <div className="w-full min-h-screen  bg-center bg-cover flex justify-center items-center  " style={{backgroundImage : "url('/img/bgphoto.jpeg')"}} >
         <div className="w-185 h-120 flex justify-center  rounded-2xl bg-white/90 shadow-2xl">
            <div className="w-100  p-5 py-8 ">
                    <h1 className="text-2xl font-bold"> Welcome back to CoolCraft! </h1>
                    <h1 className="mt-5 text-xl text-orange-400">Sign in to continue sharing</h1>
             <Input className="mt-8 w-90 h-13 border border-gray-500 placeholder:pl-2 placeholder:text-xl "  placeholder="UserName and Email" />
             <Input className="mt-8 w-90 h-13 border border-gray-500 placeholder:pl-2 placeholder:text-xl "  placeholder="Password" />
             <a href="/forget" className="flex justify-center mt-5 text-xl  cursor-pointer hover:text-orange-500 ">FORGET PASSWORD</a>

             <button className="w-90 h-12 bg-orange-500 rounded-2xl mt-4 text-xl font-bold text-white hover:bg-amber-700 cursor-pointer">Login</button>

             <div className="flex justify-center mt-4 ">
              <h1 className="text-xl">Do you haave a account? {" "}</h1>
              <a href="/signup" className="text-orange-400 hover:underline text-xl" >Sign up</a>
             </div>

            </div>
                 <div className="bg-cover bg-center w-85   rounded-2xl" style={{backgroundImage : "url('/img/cookwo.webp')"}}>

             </div>
         </div>
     </div>
  )
}