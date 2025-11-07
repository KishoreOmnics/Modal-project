import { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface PhoneInputFieldProps {
  value: string;
  onChange: (value: string) => void;
}

const PhoneInputField = ({ value, onChange }: PhoneInputFieldProps) => {
  const [error, setError] = useState('');

  const validatePhone = (value: string) => {
    const sanitized = value.replace(/\D/g, '');

    if (!sanitized) {
      setError('Phone number is required.');
      return false;
    }

    if (!/^\d{10}$/.test(sanitized)) {
      setError('Please enter a valid phone number (10 digits).');
      return false;
    }

    setError('');
    return true;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sanitized = e.target.value.replace(/\D/g, '');
    onChange(sanitized);
  };

  const handleBlur = () => validatePhone(value);

  // ✅ Reset error when value is reset by Cancel button
  useEffect(() => {
    setError('');
  }, [value]);

  return (
    <div className="w-full">
      <div className="flex items-baseline flex-wrap lg:flex-nowrap gap-2.5">
        <Label className="flex w-full items-center gap-1 max-w-56">
          Phone number
        </Label>

        <div className="flex flex-col w-full">
          <Input
            type="text"
            inputMode="numeric"
            placeholder="Enter phone"
            value={value}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={10}
            className={`h-8 text-[14px] ${error ? 'border-2 border-destructive focus-visible:ring-2' : ''} no-spinner`}
          />
          {error && (
            <span className="text-destructive text-xs mt-1">{error}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhoneInputField;
