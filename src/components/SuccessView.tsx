import { Button } from './ui/Button';
import type { UnitType } from '../types';

interface SuccessViewProps {
    unit: UnitType;
    memberName: string;
    onAddAnother: () => void;
    onChangeUnit: () => void;
}

export function SuccessView({ unit, memberName, onAddAnother, onChangeUnit }: SuccessViewProps) {
    return (
        <div className="w-full max-w-xl mx-auto px-4 py-16 flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-primary-50 rounded-full flex items-center justify-center mb-8 animate-in zoom-in duration-500">
                <svg
                    className="w-12 h-12 text-primary-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M5 13l4 4L19 7"
                    />
                </svg>
            </div>

            <h2 className="text-3xl font-bold text-primary-900 mb-2 tracking-tight">
                Registration Complete
            </h2>

            <p className="text-lg text-primary-600 mb-8 max-w-sm mx-auto leading-relaxed">
                <span className="font-semibold text-primary-900">{memberName}</span> has been successfully added to <span className="font-semibold text-primary-900">{unit}</span>.
            </p>

            <div className="w-full space-y-4">
                <Button onClick={onAddAnother} variant="primary" fullWidth>
                    Register Another Member
                </Button>

                <Button onClick={onChangeUnit} variant="ghost" fullWidth>
                    Switch Unit
                </Button>
            </div>
        </div>
    );
}
