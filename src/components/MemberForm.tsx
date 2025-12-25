import { useState } from 'react';
import { Input } from './ui/Input';
import { Select } from './ui/Select'; // Use the new Select component
import { Button } from './ui/Button';
import { type UnitType, type MemberFormData, isJambite } from '../types';

interface MemberFormProps {
    unit: UnitType;
    onSubmit: (data: MemberFormData) => Promise<void>;
    onBack: () => void;
    isSubmitting: boolean;
}

interface FormErrors {
    [key: string]: string;
}

const MONTHS = [
    { value: '01', label: 'January' },
    { value: '02', label: 'February' },
    { value: '03', label: 'March' },
    { value: '04', label: 'April' },
    { value: '05', label: 'May' },
    { value: '06', label: 'June' },
    { value: '07', label: 'July' },
    { value: '08', label: 'August' },
    { value: '09', label: 'September' },
    { value: '10', label: 'October' },
    { value: '11', label: 'November' },
    { value: '12', label: 'December' },
];

const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: 10 }, (_, i) => ({
    value: String(currentYear + i),
    label: String(currentYear + i),
}));

export function MemberForm({ unit, onSubmit, onBack, isSubmitting }: MemberFormProps) {
    const isJambiteForm = isJambite(unit);

    const [formData, setFormData] = useState<MemberFormData>({
        fullName: '',
        jamaat: '',
        circuit: '',
        phoneNumber: '',
        courseOfStudy: '',
        expectedGraduation: '',
        schoolSeekingAdmission: '',
        proposedCourse: '',
    });

    const [gradMonth, setGradMonth] = useState('');
    const [gradYear, setGradYear] = useState('');
    const [errors, setErrors] = useState<FormErrors>({});

    const updateField = (field: keyof MemberFormData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Full name is required';
        }

        if (!formData.phoneNumber.trim()) {
            newErrors.phoneNumber = 'Phone number is required';
        } else if (!/^(\+234|0)[0-9]{10}$/.test(formData.phoneNumber.replace(/\s/g, ''))) {
            newErrors.phoneNumber = 'Enter a valid Nigerian phone number';
        }

        if (isJambiteForm) {
            if (!formData.schoolSeekingAdmission.trim()) {
                newErrors.schoolSeekingAdmission = 'School is required';
            }
            if (!formData.proposedCourse.trim()) {
                newErrors.proposedCourse = 'Proposed course is required';
            }
        } else {
            if (!formData.courseOfStudy.trim()) {
                newErrors.courseOfStudy = 'Course of study is required';
            }
            if (!gradMonth || !gradYear) {
                newErrors.expectedGraduation = 'Complete graduation date required';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        const submissionData: MemberFormData = {
            ...formData,
            expectedGraduation: gradMonth && gradYear ? `${gradMonth}/${gradYear}` : '',
        };
        await onSubmit(submissionData);
    };

    return (
        <div className="w-full max-w-2xl mx-auto px-4 py-8">
            {/* Navigation & Header */}
            <div className="mb-10">
                <button
                    onClick={onBack}
                    className="group flex items-center gap-2 text-primary-500 text-xs font-bold uppercase tracking-widest mb-6 hover:text-primary-900 transition-colors"
                >
                    <svg className="w-4 h-4 transform transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Units
                </button>

                <div className="border-l-4 border-primary-500 pl-4 py-2 bg-primary-50/50">
                    <span className="block text-xs font-bold text-primary-500 uppercase tracking-widest mb-1">
                        {unit}
                    </span>
                    <h2 className="text-2xl font-bold text-primary-900 tracking-tight">
                        {isJambiteForm ? 'Register Prospective Student' : 'Member Details'}
                    </h2>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Details Section */}
                <section className="space-y-6">
                    <Input
                        label="Full Name"
                        placeholder="e.g. Abdullah Adebayo"
                        value={formData.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        error={errors.fullName}
                        required
                        autoFocus
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                            label="Jamaat"
                            placeholder="e.g. Ibadan"
                            value={formData.jamaat}
                            onChange={(e) => updateField('jamaat', e.target.value)}
                        />

                        <Input
                            label="Circuit"
                            placeholder="e.g. Oyo State"
                            value={formData.circuit}
                            onChange={(e) => updateField('circuit', e.target.value)}
                        />
                    </div>

                    <Input
                        label="Phone Number"
                        type="tel"
                        placeholder="080 1234 5678"
                        value={formData.phoneNumber}
                        onChange={(e) => updateField('phoneNumber', e.target.value)}
                        error={errors.phoneNumber}
                        required
                    />
                </section>

                <div className="w-full h-px bg-primary-100" />

                {/* Academic Details Section */}
                <section className="space-y-6">
                    <h3 className="text-sm font-bold text-primary-400 uppercase tracking-widest">
                        Academic Information
                    </h3>

                    {isJambiteForm ? (
                        <div className="space-y-6">
                            <Input
                                label="School Seeking Admission To"
                                placeholder="e.g. University of Ibadan"
                                value={formData.schoolSeekingAdmission}
                                onChange={(e) => updateField('schoolSeekingAdmission', e.target.value)}
                                error={errors.schoolSeekingAdmission}
                                required
                            />

                            <Input
                                label="Proposed Course of Study"
                                placeholder="e.g. Computer Science"
                                value={formData.proposedCourse}
                                onChange={(e) => updateField('proposedCourse', e.target.value)}
                                error={errors.proposedCourse}
                                required
                            />
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <Input
                                label="Course of Study"
                                placeholder="e.g. Computer Science"
                                value={formData.courseOfStudy}
                                onChange={(e) => updateField('courseOfStudy', e.target.value)}
                                error={errors.courseOfStudy}
                                required
                            />

                            <div className="w-full">
                                <label className="block text-xs font-semibold uppercase tracking-wider text-primary-600 mb-2">
                                    Expected Graduation Date
                                    <span className="text-red-500 ml-0.5">*</span>
                                </label>
                                <div className="grid grid-cols-2 gap-4">
                                    <Select
                                        label="Month"
                                        value={gradMonth}
                                        onChange={(e) => setGradMonth(e.target.value)}
                                        options={MONTHS}
                                        error={errors.expectedGraduation ? ' ' : undefined}
                                        className="!mt-0"
                                    />
                                    <Select
                                        label="Year"
                                        value={gradYear}
                                        onChange={(e) => setGradYear(e.target.value)}
                                        options={YEARS}
                                        error={errors.expectedGraduation ? ' ' : undefined}
                                        className="!mt-0"
                                    />
                                </div>
                                {errors.expectedGraduation && (
                                    <p className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
                                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        {errors.expectedGraduation}
                                    </p>
                                )}
                            </div>
                        </div>
                    )}
                </section>

                <div className="pt-8">
                    <Button type="submit" isLoading={isSubmitting} fullWidth variant="primary">
                        {isSubmitting ? 'Registering...' : 'Complete Registration'}
                    </Button>
                </div>
            </form>
        </div>
    );
}
