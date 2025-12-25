import { UNITS, type UnitType } from '../types';

interface UnitSelectionProps {
    onSelectUnit: (unit: UnitType) => void;
}

export function UnitSelection({ onSelectUnit }: UnitSelectionProps) {
    return (
        <div className="w-full max-w-3xl mx-auto px-4 py-8 md:py-12">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-primary-900 mb-3 tracking-tight">
                    Select Unit
                </h2>
                <p className="text-primary-600 text-sm uppercase tracking-wide font-medium">
                    Choose your unit to begin registration
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {UNITS.map((unit) => {
                    const isNotApplicable = unit === 'NOT APPLICABLE';

                    return (
                        <button
                            key={unit}
                            onClick={() => onSelectUnit(unit)}
                            className={`
                group relative
                p-6 text-left w-full
                transition-all duration-300 ease-out
                border
                ${isNotApplicable
                                    ? 'col-span-1 sm:col-span-2 bg-primary-50 border-primary-200 hover:border-primary-400 hover:bg-primary-100'
                                    : 'bg-white border-primary-100 hover:border-primary-900 hover:bg-primary-50/10'
                                }
              `}
                        >
                            <div className="flex items-center justify-between pointer-events-none">
                                <div>
                                    <h3 className={`font-semibold text-lg tracking-tight mb-1 ${isNotApplicable ? 'text-primary-800' : 'text-primary-900'}`}>
                                        {unit}
                                    </h3>
                                    {isNotApplicable && (
                                        <p className="text-xs font-medium text-primary-600 uppercase tracking-widest">
                                            Jambite / Seeking Admission
                                        </p>
                                    )}
                                </div>

                                {/* Arrow Icon that appears/moves on hover */}
                                <div className={`
                  text-primary-400 transform transition-all duration-300 
                  group-hover:translate-x-1 group-hover:text-primary-900
                `}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <path d="M13.5 4.5L21 12L13.5 19.5" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M21 12H3" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
