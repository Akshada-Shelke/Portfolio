export default function Home() {
  return (
    <div className="min-h-screen bg-[#2b0a3d] text-white flex flex-col items-center justify-center px-6">

      
      <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white mb-4">
        <img
          src="/profile.jpg"  
          alt="profile"
          className="w-full h-full object-cover"
        />
      </div>

      
      <h2 className="text-lg mb-2">
        Hi! I'm <span className="font-semibold">Akshada 👋</span>
      </h2>

      
      <h1 className="text-4xl md:text-6xl font-bold text-center leading-tight">
        frontend web developer <br /> 
      </h1>

      
      <p className="text-gray-300 text-center mt-4 max-w-xl">
        I am a frontend developer passionate about building modern websites
        using Next.js and React.
      </p>

      
      <div className="flex gap-4 mt-6">
        <a
          href="/contact"
          className="border border-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition"
        >
          contact me →
        </a>

        
      </div>
    </div>
  );
}