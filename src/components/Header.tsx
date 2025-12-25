export function Header() {
    return (
        <header className="w-full bg-white border-b border-primary-100 py-6 px-4">
            <div className="max-w-3xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <img
                        src="https://portal.amsa.ng/assets/amsa-logo-D4oRxBNI.jpg"
                        alt="AMSA Logo"
                        className="w-12 h-12 object-contain"
                    />
                    <div>
                        <h1 className="text-primary-900 font-bold text-lg leading-none tracking-tight">
                            AMSA Oyo State
                        </h1>
                        <p className="text-primary-500 text-xs font-medium uppercase tracking-widest mt-1">
                            Member Registration Portal
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
}
