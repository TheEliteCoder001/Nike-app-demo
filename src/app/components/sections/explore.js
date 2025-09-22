import SportItem from "./sport-item"
import sports from "../data-sources/sports"


export default function Explore(){

  

    return (
        <>
        <section className="flex justify-center">
            <div className="bg-blue-300 h-150 w-[50%] p-4 justify-end flex flex-col items-start">
                <p className="text-xl font-semibold">Nike Sportware</p>
                <p className="text-3xl font-semibold">Styled by Sauce Gardner</p>
                <button className="bg-white px-3 py-2 rounde-4xl text-lg font-semibold mt-4 mb-10 rounded-3xl pr-6 pl-6">Shop</button>
            </div>

            <div className="bg-blue-300 h-150 w-[50%] p-4 justify-end flex flex-col items-start">
                <p className="text-xl font-semibold">Sabrina 3 'Radiant'</p>
                <p className="text-3xl font-semibold">Build Your Game Like The Best</p>
                <button className="bg-white px-3 py-2 rounde-4xl text-lg font-semibold mt-4 mb-10 rounded-3xl pr-6 pl-6">Shop</button>
            </div>
        </section>

        <div className="flex gap-4 justify-center p-8">
            {sports.map((sport, i) => (
            <SportItem
                key={i}
                category={sport.category}
                author={sport.author}
                background={sport.background}
            />
        ))}
      </div>
      </>
    )
}