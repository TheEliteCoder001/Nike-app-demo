import categories from "../data-sources/categories";

export default function CategoryMenu() {
  return (
    <section className="w-full pb-6 relative">
      <div>
        <div className=" mt-40 mb-20 flex flex-col items-center gap-4 justify-center">
          <img className=" cursor-pointer" src="/icons/icons8-nike-50.png" />
        </div>
        <div className="mx-50 sticky top-0 bg-white z-50 pt-6">
          <h3 className="font-semibold">
            <ul className="justify-center align-center flex gap-15 mb-15">
              <li>
                <a href="">Find a Store</a>
              </li>
              <li>
                <a href="">Help</a>
              </li>
              <li>
                <a href="">Join Us</a>
              </li>
              <li>
                <a href="">Sign In</a>
              </li>
            </ul>
          </h3>
        </div>

        {/* Category section  */}
        <div className="grid grid-cols-4 mx-60 group mb-30"> 
          {categories.map((category, i) => (
            <div key={i} className="w-60">
              <h3 className="text-lg mb-8 font-semibold">
                {category.title}
              </h3>
              <div />
              <ul
                className="space-y-4 overflow-hidden
          max-h-60   /* collapsed height (show ~2 items depending on li height) */
          group-hover:max-h-[500px]  /* expanded height */
          transition-all duration-500 ease-in-out
          space-y-2"
              >
                {category.subMenu.map((catItem, i) => (
                  <li key={i}>
                    <a href={catItem.path}>{catItem.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <hr></hr>
    </section>

  );
}
