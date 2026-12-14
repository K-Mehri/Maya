export function MayaHeader() {
    return <div className={[
      "flex flex-row justify-between",
      "px-7 py-3",
      "bg-[#D4703F33]",
      "border border-white/25 rounded-b-4xl"
    ].join(" ")}>
        <p>maya logo</p>
        <div className="flex flex-row gap-2">
            <button>Home</button>
            <button>About</button>
            <button>Contact</button>
            <button>Dashboard</button>
        </div>
        <div className="flex flex-row gap-2">
            <button>FA | EN</button>
            <button>Login</button>
            <button>Signup</button>
        </div>
    </div>
}
