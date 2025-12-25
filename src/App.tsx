import { useState } from 'react';
import './index.css';
import { Header } from './components/Header';
import { UnitSelection } from './components/UnitSelection';
import { MemberForm } from './components/MemberForm';
import { SuccessView } from './components/SuccessView';
import { submitToGoogleSheets } from './services/sheetsService';
import type { UnitType, MemberFormData, FormSubmission } from './types';

type ViewState = 'unit-selection' | 'form' | 'success';

function App() {
  const [view, setView] = useState<ViewState>('unit-selection');
  const [selectedUnit, setSelectedUnit] = useState<UnitType | null>(null);
  const [lastMemberName, setLastMemberName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleUnitSelect = (unit: UnitType) => {
    setSelectedUnit(unit);
    setView('form');
  };

  const handleFormSubmit = async (data: MemberFormData) => {
    if (!selectedUnit) return;

    setIsSubmitting(true);

    const submission: FormSubmission = {
      ...data,
      unit: selectedUnit,
      timestamp: new Date().toISOString(),
    };

    const result = await submitToGoogleSheets(submission);

    setIsSubmitting(false);

    if (result.success) {
      setLastMemberName(data.fullName);
      setView('success');
    } else {
      alert(result.message);
    }
  };

  const handleAddAnother = () => {
    setView('form');
  };

  const handleChangeUnit = () => {
    setSelectedUnit(null);
    setView('unit-selection');
  };

  const handleBackToUnits = () => {
    setSelectedUnit(null);
    setView('unit-selection');
  };

  return (
    <div className="min-h-screen bg-primary-50 flex flex-col">
      <Header />

      <main className="flex-1">
        {view === 'unit-selection' && (
          <UnitSelection onSelectUnit={handleUnitSelect} />
        )}

        {view === 'form' && selectedUnit && (
          <MemberForm
            unit={selectedUnit}
            onSubmit={handleFormSubmit}
            onBack={handleBackToUnits}
            isSubmitting={isSubmitting}
          />
        )}

        {view === 'success' && selectedUnit && (
          <SuccessView
            unit={selectedUnit}
            memberName={lastMemberName}
            onAddAnother={handleAddAnother}
            onChangeUnit={handleChangeUnit}
          />
        )}
      </main>

      <footer className="py-4 text-center text-primary-500 text-xs">
        AMSA Oyo State © {new Date().getFullYear()}
      </footer>
    </div>
  );
}

export default App;
