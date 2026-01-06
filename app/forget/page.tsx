import { Input } from "@/components/ui/input";

export default function Forgot() {
    return (
        <div  className="w-full min-h-screen  bg-center bg-cover flex justify-center items-center  " style={{backgroundImage : "url('/img/bgphoto.jpeg')"}}  >
             <div className="flex bg-white shadow-2xl w-185 h-95 rounded-2xl">
                <div className="w-100 p-5 py-8">
                  <h1 className="text-3xl font-bold text-orange-500" >Forgot Password?</h1>
                  <p className="mt-2  text-gray-500">No worries! Enter your email address and we{"'"}ll send you a link to reset your password.</p>
                  
                  <Input className="mt-10 border text-xl  border-gray-500 placeholder:pl-2 placeholder:text-xl h-13" placeholder="Email Address" />
                  <button className="mt-5 text-xl bg-orange-500 w-90 h-13 rounded-2xl text-white font-bold hover:bg-orange-600">SENT RESET LINK</button>

                  <div className="flex justify-center mt-5">
                    <h1 className="text-xl">Remember your password{" "}</h1>
                    <a className="text-xl hover:underline text-orange-600" href="/signup">Sing Up</a>
                  </div>
                 
                </div>
                  <div className="bg-cover bg-center w-85   rounded-2xl" style={{backgroundImage : "url('/img/cookwo.webp')"}}>

             </div>
             </div>
        </div>
    )
}